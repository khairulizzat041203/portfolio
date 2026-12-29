import { ViewTransition, type ReactNode } from "react";

/** Fades one page into the next. Browsers without support just switch. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** A project title that travels between the list, the case study and "next project". */
export function SharedTitle({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`title-${slug}`} share="title" default="none">
      <span className="inline-block">{children}</span>
    </ViewTransition>
  );
}
