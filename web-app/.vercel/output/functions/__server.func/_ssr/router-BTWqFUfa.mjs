import { W as redirect, _ as createFileRoute, b as require_jsx_runtime, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, q as notFound, v as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getRequest } from "./ssr.mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BTWqFUfa.js
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
var styles_default = "/assets/styles-CwkFjgEI.css";
var readOrigin = () => new URL(getRequest().url).origin;
var Route$16 = createRootRoute({
	loader: () => ({ origin: readOrigin() }),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "RailClaim" },
			{
				name: "theme-color",
				content: "#A04100"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootComponent
});
function RootComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
var FAQS$4 = [
	{
		q: "What is RailClaim?",
		a: "RailClaim is an independent Android paperwork app for railway staff. It helps you organise TA, NDA, EFT and monthly report entries, then export PDFs."
	},
	{
		q: "Is RailClaim an official railway app?",
		a: "No. RailClaim is not affiliated with Indian Railways, IRCTC or any government entity. It does not submit paperwork to the Railways."
	},
	{
		q: "Can I make a railway TA or NDA PDF?",
		a: "Yes. You enter the journey or night-duty records yourself and export the report formats the app provides. Check the PDF before you submit it."
	},
	{
		q: "Does the app calculate distance for me?",
		a: "No. If a journey needs a distance, you type it. RailClaim does not look up kilometres or fill the form without your entries."
	},
	{
		q: "Does RailClaim replace railway approval?",
		a: "No. Your railway office remains the authority for eligibility, rates and whether a report can be passed."
	}
];
var PLAY_URL = "https://play.google.com/store/apps/details?id=com.railclaim.app";
var SUPPORT_EMAIL = "mdevkrb@gmail.com";
var REVIEWED_ISO = "2026-12-11";
var REVIEWED_LABEL = "11 December 2026";
var DEVELOPER = "DEEPAK KUMAR";
var DISCLAIMER = "This is an estimate for paperwork preparation, not official railway approval or payment calculation. Rates and eligibility may change. Confirm with your railway office before submission.";
var INDEPENDENT = "Independent app for railway staff. Not affiliated with Indian Railways, IRCTC or any government entity.";
var TA_PDF = "https://rb.indianrailways.gov.in/uploads/directorate/finance/downloads/FE-I/RBE_84_2017.pdf";
var NDA_PDF = "https://rb.indianrailways.gov.in/uploads/directorate/establishment/E%28P%26A%29/2018/RBE_36_2018.pdf";
var TA_REVISION_PDF = "https://er.indianrailways.gov.in/er-view/HQ/Head%20Quarter/1739433181183-SC_04_2025.pdf";
var PAY_MATRIX_PDF = "https://cdnbbsr.s3waas.gov.in/s3kv0440bde5d8abea38b16869cee3f89c/uploads/2025/01/2025021056.pdf";
var NAV = [
	{
		label: "Features",
		to: "/",
		hash: "capabilities"
	},
	{
		label: "Calculators",
		to: "/",
		hash: "calculators"
	},
	{
		label: "Sources",
		to: "/sources"
	},
	{
		label: "Privacy",
		to: "/privacy"
	},
	{
		label: "Terms",
		to: "/terms"
	}
];
var SITEMAP = [
	{
		path: "/",
		priority: "1.0"
	},
	{
		path: "/railway-ta-calculator",
		priority: "0.9"
	},
	{
		path: "/railway-nda-calculator",
		priority: "0.9"
	},
	{
		path: "/railway-ta-rules",
		priority: "0.8"
	},
	{
		path: "/railway-nda-rules",
		priority: "0.8"
	},
	{
		path: "/sn30-pdf-guide",
		priority: "0.8"
	},
	{
		path: "/eft-cover-summary",
		priority: "0.8"
	},
	{
		path: "/pay-matrix",
		priority: "0.7"
	},
	{
		path: "/leave-encashment",
		priority: "0.7"
	},
	{
		path: "/sources",
		priority: "0.6"
	},
	{
		path: "/privacy",
		priority: "0.4"
	},
	{
		path: "/terms",
		priority: "0.4"
	},
	{
		path: "/account-deletion",
		priority: "0.3"
	}
];
var SHOTS = [
	{
		src: "/screenshots/01.jpg",
		alt: "RailClaim monthly report for October 2026 showing an estimated TA of 2000 rupees, with one 100 percent trip, one 70 percent trip and one 30 percent trip.",
		caption: "Monthly TA report"
	},
	{
		src: "/screenshots/02.jpg",
		alt: "RailClaim travel allowance screen listing a SUR to BJP to SUR journey with a total TA of 2000 rupees.",
		caption: "Journey log"
	},
	{
		src: "/screenshots/07.jpg",
		alt: "RailClaim journey form with departure time, train number, optional distance and station fields that are filled in by hand.",
		caption: "Trip details you enter"
	},
	{
		src: "/screenshots/04.jpg",
		alt: "RailClaim night duty screen with two shifts from 22:00 to 06:00, each showing 8 hours.",
		caption: "Night duty hours"
	},
	{
		src: "/screenshots/05.jpg",
		alt: "RailClaim EFT summary for September showing a grand total of 24150 rupees across 42 cases, with Cover, Summary, Return and MR tabs.",
		caption: "EFT cover summary"
	},
	{
		src: "/screenshots/03.jpg",
		alt: "RailClaim preview of a travelling allowance journal PDF, with a download button and a reminder to check entries with the railway office.",
		caption: "TA PDF preview"
	}
];
function jsonLdScript(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
function originFrom(matches) {
	for (const match of matches) {
		const data = match.loaderData;
		if (data && typeof data === "object" && data !== null && "origin" in data) {
			const origin = data.origin;
			if (typeof origin === "string") return origin;
		}
	}
	return "";
}
function absoluteUrl(origin, path) {
	if (!origin) return path;
	return origin.replace(/\/$/, "") + path;
}
function pageHead(opts) {
	const url = absoluteUrl(opts.origin, opts.path);
	return {
		meta: [
			{ title: opts.title },
			{
				name: "description",
				content: opts.description
			},
			{
				name: "robots",
				content: "index, follow"
			}
		],
		links: [{
			rel: "canonical",
			href: url
		}],
		scripts: (opts.jsonLd ?? []).map((entry) => ({
			type: "application/ld+json",
			children: jsonLdScript(entry)
		}))
	};
}
function faqSchema(items) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.a
			}
		}))
	};
}
function breadcrumbSchema(origin, crumbs) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: crumbs.map((crumb, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: crumb.name,
			item: absoluteUrl(origin, crumb.path)
		}))
	};
}
var $$splitComponentImporter$12 = () => import("./routes-BWaCd1ct.mjs");
var Route$15 = createFileRoute("/")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Railway paperwork, organised | RailClaim",
			description: "Organise railway TA, NDA, EFT and monthly report paperwork, then export PDFs. Independent app for railway staff, with TA and NDA calculators.",
			path: "/",
			origin,
			jsonLd: [
				{
					"@context": "https://schema.org",
					"@type": "SoftwareApplication",
					name: "RailClaim",
					applicationCategory: "BusinessApplication",
					operatingSystem: "Android",
					description: "Independent paperwork app for railway staff. Organise TA, NDA, EFT and monthly report records and export PDFs.",
					downloadUrl: PLAY_URL,
					installUrl: PLAY_URL,
					author: {
						"@type": "Person",
						name: "DEEPAK KUMAR"
					}
				},
				faqSchema(FAQS$4),
				breadcrumbSchema(origin, [{
					name: "Home",
					path: "/"
				}])
			]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitNotFoundComponentImporter = () => import("../_-Co3kP6dE.mjs");
var Route$14 = createFileRoute("/$")({
	beforeLoad: ({ location }) => {
		const path = location.pathname;
		if (path.endsWith(".html")) {
			const next = path.slice(0, -5) || "/";
			throw redirect({
				href: next,
				statusCode: 301
			});
		}
		throw notFound();
	},
	head: () => ({ meta: [{ title: "Page not found | RailClaim" }, {
		name: "robots",
		content: "noindex"
	}] }),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var $$splitComponentImporter$11 = () => import("./account-deletion-ToQxpFcq.mjs");
var Route$13 = createFileRoute("/account-deletion")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Delete Your RailClaim Data | RailClaim",
			description: "How to delete RailClaim records from your phone, and how to email the developer if you want a copy you sent them removed.",
			path: "/account-deletion",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Account deletion",
				path: "/account-deletion"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var FAQS$3 = [
	{
		q: "What is an EFT return cover summary?",
		a: "It is the front sheet for the month’s excess-fare return: the case totals and amounts you want a reader to see before the line-by-line return and the money receipt."
	},
	{
		q: "Where do the figures come from?",
		a: "From the SN-30 PDF you upload and from any corrections you type. RailClaim does not pull figures from a railway server."
	},
	{
		q: "Which totals should I read before exporting?",
		a: "The grand total, the case count, GST if it is on the statement, and each category you actually had that month, such as PWT, irregular, UBL or IRA/JVA. An empty category on the statement should stay empty."
	}
];
var $$splitComponentImporter$10 = () => import("./eft-cover-summary-D_gQgp1Q.mjs");
var Route$12 = createFileRoute("/eft-cover-summary")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "EFT Return Cover Summary — How to Prepare It | RailClaim",
			description: "How railway staff can prepare an EFT return cover summary in RailClaim from a reviewed SN-30 PDF, including summary, return and money receipt PDFs.",
			path: "/eft-cover-summary",
			origin,
			jsonLd: [faqSchema(FAQS$3), breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "EFT cover summary",
				path: "/eft-cover-summary"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./leave-encashment-P4ZjB-s_.mjs");
var Route$11 = createFileRoute("/leave-encashment")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Railway Leave Encashment Calculator | RailClaim",
			description: "Estimate railway leave encashment from basic pay, dearness allowance and days. Includes the 30% pay element used for running staff in RBE 10/2015.",
			path: "/leave-encashment",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Leave encashment",
				path: "/leave-encashment"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./pay-matrix-DU_RkJNC.mjs");
var Route$10 = createFileRoute("/pay-matrix")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "7th CPC Railway Pay Matrix — Find Your Cell | RailClaim",
			description: "Look up 7th CPC pay matrix cells for railway staff, from the published entry pay, with each 3% index rounded to the nearest ₹100.",
			path: "/pay-matrix",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Pay matrix",
				path: "/pay-matrix"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./privacy-Y5VZm9Wc.mjs");
var Route$9 = createFileRoute("/privacy")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Privacy Policy | RailClaim",
			description: "How the RailClaim paperwork app handles records on your phone, what the Play data-safety listing says, and how to ask for deletion.",
			path: "/privacy",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Privacy",
				path: "/privacy"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var FAQS$2 = [
	{
		q: "What is the railway night duty allowance formula?",
		a: "RBE 36/2018 sets the hourly rate at (basic pay + dearness allowance) / 200. A weightage of 10 minutes is added for every hour worked between 22:00 and 06:00."
	},
	{
		q: "Which hours count as night duty?",
		a: "Hours actually worked from 22:00 to 06:00. Time outside that window is not counted in this estimate."
	},
	{
		q: "Does a basic pay above ₹43,600 stop NDA?",
		a: "RBE 83/2020 introduced a basic-pay ceiling of ₹43,600 for entitlement, and a Board letter of 6 November 2025 kept that figure as the maximum basic pay in the hourly rate for certain upgraded supervisors. Eligibility still depends on your category and a supervisor’s certificate. This page does not decide it."
	}
];
var $$splitComponentImporter$6 = () => import("./railway-nda-calculator-CsElqWgb.mjs");
var Route$8 = createFileRoute("/railway-nda-calculator")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Railway NDA Calculator — Night Duty Allowance | RailClaim",
			description: "Estimate railway night duty allowance from basic pay, DA and hours between 10 p.m. and 6 a.m. Formula from RBE 36/2018, with the 10-minute weightage.",
			path: "/railway-nda-calculator",
			origin,
			jsonLd: [faqSchema(FAQS$2), breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Railway NDA calculator",
				path: "/railway-nda-calculator"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./railway-nda-rules-k-VP-O1l.mjs");
var Route$7 = createFileRoute("/railway-nda-rules")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Railway NDA Rules — Night Duty Allowance (RBE 36/2018) | RailClaim",
			description: "Plain-language railway NDA rules: the (basic pay + DA) / 200 hourly rate, 22:00 to 06:00, the 10-minute weightage, and the ₹43,600 ceiling.",
			path: "/railway-nda-rules",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Railway NDA rules",
				path: "/railway-nda-rules"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var FAQS$1 = [
	{
		q: "How is railway daily allowance calculated?",
		a: "RBE 84/2017 sets a daily rate by pay level. Absence up to 6 hours is 30% of that rate, absence over 6 hours and up to 12 hours is 70%, and absence over 12 hours is 100%."
	},
	{
		q: "Why are some TA rates 25% higher?",
		a: "The 2017 order said the rates would rise by 25% whenever dearness allowance rose by 50%. DA reached 50% from 1 January 2024, and Railway Board later confirmed the revised TA/DA rates apply from that date."
	},
	{
		q: "Is this the amount my bill unit will pay?",
		a: "No. It is an estimate for preparing paperwork. Hotel claims, local mileage rates and eligibility are outside this calculator."
	}
];
var $$splitComponentImporter$4 = () => import("./railway-ta-calculator-BlqPXzio.mjs");
var Route$6 = createFileRoute("/railway-ta-calculator")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Railway TA Calculator — Daily Allowance Estimate | RailClaim",
			description: "Estimate railway daily allowance by pay level and hours away from headquarters. Based on RBE 84/2017, with the 25% revision after DA reached 50%.",
			path: "/railway-ta-calculator",
			origin,
			jsonLd: [faqSchema(FAQS$1), breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Railway TA calculator",
				path: "/railway-ta-calculator"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./railway-ta-rules-DV_wIqHw.mjs");
var Route$5 = createFileRoute("/railway-ta-rules")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Railway TA Rules — Daily Allowance Rates (RBE 84/2017) | RailClaim",
			description: "Plain-language railway TA rules for daily allowance: pay-level rates, 6-hour and 12-hour slabs, and the 25% revision after DA reached 50%.",
			path: "/railway-ta-rules",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Railway TA rules",
				path: "/railway-ta-rules"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var Route$4 = createFileRoute("/robots.txt")({ server: { handlers: { GET: async () => {
	const body = `User-agent: *
Allow: /

Sitemap: ${new URL(getRequest().url).origin}/sitemap.xml
`;
	return new Response(body, { headers: {
		"content-type": "text/plain; charset=utf-8",
		"cache-control": "public, max-age=3600"
	} });
} } } });
var Route$3 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const origin = new URL(getRequest().url).origin;
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP.map((page) => `  <url>
    <loc>${origin}${page.path}</loc>
    <lastmod>${REVIEWED_ISO}</lastmod>
    <priority>${page.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
	return new Response(body, { headers: {
		"content-type": "application/xml; charset=utf-8",
		"cache-control": "public, max-age=3600"
	} });
} } } });
var FAQS = [
	{
		q: "What is an SN-30 PDF in RailClaim?",
		a: "It is the PDF statement you already have for excess-fare and related returns. RailClaim can read a supported SN-30 PDF and list the EFT entries it finds so you can prepare the return and cover summary."
	},
	{
		q: "Does the upload fill the return without checking?",
		a: "No. You review every extracted line. A different PDF layout may not extract cleanly, and you correct figures before you export."
	},
	{
		q: "Does RailClaim fetch the SN-30 from a railway system?",
		a: "No. You save the PDF yourself and upload that file. The app does not sign in to a railway portal and it does not submit the return."
	}
];
var $$splitComponentImporter$2 = () => import("./sn30-pdf-guide-BmoRuxnP.mjs");
var Route$2 = createFileRoute("/sn30-pdf-guide")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "SN-30 PDF Upload Guide for EFT Returns | RailClaim",
			description: "How to upload a supported SN-30 PDF in RailClaim, review the extracted EFT entries, and prepare the return without skipping a manual check.",
			path: "/sn30-pdf-guide",
			origin,
			jsonLd: [faqSchema(FAQS), breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "SN-30 PDF guide",
				path: "/sn30-pdf-guide"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./sources-CZkGsEET.mjs");
var Route$1 = createFileRoute("/sources")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Sources for Railway TA, NDA and Pay Figures | RailClaim",
			description: "Circular numbers and links behind the RailClaim calculators: RBE 84/2017 for TA, RBE 36/2018 for NDA, and the 7th CPC pay matrix.",
			path: "/sources",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Sources",
				path: "/sources"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./terms-BDPdNRSz.mjs");
var Route = createFileRoute("/terms")({
	head: ({ matches }) => {
		const origin = originFrom(matches);
		return pageHead({
			title: "Terms of Use | RailClaim",
			description: "Terms for the RailClaim app and website. Estimates and PDFs are for your paperwork. They are not railway approval.",
			path: "/terms",
			origin,
			jsonLd: [breadcrumbSchema(origin, [{
				name: "Home",
				path: "/"
			}, {
				name: "Terms",
				path: "/terms"
			}])]
		});
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$15.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$16
	}),
	SplatRoute: Route$14.update({
		id: "/$",
		path: "/$",
		getParentRoute: () => Route$16
	}),
	AccountDeletionRoute: Route$13.update({
		id: "/account-deletion",
		path: "/account-deletion",
		getParentRoute: () => Route$16
	}),
	EftCoverSummaryRoute: Route$12.update({
		id: "/eft-cover-summary",
		path: "/eft-cover-summary",
		getParentRoute: () => Route$16
	}),
	LeaveEncashmentRoute: Route$11.update({
		id: "/leave-encashment",
		path: "/leave-encashment",
		getParentRoute: () => Route$16
	}),
	PayMatrixRoute: Route$10.update({
		id: "/pay-matrix",
		path: "/pay-matrix",
		getParentRoute: () => Route$16
	}),
	PrivacyRoute: Route$9.update({
		id: "/privacy",
		path: "/privacy",
		getParentRoute: () => Route$16
	}),
	RailwayNdaCalculatorRoute: Route$8.update({
		id: "/railway-nda-calculator",
		path: "/railway-nda-calculator",
		getParentRoute: () => Route$16
	}),
	RailwayNdaRulesRoute: Route$7.update({
		id: "/railway-nda-rules",
		path: "/railway-nda-rules",
		getParentRoute: () => Route$16
	}),
	RailwayTaCalculatorRoute: Route$6.update({
		id: "/railway-ta-calculator",
		path: "/railway-ta-calculator",
		getParentRoute: () => Route$16
	}),
	RailwayTaRulesRoute: Route$5.update({
		id: "/railway-ta-rules",
		path: "/railway-ta-rules",
		getParentRoute: () => Route$16
	}),
	RobotsDottxtRoute: Route$4.update({
		id: "/robots.txt",
		path: "/robots.txt",
		getParentRoute: () => Route$16
	}),
	SitemapDotxmlRoute: Route$3.update({
		id: "/sitemap.xml",
		path: "/sitemap.xml",
		getParentRoute: () => Route$16
	}),
	Sn30PdfGuideRoute: Route$2.update({
		id: "/sn30-pdf-guide",
		path: "/sn30-pdf-guide",
		getParentRoute: () => Route$16
	}),
	SourcesRoute: Route$1.update({
		id: "/sources",
		path: "/sources",
		getParentRoute: () => Route$16
	}),
	TermsRoute: Route.update({
		id: "/terms",
		path: "/terms",
		getParentRoute: () => Route$16
	})
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		scrollRestoration: true
	});
}
//#endregion
export { TA_PDF as _, FAQS$3 as a, INDEPENDENT as c, PAY_MATRIX_PDF as d, PLAY_URL as f, SUPPORT_EMAIL as g, SHOTS as h, FAQS$2 as i, NAV as l, REVIEWED_LABEL as m, FAQS as n, DEVELOPER as o, REVIEWED_ISO as p, FAQS$1 as r, DISCLAIMER as s, router_exports as t, NDA_PDF as u, TA_REVISION_PDF as v, FAQS$4 as y };
