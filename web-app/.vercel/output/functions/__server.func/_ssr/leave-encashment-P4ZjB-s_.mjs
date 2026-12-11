import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { a as Formula, c as Reviewed, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
import { c as inr, r as estimateLeave } from "./calc-BIgmNx1s.mjs";
import { t as LeaveCalculator } from "./calculators-CaqlBn35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/leave-encashment-P4ZjB-s_.js
var import_jsx_runtime = require_jsx_runtime();
var EXAMPLE = estimateLeave({
	basic: 35400,
	daPercent: 55,
	days: 10,
	running: false
});
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "Leave encashment" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Railway leave encashment calculator"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "Cash equivalent of leave is generally pay plus dearness allowance, divided by 30, then multiplied by the days that can be encashed. The days themselves come from your leave account, not from this page."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveCalculator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RBE No. 10/2015 for the running-staff pay element, and RBE No. 161/2008 on encashment while in service" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Formula"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Non-running: (basic pay + DA) / 30 × days" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Running staff, in-service spell: (130% of basic pay + DA on that figure) / 30 × days" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6 text-muted",
				children: [
					"Basic pay ₹35,400, DA 55% (",
					inr(EXAMPLE.da),
					"), 10 days, not running staff. Per day is ",
					inr(EXAMPLE.perDay),
					". Ten days come to ",
					inr(EXAMPLE.total),
					". For running staff, RBE 10/2015 says the 10-day encashment reckons basic pay at 130% first, then DA on that amount. Tick that option only if it applies to you."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "While in service, encashment is commonly limited to 10 days of leave on average pay at a time (RBE 161/2008). On retirement, the payable days depend on the leave at credit and the ceiling in the leave rules, often discussed up to 300 days of LAP. Half-pay leave is not given the same treatment. Confirm the days with your leave account before you treat the total as payable."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/pay-matrix",
					label: "Pay matrix"
				},
				{
					to: "/railway-ta-rules",
					label: "TA rules"
				},
				{
					to: "/sources",
					label: "Sources"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "The app is for the monthly papers",
				text: "Leave encashment stays a separate estimate. TA, NDA and EFT returns are what RailClaim keeps and exports as PDFs."
			})
		]
	}) });
}
//#endregion
export { Page as component };
