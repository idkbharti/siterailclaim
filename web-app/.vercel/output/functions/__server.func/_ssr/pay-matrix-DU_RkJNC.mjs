import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as PAY_MATRIX_PDF } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { a as Formula, c as Reviewed, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
import { r as PayMatrixTool } from "./calculators-CaqlBn35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pay-matrix-DU_RkJNC.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "Pay matrix" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Railway pay matrix"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "Find the 7th CPC cell for a basic pay. The first cell of each level is the entry pay in Table 5 of the 7th CPC report. Later cells step up by 3%, rounded to the nearest ₹100."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PayMatrixTool, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "7th CPC pay matrix, Table 5, as used under the Railway Services (Revised Pay) Rules, 2016" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Formula"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Next cell = previous cell × 1.03, rounded to the nearest ₹100" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "Level 6 starts at ₹35,400. The next cell is ₹35,400 × 1.03 = ₹36,462, which rounds to ₹36,500. Level 1 runs ₹18,000, ₹18,500, ₹19,100, ₹19,700. Level 13 starts at ₹1,18,500 in the CPC table. Some unofficial charts print ₹1,23,100 for that level. If your pay slip shows a different cell, use the pay slip."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6",
				children: [
					"Table extract:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-primary break-words",
						href: PAY_MATRIX_PDF,
						children: "7th CPC report, pay matrix (PDF)"
					}),
					". This tool does not fix your pay, add an increment, or apply a promotion rule. Levels 17 and 18 are shown as the single published pay."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/railway-ta-calculator",
					label: "TA calculator"
				},
				{
					to: "/leave-encashment",
					label: "Leave encashment"
				},
				{
					to: "/sources",
					label: "Sources"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Use the basic pay in your TA and NDA papers",
				text: "Once the cell matches your pay slip, the same basic pay is what you enter for a night-duty estimate or a leave-encashment estimate."
			})
		]
	}) });
}
//#endregion
export { Page as component };
