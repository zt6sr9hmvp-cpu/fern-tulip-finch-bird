import { Fragment, type ReactNode } from "react";

/**
 * Small, dependency-free markdown renderer for newsfeed items. Supports
 * headings, paragraphs, bullet lists, tables, **bold**, *italic* and links.
 * Output is React elements (no raw HTML), and link targets are restricted to
 * http(s), mailto and same-site paths.
 */
function safeHref(href: string) {
  return /^(https?:\/\/|mailto:|\/)/i.test(href) ? href : null;
}

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1] !== undefined) {
      const href = safeHref(m[2]);
      out.push(
        href ? (
          <a
            key={key}
            href={href}
            className="text-accent underline underline-offset-2"
            {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {m[1]}
          </a>
        ) : (
          m[1]
        ),
      );
    } else if (m[3] !== undefined) {
      out.push(<strong key={key}>{m[3]}</strong>);
    } else {
      out.push(<em key={key}>{m[4]}</em>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function cells(line: string) {
  return line.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim());
}

export function NewsMarkdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let n = 0;
  while (i < lines.length) {
    const line = lines[i];
    const key = `b${n++}`;
    if (!line.trim()) {
      i++;
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const content = inline(heading[2], key);
      if (level <= 2) {
        blocks.push(
          <h2 key={key} className="mt-10 font-display text-2xl text-ink">
            {content}
          </h2>,
        );
      } else {
        blocks.push(
          <h3 key={key} className="mt-8 font-display text-xl text-ink">
            {content}
          </h3>,
        );
      }
      i++;
      continue;
    }
    if (/^\s*[-*]\s+/.test(line) && !/^\*[^*]+\*\s*$/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key} className="mt-4 list-disc space-y-2 pl-6 text-base text-ink">
          {items.map((item, idx) => (
            <li key={idx}>{inline(item, `${key}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        if (!/^\s*\|[\s:|-]+\|\s*$/.test(lines[i])) rows.push(cells(lines[i]));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={key} className="mt-4 overflow-x-auto border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-elevated text-xs tracking-wide text-muted">
              <tr>
                {head.map((c, idx) => (
                  <th key={idx} className="px-3 py-2 font-medium">
                    {inline(c, `${key}-h${idx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r} className="border-t border-line">
                  {row.map((c, idx) => (
                    <td key={idx} className="px-3 py-2">
                      {inline(c, `${key}-${r}-${idx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !lines[i].trim().startsWith("|") &&
      !(/^\s*-\s+/.test(lines[i]) && para.length > 0)
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key} className="mt-4 text-base leading-relaxed text-ink">
        {inline(para.join(" "), key)}
      </p>,
    );
  }
  return (
    <div>
      {blocks.map((b, idx) => (
        <Fragment key={idx}>{b}</Fragment>
      ))}
    </div>
  );
}
