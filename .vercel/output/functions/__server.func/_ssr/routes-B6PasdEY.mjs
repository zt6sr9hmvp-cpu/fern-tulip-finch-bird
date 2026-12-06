import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as Button } from "./router-BBKfvzgm.mjs";
import { t as ProductIndex } from "./product-index-Bg103so4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B6PasdEY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LAW = [
	"formulaw",
	"grove",
	"lawyer-in-pocket",
	"mutual-nda",
	"letter-before-action",
	"witness-note",
	"director-duties"
];
var FINANCE = [
	"late-payment",
	"term-sheet",
	"share-options",
	"settlement-range"
];
function Home() {
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setNote(sessionStorage.getItem("intercity-entry-note") ?? "");
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-16 sm:gap-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid items-end gap-10 border-b border-line pb-12 lg:grid-cols-[1.4fr_0.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "blue-print",
					children: "Part of Gerber Enterprises"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl font-display text-4xl text-ink sm:text-6xl",
					children: "Law and finance, drawn before the dispute."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base text-muted",
						children: "The opening is £0, on one current legal issue. We approach the business, or the business approaches us. Size sets the fee only after the work is proved. Until then the private desk is covered."
					}), note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-accent",
						children: note
					}) : null]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-6 border border-line bg-elevated p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-accent",
						children: "THE OPENING"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl",
						children: "£0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-lg text-sm text-muted",
						children: "Sole, small, mid, or large. The band is recorded now. The price of continuing cover waits until this issue has been held."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cover",
						children: "Take the issue"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid border border-line lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
						number: "FL",
						kicker: "Coverage",
						title: "FormuLaw",
						body: "Inner threats and outer market threats, held as a case while the facts are still only facts.",
						to: "/formulaw",
						label: "Open FormuLaw"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
						number: "01",
						kicker: "Chambers",
						title: "The Grove",
						body: "A locked room for chat, voice, or video. The key stays in the link. The desk stores ciphertext only.",
						to: "/grove",
						label: "Open a chamber"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
						number: "02",
						kicker: "Rights",
						title: "Lawyer in Pocket",
						body: "One press when a client is stopped. It asks for the collar number and states that the law will be followed.",
						to: "/pocket",
						label: "Open the pocket"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: "LAW"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl",
						children: "The practice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductIndex, { slugs: LAW })
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: "FINANCE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl",
						children: "The money"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductIndex, { slugs: FINANCE })
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-muted",
					children: "REGISTER"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-3xl",
					children: "Every instrument"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/products",
					className: "text-sm text-accent",
					children: "Read the set"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductIndex, {})] })
		]
	});
}
function Bay({ number, kicker, title, body, to, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 border-t border-line p-6 first:border-t-0 sm:p-8 lg:border-t-0 lg:border-l lg:first:border-l-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-accent",
					children: kicker
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-sm tabular-nums text-muted",
					children: number
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "flex-1 text-sm text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to,
					children: label
				})
			})
		]
	});
}
//#endregion
export { Home as component };
