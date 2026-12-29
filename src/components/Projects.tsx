import Link from "next/link";
import { projects } from "@/content";
import { ProjectPreview } from "./drawings/ProjectPreview";
import { SharedTitle } from "./PageTransition";
import { ProjectCursor } from "./ProjectCursor";
import { SectionShell } from "./SectionShell";

/** An index, not a card grid. The first project gets the most room. */
export function Projects() {
  return (
    <SectionShell id="projects">
      <ul className="relative isolate mt-10 border-b border-line md:mt-16">
        {projects.map((project, index) => {
          const lead = index === 0;
          return (
            <li
              key={project.slug}
              data-project-row
              className={`group relative grid items-center gap-x-12 gap-y-8 border-t border-line py-10 has-focus-visible:outline-2 has-focus-visible:outline-accent ${
                lead ? "md:grid-cols-[6fr_6fr] md:py-18" : "md:grid-cols-[8fr_4fr] md:py-12"
              }`}
            >
              <div>
                <h3
                  className={`display text-balance ${
                    lead ? "text-[clamp(3.25rem,9vw,7.5rem)]" : "max-w-[18em] text-[clamp(1.875rem,3.4vw,2.875rem)]"
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="outline-none transition-[font-stretch,color] duration-250 ease-out after:absolute after:inset-0 group-hover:text-accent"
                  >
                    <SharedTitle slug={project.slug}>{project.title}</SharedTitle>
                  </Link>
                </h3>
                <p className="label mt-3 text-muted">
                  {project.kind}, {project.dates}
                </p>
                <p className={`mt-5 max-w-[44ch] ${lead ? "" : "text-base"}`}>{project.summary}</p>
              </div>
              <div className={lead ? "" : "max-w-[20rem] md:max-w-none"}>
                <ProjectPreview slug={project.slug} />
              </div>
            </li>
          );
        })}
        <ProjectCursor />
      </ul>
    </SectionShell>
  );
}
