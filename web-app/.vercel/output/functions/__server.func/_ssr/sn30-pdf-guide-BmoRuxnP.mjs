import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as FAQS } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { c as Reviewed, i as FaqList, n as Disclaimer, o as IndependentNote, r as EndCta, s as Related, t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sn30-pdf-guide-BmoRuxnP.js
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	"Save the SN-30 as a PDF from the source you already use. RailClaim does not download it for you.",
	"Open Returns in the app and upload that PDF.",
	"Read every extracted line. If a case count or amount looks wrong, correct it before you export.",
	"Move on to the cover summary, return and money receipt only after the lines match the PDF you uploaded.",
	"Export the paperwork and check it with your office. Nothing is sent to the Railways by the app."
];
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "SN-30 PDF guide" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentNote, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "SN-30 PDF upload"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-8 text-muted",
				children: "An SN-30 PDF is the statement many staff already keep for excess-fare returns. RailClaim can read a supported file, show the entries it finds, and help you prepare the EFT paperwork from those lines."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/screenshots/05.jpg",
				alt: "RailClaim EFT summary built from return entries, with Cover, Summary, Return and MR tabs and a grand total.",
				width: 640,
				height: 1138,
				className: "w-full max-w-xs rounded-card border border-line"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "How to use the upload"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "grid gap-3",
				children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line bg-surface p-4 text-sm leading-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-primary",
						children: [index + 1, ". "]
					}), step]
				}, step))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "What to check before you export"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-2 pl-5 text-sm leading-6 text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The month and the number of cases match the PDF you uploaded." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Category totals, including GST where it appears, match the statement." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lines the app could not read are typed in. Do not leave a blank that the PDF actually filled." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "You still have the original PDF if someone asks where a figure came from." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "There is no Railway Board circular that defines this upload. SN-30 here means the statement file you bring to the app. The export is your paperwork, not an official acknowledgement."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviewed, { source: "RailClaim app behaviour for a supported SN-30 PDF, as described on the Play Store listing" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: FAQS }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Related, { links: [
				{
					to: "/eft-cover-summary",
					label: "EFT cover summary"
				},
				{
					to: "/railway-ta-calculator",
					label: "TA calculator"
				},
				{
					to: "/sources",
					label: "Sources"
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EndCta, {
				title: "Upload the PDF in the app",
				text: "Review the extracted return on your phone, then export the cover summary once the lines look right."
			})
		]
	}) });
}
//#endregion
export { Page as component };
