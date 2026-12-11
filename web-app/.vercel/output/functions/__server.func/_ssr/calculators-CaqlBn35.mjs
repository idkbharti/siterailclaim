import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as fieldClass, u as labelClass } from "./blocks-BwWoRSSZ.mjs";
import { a as estimateTa, c as inr, i as estimateNda, l as matrixCells, n as TA_BANDS, o as findBasicPay, r as estimateLeave, s as formatDuration, t as MATRIX_LEVELS, u as nightMinutesBetween } from "./calc-BIgmNx1s.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/calculators-CaqlBn35.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Stepper({ label, value, onChange, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-bg p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs leading-5 text-muted",
				children: hint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex size-11 items-center justify-center rounded-button border border-line bg-surface text-lg font-semibold",
						onClick: () => onChange(Math.max(0, value - 1)),
						"aria-label": `Fewer ${label}`,
						children: "−"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "h-11 w-full rounded-button border border-line bg-surface text-center text-base font-semibold tabular-nums",
						inputMode: "numeric",
						"aria-label": label,
						value,
						onChange: (event) => onChange(Math.max(0, Math.round(Number(event.target.value) || 0)))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex size-11 items-center justify-center rounded-button border border-line bg-surface text-lg font-semibold",
						onClick: () => onChange(value + 1),
						"aria-label": `More ${label}`,
						children: "+"
					})
				]
			})
		]
	});
}
function TaCalculator() {
	const [bandId, setBandId] = (0, import_react.useState)("l6");
	const [revised, setRevised] = (0, import_react.useState)(true);
	const [trips30, setTrips30] = (0, import_react.useState)(1);
	const [trips70, setTrips70] = (0, import_react.useState)(1);
	const [trips100, setTrips100] = (0, import_react.useState)(1);
	const band = TA_BANDS.find((item) => item.id === bandId) ?? TA_BANDS[1];
	const result = estimateTa({
		base: band.base,
		revised,
		trips30,
		trips70,
		trips100
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-4 rounded-card border border-line bg-surface p-4 sm:p-5",
		onSubmit: (event) => event.preventDefault(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: labelClass,
				children: ["Pay level", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: fieldClass,
					value: bandId,
					onChange: (event) => setBandId(event.target.value),
					children: TA_BANDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.id,
						children: item.label
					}, item.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-semibold",
					children: "Daily allowance rate"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-12 items-center gap-2 rounded-button border border-line px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "rate",
							checked: !revised,
							onChange: () => setRevised(false)
						}), "RBE 84/2017 rate"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-12 items-center gap-2 rounded-button border border-line px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "rate",
							checked: revised,
							onChange: () => setRevised(true)
						}), "After DA reached 50% (+25%)"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs leading-5 text-muted",
					children: "The +25% step applies from 1 January 2024, when DA reached 50%. Later DA increases do not add another 25% until DA reaches 100%."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, {
						label: "Up to 6 hours",
						hint: "30% of the daily rate",
						value: trips30,
						onChange: setTrips30
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, {
						label: "Over 6, up to 12 hours",
						hint: "70% of the daily rate",
						value: trips70,
						onChange: setTrips70
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, {
						label: "Over 12 hours",
						hint: "100% of the daily rate",
						value: trips100,
						onChange: setTrips100
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card bg-peach p-4",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "Estimated daily allowance"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-3xl font-semibold tabular-nums",
						children: inr(result.total)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm leading-6",
						children: [
							"Rate ",
							inr(result.rate),
							" × (",
							trips30,
							" × 30% + ",
							trips70,
							" × 70% + ",
							trips100,
							" × 100%)"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm tabular-nums text-ink/80",
						children: [
							inr(result.part30),
							" + ",
							inr(result.part70),
							" + ",
							inr(result.part100)
						]
					})
				]
			})
		]
	});
}
function NdaCalculator() {
	const [basic, setBasic] = (0, import_react.useState)(35400);
	const [daPercent, setDaPercent] = (0, import_react.useState)(55);
	const [mode, setMode] = (0, import_react.useState)("shift");
	const [start, setStart] = (0, import_react.useState)("22:00");
	const [end, setEnd] = (0, import_react.useState)("06:00");
	const [hours, setHours] = (0, import_react.useState)(8);
	const [applyCap, setApplyCap] = (0, import_react.useState)(true);
	const nightMinutes = (0, import_react.useMemo)(() => {
		if (mode === "hours") return Math.max(0, hours) * 60;
		return nightMinutesBetween(start, end);
	}, [
		mode,
		hours,
		start,
		end
	]);
	const result = nightMinutes === null ? null : estimateNda({
		basic,
		daPercent,
		nightMinutes,
		applyCap
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-4 rounded-card border border-line bg-surface p-4 sm:p-5",
		onSubmit: (event) => event.preventDefault(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: labelClass,
					children: ["Basic pay (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: basic,
						onChange: (event) => setBasic(Math.max(0, Number(event.target.value) || 0))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: labelClass,
					children: ["Dearness allowance %", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						value: daPercent,
						onChange: (event) => setDaPercent(Math.max(0, Number(event.target.value) || 0))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs leading-5 text-muted",
				children: [
					"55% was notified from 1 January 2025 (",
					"RBE No. 31/2025",
					"). Change this if a later order is in force. Use the DA on your pay slip when you have it."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "text-sm font-semibold",
				children: "Night time"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `h-11 rounded-button border text-sm font-semibold ${mode === "shift" ? "border-primary bg-peach" : "border-line"}`,
					onClick: () => setMode("shift"),
					children: "One shift"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `h-11 rounded-button border text-sm font-semibold ${mode === "hours" ? "border-primary bg-peach" : "border-line"}`,
					onClick: () => setMode("hours"),
					children: "Hours already counted"
				})]
			})] }),
			mode === "shift" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: labelClass,
						children: ["Duty starts", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							type: "time",
							value: start,
							onChange: (event) => setStart(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: labelClass,
						children: ["Duty ends", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							type: "time",
							value: end,
							onChange: (event) => setEnd(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-5 text-muted sm:col-span-2",
						children: "Only the overlap with 22:00–06:00 is counted. A shift longer than 24 hours is not accepted here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: labelClass,
				children: ["Night hours between 22:00 and 06:00", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					inputMode: "decimal",
					value: hours,
					onChange: (event) => setHours(Math.max(0, Number(event.target.value) || 0))
				})]
			}),
			basic > 43600 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 rounded-card border border-line p-3 text-sm leading-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "mt-1 size-4",
					type: "checkbox",
					checked: applyCap,
					onChange: (event) => setApplyCap(event.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Restrict the basic pay used in the hourly rate to ₹43,600. RBE 83/2020 set that ceiling, and a Railway Board letter of 6 November 2025 kept it for certain upgraded Level 8 posts. It does not, by itself, decide whether you are eligible." })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-card bg-peach p-4",
				"aria-live": "polite",
				children: result === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "Enter a duty that starts and ends within 24 hours."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "Estimated night duty allowance"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-3xl font-semibold tabular-nums",
						children: inr(result.amount)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-1 text-sm leading-6 tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Night time: ", formatDuration(nightMinutes ?? 0)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Weightage, 10 minutes per hour: ", formatDuration(result.weightMinutes)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Weighted time: ", formatDuration(result.weightedMinutes)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Hourly rate: (",
								inr(result.basicUsed),
								" + ",
								inr(result.da),
								") / 200 = ",
								inr(result.hourly)
							] }),
							result.capped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Basic pay used in the formula was capped at ₹43,600." }) : null
						]
					})
				] })
			})
		]
	});
}
function LeaveCalculator() {
	const [basic, setBasic] = (0, import_react.useState)(35400);
	const [daPercent, setDaPercent] = (0, import_react.useState)(55);
	const [days, setDays] = (0, import_react.useState)(10);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [occasion, setOccasion] = (0, import_react.useState)("service");
	const result = estimateLeave({
		basic,
		daPercent,
		days,
		running
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-4 rounded-card border border-line bg-surface p-4 sm:p-5",
		onSubmit: (event) => event.preventDefault(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: labelClass,
						children: ["Basic pay (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "numeric",
							value: basic,
							onChange: (event) => setBasic(Math.max(0, Number(event.target.value) || 0))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: labelClass,
						children: ["Dearness allowance %", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: daPercent,
							onChange: (event) => setDaPercent(Math.max(0, Number(event.target.value) || 0))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: labelClass,
						children: ["Days to encash", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "numeric",
							value: days,
							onChange: (event) => setDays(Math.max(0, Number(event.target.value) || 0))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: labelClass,
						children: ["Occasion", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: occasion,
							onChange: (event) => setOccasion(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "service",
								children: "While in service"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "retirement",
								children: "On retirement"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm leading-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "mt-1 size-4",
					type: "checkbox",
					checked: running,
					onChange: (event) => setRunning(event.target.checked)
				}), "Running staff: reckon basic pay at 130% before adding DA (RBE 10/2015, for encashment up to 10 days while in service)."]
			}),
			occasion === "service" && days > 10 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-primary",
				children: "In-service encashment is commonly limited to 10 days of LAP at a time (RBE 161/2008). The figure below is only the arithmetic for the days you entered."
			}) : null,
			occasion === "retirement" && days > 300 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-primary",
				children: "Retirement encashment of leave on average pay is often discussed up to 300 days. Your leave account decides the days that can actually be paid."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card bg-peach p-4",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "Estimated cash equivalent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-3xl font-semibold tabular-nums",
						children: inr(result.total)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm leading-6 tabular-nums",
						children: [
							"(",
							inr(result.reckonedPay),
							" + ",
							inr(result.da),
							") / 30 × ",
							days,
							" days = ",
							inr(result.perDay),
							" per day"
						]
					})
				]
			})
		]
	});
}
function PayMatrixTool() {
	const [levelId, setLevelId] = (0, import_react.useState)("6");
	const [query, setQuery] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(35400);
	const level = MATRIX_LEVELS.find((item) => item.id === levelId) ?? MATRIX_LEVELS[5];
	const cells = (0, import_react.useMemo)(() => matrixCells(level), [level]);
	const amount = Number(query.replace(/,/g, "").trim());
	const hits = Number.isFinite(amount) && query.trim() ? findBasicPay(amount) : [];
	const index = cells.indexOf(selected);
	const next = index >= 0 ? cells[index + 1] : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-4 rounded-card border border-line bg-surface p-4 sm:grid-cols-2 sm:p-5",
				onSubmit: (event) => event.preventDefault(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: labelClass,
					children: ["Pay level", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: fieldClass,
						value: levelId,
						onChange: (event) => {
							const nextLevel = MATRIX_LEVELS.find((item) => item.id === event.target.value) ?? level;
							setLevelId(nextLevel.id);
							setSelected(nextLevel.entry);
						},
						children: MATRIX_LEVELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: item.id,
							children: [
								item.label,
								" · entry ",
								inr(item.entry)
							]
						}, item.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: labelClass,
					children: ["Find a basic pay", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						placeholder: "For example 35400",
						value: query,
						onChange: (event) => setQuery(event.target.value)
					})]
				})]
			}),
			query.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-card border border-line bg-surface p-4 text-sm leading-6",
				children: hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"No exact cell matches ",
					query,
					". The matrix rounds each 3% step to the nearest ₹100, so a payslip figure should match a cell exactly."
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "font-semibold text-primary",
					onClick: () => {
						setLevelId(hit.level.id);
						setSelected(amount);
					},
					children: [
						hit.level.label,
						", cell ",
						hit.cell,
						hit.next ? ` · next cell ${inr(hit.next)}` : " · last cell in this table"
					]
				}) }, hit.level.id)) })
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatrixGrid, {
				level,
				cells,
				selected,
				onSelect: setSelected,
				next,
				index
			})
		]
	});
}
function MatrixGrid({ level, cells, selected, onSelect, next, index }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					level.label,
					" · old grade pay ",
					level.gradePay,
					" · entry pay ",
					inr(level.entry)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-6",
				"aria-live": "polite",
				children: index >= 0 ? `Cell ${index + 1}: ${inr(selected)}${next ? `. Next index is ${inr(next)}.` : ". This is the last cell shown."}` : "Tap a cell."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid w-max grid-cols-5 gap-2 sm:grid-cols-8",
					children: cells.map((pay, cellIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelect(pay),
						className: `h-11 rounded-button text-sm font-semibold tabular-nums ${pay === selected ? "bg-primary text-on-primary" : "bg-bg text-ink"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "sr-only",
							children: [
								"Cell ",
								cellIndex + 1,
								": "
							]
						}), pay.toLocaleString("en-IN")]
					}, pay))
				})
			})
		]
	});
}
//#endregion
export { TaCalculator as i, NdaCalculator as n, PayMatrixTool as r, LeaveCalculator as t };
