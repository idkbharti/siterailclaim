import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as TA_PDF, v as TA_REVISION_PDF } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { a as Formula, c as Reviewed, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
import { d as taDailyRate, n as TA_BANDS } from "./calc-BIgmNx1s.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/railway-ta-rules-DV_wIqHw.js
var import_jsx_runtime = require_jsx_runtime();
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
				{ label: "TA rules" }
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Railway TA rules"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "Daily allowance is the part of travelling allowance that depends on how long you are away from headquarters, and on your pay level. This page covers that rate only."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "The rate in RBE 84/2017"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "Railway Board letter No. F(E)I/2017/AL-28/40, dated 8 August 2017, revised daily allowance on tour from 1 July 2017. “Pay” for this purpose is basic pay in the pay matrix. It does not include NPA or special pay. The order also says the rates go up by 25% every time dearness allowance goes up by 50%."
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
								children: "7th CPC level"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2 font-semibold",
								children: "From 01.07.2017"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2 font-semibold",
								children: "From 01.01.2024"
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "How long you were away"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-2 pl-5 text-sm leading-6 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Absence that does not exceed 6 hours: 30% of the daily rate." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Absence that does not exceed 12 hours: 70% of the daily rate." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Absence that exceeds 12 hours: 100% of the daily rate." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Formula"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Formula, { children: "Amount for a trip = daily rate for your level × 30%, 70% or 100%" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "Level 6, away for 10 hours, after the 25% revision. The rate is ₹1,000. Ten hours is more than 6 and not more than 12, so the slab is 70%. The estimate is ₹700. A second trip the same month, away for 16 hours, is a full ₹1,000. The two trips together are ₹1,700."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "What this page does not decide"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-2 pl-5 text-sm leading-6 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Whether the tour itself was admissible." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Road mileage. Where a state has prescribed a rate, that rate is used. The fallback of ₹24 or ₹12 per km is a different order, and it is not calculated here." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Daily allowance for the forced halt, training, or transfer grant." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The passing of the TA journal. That stays with your bill unit." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-primary",
						href: TA_PDF,
						children: "Read RBE No. 84/2017 (PDF)"
					}),
					". The 25% revision from 1 January 2024 is recorded in the Board correspondence quoted by",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-primary break-words",
						href: TA_REVISION_PDF,
						children: "Eastern Railway serial circular 04/2025"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RBE No. 84/2017" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/railway-ta-calculator",
					label: "Use the TA calculator"
				},
				{
					to: "/railway-nda-rules",
					label: "NDA rules"
				},
				{
					to: "/sources",
					label: "All sources"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Turn the trips into a TA PDF",
				text: "RailClaim stores each journey’s times and slab so the monthly TA report is ready to export and check."
			})
		]
	}) });
}
//#endregion
export { Page as component };
