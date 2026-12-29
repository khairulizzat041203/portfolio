import type { ReactNode } from "react";
import { isPlaceholder } from "@/content";

/** Shows a value, or a clearly marked box when the fact is still missing. */
export function Fact({ value, children }: { value: string; children?: ReactNode }) {
  if (isPlaceholder(value)) {
    return (
      <span className="label inline-block border border-dashed border-line-strong px-2 py-1 text-muted">
        {value}
      </span>
    );
  }
  return <>{children ?? value}</>;
}
