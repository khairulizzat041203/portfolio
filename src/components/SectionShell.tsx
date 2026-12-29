import type { ReactNode } from "react";
import { sections, type SectionId } from "@/content";

interface Props {
  id: SectionId;
  children: ReactNode;
  className?: string;
}

export function SectionShell({ id, children, className = "" }: Props) {
  const section = sections.find((item) => item.id === id)!;
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`border-t border-line py-18 md:py-28 ${className}`}>
      <div className="page">
        <h2 id={`${id}-heading`} className="rise display text-[clamp(2.5rem,6vw,4.5rem)]">
          {section.heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
