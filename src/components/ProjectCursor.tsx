"use client";

import { LazyMotion, useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";

const loadFeatures = () => import("@/lib/motionFeatures").then((module) => module.default);

/**
 * The hero's baseline, following a mouse across the project list. The normal
 * pointer stays visible. Never shown on touch screens or with reduced motion.
 */
export function ProjectCursor() {
  const root = useRef<HTMLLIElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 500, damping: 40, mass: 0.5 });
  const [row, setRow] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const list = root.current?.parentElement;
    const allowed = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    if (!list) return;
    let current: Element | null = null;

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !allowed.matches) return;
      const at = event.clientX - list!.getBoundingClientRect().left;
      const next = (event.target as Element).closest<HTMLElement>("[data-project-row]");
      if (next && next !== current) {
        if (!current) x.jump(at);
        setRow({ top: next.offsetTop, height: next.offsetHeight });
      }
      if (next) current = next;
      x.set(at);
    }
    function onLeave() {
      current = null;
      setRow(null);
    }

    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerleave", onLeave);
    return () => {
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, [x]);

  return (
    <li ref={root} aria-hidden="true" className="contents">
      <LazyMotion features={loadFeatures} strict>
        <m.span
          className="pointer-events-none absolute left-0 -z-1 w-px bg-accent transition-opacity duration-150"
          style={{ x, top: row?.top ?? 0, height: row?.height ?? 0, opacity: row ? 1 : 0 }}
        />
      </LazyMotion>
    </li>
  );
}
