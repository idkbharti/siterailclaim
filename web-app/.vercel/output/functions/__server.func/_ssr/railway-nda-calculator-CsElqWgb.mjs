import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as FAQS$2, u as NDA_PDF } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { a as Formula, c as Reviewed, i as FaqList, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
import { c as inr, i as estimateNda, s as formatDuration } from "./calc-BIgmNx1s.mjs";
import { n as NdaCalculator } from "./calculators-CaqlBn35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/railway-nda-calculator-CsElqWgb.js
var import_jsx_runtime = require_jsx_runtime();
var EXAMPLE = estimateNda({
	basic: 35400,
	daPercent: 55,
	nightMinutes: 480,
	applyCap: true
});
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "NDA calculator" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Railway NDA calculator"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "Estimate railway night duty allowance for a shift or for hours you have already totalled. The weightage and the hourly rate follow RBE 36/2018."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NdaCalculator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RBE No. 36/2018, read with the ₹43,600 ceiling in RBE No. 83/2020" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Formula"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Hourly rate = (basic pay + dearness allowance) / 200" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Weighted hours = night hours + (night hours × 10 ÷ 60)" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "NDA = hourly rate × weighted hours" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6 text-muted",
				children: [
					"Basic pay ₹35,400, DA at 55% (",
					inr(EXAMPLE.da),
					"), one shift from 22:00 to 06:00. Night time is ",
					formatDuration(480),
					". Weightage is ",
					formatDuration(EXAMPLE.weightMinutes),
					". Weighted time is ",
					formatDuration(EXAMPLE.weightedMinutes),
					". Hourly rate is ",
					inr(EXAMPLE.hourly),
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
					". The rate is worked out separately for each employee. Night duty still needs the supervisor’s certificate that the duty was essential."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: FAQS$2 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/railway-nda-rules",
					label: "NDA rules"
				},
				{
					to: "/railway-ta-calculator",
					label: "TA calculator"
				},
				{
					to: "/pay-matrix",
					label: "Pay matrix"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Log the shifts and export an NDA worksheet",
				text: "In the app you enter each duty’s start and end, see the hours between 10 p.m. and 6 a.m., and export the worksheet with the month’s records."
			})
		]
	}) });
}
//#endregion
export { Page as component };
