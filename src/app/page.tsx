import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Explain } from "@/components/Explain";
import { Hero } from "@/components/Hero";
import { PageTransition } from "@/components/PageTransition";
import { PersonData } from "@/components/PersonData";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <PageTransition>
      <PersonData />
      <Hero />
      <Projects />
      <Explain />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </PageTransition>
  );
}
