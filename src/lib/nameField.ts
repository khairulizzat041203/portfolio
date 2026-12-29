/**
 * The hero drawing: a name built from contribution bars.
 *
 * Each bar has a sign. When the pointer is near, bars open: positive ones move
 * right and turn solid accent, negative ones move left and become hollow.
 * The loop only runs while something is moving, so an idle page costs nothing.
 */

import { makeRandom } from "./random";

interface Bar {
  x: number;
  y: number;
  w: number;
  sign: 1 | -1;
  reach: number;
  delay: number;
  open: number;
  velocity: number;
}

interface Wave {
  x: number;
  direction: 1 | -1;
  start: number;
}

interface Options {
  words: string[];
  fontFamily: string;
  still: boolean;
}

export interface NameField {
  sweep: () => void;
  destroy: () => void;
}

const MASK_SCALE = 2;
const ENTER_MS = 750;
const ENTER_STAGGER_MS = 450;
const SWEEP_MS = 1900;
const WAVE_MS = 1100;
const FLICK_SPEED = 2.2; // px per ms

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
const easeOut = (n: number) => 1 - (1 - n) ** 4;

const maskFont = (fontFamily: string) => `750 200px ${fontFamily}`;

/** The first use of the font at this size is slow. Doing it early keeps it out of the drawing step. */
export function warmUp(words: string[], fontFamily: string) {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return;
  context.font = maskFont(fontFamily);
  for (const line of [words.join(" "), ...words]) context.measureText(line);
}

export function createNameField(
  canvas: HTMLCanvasElement,
  { words, fontFamily, still }: Options,
): NameField {
  const context = canvas.getContext("2d");
  if (!context) return { sweep: () => {}, destroy: () => {} };
  const ctx = context;

  let width = 0;
  let height = 0;
  let small = false;
  let thickness = 4;
  let bars: Bar[] = [];
  let ink = "";
  let accent = "";

  let frame = 0;
  let previous = 0;
  let visible = true;
  let destroyed = false;
  let enterStart: number | null = null;
  let entered = still;
  let sweepStart: number | null = null;
  let pointer: { x: number; y: number; at: number } | null = null;
  let lens = { x: 0, y: 0, strength: 0 };
  let waves: Wave[] = [];

  function readColours() {
    const style = getComputedStyle(document.documentElement);
    ink = style.getPropertyValue("--ink").trim();
    accent = style.getPropertyValue("--accent").trim();
  }

  /** Draw the name off screen, then cut it into rows of bars. */
  function build() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    small = width < 640;
    const step = small ? 4 : 6;
    thickness = small ? 2.6 : 4;

    const box = canvas.parentElement!;
    const style = getComputedStyle(box);
    const left = parseFloat(style.paddingLeft);
    const right = width - parseFloat(style.paddingRight);
    const top = parseFloat(style.paddingTop);
    const bottom = height - parseFloat(style.paddingBottom);

    if (bottom - top < step) return;

    const mask = document.createElement("canvas");
    // Low resolution on purpose: one pixel row per row of bars is enough.
    const rows = Math.floor((bottom - top) / step);
    mask.width = Math.floor(width / MASK_SCALE);
    mask.height = rows;
    const m = mask.getContext("2d", { willReadFrequently: true })!;
    m.scale(1 / MASK_SCALE, 1 / step);
    m.translate(0, -top);
    m.font = maskFont(fontFamily);
    const lines = small ? words : [words.join(" ")];
    const gap = small ? 20 : 0;
    const lineHeight = (bottom - top - gap * (lines.length - 1)) / lines.length;
    lines.forEach((line, index) => {
      const size = m.measureText(line);
      const inkWidth = size.actualBoundingBoxRight + size.actualBoundingBoxLeft;
      m.save();
      m.translate(left, top + index * (lineHeight + gap) + lineHeight);
      m.scale((right - left) / inkWidth, lineHeight / size.actualBoundingBoxAscent);
      m.fillText(line, size.actualBoundingBoxLeft, 0);
      m.restore();
    });

    const pixels = m.getImageData(0, 0, mask.width, mask.height).data;
    const random = makeRandom(7);
    const next: Bar[] = [];
    for (let row = 0; row < rows; row++) {
      const y = Math.round(top) + row * step;
      let start = -1;
      for (let column = 0; column <= mask.width; column++) {
        const x = column * MASK_SCALE;
        const inside = column < mask.width && pixels[(row * mask.width + column) * 4 + 3] > 128;
        if (inside && start < 0) start = x;
        if (inside || start < 0) continue;
        let at = start;
        while (at < x) {
          let w = (small ? 5 : 9) + random() * (small ? 14 : 30);
          if (x - at - w < 3) w = x - at;
          next.push({
            x: at,
            y,
            w,
            sign: random() > 0.42 ? 1 : -1,
            reach: (small ? 15 : 32) * (0.4 + random()),
            delay: (at / width) * ENTER_STAGGER_MS * (0.7 + random() * 0.3),
            open: 0,
            velocity: 0,
          });
          at += w;
        }
        start = -1;
      }
    }
    bars = next;
  }

  function targetFor(bar: Bar, now: number) {
    const cx = bar.x + bar.w / 2;
    const radius = small ? 92 : 185;
    let target = 0;
    if (lens.strength > 0.001) {
      const distance = Math.hypot(cx - lens.x, (bar.y - lens.y) * 1.15);
      target = smooth(clamp01(1 - distance / radius)) * lens.strength;
    }
    for (const wave of waves) {
      const age = (now - wave.start) / WAVE_MS;
      const front = wave.x + wave.direction * age * width * 0.9;
      target = Math.max(target, clamp01(1 - Math.abs(cx - front) / 90) * (1 - age) * 0.8);
    }
    return target;
  }

  function draw(now: number) {
    ctx.clearRect(0, 0, width, height);
    const elapsed = enterStart === null ? 0 : now - enterStart;

    ctx.fillStyle = ink;
    for (const bar of bars) {
      if (bar.open > 0.04) continue;
      const t = entered ? 1 : easeOut(clamp01((elapsed - bar.delay) / ENTER_MS));
      if (t <= 0) continue;
      const w = Math.max(0.5, (bar.w - 1) * t);
      ctx.fillRect(bar.x + (1 - t) * bar.sign * (small ? 60 : 160), bar.y, w, thickness);
    }

    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    for (const bar of bars) {
      if (bar.open <= 0.04) continue;
      const x = bar.x + bar.sign * bar.open * bar.reach;
      const colour = clamp01(bar.open * 5);
      if (colour < 1) {
        ctx.globalAlpha = 1 - colour;
        ctx.fillStyle = ink;
        ctx.fillRect(x, bar.y, bar.w - 1, thickness);
      }
      ctx.globalAlpha = colour;
      if (bar.sign > 0) {
        ctx.fillStyle = accent;
        ctx.fillRect(x, bar.y, bar.w - 1, thickness);
      } else {
        ctx.strokeRect(x + 0.5, bar.y + 0.5, Math.max(1, bar.w - 2), thickness - 1);
      }
    }

    // The baseline: where the pointer is asking its question.
    if (lens.strength > 0.01) {
      ctx.globalAlpha = lens.strength;
      ctx.fillStyle = accent;
      ctx.fillRect(Math.round(lens.x), 0, 1, height);
    }
    ctx.globalAlpha = 1;
  }

  function tick(now: number) {
    frame = 0;
    if (destroyed || !visible) return;
    const dt = Math.min(32, now - previous || 16) / 16.67;
    previous = now;

    if (!entered) {
      enterStart ??= now;
      if (now - enterStart > ENTER_MS + ENTER_STAGGER_MS) {
        entered = true;
        // One sweep after the entrance shows that the name can be opened.
        if (!pointer) sweepStart = now + 250;
      }
    }

    let goal: { x: number; y: number } | null = pointer;
    if (pointer) sweepStart = null;
    if (sweepStart !== null && now >= sweepStart) {
      const t = (now - sweepStart) / SWEEP_MS;
      if (t >= 1) sweepStart = null;
      else goal = { x: smooth(t) * width, y: height * (small ? 0.2 + t * 0.6 : 0.55) };
    }
    if (goal) {
      if (lens.strength < 0.02) lens = { ...goal, strength: lens.strength };
      const follow = 1 - (1 - 0.28) ** dt;
      lens.x += (goal.x - lens.x) * follow;
      lens.y += (goal.y - lens.y) * follow;
    }
    lens.strength += ((goal && entered ? 1 : 0) - lens.strength) * (1 - (1 - 0.14) ** dt);
    if (!goal && lens.strength < 0.005) lens.strength = 0;
    waves = waves.filter((wave) => now - wave.start < WAVE_MS);

    let moving =
      !entered ||
      sweepStart !== null ||
      waves.length > 0 ||
      (goal
        ? Math.hypot(goal.x - lens.x, goal.y - lens.y) > 0.3 || lens.strength < 0.995
        : lens.strength > 0);

    for (const bar of bars) {
      const gap = targetFor(bar, now) - bar.open;
      bar.velocity = (bar.velocity + gap * 0.16 * dt) * 0.68 ** dt;
      bar.open += bar.velocity * dt;
      if (Math.abs(gap) > 0.002 || Math.abs(bar.velocity) > 0.002) moving = true;
      else if (gap === -bar.open) bar.open = 0;
    }

    draw(now);
    if (moving) wake();
  }

  function wake() {
    if (!frame && visible && !destroyed && !still) frame = requestAnimationFrame(tick);
  }

  /** Reduced motion: one still frame with part of the name already open. */
  function drawStill() {
    lens = small
      ? { x: width * 0.68, y: height * 0.3, strength: 1 }
      : { x: width * 0.6, y: height * 0.52, strength: 1 };
    for (const bar of bars) bar.open = targetFor(bar, 0);
    draw(0);
  }

  function refresh() {
    if (still) drawStill();
    else {
      draw(performance.now());
      wake();
    }
  }

  function onMove(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (pointer) {
      const speed = (x - pointer.x) / Math.max(1, event.timeStamp - pointer.at);
      const last = waves[waves.length - 1];
      if (Math.abs(speed) > FLICK_SPEED && (!last || performance.now() - last.start > 350)) {
        waves.push({ x, direction: speed > 0 ? 1 : -1, start: performance.now() });
      }
    }
    pointer = { x, y, at: event.timeStamp };
    wake();
  }

  function onLeave() {
    pointer = null;
    wake();
  }

  const target = canvas.parentElement!;
  if (!still) {
    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerdown", onMove);
    target.addEventListener("pointerleave", onLeave);
    target.addEventListener("pointercancel", onLeave);
  }

  const resize = new ResizeObserver(() => {
    if (canvas.clientWidth === width && canvas.clientHeight === height) return;
    build();
    refresh();
  });
  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  const theme = new MutationObserver(() => {
    readColours();
    refresh();
  });

  readColours();
  build();
  refresh();
  resize.observe(canvas);
  onScreen.observe(canvas);
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  return {
    sweep() {
      pointer = null;
      sweepStart = performance.now();
      wake();
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      theme.disconnect();
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerdown", onMove);
      target.removeEventListener("pointerleave", onLeave);
      target.removeEventListener("pointercancel", onLeave);
    },
  };
}
