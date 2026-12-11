import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as FAQS$3 } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { c as Reviewed, i as FaqList, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eft-cover-summary-D_gQgp1Q.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "EFT cover summary" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "EFT return cover summary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "The cover summary is the page that sits in front of the excess-fare return. It shows the month’s case totals and amounts so the return, the summary and the money receipt can be checked as one set."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "What the app groups together"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "After a supported SN-30 PDF is uploaded, the monthly EFT screen separates the paperwork into Cover, Summary, Return and MR (money receipt). The summary can show category blocks that were on the statement, such as PWT, irregular, UBL, IRA/JVA, NP and GST. If a category was not on your PDF, do not expect the app to invent it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "A practical order of work"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "list-decimal space-y-2 pl-5 text-sm leading-6 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Upload the SN-30 PDF and wait until the extracted lines are on screen." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Compare the case count and the grand total with the PDF, not with memory." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Summary and read each category that applies to that month." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Return and MR and correct any line that does not match." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Export the PDFs. Keep the source PDF with the export." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Example of a check, not a result"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "A September summary might show 42 cases and a grand total that includes a small GST line. Those numbers are only right if they are the numbers on that month’s SN-30. The screenshot on the home page is a sample layout, not a figure you should copy into a return."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RailClaim return screens for Cover, Summary, Return and MR" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: FAQS$3 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/sn30-pdf-guide",
					label: "SN-30 PDF guide"
				},
				{
					to: "/railway-ta-calculator",
					label: "TA calculator"
				},
				{
					to: "/railway-nda-calculator",
					label: "NDA calculator"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Prepare the cover summary on your phone",
				text: "Upload the SN-30 PDF, review the totals, and export the cover, summary, return and money receipt when they match."
			})
		]
	}) });
}
//#endregion
export { Page as component };
