import { useMemo, useState } from "react";
import {
  estimateLeave,
  estimateNda,
  estimateTa,
  findBasicPay,
  formatDuration,
  inr,
  MATRIX_LEVELS,
  matrixCells,
  NDA_BASIC_CAP,
  nightMinutesBetween,
  TA_BANDS,
  type MatrixLevel,
} from "@/lib/calc";
import { fieldClass, labelClass } from "@/components/blocks";

function Stepper({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint: string;
}) {
  return (
    <div className="rounded-card border border-line bg-bg p-3">
      <p className="text-sm font-semibold">{label}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{hint}</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-button border border-line bg-surface text-lg font-semibold"
          onClick={() => onChange(Math.max(0, value - 1))}
          aria-label={`Fewer ${label}`}
        >
          −
        </button>
        <input
          className="h-11 w-full rounded-button border border-line bg-surface text-center text-base font-semibold tabular-nums"
          inputMode="numeric"
          aria-label={label}
          value={value}
          onChange={(event) => onChange(Math.max(0, Math.round(Number(event.target.value) || 0)))}
        />
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-button border border-line bg-surface text-lg font-semibold"
          onClick={() => onChange(value + 1)}
          aria-label={`More ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export function TaCalculator() {
  const [bandId, setBandId] = useState("l6");
  const [revised, setRevised] = useState(true);
  const [trips30, setTrips30] = useState(1);
  const [trips70, setTrips70] = useState(1);
  const [trips100, setTrips100] = useState(1);
  const band = TA_BANDS.find((item) => item.id === bandId) ?? TA_BANDS[1];
  const result = estimateTa({ base: band.base, revised, trips30, trips70, trips100 });

  return (
    <form className="grid gap-4 rounded-card border border-line bg-surface p-4 sm:p-5" onSubmit={(event) => event.preventDefault()}>
      <label className={labelClass}>
        Pay level
        <select className={fieldClass} value={bandId} onChange={(event) => setBandId(event.target.value)}>
          {TA_BANDS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Daily allowance rate</legend>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="flex min-h-12 items-center gap-2 rounded-button border border-line px-3 text-sm">
            <input type="radio" name="rate" checked={!revised} onChange={() => setRevised(false)} />
            RBE 84/2017 rate
          </label>
          <label className="flex min-h-12 items-center gap-2 rounded-button border border-line px-3 text-sm">
            <input type="radio" name="rate" checked={revised} onChange={() => setRevised(true)} />
            After DA reached 50% (+25%)
          </label>
        </div>
        <p className="mt-2 text-xs leading-5 text-muted">
          The +25% step applies from 1 January 2024, when DA reached 50%. Later DA increases do not add another 25% until DA reaches 100%.
        </p>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stepper label="Up to 6 hours" hint="30% of the daily rate" value={trips30} onChange={setTrips30} />
        <Stepper label="Over 6, up to 12 hours" hint="70% of the daily rate" value={trips70} onChange={setTrips70} />
        <Stepper label="Over 12 hours" hint="100% of the daily rate" value={trips100} onChange={setTrips100} />
      </div>
      <div className="rounded-card bg-peach p-4" aria-live="polite">
        <p className="text-sm font-semibold">Estimated daily allowance</p>
        <p className="mt-1 font-display text-3xl font-semibold tabular-nums">{inr(result.total)}</p>
        <p className="mt-2 text-sm leading-6">
          Rate {inr(result.rate)} × ({trips30} × 30% + {trips70} × 70% + {trips100} × 100%)
        </p>
        <p className="mt-1 text-sm tabular-nums text-ink/80">
          {inr(result.part30)} + {inr(result.part70)} + {inr(result.part100)}
        </p>
      </div>
    </form>
  );
}

export function NdaCalculator() {
  const [basic, setBasic] = useState(35400);
  const [daPercent, setDaPercent] = useState(55);
  const [mode, setMode] = useState<"shift" | "hours">("shift");
  const [start, setStart] = useState("22:00");
  const [end, setEnd] = useState("06:00");
  const [hours, setHours] = useState(8);
  const [applyCap, setApplyCap] = useState(true);

  const nightMinutes = useMemo(() => {
    if (mode === "hours") return Math.max(0, hours) * 60;
    return nightMinutesBetween(start, end);
  }, [mode, hours, start, end]);

  const result = nightMinutes === null ? null : estimateNda({ basic, daPercent, nightMinutes, applyCap });

  return (
    <form className="grid gap-4 rounded-card border border-line bg-surface p-4 sm:p-5" onSubmit={(event) => event.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Basic pay (₹)
          <input
            className={fieldClass}
            inputMode="numeric"
            value={basic}
            onChange={(event) => setBasic(Math.max(0, Number(event.target.value) || 0))}
          />
        </label>
        <label className={labelClass}>
          Dearness allowance %
          <input
            className={fieldClass}
            inputMode="decimal"
            value={daPercent}
            onChange={(event) => setDaPercent(Math.max(0, Number(event.target.value) || 0))}
          />
        </label>
      </div>
      <p className="text-xs leading-5 text-muted">
        55% was notified from 1 January 2025 ({"RBE No. 31/2025"}). Change this if a later order is in force. Use the DA on your pay slip when you have it.
      </p>
      <fieldset>
        <legend className="text-sm font-semibold">Night time</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            className={`h-11 rounded-button border text-sm font-semibold ${mode === "shift" ? "border-primary bg-peach" : "border-line"}`}
            onClick={() => setMode("shift")}
          >
            One shift
          </button>
          <button
            type="button"
            className={`h-11 rounded-button border text-sm font-semibold ${mode === "hours" ? "border-primary bg-peach" : "border-line"}`}
            onClick={() => setMode("hours")}
          >
            Hours already counted
          </button>
        </div>
      </fieldset>
      {mode === "shift" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Duty starts
            <input className={fieldClass} type="time" value={start} onChange={(event) => setStart(event.target.value)} />
          </label>
          <label className={labelClass}>
            Duty ends
            <input className={fieldClass} type="time" value={end} onChange={(event) => setEnd(event.target.value)} />
          </label>
          <p className="text-xs leading-5 text-muted sm:col-span-2">
            Only the overlap with 22:00–06:00 is counted. A shift longer than 24 hours is not accepted here.
          </p>
        </div>
      ) : (
        <label className={labelClass}>
          Night hours between 22:00 and 06:00
          <input
            className={fieldClass}
            inputMode="decimal"
            value={hours}
            onChange={(event) => setHours(Math.max(0, Number(event.target.value) || 0))}
          />
        </label>
      )}
      {basic > NDA_BASIC_CAP ? (
        <label className="flex items-start gap-3 rounded-card border border-line p-3 text-sm leading-6">
          <input className="mt-1 size-4" type="checkbox" checked={applyCap} onChange={(event) => setApplyCap(event.target.checked)} />
          <span>
            Restrict the basic pay used in the hourly rate to ₹43,600. RBE 83/2020 set that ceiling, and a Railway Board letter of 6 November 2025 kept it for certain upgraded Level 8 posts. It does not, by itself, decide whether you are eligible.
          </span>
        </label>
      ) : null}
      <div className="rounded-card bg-peach p-4" aria-live="polite">
        {result === null ? (
          <p className="text-sm">Enter a duty that starts and ends within 24 hours.</p>
        ) : (
          <>
            <p className="text-sm font-semibold">Estimated night duty allowance</p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums">{inr(result.amount)}</p>
            <ul className="mt-3 space-y-1 text-sm leading-6 tabular-nums">
              <li>Night time: {formatDuration(nightMinutes ?? 0)}</li>
              <li>Weightage, 10 minutes per hour: {formatDuration(result.weightMinutes)}</li>
              <li>Weighted time: {formatDuration(result.weightedMinutes)}</li>
              <li>
                Hourly rate: ({inr(result.basicUsed)} + {inr(result.da)}) / 200 = {inr(result.hourly)}
              </li>
              {result.capped ? <li>Basic pay used in the formula was capped at ₹43,600.</li> : null}
            </ul>
          </>
        )}
      </div>
    </form>
  );
}

export function LeaveCalculator() {
  const [basic, setBasic] = useState(35400);
  const [daPercent, setDaPercent] = useState(55);
  const [days, setDays] = useState(10);
  const [running, setRunning] = useState(false);
  const [occasion, setOccasion] = useState<"service" | "retirement">("service");
  const result = estimateLeave({ basic, daPercent, days, running });
  const overService = occasion === "service" && days > 10;
  const overRetirement = occasion === "retirement" && days > 300;

  return (
    <form className="grid gap-4 rounded-card border border-line bg-surface p-4 sm:p-5" onSubmit={(event) => event.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Basic pay (₹)
          <input className={fieldClass} inputMode="numeric" value={basic} onChange={(event) => setBasic(Math.max(0, Number(event.target.value) || 0))} />
        </label>
        <label className={labelClass}>
          Dearness allowance %
          <input className={fieldClass} inputMode="decimal" value={daPercent} onChange={(event) => setDaPercent(Math.max(0, Number(event.target.value) || 0))} />
        </label>
        <label className={labelClass}>
          Days to encash
          <input className={fieldClass} inputMode="numeric" value={days} onChange={(event) => setDays(Math.max(0, Number(event.target.value) || 0))} />
        </label>
        <label className={labelClass}>
          Occasion
          <select className={fieldClass} value={occasion} onChange={(event) => setOccasion(event.target.value as "service" | "retirement")}>
            <option value="service">While in service</option>
            <option value="retirement">On retirement</option>
          </select>
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-6">
        <input className="mt-1 size-4" type="checkbox" checked={running} onChange={(event) => setRunning(event.target.checked)} />
        Running staff: reckon basic pay at 130% before adding DA (RBE 10/2015, for encashment up to 10 days while in service).
      </label>
      {overService ? (
        <p className="text-sm leading-6 text-primary">
          In-service encashment is commonly limited to 10 days of LAP at a time (RBE 161/2008). The figure below is only the arithmetic for the days you entered.
        </p>
      ) : null}
      {overRetirement ? (
        <p className="text-sm leading-6 text-primary">
          Retirement encashment of leave on average pay is often discussed up to 300 days. Your leave account decides the days that can actually be paid.
        </p>
      ) : null}
      <div className="rounded-card bg-peach p-4" aria-live="polite">
        <p className="text-sm font-semibold">Estimated cash equivalent</p>
        <p className="mt-1 font-display text-3xl font-semibold tabular-nums">{inr(result.total)}</p>
        <p className="mt-2 text-sm leading-6 tabular-nums">
          ({inr(result.reckonedPay)} + {inr(result.da)}) / 30 × {days} days = {inr(result.perDay)} per day
        </p>
      </div>
    </form>
  );
}

export function PayMatrixTool() {
  const [levelId, setLevelId] = useState("6");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(35400);
  const level = MATRIX_LEVELS.find((item) => item.id === levelId) ?? MATRIX_LEVELS[5];
  const cells = useMemo(() => matrixCells(level), [level]);
  const amount = Number(query.replace(/,/g, "").trim());
  const hits = Number.isFinite(amount) && query.trim() ? findBasicPay(amount) : [];
  const index = cells.indexOf(selected);
  const next = index >= 0 ? cells[index + 1] : undefined;

  return (
    <div className="grid gap-4">
      <form className="grid gap-4 rounded-card border border-line bg-surface p-4 sm:grid-cols-2 sm:p-5" onSubmit={(event) => event.preventDefault()}>
        <label className={labelClass}>
          Pay level
          <select
            className={fieldClass}
            value={levelId}
            onChange={(event) => {
              const nextLevel = MATRIX_LEVELS.find((item) => item.id === event.target.value) ?? level;
              setLevelId(nextLevel.id);
              setSelected(nextLevel.entry);
            }}
          >
            {MATRIX_LEVELS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} · entry {inr(item.entry)}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          Find a basic pay
          <input
            className={fieldClass}
            inputMode="numeric"
            placeholder="For example 35400"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </form>
      {query.trim() ? (
        <div className="rounded-card border border-line bg-surface p-4 text-sm leading-6">
          {hits.length === 0 ? (
            <p>No exact cell matches {query}. The matrix rounds each 3% step to the nearest ₹100, so a payslip figure should match a cell exactly.</p>
          ) : (
            <ul>
              {hits.map((hit) => (
                <li key={hit.level.id}>
                  <button
                    type="button"
                    className="font-semibold text-primary"
                    onClick={() => {
                      setLevelId(hit.level.id);
                      setSelected(amount);
                    }}
                  >
                    {hit.level.label}, cell {hit.cell}
                    {hit.next ? ` · next cell ${inr(hit.next)}` : " · last cell in this table"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
      <MatrixGrid level={level} cells={cells} selected={selected} onSelect={setSelected} next={next} index={index} />
    </div>
  );
}

function MatrixGrid({
  level,
  cells,
  selected,
  onSelect,
  next,
  index,
}: {
  level: MatrixLevel;
  cells: number[];
  selected: number;
  onSelect: (pay: number) => void;
  next?: number;
  index: number;
}) {
  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <p className="text-sm text-muted">
        {level.label} · old grade pay {level.gradePay} · entry pay {inr(level.entry)}
      </p>
      <p className="mt-2 text-sm leading-6" aria-live="polite">
        {index >= 0
          ? `Cell ${index + 1}: ${inr(selected)}${next ? `. Next index is ${inr(next)}.` : ". This is the last cell shown."}`
          : "Tap a cell."}
      </p>
      <div className="mt-3 overflow-x-auto">
        <div className="grid w-max grid-cols-5 gap-2 sm:grid-cols-8">
          {cells.map((pay, cellIndex) => (
            <button
              key={pay}
              type="button"
              onClick={() => onSelect(pay)}
              className={`h-11 rounded-button text-sm font-semibold tabular-nums ${pay === selected ? "bg-primary text-on-primary" : "bg-bg text-ink"}`}
            >
              <span className="sr-only">Cell {cellIndex + 1}: </span>
              {pay.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
