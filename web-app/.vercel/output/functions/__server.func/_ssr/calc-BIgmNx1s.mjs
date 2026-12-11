//#region node_modules/.nitro/vite/services/ssr/assets/calc-BIgmNx1s.js
/** Paperwork estimates from published Railway Board orders. Not a payment authority. */
var NDA_BASIC_CAP = 43600;
var TA_UPLIFT = 1.25;
var TA_BANDS = [
	{
		id: "l1",
		label: "Level 5 and below",
		base: 500
	},
	{
		id: "l6",
		label: "Level 6 to 8",
		base: 800
	},
	{
		id: "l9",
		label: "Level 9 to 11",
		base: 900
	},
	{
		id: "l12",
		label: "Level 12 and 13",
		base: 1e3
	},
	{
		id: "l14",
		label: "Level 14 and above",
		base: 1200
	}
];
function taDailyRate(base, revised) {
	return revised ? base * TA_UPLIFT : base;
}
function estimateTa(input) {
	const rate = taDailyRate(input.base, input.revised);
	const part30 = rate * .3 * input.trips30;
	const part70 = rate * .7 * input.trips70;
	const part100 = rate * input.trips100;
	return {
		rate,
		part30,
		part70,
		part100,
		total: part30 + part70 + part100
	};
}
function nightMinutesBetween(start, end) {
	const startMin = toMinutes(start);
	let endMin = toMinutes(end);
	if (startMin === null || endMin === null) return null;
	if (endMin === startMin) return 0;
	if (endMin < startMin) endMin += 1440;
	if (endMin - startMin > 1440) return null;
	const windows = [
		[0, 360],
		[1320, 1440],
		[1440, 1800]
	];
	let total = 0;
	for (const [from, to] of windows) {
		const left = Math.max(startMin, from);
		const right = Math.min(endMin, to);
		if (right > left) total += right - left;
	}
	return total;
}
function toMinutes(value) {
	const match = /^(\d{1,2}):(\d{2})$/.exec(value);
	if (!match) return null;
	const hours = Number(match[1]);
	const minutes = Number(match[2]);
	if (hours > 23 || minutes > 59) return null;
	return hours * 60 + minutes;
}
function estimateNda(input) {
	const capped = input.applyCap && input.basic > 43600;
	const basicUsed = capped ? NDA_BASIC_CAP : input.basic;
	const da = Math.round(basicUsed * input.daPercent / 100);
	const hourly = (basicUsed + da) / 200;
	const weightMinutes = input.nightMinutes * (10 / 60);
	const weightedMinutes = input.nightMinutes + weightMinutes;
	return {
		capped,
		basicUsed,
		da,
		hourly,
		weightMinutes,
		weightedMinutes,
		amount: hourly * (weightedMinutes / 60)
	};
}
function formatDuration(minutes) {
	const sign = minutes < 0 ? "-" : "";
	const whole = Math.round(Math.abs(minutes));
	const hours = Math.floor(whole / 60);
	const mins = whole % 60;
	return `${sign}${hours}h ${String(mins).padStart(2, "0")}m`;
}
function inr(value) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
		maximumFractionDigits: 2
	}).format(value);
}
var MATRIX_LEVELS = [
	{
		id: "1",
		label: "Level 1",
		entry: 18e3,
		gradePay: "1,800",
		cells: 40
	},
	{
		id: "2",
		label: "Level 2",
		entry: 19900,
		gradePay: "1,900",
		cells: 40
	},
	{
		id: "3",
		label: "Level 3",
		entry: 21700,
		gradePay: "2,000",
		cells: 40
	},
	{
		id: "4",
		label: "Level 4",
		entry: 25500,
		gradePay: "2,400",
		cells: 40
	},
	{
		id: "5",
		label: "Level 5",
		entry: 29200,
		gradePay: "2,800",
		cells: 40
	},
	{
		id: "6",
		label: "Level 6",
		entry: 35400,
		gradePay: "4,200",
		cells: 40
	},
	{
		id: "7",
		label: "Level 7",
		entry: 44900,
		gradePay: "4,600",
		cells: 40
	},
	{
		id: "8",
		label: "Level 8",
		entry: 47600,
		gradePay: "4,800",
		cells: 40
	},
	{
		id: "9",
		label: "Level 9",
		entry: 53100,
		gradePay: "5,400",
		cells: 40
	},
	{
		id: "10",
		label: "Level 10",
		entry: 56100,
		gradePay: "5,400",
		cells: 40
	},
	{
		id: "11",
		label: "Level 11",
		entry: 67700,
		gradePay: "6,600",
		cells: 40
	},
	{
		id: "12",
		label: "Level 12",
		entry: 78800,
		gradePay: "7,600",
		cells: 40
	},
	{
		id: "13",
		label: "Level 13",
		entry: 118500,
		gradePay: "8,700",
		cells: 40
	},
	{
		id: "13A",
		label: "Level 13A",
		entry: 131100,
		gradePay: "8,900",
		cells: 40
	},
	{
		id: "14",
		label: "Level 14",
		entry: 144200,
		gradePay: "10,000",
		cells: 40
	},
	{
		id: "15",
		label: "Level 15",
		entry: 182200,
		gradePay: "HAG",
		cells: 40
	},
	{
		id: "16",
		label: "Level 16",
		entry: 205400,
		gradePay: "HAG+",
		cells: 40
	},
	{
		id: "17",
		label: "Level 17",
		entry: 225e3,
		gradePay: "—",
		cells: 1
	},
	{
		id: "18",
		label: "Level 18",
		entry: 25e4,
		gradePay: "—",
		cells: 1
	}
];
function matrixCells(level) {
	const cells = [level.entry];
	let pay = level.entry;
	for (let index = 1; index < level.cells; index += 1) {
		pay = Math.round(pay * 1.03 / 100) * 100;
		cells.push(pay);
	}
	return cells;
}
function findBasicPay(amount) {
	if (!Number.isFinite(amount) || amount <= 0) return [];
	const hits = [];
	for (const level of MATRIX_LEVELS) {
		const cells = matrixCells(level);
		const index = cells.indexOf(amount);
		if (index >= 0) hits.push({
			level,
			cell: index + 1,
			next: cells[index + 1]
		});
	}
	return hits;
}
function estimateLeave(input) {
	const reckonedPay = input.running ? input.basic * 1.3 : input.basic;
	const da = Math.round(reckonedPay * input.daPercent / 100);
	const perDay = (reckonedPay + da) / 30;
	return {
		reckonedPay,
		da,
		perDay,
		total: perDay * input.days
	};
}
//#endregion
export { estimateTa as a, inr as c, taDailyRate as d, estimateNda as i, matrixCells as l, TA_BANDS as n, findBasicPay as o, estimateLeave as r, formatDuration as s, MATRIX_LEVELS as t, nightMinutesBetween as u };
