import { b as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as REVIEWED_LABEL, p as REVIEWED_ISO, s as DISCLAIMER } from "./router-BTWqFUfa.mjs";
import { t as PlayButton } from "./chrome-DYCBXr0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blocks-BwWoRSSZ.js
var import_jsx_runtime = require_jsx_runtime();
function Crumbs({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Breadcrumb",
		className: "text-sm text-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "flex flex-wrap items-center gap-1",
			children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-1",
				children: [index > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					children: "/"
				}) : null, item.to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					className: "font-semibold text-primary",
					children: item.label
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
			}, item.label))
		})
	});
}
function IndependentNote() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-card bg-peach px-4 py-3 text-sm leading-6 text-ink",
		children: "Independent explanation for railway staff. This is not a Railway Board, IRCTC or government website."
	});
}
function Disclaimer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-card border border-line bg-bg px-4 py-3 text-sm leading-6 text-muted",
		children: DISCLAIMER
	});
}
function Reviewed({ source }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-muted",
		children: [
			"Source checked: ",
			source,
			". Last reviewed ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
				dateTime: REVIEWED_ISO,
				children: REVIEWED_LABEL
			}),
			"."
		]
	});
}
function Formula({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "overflow-x-auto rounded-card bg-ink px-4 py-3 font-mono text-sm leading-6 text-on-primary tabular-nums",
		children
	});
}
function FaqList({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "divide-y divide-line rounded-card border border-line bg-surface",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "group px-4 py-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "cursor-pointer list-none py-3 font-semibold",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-start justify-between gap-4",
					children: [item.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 text-primary",
						"aria-hidden": "true",
						children: "+"
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pb-4 text-sm leading-6 text-muted",
				children: item.a
			})]
		}, item.q))
	});
}
function EndCta({ title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card bg-peach px-5 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-sm leading-6",
				children: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, {})
			})
		]
	});
}
function Related({ links }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm leading-6 text-muted",
		children: [
			"Related:",
			" ",
			links.map((link, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [index > 0 ? " · " : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: link.to,
				className: "font-semibold text-primary",
				children: link.label
			})] }, link.to))
		]
	});
}
var fieldClass = "mt-1 h-12 w-full rounded-button border border-line bg-surface px-3 text-base text-ink outline-none";
var labelClass = "block text-sm font-semibold";
//#endregion
export { Formula as a, Reviewed as c, FaqList as i, fieldClass as l, Disclaimer as n, IndependentNote as o, EndCta as r, Related as s, Crumbs as t, labelClass as u };
