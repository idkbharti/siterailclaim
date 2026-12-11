import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as NDA_PDF } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { a as Formula, c as Reviewed, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
import { c as inr, i as estimateNda, s as formatDuration } from "./calc-BIgmNx1s.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/railway-nda-rules-k-VP-O1l.js
var import_jsx_runtime = require_jsx_runtime();
var EXAMPLE = estimateNda({
	basic: 44900,
	daPercent: 55,
	nightMinutes: 360,
	applyCap: true
});
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [
				{
					label: "Home",
					to: "/"
				},
				{
					label: "Sources",
					to: "/sources"
				},
				{ label: "NDA rules" }
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Railway night duty allowance rules"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "Night duty allowance is an hourly payment for eligible non-gazetted staff who actually work between 10 p.m. and 6 a.m. The 7th CPC rate is in RBE 36/2018."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Who the order talks about"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "RBE 36/2018 applies the rate to eligible categories of non-gazetted railway servants classified under Chapter XIV of the Railways Act, 1989, read with the Hours of Work and Period of Rest Rules, 2005. Payment depends on a certificate from the supervisor that night duty was essential. This page cannot tell you whether your post is in that list."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Formula"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Hourly rate = (basic pay + dearness allowance) / 200" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "The older weightage continues: 10 minutes for every hour of duty between 22:00 and 06:00. Six hours of night duty therefore carry 60 minutes of weightage, and the paid time in the estimate is 7 hours."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Weightage = 10 minutes × night hours" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "The ₹43,600 ceiling"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "RBE 83/2020 (letter No. E(P&A)II-2017/HW-1, dated 29 September 2020) put a ceiling of ₹43,600 basic pay on entitlement, with effect from 1 July 2017. A Railway Board letter dated 6 November 2025, on supervisors upgraded under RBE 155/2022, says those staff can continue to draw NDA, but the basic pay used for the hourly rate stays restricted to ₹43,600. If your basic pay is above that figure, ask your bill unit which of these orders applies to your post before you treat an uncapped figure as payable."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6 text-muted",
				children: [
					"Basic pay ₹44,900, which is above the ceiling, so this example uses ₹43,600 in the formula. DA is taken at 55% (",
					inr(EXAMPLE.da),
					"). Night duty is 6 hours, from 22:00 to 04:00. Weightage is ",
					formatDuration(EXAMPLE.weightMinutes),
					". Weighted time is ",
					formatDuration(EXAMPLE.weightedMinutes),
					". The estimate is ",
					inr(EXAMPLE.amount),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6",
				children: [
					"Official text:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-primary break-words",
						href: NDA_PDF,
						children: "RBE No. 36/2018 (PDF)"
					}),
					". The revised rate was admissible from 1 July 2017. Later letters can modify a ceiling without rewriting the hourly formula, so check the order your division is following this month."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RBE No. 36/2018 and RBE No. 83/2020" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/railway-nda-calculator",
					label: "Use the NDA calculator"
				},
				{
					to: "/railway-ta-rules",
					label: "TA rules"
				},
				{
					to: "/sources",
					label: "All sources"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Keep a month of night shifts together",
				text: "RailClaim totals the hours between 10 p.m. and 6 a.m. from the shifts you enter and exports an NDA worksheet."
			})
		]
	}) });
}
//#endregion
export { Page as component };
