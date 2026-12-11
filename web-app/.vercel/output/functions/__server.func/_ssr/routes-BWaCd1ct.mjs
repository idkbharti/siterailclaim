import { b as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Moon, o as FileUp, r as TrainFront, s as CalendarDays } from "../_libs/lucide-react.mjs";
import { c as INDEPENDENT, f as PLAY_URL, h as SHOTS, y as FAQS$4 } from "./router-BTWqFUfa.mjs";
import { n as Shell, t as PlayButton } from "./chrome-DYCBXr0Z.mjs";
import { i as FaqList } from "./blocks-BwWoRSSZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BWaCd1ct.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold uppercase tracking-wide text-primary",
					children: "For railway staff"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-4xl font-semibold leading-tight sm:text-5xl",
					children: "Railway paperwork, organised."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-lg leading-8 text-muted",
					children: "Organise TA, NDA, EFT and monthly report paperwork, then export the records you need as PDFs."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-sm leading-6 text-muted",
					children: INDEPENDENT
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "relative mx-auto w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-6 bottom-0 top-8 rounded-card bg-peach",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/screenshots/01.jpg",
					alt: SHOTS[0].alt,
					width: 640,
					height: 1138,
					className: "relative mx-auto w-full max-w-72 rounded-card"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 pb-4 sm:px-6",
			"aria-labelledby": "how-heading",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "how-heading",
				className: "text-2xl font-semibold",
				children: "How it works"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-4 grid gap-3 md:grid-cols-3",
				children: [
					[
						"1",
						"Add the record",
						"Log a journey, a night shift, or upload a supported SN-30 PDF."
					],
					[
						"2",
						"Review the figures",
						"Check slabs, hours and extracted lines before anything is exported."
					],
					[
						"3",
						"Export the PDF",
						"Save the report and confirm it with your railway office."
					]
				].map(([step, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-primary",
							children: step
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-lg font-semibold",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-6 text-muted",
							children: text
						})
					]
				}, step))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "capabilities",
			className: "mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "What you can prepare"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm leading-6 text-muted",
					children: "Four paperwork jobs. Nothing here is filed with the Railways for you."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainFront, {
								className: "size-5",
								"aria-hidden": "true"
							}),
							title: "Travel Allowance (TA)",
							text: "Record departures, arrivals and journey details, then export a TA report PDF to check before you submit it.",
							to: "/railway-ta-calculator",
							link: "Open the TA calculator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
								className: "size-5",
								"aria-hidden": "true"
							}),
							title: "Night Duty (NDA)",
							text: "Record duty times, total the hours between 10 p.m. and 6 a.m., and export an NDA worksheet.",
							to: "/railway-nda-calculator",
							link: "Open the NDA calculator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, {
								className: "size-5",
								"aria-hidden": "true"
							}),
							title: "SN-30 upload and EFT cover summary",
							text: "Upload a supported SN-30 PDF, review the extracted return entries, and prepare the EFT return and cover summary together.",
							to: "/sn30-pdf-guide",
							link: "Read the SN-30 guide"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
								className: "size-5",
								"aria-hidden": "true"
							}),
							title: "Monthly reports",
							text: "Keep the month’s TA, NDA and return records together and export the PDFs you need.",
							to: "/eft-cover-summary",
							link: "See the EFT cover summary"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "calculators",
			className: "mx-auto max-w-6xl scroll-mt-24 px-4 pb-10 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Calculators"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm leading-6 text-muted",
					children: "Estimates for preparing papers. Each one shows the order it follows and the date it was last reviewed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalcCard, {
							to: "/railway-ta-calculator",
							title: "TA calculator",
							text: "Daily allowance from pay level and hours away from headquarters."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalcCard, {
							to: "/railway-nda-calculator",
							title: "NDA calculator",
							text: "Hourly rate from basic pay and DA, with the 10-minute night weightage."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalcCard, {
							to: "/pay-matrix",
							title: "Pay matrix",
							text: "7th CPC cells from Level 1 upward, so you can match a basic pay."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalcCard, {
							to: "/leave-encashment",
							title: "Leave encashment",
							text: "Cash equivalent from basic pay, DA and the days you enter."
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 pb-10 sm:px-6",
			"aria-labelledby": "shots-heading",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "shots-heading",
					className: "text-2xl font-semibold",
					children: "From the Android app"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: PLAY_URL,
					className: "text-sm font-semibold text-primary",
					children: "Download on Google Play"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex gap-4 overflow-x-auto pb-2",
				children: SHOTS.map((shot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "w-56 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: shot.src,
						alt: shot.alt,
						width: 640,
						height: 1138,
						loading: "lazy",
						className: "w-full rounded-card border border-line bg-surface"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 text-sm text-muted",
						children: shot.caption
					})]
				}, shot.src))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 pb-12 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Questions staff ask"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items: FAQS$4 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-card bg-peach px-5 py-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-semibold",
							children: "Keep the month’s papers in one place"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xl text-sm leading-6",
							children: "RailClaim is on Google Play for Android. The calculators on this site use the same published orders, and the app is where you save the records and export PDFs."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, {})
						})
					]
				})
			]
		})
	] });
}
function Feature({ icon, title, text, to, link }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-10 items-center justify-center rounded-button bg-peach text-primary",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 text-lg font-semibold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm leading-6 text-muted",
				children: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to,
				className: "mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary",
				children: link
			})
		]
	});
}
function CalcCard({ to, title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "rounded-card border border-line bg-surface p-4 hover:border-primary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-lg font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm leading-6 text-muted",
			children: text
		})]
	});
}
//#endregion
export { Home as component };
