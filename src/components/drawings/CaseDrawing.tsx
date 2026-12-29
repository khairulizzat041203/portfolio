"use client";

import { useState } from "react";
import { drawings } from "@/content";
import { Leakage } from "./Leakage";
import { Network } from "./Network";
import { Regroup } from "./Regroup";
import { useNetworkStep } from "./useNetworkStep";

function LeakageSlider() {
  const [position, setPosition] = useState(50);
  const { before, after, slider, note } = drawings.renalai;
  return (
    <figure>
      <div className="relative">
        <Leakage position={position} />
        <div aria-hidden="true" className="absolute -inset-y-3 w-px bg-accent" style={{ left: `${position}%` }} />
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={slider}
          aria-valuetext={`${position}% before the fix, ${100 - position}% after`}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="wipe absolute -inset-y-3 -left-5 w-[calc(100%+2.5rem)]"
        />
      </div>
      <figcaption className="mt-8 grid gap-x-12 gap-y-5 text-base sm:grid-cols-2">
        {[before, after].map((side) => (
          <p key={side.title}>
            <strong className="font-semibold">{side.title}</strong>{" "}
            <span className="text-muted">{side.text}</span>
          </p>
        ))}
        <p className="label text-muted sm:col-span-2">{note}</p>
      </figcaption>
    </figure>
  );
}

const control =
  "label rounded-[2px] border px-3 py-2 transition-[scale,background-color,color,border-color] duration-150 ease-out active:scale-[.97]";

function RegroupFilters() {
  const [by, setBy] = useState(0);
  const { filters, prompt, note } = drawings["covid-dashboard"];
  return (
    <figure>
      <div role="group" aria-label={prompt} className="mb-8 flex flex-wrap gap-2">
        {filters.map((filter, index) => (
          <button
            key={filter}
            type="button"
            aria-pressed={by === index}
            onClick={() => setBy(index)}
            className={`${control} ${by === index ? "border-ink bg-ink text-bg" : "border-line-strong hover:border-ink"}`}
          >
            {filter}
          </button>
        ))}
      </div>
      <Regroup by={by} />
      <figcaption className="label mt-5 text-muted">{note}</figcaption>
    </figure>
  );
}

function NetworkStep() {
  const { phase, play } = useNetworkStep();
  const { button, captions, note } = drawings["ai-assistant-usage"];
  return (
    <figure>
      <Network phase={phase} />
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={play} className={`${control} border-line-strong hover:border-ink`}>
          {button}
        </button>
        <p role="status" className="text-base">
          {captions[phase]}
        </p>
      </div>
      <figcaption className="label mt-5 text-muted">{note}</figcaption>
    </figure>
  );
}

export function CaseDrawing({ slug }: { slug: string }) {
  if (slug === "renalai") return <LeakageSlider />;
  if (slug === "covid-dashboard") return <RegroupFilters />;
  if (slug === "ai-assistant-usage") return <NetworkStep />;
  return null;
}
