/**
 * Server-only reader for the markdown newsfeed in /newsfeed.
 *
 * Files are bundled at build time (import.meta.glob), so nothing touches the
 * filesystem at runtime on Vercel. Only import this from a server function
 * handler: the `.server.ts` suffix keeps it out of the client bundle, so draft
 * text never ships to browsers.
 */
const files = import.meta.glob("../../newsfeed/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export type NewsStatus = "draft" | "published" | "superseded";

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  type: string;
  tags: string[];
  summary: string;
  status: NewsStatus;
  body: string;
};

function unquote(value: string) {
  const v = value.trim();
  if (v.length >= 2 && ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))) {
    return v.slice(1, -1).replace(/\\"/g, '"');
  }
  return v;
}

function parseFrontMatter(raw: string): { data: Record<string, string | string[]>; body: string } | null {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return null;
  const data: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  for (const line of match[1].split(/\r?\n/)) {
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item && listKey) {
      (data[listKey] as string[]).push(unquote(item[1]));
      continue;
    }
    const pair = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!pair) continue;
    if (pair[2] === "") {
      listKey = pair[1];
      data[listKey] = [];
    } else {
      listKey = null;
      data[pair[1]] = unquote(pair[2]);
    }
  }
  return { data, body: match[2] };
}

const STATUSES: NewsStatus[] = ["draft", "published", "superseded"];

function load(): NewsPost[] {
  const posts: NewsPost[] = [];
  for (const [path, raw] of Object.entries(files)) {
    const slug = path.split("/").pop()!.replace(/\.md$/, "");
    if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/.test(slug)) continue;
    const parsed = parseFrontMatter(raw);
    if (!parsed) continue;
    const { data, body } = parsed;
    const status = STATUSES.find((s) => s === data.status);
    if (!status || typeof data.title !== "string") continue;
    posts.push({
      slug,
      title: data.title,
      date: typeof data.date === "string" ? data.date : slug.slice(0, 10),
      type: typeof data.type === "string" ? data.type : "brief",
      tags: Array.isArray(data.tags) ? data.tags : [],
      summary: typeof data.summary === "string" ? data.summary : "",
      status,
      body,
    });
  }
  return posts.sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : b.date.localeCompare(a.date)));
}

/**
 * Production shows `published` items only. Preview and local builds also show
 * `draft` items (never `superseded`) so an editor can read them before approval.
 */
export function visiblePosts(): NewsPost[] {
  const showDrafts = process.env.VERCEL_ENV !== "production";
  return load().filter((p) => p.status === "published" || (showDrafts && p.status === "draft"));
}
