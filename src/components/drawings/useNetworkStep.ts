import { useCallback, useEffect, useRef, useState } from "react";
import type { Phase } from "./Network";

const PASS_MS = 1050;

/** Plays one training step: forward, back, then rest. */
export function useNetworkStep() {
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const play = useCallback(() => {
    stop();
    setPhase("idle");
    timers.current = [
      setTimeout(() => setPhase("forward"), 50),
      setTimeout(() => setPhase("back"), PASS_MS + 450),
      setTimeout(() => setPhase("idle"), PASS_MS * 2 + 1800),
    ];
  }, [stop]);

  useEffect(() => stop, [stop]);
  return { phase, play };
}
