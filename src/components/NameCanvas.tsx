"use client";

import { useEffect, useRef } from "react";
import type { NameField } from "@/lib/nameField";

/** Lets the page become usable before the drawing starts. */
const idle = () =>
  new Promise<void>((resolve) => {
    if ("requestIdleCallback" in window) requestIdleCallback(() => resolve(), { timeout: 600 });
    else setTimeout(resolve, 100);
  });

interface Props {
  /** One line on wide screens, one line per word on phones. */
  words: string[];
  button: string;
}

export function NameCanvas({ words, button }: Props) {
  const text = words.join(" ");
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<NameField | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let run = 0;

    async function start() {
      const id = ++run;
      await idle();
      if (id !== run) return;
      field.current?.destroy();
      field.current = null;
      const element = canvas.current;
      if (!element) return;
      const fontFamily = getComputedStyle(element).fontFamily;
      const [{ createNameField, warmUp }] = await Promise.all([
        import("@/lib/nameField"),
        document.fonts.load(`750 200px ${fontFamily}`, text),
      ]);
      if (id !== run) return; // Unmounted or restarted while loading.
      warmUp(text.split(" "), fontFamily);
      await idle();
      if (id !== run) return;
      field.current = createNameField(element, {
        words: text.split(" "),
        fontFamily,
        still: reduced.matches,
      });
    }

    start();
    reduced.addEventListener("change", start);
    return () => {
      run++;
      reduced.removeEventListener("change", start);
      field.current?.destroy();
      field.current = null;
    };
  }, [text]);

  return (
    <div className="relative">
      <div
        className="relative h-[min(46svh,20rem)] touch-pan-y px-(--gutter) py-8 sm:h-[max(13rem,min(46svh,27rem,30vw+7rem,100svh-23.5rem))] sm:py-14"
      >
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full font-display" />
        <noscript>
          <span aria-hidden="true" className="display text-[18vw] leading-none">
            {text}
          </span>
        </noscript>
      </div>
      <div className="page">
        <button
          type="button"
          onClick={() => field.current?.sweep()}
          className="label line-link py-1 text-muted hover:text-ink motion-reduce:hidden"
        >
          {button}
        </button>
      </div>
    </div>
  );
}
