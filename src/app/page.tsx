import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { SectionShell } from "@/components/SectionShell";
import { sections } from "@/content";

export default function Home() {
  return (
    <>
      <Hero />
      {/* Phase 1 shells. Phases 2 and 3 replace these with the real sections. */}
      {sections
        .filter((section) => section.id !== "contact")
        .map((section) => (
          <SectionShell key={section.id} id={section.id}>
            <p className="mt-4 text-muted">
              [Built in Phase {section.id === "explain" ? 3 : 2}]
            </p>
          </SectionShell>
        ))}
      <Contact />
    </>
  );
}
