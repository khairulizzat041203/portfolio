import { about } from "@/content";
import { SectionShell } from "./SectionShell";

/** Vertical position of each step, matching the margins on the columns below. */
const offsets = ["", "md:mt-24", "md:mt-48"];

/** Past, current and future as one line that steps through three points. */
export function About() {
  return (
    <SectionShell id="about">
      <ol className="mt-10 grid md:mt-16 md:grid-cols-3">
        {about.map((step, index) => {
          const last = index === about.length - 1;
          return (
            <li key={step.when} className={`relative pb-12 pl-8 md:pb-0 md:pl-0 ${offsets[index]}`}>
              <div aria-hidden="true">
                {/* Phones: one vertical line. Desktop: a line that steps down. */}
                <span className={`draw-y absolute top-2 left-0 w-0.5 bg-ink md:hidden ${last ? "h-6" : "h-full"}`} />
                <span className={`draw-x absolute top-0 left-0 hidden h-0.5 md:block ${last ? "w-24 bg-accent" : "w-full bg-ink"}`} />
                {!last && <span className="draw-y absolute top-0 right-0 hidden h-24 w-0.5 bg-ink md:block" />}
                <span className={`absolute top-2 left-0 h-2 w-5 md:-top-[3px] ${last ? "bg-accent" : "bg-ink"}`} />
              </div>
              <h3 className="display text-[1.875rem] md:mt-8">{step.when}</h3>
              <p className="mt-3 max-w-[38ch] text-base md:pr-10">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
}
