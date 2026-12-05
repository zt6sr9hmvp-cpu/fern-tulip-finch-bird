import { t as PRODUCTS } from "./products-DunIxNIE.mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-index-Bg103so4.js
var import_jsx_runtime = require_jsx_runtime();
function ProductLink({ product, detailed }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-10 shrink-0 font-display text-lg tabular-nums text-muted transition-colors duration-150 group-hover:text-accent",
			children: product.number
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex flex-wrap items-baseline gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-2xl text-ink",
					children: product.name
				}), product.free ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium tracking-widest text-accent",
					children: "FREE"
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-muted",
				children: detailed ? product.detail : product.summary
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2 text-xs tracking-widest text-muted",
			children: [product.group, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
				className: "size-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100",
				"aria-hidden": "true"
			})]
		})
	] });
	const className = "group flex flex-col gap-2 px-1 py-5 transition-colors duration-150 hover:bg-elevated sm:flex-row sm:items-baseline sm:gap-6 sm:px-3";
	if (product.slug === "formulaw") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/formulaw",
		className,
		children: body
	});
	if (product.slug === "grove") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/grove",
		className,
		children: body
	});
	if (product.slug === "lawyer-in-pocket") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/pocket",
		className,
		children: body
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/products/$slug",
		params: { slug: product.slug },
		className,
		children: body
	});
}
function ProductIndex({ detailed = false, slugs }) {
	const list = slugs ? slugs.flatMap((slug) => {
		const product = PRODUCTS.find((item) => item.slug === slug);
		return product ? [product] : [];
	}) : PRODUCTS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "divide-y divide-line border-y border-line",
		children: list.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductLink, {
			product,
			detailed
		}) }, product.slug))
	});
}
//#endregion
export { ProductIndex as t };
