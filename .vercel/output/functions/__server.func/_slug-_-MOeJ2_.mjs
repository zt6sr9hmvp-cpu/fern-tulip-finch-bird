import { o as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as Route$2 } from "./_ssr/router-BBKfvzgm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-_-MOeJ2_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Small, dependency-free markdown renderer for newsfeed items. Supports
* headings, paragraphs, bullet lists, tables, **bold**, *italic* and links.
* Output is React elements (no raw HTML), and link targets are restricted to
* http(s), mailto and same-site paths.
*/
function safeHref(href) {
	return /^(https?:\/\/|mailto:|\/)/i.test(href) ? href : null;
}
function inline(text, keyBase) {
	const out = [];
	const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
	let last = 0;
	let i = 0;
	let m;
	while (m = re.exec(text)) {
		if (m.index > last) out.push(text.slice(last, m.index));
		const key = `${keyBase}-${i++}`;
		if (m[1] !== void 0) {
			const href = safeHref(m[2]);
			out.push(href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href,
				className: "text-accent underline underline-offset-2",
				.../^https?:/i.test(href) ? {
					target: "_blank",
					rel: "noopener noreferrer"
				} : {},
				children: m[1]
			}, key) : m[1]);
		} else if (m[3] !== void 0) out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: m[3] }, key));
		else out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: m[4] }, key));
		last = m.index + m[0].length;
	}
	if (last < text.length) out.push(text.slice(last));
	return out;
}
function cells(line) {
	return line.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim());
}
function NewsMarkdown({ source }) {
	const lines = source.replace(/\r\n/g, "\n").split("\n");
	const blocks = [];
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
			if (level <= 2) blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-display text-2xl text-ink",
				children: content
			}, key));
			else blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 font-display text-xl text-ink",
				children: content
			}, key));
			i++;
			continue;
		}
		if (/^\s*[-*]\s+/.test(line) && !/^\*[^*]+\*\s*$/.test(line.trim())) {
			const items = [];
			while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
				items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
				i++;
			}
			blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 list-disc space-y-2 pl-6 text-base text-ink",
				children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: inline(item, `${key}-${idx}`) }, idx))
			}, key));
			continue;
		}
		if (line.trim().startsWith("|")) {
			const rows = [];
			while (i < lines.length && lines[i].trim().startsWith("|")) {
				if (!/^\s*\|[\s:|-]+\|\s*$/.test(lines[i])) rows.push(cells(lines[i]));
				i++;
			}
			const [head, ...body] = rows;
			blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 overflow-x-auto border border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-elevated text-xs tracking-wide text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: head.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-2 font-medium",
							children: inline(c, `${key}-h${idx}`)
						}, idx)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: body.map((row, r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "border-t border-line",
						children: row.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2",
							children: inline(c, `${key}-${r}-${idx}`)
						}, idx))
					}, r)) })]
				})
			}, key));
			continue;
		}
		const para = [];
		while (i < lines.length && lines[i].trim() && !/^#{1,4}\s/.test(lines[i]) && !lines[i].trim().startsWith("|") && !(/^\s*-\s+/.test(lines[i]) && para.length > 0)) {
			para.push(lines[i].trim());
			i++;
		}
		blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-ink",
			children: inline(para.join(" "), key)
		}, key));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: blocks.map((b, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: b }, idx)) });
}
function NewsPost() {
	const post = Route$2.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/news",
				className: "text-sm text-muted hover:text-ink",
				children: "← News"
			}),
			post.status === "draft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 border border-line bg-elevated px-3 py-2 text-xs tracking-widest text-muted",
				children: "DRAFT. Visible on preview builds only. Not published."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xs tracking-widest text-muted",
				children: post.date.slice(0, 10)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-3xl text-ink sm:text-5xl",
				children: post.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsMarkdown, { source: post.body })
		]
	});
}
//#endregion
export { NewsPost as component };
