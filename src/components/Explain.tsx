import { demo } from "@/content";
import { ExplainDemo } from "./ExplainDemo";
import { SectionShell } from "./SectionShell";

export function Explain() {
  return (
    <SectionShell id="explain">
      <p className="mt-4 max-w-[44ch]">{demo.intro}</p>
      <ExplainDemo />
      <div className="mt-10 grid gap-x-12 gap-y-6 text-base md:grid-cols-[5fr_7fr]">
        <p className="max-w-[48ch] text-pretty">{demo.tip}</p>
        <details className="group">
          <summary className="w-fit cursor-pointer font-semibold underline decoration-line-strong underline-offset-4 hover:decoration-current">
            {demo.how.title}
          </summary>
          <div className="mt-4 max-w-[60ch] space-y-3 text-muted">
            {demo.how.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
      </div>
    </SectionShell>
  );
}
