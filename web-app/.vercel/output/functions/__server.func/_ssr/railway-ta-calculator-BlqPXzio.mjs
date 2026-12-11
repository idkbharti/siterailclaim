import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as TA_PDF, r as FAQS$1, v as TA_REVISION_PDF } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { a as Formula, c as Reviewed, i as FaqList, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
import { d as taDailyRate, n as TA_BANDS } from "./calc-BIgmNx1s.mjs";
import { i as TaCalculator } from "./calculators-CaqlBn35.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/railway-ta-calculator-BlqPXzio.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "TA calculator" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Railway TA calculator"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "A railway daily allowance calculator for paperwork. It uses the pay-level rates in RBE 84/2017 and the absence slabs staff already use on TA journals."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaCalculator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RBE No. 84/2017, and the 25% revision applicable from 01.01.2024" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Formula"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Daily allowance = level rate × slab (30%, 70% or 100%) × number of trips in that slab" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "With the 25% revision on, the level rate is the 2017 figure multiplied by 1.25. A Level 6 to 8 trip over 12 hours is ₹800 × 1.25 = ₹1,000. One trip in each slab is ₹1,000 + ₹700 + ₹300 = ₹2,000."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Rates used"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-card border border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-bg text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2 font-semibold",
								children: "Pay level"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2 font-semibold",
								children: "RBE 84/2017"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2 font-semibold",
								children: "After +25%"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: TA_BANDS.map((band) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2",
								children: band.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-3 py-2 tabular-nums",
								children: ["₹", band.base.toLocaleString("en-IN")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-3 py-2 tabular-nums",
								children: ["₹", taDailyRate(band.base, true).toLocaleString("en-IN")]
							})
						]
					}, band.id)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "Level 13A is not named separately in RBE 84/2017. The bands stop at “12 and 13” and “14 and above”. Confirm that level with your office before you use either rate."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Worked example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "A Level 7 employee is away from headquarters for 14 hours. That absence is over 12 hours, so the slab is 100%. After the 25% revision the rate is ₹1,000. The estimate for that one trip is ₹1,000. The same absence of exactly 12 hours would stay in the 70% slab: ₹700."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6",
				children: [
					"Official text:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-primary break-words",
						href: TA_PDF,
						children: "RBE No. 84/2017 (PDF)"
					}),
					". The later difference-of-arrears note is in Eastern Railway serial circular 04/2025, which quotes the Board letter of 27 January 2025:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-primary break-words",
						href: TA_REVISION_PDF,
						children: "serial circular (PDF)"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: FAQS$1 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/railway-ta-rules",
					label: "TA rules"
				},
				{
					to: "/railway-nda-calculator",
					label: "NDA calculator"
				},
				{
					to: "/pay-matrix",
					label: "Pay matrix"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Save the journeys and export a TA PDF",
				text: "The app keeps departure, arrival and slab records for the month, then exports a travelling allowance journal you can read before submission."
			})
		]
	}) });
}
//#endregion
export { Page as component };
