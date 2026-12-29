import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CaseDrawing } from "@/components/drawings/CaseDrawing";
import { Fact } from "@/components/Fact";
import { PageTransition, SharedTitle } from "@/components/PageTransition";
import { projects } from "@/content";
import { openGraph } from "@/lib/openGraph";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { ...openGraph, title: project.title, description: project.summary, url: `/projects/${slug}` },
  };
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-4 border-t border-line py-10 md:grid-cols-[4fr_8fr] md:py-14">
      <h2 className="display text-[1.875rem] md:text-[2.875rem]">{title}</h2>
      <div className="max-w-[60ch]">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <PageTransition>
    <article className="page pt-6 sm:pt-10">
      <Link href="/#projects" className="label line-link py-1 text-muted hover:text-ink">
        All projects
      </Link>
      <header className="mt-10 grid gap-x-12 gap-y-6 md:mt-16 md:grid-cols-[8fr_4fr] md:items-end">
        <h1
          className={`display text-balance ${
            project.title.length > 12 ? "text-[clamp(2.5rem,6vw,4.5rem)]" : "text-[clamp(4rem,13vw,10rem)]"
          }`}
        >
          <SharedTitle slug={project.slug}>{project.title}</SharedTitle>
        </h1>
        <div>
          <p className="label text-muted">
            {project.kind}, {project.dates}
          </p>
          <p className="mt-3 text-base sm:text-lg">{project.summary}</p>
        </div>
      </header>

      <div className="my-14 md:my-20 md:ml-[calc((100%-3rem)/3+3rem)]">
        <CaseDrawing slug={project.slug} />
      </div>

      <Part title="Problem">
        <p>{project.problem}</p>
      </Part>
      <Part title="Approach">
        <ul className="-mt-1 space-y-4">
          {project.approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </Part>
      <Part title="Result">
        <ul className="space-y-4">
          {project.result.map((item) => (
            <li key={item}>
              <Fact value={item} />
            </li>
          ))}
        </ul>
      </Part>
      <Part title="Tools">
        <p>{project.tools.join(", ")}</p>
        {project.link && (
          <p className="mt-4">
            <Fact value={project.link}>
              <a href={project.link} className="underline underline-offset-4 hover:text-accent">
                View the code on GitHub
              </a>
            </Fact>
          </p>
        )}
      </Part>

      <nav aria-label="Next project" className="border-t border-line py-14 md:py-20">
        <Link href={`/projects/${next.slug}`} className="group block">
          <span className="label text-muted">Next project</span>
          <span className="display mt-2 block text-[clamp(1.875rem,4.5vw,3.25rem)] text-balance transition-colors duration-150 group-hover:text-accent">
            <SharedTitle slug={next.slug}>{next.title}</SharedTitle>
          </span>
        </Link>
      </nav>
    </article>
    </PageTransition>
  );
}
