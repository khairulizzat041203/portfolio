"use client";

import { useEffect, useRef, useState } from "react";
import { makeSpring } from "@/lib/spring";

/**
 * The hero's baseline, following a mouse across the project list. The normal
 * pointer stays visible. Never shown on touch screens or with reduced motion.
 */
export function ProjectCursor() {
  const root = useRef<HTMLLIElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const [row, setRow] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const list = root.current?.parentElement;
    const allowed = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    if (!list) return;
    let current: Element | null = null;
    const x = makeSpring({ stiffness: 500, damping: 40, mass: 0.5 }, (value) => {
      if (line.current) line.current.style.transform = `translateX(${value}px)`;
    });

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
      x.stop();
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <li ref={root} aria-hidden="true" className="contents">
      <span
        ref={line}
        className="pointer-events-none absolute left-0 -z-1 w-px bg-accent transition-opacity duration-150"
        style={{ top: row?.top ?? 0, height: row?.height ?? 0, opacity: row ? 1 : 0 }}
      />
    </li>
  );
}
