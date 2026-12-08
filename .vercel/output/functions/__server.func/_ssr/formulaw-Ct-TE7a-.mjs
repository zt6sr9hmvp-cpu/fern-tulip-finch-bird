import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as downloadText } from "./visit-intel-D9iOZLYU.mjs";
import { m as Button } from "./router-B_i3zW3n.mjs";
import { t as Textarea } from "./textarea-Z5nS8DUC.mjs";
import { n as Input, t as Field } from "./input-Dei3nyBG.mjs";
import { t as CoverGate } from "./cover-gate-D79tebfP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/formulaw-Ct-TE7a-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var INNER = [
	{
		id: "board",
		label: "Board split or an undisclosed interest",
		hold: "Record the interest before any minute is settled. Do not let the conflicted director write the story."
	},
	{
		id: "person",
		label: "A key person is leaving, or already gone",
		hold: "Secure the devices and the access they still have. The case is what they can still reach, not the farewell note."
	},
	{
		id: "cash",
		label: "Cash, covenant, or a number that will not hold",
		hold: "Identify the figure that would be relied on, and who signed it. That is the document to freeze."
	},
	{
		id: "ip",
		label: "Data or IP is walking out",
		hold: "Name what left, when, and the contract that says it stayed. Preserve the logs before anyone tidies them."
	},
	{
		id: "related",
		label: "A related-party dealing",
		hold: "The dealing, the disclosure, and the price. If the price was never tested, that is the gap."
	},
	{
		id: "people",
		label: "Employment trouble or a whistleblowing",
		hold: "If it is a protected disclosure, the case includes the duty not to retaliate. Write the dates, not the gossip."
	}
];
var OUTER = [
	{
		id: "competitor",
		label: "A competitor move",
		hold: "The move, the right it may touch, and the evidence to hold before they announce it."
	},
	{
		id: "regulator",
		label: "A regulator, a licence, or a duty to notify",
		hold: "The duty that may be engaged. Do not volunteer a theory in a draft report before the facts are fixed."
	},
	{
		id: "counterparty",
		label: "A counterparty notice or a hostile letter",
		hold: "The clause, the clock, and the notice. The case starts from the contract, not from the tone of the letter."
	},
	{
		id: "market",
		label: "A market or price shock",
		hold: "The assumption in the last board paper that no longer holds. Mark it before the next paper repeats it."
	},
	{
		id: "claim",
		label: "A claim that has not been pleaded yet",
		hold: "The facts that would become the claim, and the defence that has to exist before a letter arrives."
	}
];
function FormuLawDesk() {
	const [business, setBusiness] = (0, import_react.useState)("");
	const [sector, setSector] = (0, import_react.useState)("");
	const [activity, setActivity] = (0, import_react.useState)("");
	const [facts, setFacts] = (0, import_react.useState)("");
	const [inner, setInner] = (0, import_react.useState)([]);
	const [outer, setOuter] = (0, import_react.useState)([]);
	const [copied, setCopied] = (0, import_react.useState)(false);
	function toggle(list, id, set) {
		set(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
	}
	const note = (0, import_react.useMemo)(() => {
		const innerHits = INNER.filter((item) => inner.includes(item.id));
		const outerHits = OUTER.filter((item) => outer.includes(item.id));
		return [
			"FORMULAW",
			"PRE-REPORT CASE NOTE",
			"Built before a report exists. This is not that report, and it is not advice.",
			"",
			`Business: ${business || "[business]"}`,
			`Sector: ${sector || "[sector]"}`,
			`What it does: ${activity || "[activity]"}`,
			"",
			"INNER — INSIDE THE BUSINESS",
			...innerHits.length ? innerHits.flatMap((item) => [`- ${item.label}`, `  Hold: ${item.hold}`]) : ["- None marked."],
			"",
			"OUTER — THE MARKET AND THE OTHER SIDE",
			...outerHits.length ? outerHits.flatMap((item) => [`- ${item.label}`, `  Hold: ${item.hold}`]) : ["- None marked."],
			"",
			"THE CASE TO BUILD NOW",
			"1. Keep the facts in this note. Do not smooth them into a report.",
			"2. Preserve the documents named above before anyone edits the file.",
			"3. The position, if asked today: the matter is being held, not concluded.",
			"4. What stays out of any report until the facts are fixed: theories, blame, and numbers that have not been retied.",
			"5. Next step: a lawyer admitted in the right jurisdiction reads this before it becomes a letter.",
			"",
			"WHAT IS ALREADY KNOWN",
			facts.trim() || "[Nothing written yet.]",
			"",
			"Part of Gerber Enterprises · Intercity Law"
		].join("\n");
	}, [
		activity,
		business,
		facts,
		inner,
		outer,
		sector
	]);
	async function copy() {
		try {
			await navigator.clipboard.writeText(note);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1400);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-accent",
						children: "FORMULAW · COVERAGE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
						children: "Before it is a report."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-muted",
						children: "FormuLaw covers the business and warns of threats inside it and threats in the market. The note is the winning case, written before the matter reaches a report."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Business",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: business,
							onChange: (event) => setBusiness(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Sector",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: sector,
							onChange: (event) => setSector(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "What the business does",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: activity,
								onChange: (event) => setActivity(event.target.value)
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Threats, {
					kicker: "INNER",
					title: "Inside the business",
					items: INNER,
					selected: inner,
					onToggle: (id) => toggle(inner, id, setInner)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Threats, {
					kicker: "OUTER",
					title: "Market and the other side",
					items: OUTER,
					selected: outer,
					onToggle: (id) => toggle(outer, id, setOuter)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "What is already known",
				hint: "Dates, names of documents, what has not been said in writing.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					value: facts,
					onChange: (event) => setFacts(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: () => void copy(),
					children: copied ? "Copied" : "Copy the case"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: () => downloadText("formulaw-case.txt", note),
					children: "Download"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "max-h-[32rem] overflow-auto whitespace-pre-wrap border border-line bg-elevated p-4 font-sans text-sm text-ink",
				children: note
			})
		]
	});
}
function Threats({ kicker, title, items, selected, onToggle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium tracking-widest text-accent",
			children: kicker
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-2xl",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-2",
			children: items.map((item) => {
				const on = selected.includes(item.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": on,
					onClick: () => onToggle(item.id),
					className: on ? "min-h-11 w-full border border-accent bg-paper px-3 py-3 text-left text-sm text-accent" : "min-h-11 w-full border border-line bg-elevated px-3 py-3 text-left text-sm text-ink",
					children: item.label
				}) }, item.id);
			})
		})
	] });
}
function FormuLawPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormuLawDesk, {}) });
}
//#endregion
export { FormuLawPage as component };
