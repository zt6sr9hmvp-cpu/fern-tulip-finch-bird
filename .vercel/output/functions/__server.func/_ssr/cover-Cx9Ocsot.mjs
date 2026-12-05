import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SIZES, c as sizeLabel, i as DIRECTIONS, l as takeCover, o as closeCover, s as directionLabel, u as useCover } from "./router-SioQ_W4D.mjs";
import { t as Button } from "./button-BQpfsbyI.mjs";
import { t as Textarea } from "./textarea-BhkMC0BI.mjs";
import { n as Input, t as Field } from "./input-DpXc82-n.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cover-Cx9Ocsot.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CoverDesk() {
	const cover = useCover();
	const [business, setBusiness] = (0, import_react.useState)("");
	const [size, setSize] = (0, import_react.useState)("small");
	const [direction, setDirection] = (0, import_react.useState)("we-approach");
	const [issue, setIssue] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	if (cover) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-accent",
						children: "OPENING · £0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
						children: "The issue is held."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-base text-muted",
						children: [cover.business, " is covered on this desk while the work is proved. Continuing cover is priced to the size of the business only after this issue is held."]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid gap-px border border-line bg-line sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Business",
						value: cover.business
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Size",
						value: sizeLabel(cover.size)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Direction",
						value: directionLabel(cover.direction)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Reference",
						value: cover.reference
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border border-line bg-elevated p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-muted",
					children: "THE ISSUE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 whitespace-pre-wrap text-sm text-ink",
					children: cover.issue
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/formulaw",
						children: "Open FormuLaw"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: () => closeCover(),
					children: "Close this opening"
				})]
			})
		]
	});
	function submit(event) {
		event.preventDefault();
		if (!business.trim() || !issue.trim()) {
			setError("Name the business and the issue.");
			return;
		}
		takeCover({
			business: business.trim(),
			size,
			direction,
			issue: issue.trim()
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-widest text-accent",
							children: "OPENING"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
							children: "Start at nothing."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base text-muted",
							children: "The first matter is £0. One current legal issue. We approach the business, or the business approaches us. The private desk is covered while that issue proves the work."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-6xl tabular-nums text-ink",
					children: "£0"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "flex max-w-2xl flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Business",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: business,
							onChange: (event) => setBusiness(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm font-medium text-ink",
								children: "Size"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "The later fee follows this. The opening does not."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 grid gap-2 sm:grid-cols-2",
								children: SIZES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									pressed: size === item.id,
									onClick: () => setSize(item.id),
									label: item.label
								}, item.id))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm font-medium text-ink",
							children: "Who approaches"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 grid gap-2 sm:grid-cols-2",
							children: DIRECTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								pressed: direction === item.id,
								onClick: () => setDirection(item.id),
								label: item.label
							}, item.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "The current issue",
						hint: "The one matter this opening will be judged on.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: issue,
							onChange: (event) => setIssue(event.target.value)
						})
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-open",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						children: "Take the issue · £0"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-xs text-muted",
				children: "Continuing cover is priced to the size of the business after the issue is held, not before. This opening is not a solicitor’s retainer."
			})
		]
	});
}
function Choice({ pressed, onClick, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pressed,
		onClick,
		className: pressed ? "min-h-11 border border-accent bg-ink px-3 py-3 text-left text-sm text-paper" : "min-h-11 border border-line bg-elevated px-3 py-3 text-left text-sm text-ink",
		children: label
	});
}
function Fact({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-elevated px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs font-medium tracking-widest text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 text-sm text-ink",
			children: value
		})]
	});
}
function CoverPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverDesk, {});
}
//#endregion
export { CoverPage as component };
