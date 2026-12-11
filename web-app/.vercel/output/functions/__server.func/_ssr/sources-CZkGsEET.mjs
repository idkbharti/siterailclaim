import { b as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as TA_PDF, d as PAY_MATRIX_PDF, u as NDA_PDF, v as TA_REVISION_PDF } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { c as Reviewed, n as Disclaimer, o as IndependentNote, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sources-CZkGsEET.js
var import_jsx_runtime = require_jsx_runtime();
var ROWS = [
	{
		circular: "RBE No. 84/2017",
		letter: "No. F(E)I/2017/AL-28/40, 8 August 2017",
		covers: "Daily allowance rates on tour from 1 July 2017, and the rule that rates rise 25% when DA rises 50%.",
		href: TA_PDF,
		page: "/railway-ta-rules",
		pageLabel: "TA rules"
	},
	{
		circular: "Board letter, 5 June 2024, and RBE No. 07/2025",
		letter: "Quoted in Eastern Railway serial circular 04/2025",
		covers: "The 25% increase in TA/DA applies from 1 January 2024, when DA reached 50%. Arrears of the difference are payable.",
		href: TA_REVISION_PDF,
		page: "/railway-ta-calculator",
		pageLabel: "TA calculator"
	},
	{
		circular: "RBE No. 36/2018",
		letter: "No. E(P&A)II-2017/HW-1, 8 March 2018",
		covers: "NDA hourly rate of (basic pay + DA) / 200 from 1 July 2017, for duty between 22:00 and 06:00, with the 10-minute weightage kept.",
		href: NDA_PDF,
		page: "/railway-nda-rules",
		pageLabel: "NDA rules"
	},
	{
		circular: "RBE No. 83/2020",
		letter: "No. E(P&A)II-2017/HW-1, 29 September 2020",
		covers: "Basic-pay ceiling of ₹43,600 for NDA entitlement. A Board letter of 6 November 2025 keeps that cap on the hourly rate for certain Level 8 upgrades.",
		href: NDA_PDF,
		page: "/railway-nda-calculator",
		pageLabel: "NDA calculator"
	},
	{
		circular: "7th CPC pay matrix, Table 5",
		letter: "Railway Services (Revised Pay) Rules, 2016",
		covers: "Entry pay by level. Later cells on this site are the 3% step, rounded to the nearest ₹100.",
		href: PAY_MATRIX_PDF,
		page: "/pay-matrix",
		pageLabel: "Pay matrix"
	},
	{
		circular: "RBE No. 10/2015 and RBE No. 161/2008",
		letter: "Running-staff pay element, and encashment while in service",
		covers: "Leave encashment arithmetic, including 130% of basic pay for running staff on a short in-service spell.",
		href: "https://railwayrule.com/rbe-no-10-2015-leave-encashment-30pay-element-running-staff",
		page: "/leave-encashment",
		pageLabel: "Leave encashment"
	}
];
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "Sources" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Sources"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "Every calculator on this site points at a Railway Board order or the 7th CPC pay matrix. If a later order changes a rate, the order wins."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3",
				children: ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-card border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold",
							children: row.circular
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: row.letter
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6",
							children: row.covers
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-primary break-words",
								href: row.href,
								children: "Open the source"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: row.page,
								className: "text-primary",
								children: row.pageLabel
							})]
						})
					]
				}, row.circular))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "The RBE 83/2020 PDF is not the same file as RBE 36/2018. The link on that row opens the 2018 rate order, which is the formula the calculator uses. The ceiling is cited by its circular number because the later PDF is not mirrored here."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "the orders listed on this page" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
		]
	}) });
}
//#endregion
export { Page as component };
