/** A damped spring toward a moving target. It stops itself once it settles. */
export interface SpringOptions {
  stiffness: number;
  damping: number;
  mass: number;
}

export interface Spring {
  set: (target: number) => void;
  /** Go straight to a value, without moving there. */
  jump: (value: number) => void;
  stop: () => void;
}

const STEP = 1 / 240; // seconds
const SETTLED = 0.01;

export function makeSpring(
  { stiffness, damping, mass }: SpringOptions,
  onChange: (value: number) => void,
): Spring {
  let value = 0;
  let velocity = 0;
  let target = 0;
  let frame = 0;
  let previous = 0;

  function tick(now: number) {
    frame = 0;
    // A long pause, such as a hidden tab, should not become one big jump.
    const elapsed = Math.min(0.05, (now - previous) / 1000);
    previous = now;
    for (let left = elapsed; left > 0; left -= STEP) {
      const dt = Math.min(STEP, left);
      velocity += ((stiffness * (target - value) - damping * velocity) / mass) * dt;
      value += velocity * dt;
    }
    if (Math.abs(target - value) < SETTLED && Math.abs(velocity) < SETTLED) {
      value = target;
      velocity = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    onChange(value);
  }

  return {
    set(next) {
      target = next;
      if (frame || target === value) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    },
    jump(next) {
      cancelAnimationFrame(frame);
      frame = 0;
      value = target = next;
      velocity = 0;
      onChange(value);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
