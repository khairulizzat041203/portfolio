"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { makeSpring, type Spring } from "@/lib/spring";

const PULL = 6;
const spring = { stiffness: 260, damping: 18, mass: 0.4 };

/** Pulls its child up to 6px toward a mouse pointer. */
export function Magnetic({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const springs = useRef<{ x: Spring; y: Spring } | null>(null);

  useEffect(() => {
    const at = { x: 0, y: 0 };
    const move = (axis: "x" | "y") => (value: number) => {
      at[axis] = value;
      if (inner.current) inner.current.style.transform = `translate(${at.x}px, ${at.y}px)`;
    };
    const pair = { x: makeSpring(spring, move("x")), y: makeSpring(spring, move("y")) };
    springs.current = pair;
    return () => {
      pair.x.stop();
      pair.y.stop();
    };
  }, []);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    springs.current?.x.set(((event.clientX - box.left) / box.width - 0.5) * 2 * PULL);
    springs.current?.y.set(((event.clientY - box.top) / box.height - 0.5) * 2 * PULL);
  }

  function onPointerLeave() {
    springs.current?.x.set(0);
    springs.current?.y.set(0);
  }

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
