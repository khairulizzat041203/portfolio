"use client";

import { LazyMotion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import type { PointerEvent, ReactNode } from "react";

const loadFeatures = () => import("@/lib/motionFeatures").then((module) => module.default);
const PULL = 6;
const spring = { stiffness: 260, damping: 18, mass: 0.4 };

/** Pulls its child up to 6px toward a mouse pointer. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width - 0.5) * 2 * PULL);
    y.set(((event.clientY - box.top) / box.height - 0.5) * 2 * PULL);
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <div onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <m.div style={{ x, y }}>{children}</m.div>
      </div>
    </LazyMotion>
  );
}
