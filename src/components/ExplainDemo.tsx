"use client";

import { useEffect, useMemo, useState } from "react";
import { demo } from "@/content";
import { axis, explain, featureIds, ranges, type Explanation, type Person, type Step } from "@/lib/explain";

/** Position on the axis. Rounded, so the server and every browser agree on it. */
const percent = (value: number) =>
  Math.round(((value - axis.min) / (axis.max - axis.min)) * 1e5) / 1e3;

/** A real minus sign lines up with the plus. */
const signed = (points: number) =>
  points > 0 ? `+${points}` : points < 0 ? `\u2212${-points}` : "0";

const spoken = (points: number) =>
  points === 0 ? "no effect" : points > 0 ? `adds ${points}` : `takes away ${-points}`;

function summarise({ basePoints, scorePoints, steps }: Explanation) {
  const difference = scorePoints - basePoints;
  const lead =
    difference === 0
      ? "The same as the average."
      : `${Math.abs(difference)} ${difference > 0 ? "above" : "below"} the average.`;
  const up = steps.reduce((a, b) => (b.points > a.points ? b : a));
  const down = steps.reduce((a, b) => (b.points < a.points ? b : a));
  const name = (step: Step) => demo.features[step.id].label.toLowerCase();
  const reasons = [
    up.points > 0 && `${name(up)} pushes it up the most (${signed(up.points)})`,
    down.points < 0 && `${name(down)} pulls it down the most (${signed(down.points)})`,
  ].filter(Boolean);
  if (!reasons.length) return lead;
  const reason = reasons.join(", and ");
  return `${lead} ${reason[0].toUpperCase()}${reason.slice(1)}.`;
}

function Grid() {
  return [0, 50, 100].map((tick) => (
    <span key={tick} className="absolute inset-y-0 w-px bg-line" style={{ left: `${percent(tick)}%` }} />
  ));
}

const glide = "transition-[left,right,width] duration-200 ease-out";

/** One push: starts where the row above ended, ends where the row below starts. */
function Bar({ step, last }: { step: Step; last: boolean }) {
  const up = step.value >= 0;
  const from = percent(step.from);
  const to = percent(step.to);
  const left = Math.min(from, to);
  const width = Math.abs(to - from);
  // The number sits past the end of the bar, or behind it when there is no room.
  const roomRight = left + width < 86;
  const roomLeft = left > 14;
  const onRight = up ? roomRight : !roomLeft;
  return (
    <div aria-hidden="true" className="relative h-14 md:h-full">
      <Grid />
      <span className={`absolute top-0 h-1/2 w-px bg-muted ${glide}`} style={{ left: `${from}%` }} />
      <span className={`absolute bottom-0 h-1/2 w-px ${last ? "bg-accent" : "bg-muted"} ${glide}`} style={{ left: `${to}%` }} />
      <span
        className={`absolute top-1/2 h-5 min-w-0.5 -translate-y-1/2 ${glide} ${
          up ? "bg-accent" : "border-[1.5px] border-ink bg-bg"
        }`}
        style={{ left: `${left}%`, width: `${width}%` }}
      />
      <span
        className="label absolute top-1/2 -translate-y-1/2 bg-bg px-1 text-sm font-medium"
        style={onRight ? { left: `calc(${left + width}% + 6px)` } : { right: `calc(${100 - left}% + 6px)` }}
      >
        {signed(step.points)}
      </span>
    </div>
  );
}

/** A labelled point on the axis, above or below the bars. */
function Marker({ value, label, accent = false }: { value: number; label: string; accent?: boolean }) {
  const at = percent(value);
  const flip = at > 55;
  return (
    <div className="relative h-11">
      <Grid />
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 w-px ${accent ? "bg-accent" : "bg-muted"} ${glide}`}
        style={{ left: `${at}%` }}
      />
      <p
        className={`label absolute top-1/2 -translate-y-1/2 bg-bg px-1 whitespace-nowrap ${accent ? "" : "text-muted"}`}
        style={flip ? { right: `calc(${100 - at}% + 6px)` } : { left: `calc(${at}% + 6px)` }}
      >
        {label} <span className="text-ink">{Math.round(value)}</span>
      </p>
    </div>
  );
}

export function ExplainDemo() {
  const [person, setPerson] = useState<Person>(demo.examples[0].person);
  const result = useMemo(() => explain(person), [person]);
  const summary = summarise(result);

  // Screen readers hear the new result once the slider has settled.
  const [announced, setAnnounced] = useState("");
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(() => setAnnounced(`Score ${result.scorePoints}. ${summary}`), 700);
    return () => clearTimeout(timer);
  }, [touched, result.scorePoints, summary]);

  function change(next: Person) {
    setTouched(true);
    setPerson(next);
  }

  const columns = "md:grid md:grid-cols-[5fr_7fr] md:gap-x-12";

  return (
    <div className="mt-10 md:mt-14">
      <div className={`${columns} items-end`}>
        <div>
          <p className="label text-muted">{demo.scoreLabel}</p>
          <p className="display mt-1 text-[clamp(5rem,11vw,9rem)] leading-[0.9] tabular-nums">
            {result.scorePoints}
          </p>
        </div>
        <div className="mt-5 md:mt-0">
          <p className="min-h-[4.7em] max-w-[44ch] text-pretty sm:min-h-[3.2em]">{summary}</p>
          <p className="mt-4 w-fit border border-line-strong px-3 py-2 text-base font-semibold">{demo.notice}</p>
        </div>
      </div>
      <p role="status" className="sr-only">
        {announced}
      </p>

      <div role="group" aria-label={demo.examplesLabel} className="mt-10 flex flex-wrap items-center gap-2 md:mt-14">
        <span aria-hidden="true" className="label mr-2 text-muted">
          {demo.examplesLabel}
        </span>
        {demo.examples.map((example) => {
          const active = featureIds.every((id) => example.person[id] === person[id]);
          return (
            <button
              key={example.label}
              type="button"
              aria-pressed={active}
              onClick={() => change(example.person)}
              className={`label rounded-[2px] border px-3 py-2 transition-[scale,background-color,color,border-color] duration-150 ease-out active:scale-[.97] ${
                active ? "border-ink bg-ink text-bg" : "border-line-strong hover:border-ink"
              }`}
            >
              {example.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {/* On phones the sliders are taller than the screen, so the score follows along. */}
        <p
          aria-hidden="true"
          className="sticky top-(--header) z-1 mb-3 flex items-baseline justify-between border-y border-line bg-bg py-2 md:hidden"
        >
          <span className="label text-muted">{demo.scoreLabel}</span>
          <span className="display text-[1.875rem] tabular-nums">{result.scorePoints}</span>
        </p>
        <div className={columns}>
          <div className="md:col-start-2">
            <div aria-hidden="true" className="relative h-6">
              {[0, 50, 100].map((tick) => (
                <span
                  key={tick}
                  className="label absolute -translate-x-1/2 text-muted"
                  style={{ left: `${percent(tick)}%` }}
                >
                  {tick}
                </span>
              ))}
            </div>
            <Marker value={result.base} label={demo.startLabel} />
          </div>
        </div>
        {result.steps.map((step, index) => {
          const { label, unit } = demo.features[step.id];
          const { min, max, step: increment } = ranges[step.id];
          const value = person[step.id];
          return (
            <div key={step.id} className={`${columns} border-t border-line`}>
              <div className="pt-4 md:pb-2">
                <div className="flex items-baseline justify-between gap-4 text-base">
                  <label htmlFor={`demo-${step.id}`} className="font-semibold">
                    {label}
                  </label>
                  <span className="label text-muted">
                    <span className="text-sm text-ink">{value}</span> {unit}
                  </span>
                </div>
                <input
                  id={`demo-${step.id}`}
                  type="range"
                  min={min}
                  max={max}
                  step={increment}
                  value={value}
                  aria-valuetext={`${value} ${unit}, ${spoken(step.points)}`}
                  onChange={(event) => change({ ...person, [step.id]: Number(event.target.value) })}
                  className="slider block w-full"
                />
              </div>
              <Bar step={step} last={index === result.steps.length - 1} />
            </div>
          );
        })}
        <div className={`${columns} border-y border-line`}>
          <div className="md:col-start-2">
            <Marker value={result.score} label={demo.endLabel} accent />
          </div>
        </div>
      </div>
    </div>
  );
}
