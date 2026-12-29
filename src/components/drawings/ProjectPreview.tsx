"use client";

import { useEffect, useRef, useState } from "react";
import { Leakage } from "./Leakage";
import { Network } from "./Network";
import { Regroup } from "./Regroup";
import { useNetworkStep } from "./useNetworkStep";

/**
 * The small drawing in the project list. It plays when its row is hovered or
 * focused, and on touch screens when the row reaches the middle of the screen.
 */
export function ProjectPreview({ slug }: { slug: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const { phase, play } = useNetworkStep();

  useEffect(() => {
    const row = root.current?.closest("[data-project-row]");
    if (!row) return;
    const on = () => {
      setActive(true);
      if (slug === "ai-assistant-usage") play();
    };
    const off = () => setActive(false);

    if (window.matchMedia("(hover: none)").matches) {
      const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? on() : off()), {
        rootMargin: "-45% 0px -45% 0px",
      });
      observer.observe(row);
      return () => observer.disconnect();
    }

    row.addEventListener("pointerenter", on);
    row.addEventListener("pointerleave", off);
    row.addEventListener("focusin", on);
    row.addEventListener("focusout", off);
    return () => {
      row.removeEventListener("pointerenter", on);
      row.removeEventListener("pointerleave", off);
      row.removeEventListener("focusin", on);
      row.removeEventListener("focusout", off);
    };
  }, [slug, play]);

  return (
    <div ref={root} className="[--slide:900ms]">
      {slug === "renalai" && <Leakage position={active ? 0 : 100} />}
      {slug === "covid-dashboard" && <Regroup by={active ? 3 : 0} />}
      {slug === "ai-assistant-usage" && <Network phase={phase} />}
    </div>
  );
}
