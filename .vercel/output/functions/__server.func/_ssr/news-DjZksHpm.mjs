import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$3 } from "./router-CPVEoQgt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-DjZksHpm.js
var import_jsx_runtime = require_jsx_runtime();
function NewsIndex() {
	const posts = Route$3.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-muted",
					children: "NEWS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
					children: "2026 precedents and solicitors' performance"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-base text-muted",
					children: "Law first. We spotlight new 2026 UK precedents and the public performance of the men and women of the law at the top of the market, profiled by their exact niche, from global arbitration and leveraged finance to FRAND and Takeover Code work. Intercity Law is an unregulated platform of business tools. It is not a law firm, gives no legal advice, and has no affiliation with or endorsement of any firm or solicitor named."
				})
			]
		}), posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Nothing published yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line border-y border-line",
			children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs tracking-widest text-muted",
						children: [post.date.slice(0, 10), post.status === "draft" ? " · DRAFT (preview only)" : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/news/$slug",
						params: { slug: post.slug },
						className: "mt-2 block font-display text-2xl text-ink",
						children: post.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-muted",
						children: post.summary
					})
				]
			}, post.slug))
		})]
	});
}
//#endregion
export { NewsIndex as component };
