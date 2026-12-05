import { o as __toESM } from "./_runtime.mjs";
import { n as downloadText } from "./_ssr/utils-CRHLxaA5.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./_ssr/router-SioQ_W4D.mjs";
import { t as Button } from "./_ssr/button-BQpfsbyI.mjs";
import { t as Textarea } from "./_ssr/textarea-BhkMC0BI.mjs";
import { n as Input, t as Field } from "./_ssr/input-DpXc82-n.mjs";
import { t as CoverGate } from "./_ssr/cover-gate-xasDkD_X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-BKpDZZpS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function money(value) {
	return new Intl.NumberFormat("en-GB", {
		style: "currency",
		currency: "GBP",
		maximumFractionDigits: 2
	}).format(Number.isFinite(value) ? value : 0);
}
function useCopy(text) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1400);
		} catch {
			setCopied(false);
		}
	}
	return {
		copied,
		copy
	};
}
function DocActions({ filename, text }) {
	const { copied, copy } = useCopy(text);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "secondary",
			onClick: () => void copy(),
			children: copied ? "Copied" : "Copy"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "secondary",
			onClick: () => downloadText(filename, text),
			children: "Download"
		})]
	});
}
function Paper({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		className: "max-h-[32rem] overflow-auto whitespace-pre-wrap border border-line bg-paper p-4 font-sans text-sm text-ink",
		children: text
	});
}
function LatePaymentDesk() {
	const [amount, setAmount] = (0, import_react.useState)("12500");
	const [due, setDue] = (0, import_react.useState)("2026-10-01");
	const [paid, setPaid] = (0, import_react.useState)("2026-12-04");
	const [bank, setBank] = (0, import_react.useState)("4");
	const result = (0, import_react.useMemo)(() => {
		const principal = Number(amount);
		const rate = Number(bank);
		const start = new Date(due);
		const end = new Date(paid);
		const days = Math.round((end.getTime() - start.getTime()) / 864e5);
		if (!Number.isFinite(principal) || principal <= 0 || !Number.isFinite(rate) || Number.isNaN(days)) return null;
		const compensation = principal < 1e3 ? 40 : principal < 1e4 ? 70 : 100;
		const statutory = rate + 8;
		const interest = days > 0 ? principal * (statutory / 100) * (days / 365) : 0;
		return {
			days: Math.max(days, 0),
			compensation,
			statutory,
			interest,
			total: principal + interest + (days > 0 ? compensation : 0)
		};
	}, [
		amount,
		bank,
		due,
		paid
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "03 · FINANCE",
		title: "Late Payment Desk",
		lede: "Statutory interest on a business-to-business debt, plus the fixed compensation in section 5A. Simple interest, actual days over 365. Confirm the Bank Rate. This is not a claim form.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Debt",
					hint: "Pounds, the unpaid principal.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: amount,
						onChange: (event) => setAmount(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Bank Rate %",
					hint: "The official dealing rate. The Act adds 8 points.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: bank,
						onChange: (event) => setBank(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Due date",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: due,
						onChange: (event) => setDue(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Paid or today",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: paid,
						onChange: (event) => setPaid(event.target.value)
					})
				})
			]
		}), result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "grid gap-px border border-line bg-line sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Days late",
					value: String(result.days)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Rate applied",
					value: `${result.statutory.toFixed(2)}%`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Interest",
					value: money(result.interest)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Fixed compensation",
					value: result.days > 0 ? money(result.compensation) : money(0)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Principal plus both",
					value: money(result.total)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Compensation band",
					value: result.compensation === 40 ? "Under £1,000" : result.compensation === 70 ? "£1,000 to £9,999.99" : "£10,000 or more"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Enter a debt and two real dates."
		})]
	});
}
function MutualNda() {
	const [a, setA] = (0, import_react.useState)("North Line Ltd");
	const [b, setB] = (0, import_react.useState)("Harbour & Co Ltd");
	const [purpose, setPurpose] = (0, import_react.useState)("Discussing a possible supply contract");
	const [years, setYears] = (0, import_react.useState)("2");
	const [date, setDate] = (0, import_react.useState)("2026-12-04");
	const text = (0, import_react.useMemo)(() => {
		const term = Number(years) || 2;
		return [
			"MUTUAL CONFIDENTIALITY AGREEMENT",
			"",
			`Date: ${date || "[date]"}`,
			`Party A: ${a || "[Party A]"}`,
			`Party B: ${b || "[Party B]"}`,
			"",
			"1. Purpose",
			`The parties wish to share information for this purpose only: ${purpose || "[purpose]"}.`,
			"",
			"2. Confidential information",
			"Confidential information means information in any form that one party discloses to the other in connection with the purpose, and that is marked confidential or that a reasonable person would treat as confidential. It does not include information that the receiving party can show is public through no fault of theirs, already lawfully known to them, independently developed without use of the information, or required to be disclosed by law or a court. Where disclosure is required, they give notice first if the law allows it.",
			"",
			"3. Use and care",
			"Each party will use the other's confidential information only for the purpose, keep it with at least reasonable care, and disclose it only to people who need it for the purpose and are bound by duties no weaker than these.",
			"",
			"4. Term",
			`These duties last for ${term} year${term === 1 ? "" : "s"} from the date above, and survive in respect of information that remains confidential at the end of that period for a further year. On written request, each party returns or deletes the other's confidential information, except for one copy a professional adviser must keep.`,
			"",
			"5. No licence",
			"No intellectual property is assigned or licensed by this agreement. Neither party is obliged to proceed with any transaction.",
			"",
			"6. Law",
			"This agreement is governed by the law of England and Wales. The courts of England and Wales have exclusive jurisdiction.",
			"",
			"Signed for Party A",
			"Name:",
			"Signature:",
			"Date:",
			"",
			"Signed for Party B",
			"Name:",
			"Signature:",
			"Date:",
			"",
			"Template only. Not advice. Have it read before anyone signs."
		].join("\n");
	}, [
		a,
		b,
		purpose,
		years,
		date
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "04 · CONTRACTS",
		title: "Mutual NDA",
		lede: "A short mutual form. It is a starting draft for England and Wales, not a document that has been settled for these two parties.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Party A",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: a,
							onChange: (event) => setA(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Party B",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: b,
							onChange: (event) => setB(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Date",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: date,
							onChange: (event) => setDate(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Term in years",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "numeric",
							value: years,
							onChange: (event) => setYears(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Purpose",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: purpose,
								onChange: (event) => setPurpose(event.target.value)
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocActions, {
				filename: "mutual-nda.txt",
				text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, { text })
		]
	});
}
function TermSheetDesk() {
	const [company, setCompany] = (0, import_react.useState)("Intercity Example Ltd");
	const [investor, setInvestor] = (0, import_react.useState)("Example Capital LLP");
	const [round, setRound] = (0, import_react.useState)("Seed");
	const [premoney, setPremoney] = (0, import_react.useState)("4000000");
	const [investment, setInvestment] = (0, import_react.useState)("1000000");
	const [pool, setPool] = (0, import_react.useState)("10");
	const numbers = (0, import_react.useMemo)(() => {
		const pre = Number(premoney);
		const moneyIn = Number(investment);
		const poolPct = Number(pool);
		if (pre <= 0 || moneyIn <= 0 || poolPct < 0 || poolPct >= 100) return null;
		const post = pre + moneyIn;
		const investorPct = moneyIn / post * 100;
		return {
			post,
			investorPct,
			founderPct: 100 - investorPct - poolPct,
			poolPct
		};
	}, [
		premoney,
		investment,
		pool
	]);
	const text = numbers ? [
		"EQUITY TERM SHEET — NON-BINDING OUTLINE EXCEPT FOR ANY EXCLUSIVITY YOU LATER ADD",
		"",
		`Company: ${company}`,
		`Investor: ${investor}`,
		`Round: ${round}`,
		`Pre-money valuation (assumed fully diluted before this money): ${money(Number(premoney))}`,
		`New money: ${money(Number(investment))}`,
		`Post-money: ${money(numbers.post)}`,
		`Investor ownership after the round: ${numbers.investorPct.toFixed(2)}%`,
		`Option pool (taken from the founder side, not from the investor): ${numbers.poolPct.toFixed(2)}%`,
		`Founders and existing holders, illustratively: ${numbers.founderPct.toFixed(2)}%`,
		"Liquidation preference: 1x non-participating, unless the long-form documents say otherwise.",
		"This page does not create an obligation to invest.",
		"",
		numbers.founderPct < 0 ? "The pool is larger than the founder remainder. Reduce the pool or the picture is impossible." : "Figures assume the pool comes out of the pre-money holders."
	].join("\n") : "Enter a pre-money, an investment, and a pool under 100.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "05 · FINANCE",
		title: "Term Sheet Desk",
		lede: "Price, pool, and the three percentages after a simple priced round. No option shuffle beyond the assumption written under the figures.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Company",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: company,
							onChange: (event) => setCompany(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Investor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: investor,
							onChange: (event) => setInvestor(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Round",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: round,
							onChange: (event) => setRound(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Pre-money £",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "decimal",
							value: premoney,
							onChange: (event) => setPremoney(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "New money £",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "decimal",
							value: investment,
							onChange: (event) => setInvestment(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Option pool % of post-money",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "decimal",
							value: pool,
							onChange: (event) => setPool(event.target.value)
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocActions, {
				filename: "term-sheet.txt",
				text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, { text })
		]
	});
}
function LetterBeforeAction() {
	const [creditor, setCreditor] = (0, import_react.useState)("");
	const [debtor, setDebtor] = (0, import_react.useState)("");
	const [sum, setSum] = (0, import_react.useState)("");
	const [invoices, setInvoices] = (0, import_react.useState)("");
	const [days, setDays] = (0, import_react.useState)("14");
	const [today, setToday] = (0, import_react.useState)("—");
	(0, import_react.useEffect)(() => {
		setToday((/* @__PURE__ */ new Date()).toLocaleDateString("en-GB"));
	}, []);
	const text = (0, import_react.useMemo)(() => {
		return [
			"LETTER BEFORE ACTION",
			"",
			`From: ${creditor || "[creditor]"}`,
			`To: ${debtor || "[debtor]"}`,
			`Date: ${today}`,
			"",
			"We act in this letter for ourselves.",
			"",
			`The sum due is £${sum || "[sum]"}.`,
			`It arises from these invoices or agreements: ${invoices || "[references]"}.`,
			"",
			`Please pay that sum within ${Number(days) || 14} days of this letter. If you dispute any part of it, say so in writing in the same time, with the documents you rely on.`,
			"",
			"If this is a qualifying commercial debt, we also reserve statutory interest under the Late Payment of Commercial Debts (Interest) Act 1998 and the fixed compensation that goes with it.",
			"",
			"If you do not pay or explain, we will consider issuing proceedings in the courts of England and Wales without further notice. That can add court fees and costs. This letter is not those proceedings.",
			"",
			creditor || "[creditor]"
		].join("\n");
	}, [
		creditor,
		debtor,
		sum,
		invoices,
		days,
		today
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "06 · DISPUTES",
		title: "Letter Before Action",
		lede: "A plain commercial debt letter. It is not a court form, and it is not the pre-action protocol for debt claims against an individual.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Creditor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: creditor,
							onChange: (event) => setCreditor(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Debtor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: debtor,
							onChange: (event) => setDebtor(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Sum due £",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "decimal",
							value: sum,
							onChange: (event) => setSum(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Days to pay",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "numeric",
							value: days,
							onChange: (event) => setDays(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Invoices or contract",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: invoices,
								onChange: (event) => setInvoices(event.target.value)
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocActions, {
				filename: "letter-before-action.txt",
				text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, { text })
		]
	});
}
function ShareOptionSketch() {
	const [outstanding, setOutstanding] = (0, import_react.useState)("1000000");
	const [options, setOptions] = (0, import_react.useState)("50000");
	const [strike, setStrike] = (0, import_react.useState)("1");
	const [exitValue, setExitValue] = (0, import_react.useState)("20000000");
	const result = (0, import_react.useMemo)(() => {
		const shares = Number(outstanding);
		const grant = Number(options);
		const price = Number(strike);
		const exit = Number(exitValue);
		if (shares <= 0 || grant < 0 || price < 0 || exit < 0) return null;
		const diluted = shares + grant;
		const percent = grant / diluted;
		const gross = exit * percent;
		const cost = price * grant;
		return {
			diluted,
			percent,
			gross,
			cost,
			net: Math.max(0, gross - cost)
		};
	}, [
		outstanding,
		options,
		strike,
		exitValue
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "07 · FINANCE",
		title: "Share Option Sketch",
		lede: "One class of ordinary equity, no preference stack, no tax. EMI and unapproved options are taxed differently. This does not tell you which you have.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Shares already out",
					hint: "Before this grant.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: outstanding,
						onChange: (event) => setOutstanding(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "New options",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: options,
						onChange: (event) => setOptions(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Strike £ per share",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: strike,
						onChange: (event) => setStrike(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Exit equity value £",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: exitValue,
						onChange: (event) => setExitValue(event.target.value)
					})
				})
			]
		}), result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "grid gap-px border border-line bg-line sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Fully diluted shares",
					value: result.diluted.toLocaleString("en-GB")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Grant as a percent",
					value: `${(result.percent * 100).toFixed(2)}%`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Gross at exit",
					value: money(result.gross)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Cost to exercise",
					value: money(result.cost)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Illustrative proceeds",
					value: money(result.net)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Tax",
					value: "Not calculated"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "The share count has to be above zero."
		})]
	});
}
var NOTES_KEY = "intercity-witness-notes";
function WitnessNote() {
	const [notes, setNotes] = (0, import_react.useState)([]);
	const [place, setPlace] = (0, import_react.useState)("");
	const [text, setText] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(NOTES_KEY);
			const parsed = raw ? JSON.parse(raw) : [];
			if (Array.isArray(parsed)) setNotes(parsed);
		} catch {
			setNotes([]);
		}
	}, []);
	function add() {
		if (!text.trim()) return;
		const next = [{
			id: crypto.randomUUID(),
			at: (/* @__PURE__ */ new Date()).toISOString(),
			place: place.trim(),
			text: text.trim()
		}, ...notes];
		localStorage.setItem(NOTES_KEY, JSON.stringify(next));
		setNotes(next);
		setText("");
	}
	const exportText = notes.map((note) => `${new Date(note.at).toLocaleString("en-GB")}\nPlace: ${note.place || "—"}\n${note.text}`).join("\n\n---\n\n");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "08 · RIGHTS",
		title: "Witness Note",
		lede: "Write it while you remember it. The time is taken from this device. The notes stay in this browser. They are not a witness statement under the Civil Procedure Rules until a lawyer makes them one.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Place",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: place,
					onChange: (event) => setPlace(event.target.value),
					placeholder: "Street, station, room"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "What happened",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					value: text,
					onChange: (event) => setText(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: add,
					disabled: !text.trim(),
					children: "Add the note"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					disabled: !notes.length,
					onClick: () => downloadText("witness-notes.txt", exportText),
					children: "Download all"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line border-y border-line",
				children: notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "py-4 text-sm text-muted",
					children: "No notes on this device yet."
				}) : notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tabular-nums text-muted",
							children: new Date(note.at).toLocaleString("en-GB")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-ink",
							children: note.place || "Place not written"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 whitespace-pre-wrap text-sm text-ink",
							children: note.text
						})
					]
				}, note.id))
			})
		]
	});
}
function SettlementRange() {
	const [claim, setClaim] = (0, import_react.useState)("80000");
	const [probability, setProbability] = (0, import_react.useState)("60");
	const [ownCosts, setOwnCosts] = (0, import_react.useState)("25000");
	const [adverse, setAdverse] = (0, import_react.useState)("30000");
	const [offer, setOffer] = (0, import_react.useState)("40000");
	const result = (0, import_react.useMemo)(() => {
		const c = Number(claim);
		const p = Number(probability) / 100;
		const own = Number(ownCosts);
		const bad = Number(adverse);
		const table = Number(offer);
		if (![
			c,
			p,
			own,
			bad,
			table
		].every(Number.isFinite) || p < 0 || p > 1) return null;
		const expected = p * c - own - (1 - p) * bad;
		return {
			expected,
			gap: table - expected
		};
	}, [
		claim,
		probability,
		ownCosts,
		adverse,
		offer
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "09 · DISPUTES",
		title: "Settlement Range",
		lede: "Expected value of going on, against the offer. Your costs are treated as spent either way. Adverse costs land only if you lose. No interest, no Part 36 uplift, no emotion.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Claim value if you win £",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: claim,
						onChange: (event) => setClaim(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Chance of winning %",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: probability,
						onChange: (event) => setProbability(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Your costs to the end £",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: ownCosts,
						onChange: (event) => setOwnCosts(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Adverse costs if you lose £",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: adverse,
						onChange: (event) => setAdverse(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Offer on the table £",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: offer,
						onChange: (event) => setOffer(event.target.value)
					})
				})
			]
		}), result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "grid gap-px border border-line bg-line sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Expected if you fight",
					value: money(result.expected)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Offer",
					value: money(Number(offer))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Offer versus fight",
					value: result.gap >= 0 ? `${money(result.gap)} better to take, on these numbers` : `${money(Math.abs(result.gap))} better to fight, on these numbers`
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Chance of winning has to sit between 0 and 100."
		})]
	});
}
var DUTIES = [
	{
		id: "171",
		title: "Section 171 — act within powers",
		body: "Follow the constitution, and use powers for the purpose they were given. A proper motive does not repair an act the articles do not allow."
	},
	{
		id: "172",
		title: "Section 172 — promote the success of the company",
		body: "Act in good faith in the way you consider most likely to promote the success of the company for the benefit of the members as a whole. Have regard to the long-term consequences, employees, relationships, the community and environment, reputation, and fairness between members. Where creditors' interests are paramount, the duty shifts toward them."
	},
	{
		id: "173",
		title: "Section 173 — independent judgment",
		body: "Exercise your own judgment. You may rely on advice. You may not hand the decision to someone else unless the constitution or a proper agreement allows it."
	},
	{
		id: "174",
		title: "Section 174 — care, skill and diligence",
		body: "The care a reasonably diligent person would take, with both the knowledge reasonably expected of a director in your role and the knowledge you actually have."
	},
	{
		id: "175",
		title: "Section 175 — conflicts of interest",
		body: "Avoid a situation in which you have, or can have, a direct or indirect interest that conflicts, or possibly may conflict, with the interests of the company. Situational conflicts. Authorisation has its own rules. A conflict of a transaction or arrangement is dealt with under 177, not this section."
	},
	{
		id: "176",
		title: "Section 176 — third party benefits",
		body: "Do not accept a benefit from a third party given because you are a director or because you do (or do not do) something as a director. The section itself sets out when this does not apply."
	},
	{
		id: "177",
		title: "Section 177 — declare an interest in a proposed transaction",
		body: "If you are in any way, directly or indirectly, interested in a proposed transaction or arrangement with the company, you must declare the nature and extent of that interest to the other directors before the company enters into it."
	}
];
function DirectorDuties() {
	const [ticked, setTicked] = (0, import_react.useState)({});
	const [decision, setDecision] = (0, import_react.useState)("");
	function toggle(id) {
		setTicked((current) => ({
			...current,
			[id]: !current[id]
		}));
	}
	const text = [
		"BOARD NOTE — DIRECTOR DUTIES CHECK",
		`Decision: ${decision || "[not described]"}`,
		`Time: ${(/* @__PURE__ */ new Date()).toLocaleString("en-GB")}`,
		"",
		...DUTIES.map((duty) => `${ticked[duty.id] ? "[x]" : "[ ]"} ${duty.title}`),
		"",
		"A tick is a reminder that the point was considered. It is not evidence that the duty was met."
	].join("\n");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tool, {
		kicker: "10 · COMPANIES",
		title: "Director Duties",
		lede: "Companies Act 2006, sections 171 to 177, short enough to read before a decision. The note you export records what was ticked, not that the duty was discharged.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Decision in front of the board",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: decision,
					onChange: (event) => setDecision(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-3",
				children: DUTIES.map((duty) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border border-line bg-elevated p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "mt-1 size-5 accent-accent",
							checked: Boolean(ticked[duty.id]),
							onChange: () => toggle(duty.id)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium text-ink",
							children: duty.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-muted",
							children: duty.body
						})] })]
					})
				}, duty.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocActions, {
				filename: "director-duties-note.txt",
				text
			})
		]
	});
}
function Tool({ kicker, title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-muted",
					children: kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-base text-muted",
					children: lede
				})
			]
		}), children]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-elevated px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 font-medium tabular-nums text-ink",
			children: value
		})]
	});
}
function ProductPage() {
	const { slug } = Route.useParams();
	const desk = deskFor(slug);
	if (!desk) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "That instrument is not here"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "The Grove and Lawyer in Pocket have their own doors."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/products",
				className: "mt-4 inline-flex min-h-11 items-center text-sm text-accent",
				children: "All instruments"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverGate, { children: desk });
}
function deskFor(slug) {
	switch (slug) {
		case "late-payment": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LatePaymentDesk, {});
		case "mutual-nda": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MutualNda, {});
		case "term-sheet": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermSheetDesk, {});
		case "letter-before-action": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterBeforeAction, {});
		case "share-options": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareOptionSketch, {});
		case "witness-note": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WitnessNote, {});
		case "settlement-range": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettlementRange, {});
		case "director-duties": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectorDuties, {});
		default: return null;
	}
}
//#endregion
export { ProductPage as component };
