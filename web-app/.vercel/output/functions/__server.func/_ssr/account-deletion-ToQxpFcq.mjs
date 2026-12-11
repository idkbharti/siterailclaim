import { b as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as SUPPORT_EMAIL, o as DEVELOPER } from "./router-BTWqFUfa.mjs";
import { n as Shell } from "./chrome-DYCBXr0Z.mjs";
import { t as Crumbs } from "./blocks-BwWoRSSZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-deletion-ToQxpFcq.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto grid max-w-3xl gap-5 px-4 py-8 text-sm leading-6 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crumbs, { items: [{
				label: "Home",
				to: "/"
			}, { label: "Account deletion" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-semibold",
				children: "Account and data deletion"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-base text-muted",
				children: [
					"RailClaim, by ",
					DEVELOPER,
					", does not need a separate website login. Deletion depends on where the data is."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "On your phone"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "list-decimal space-y-2 pl-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Android Settings." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Go to Apps, then RailClaim." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Storage and tap Clear storage or Clear data." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Uninstalling the app also removes the records stored in the app on that device, including journey, duty and return entries kept there." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: "Copies you sent the developer"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"If you emailed a PDF, a screenshot or your contact details to support, send a message to",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "font-semibold text-primary",
					href: `mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20RailClaim%20data`,
					children: SUPPORT_EMAIL
				}),
				" ",
				"from the same address. Use the subject “Delete my RailClaim data” and say which email or name to look for. The developer will delete the personal information tied to that request, except where a copy has to be kept for a legal reason, and will reply."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"More on what the app handles is in the ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/privacy",
					className: "font-semibold text-primary",
					children: "privacy note"
				}),
				"."
			] })
		]
	}) });
}
//#endregion
export { Page as component };
