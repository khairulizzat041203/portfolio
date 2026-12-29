import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { SectionShell } from "@/components/SectionShell";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <SectionShell id="explain">
        <p className="mt-4 text-muted">[Built in Phase 3]</p>
      </SectionShell>
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
