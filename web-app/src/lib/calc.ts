/** Paperwork estimates from published Railway Board orders. Not a payment authority. */

export const NDA_BASIC_CAP = 43600;
export const TA_UPLIFT = 1.25;

export type TaBand = {
  id: string;
  label: string;
  base: number;
};

export const TA_BANDS: readonly TaBand[] = [
  { id: "l1", label: "Level 5 and below", base: 500 },
  { id: "l6", label: "Level 6 to 8", base: 800 },
  { id: "l9", label: "Level 9 to 11", base: 900 },
  { id: "l12", label: "Level 12 and 13", base: 1000 },
  { id: "l14", label: "Level 14 and above", base: 1200 },
];

export function taDailyRate(base: number, revised: boolean) {
  return revised ? base * TA_UPLIFT : base;
}

export function estimateTa(input: { base: number; revised: boolean; trips30: number; trips70: number; trips100: number }) {
  const rate = taDailyRate(input.base, input.revised);
  const part30 = rate * 0.3 * input.trips30;
  const part70 = rate * 0.7 * input.trips70;
  const part100 = rate * input.trips100;
  return {
    rate,
    part30,
    part70,
    part100,
    total: part30 + part70 + part100,
  };
}

export function nightMinutesBetween(start: string, end: string) {
  const startMin = toMinutes(start);
  let endMin = toMinutes(end);
  if (startMin === null || endMin === null) return null;
  if (endMin === startMin) return 0;
  if (endMin < startMin) endMin += 1440;
  if (endMin - startMin > 24 * 60) return null;
  const windows: Array<[number, number]> = [
    [0, 6 * 60],
    [22 * 60, 24 * 60],
    [24 * 60, 30 * 60],
  ];
  let total = 0;
  for (const [from, to] of windows) {
    const left = Math.max(startMin, from);
    const right = Math.min(endMin, to);
    if (right > left) total += right - left;
  }
  return total;
}

function toMinutes(value: string) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function estimateNda(input: { basic: number; daPercent: number; nightMinutes: number; applyCap: boolean }) {
  const capped = input.applyCap && input.basic > NDA_BASIC_CAP;
  const basicUsed = capped ? NDA_BASIC_CAP : input.basic;
  const da = Math.round((basicUsed * input.daPercent) / 100);
  const hourly = (basicUsed + da) / 200;
  const weightMinutes = input.nightMinutes * (10 / 60);
  const weightedMinutes = input.nightMinutes + weightMinutes;
  const amount = hourly * (weightedMinutes / 60);
  return { capped, basicUsed, da, hourly, weightMinutes, weightedMinutes, amount };
}

export function formatDuration(minutes: number) {
  const sign = minutes < 0 ? "-" : "";
  const abs = Math.abs(minutes);
  const whole = Math.round(abs);
  const hours = Math.floor(whole / 60);
  const mins = whole % 60;
  return `${sign}${hours}h ${String(mins).padStart(2, "0")}m`;
}

export function inr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export type MatrixLevel = {
  id: string;
  label: string;
  entry: number;
  gradePay: string;
  cells: number;
};

export const MATRIX_LEVELS: readonly MatrixLevel[] = [
  { id: "1", label: "Level 1", entry: 18000, gradePay: "1,800", cells: 40 },
  { id: "2", label: "Level 2", entry: 19900, gradePay: "1,900", cells: 40 },
  { id: "3", label: "Level 3", entry: 21700, gradePay: "2,000", cells: 40 },
  { id: "4", label: "Level 4", entry: 25500, gradePay: "2,400", cells: 40 },
  { id: "5", label: "Level 5", entry: 29200, gradePay: "2,800", cells: 40 },
  { id: "6", label: "Level 6", entry: 35400, gradePay: "4,200", cells: 40 },
  { id: "7", label: "Level 7", entry: 44900, gradePay: "4,600", cells: 40 },
  { id: "8", label: "Level 8", entry: 47600, gradePay: "4,800", cells: 40 },
  { id: "9", label: "Level 9", entry: 53100, gradePay: "5,400", cells: 40 },
  { id: "10", label: "Level 10", entry: 56100, gradePay: "5,400", cells: 40 },
  { id: "11", label: "Level 11", entry: 67700, gradePay: "6,600", cells: 40 },
  { id: "12", label: "Level 12", entry: 78800, gradePay: "7,600", cells: 40 },
  { id: "13", label: "Level 13", entry: 118500, gradePay: "8,700", cells: 40 },
  { id: "13A", label: "Level 13A", entry: 131100, gradePay: "8,900", cells: 40 },
  { id: "14", label: "Level 14", entry: 144200, gradePay: "10,000", cells: 40 },
  { id: "15", label: "Level 15", entry: 182200, gradePay: "HAG", cells: 40 },
  { id: "16", label: "Level 16", entry: 205400, gradePay: "HAG+", cells: 40 },
  { id: "17", label: "Level 17", entry: 225000, gradePay: "—", cells: 1 },
  { id: "18", label: "Level 18", entry: 250000, gradePay: "—", cells: 1 },
];

export function matrixCells(level: MatrixLevel) {
  const cells = [level.entry];
  let pay = level.entry;
  for (let index = 1; index < level.cells; index += 1) {
    pay = Math.round((pay * 1.03) / 100) * 100;
    cells.push(pay);
  }
  return cells;
}

export function findBasicPay(amount: number) {
  if (!Number.isFinite(amount) || amount <= 0) return [];
  const hits: Array<{ level: MatrixLevel; cell: number; next?: number }> = [];
  for (const level of MATRIX_LEVELS) {
    const cells = matrixCells(level);
    const index = cells.indexOf(amount);
    if (index >= 0) hits.push({ level, cell: index + 1, next: cells[index + 1] });
  }
  return hits;
}

export function estimateLeave(input: { basic: number; daPercent: number; days: number; running: boolean }) {
  const reckonedPay = input.running ? input.basic * 1.3 : input.basic;
  const da = Math.round((reckonedPay * input.daPercent) / 100);
  const perDay = (reckonedPay + da) / 30;
  return {
    reckonedPay,
    da,
    perDay,
    total: perDay * input.days,
  };
}
