import { hero, isPlaceholder, person } from "@/content";
import { Magnetic } from "./Magnetic";
import { NameCanvas } from "./NameCanvas";

const button =
  "inline-block rounded-[2px] border px-5 py-3 text-base font-semibold transition-[scale,background-color,color] duration-150 ease-out active:scale-[.97]";

export function Hero() {
  return (
    <section
      aria-labelledby="name"
      className="relative isolate flex min-h-[calc(100svh-var(--header))] flex-col justify-between gap-6 pt-6 pb-8 sm:pt-10 sm:pb-12"
    >
      <div aria-hidden="true" className="landscape absolute inset-x-0 -top-(--header) bottom-0 -z-1" />
      <div className="page">
        <h1 id="name" className="label sm:text-sm">
          {person.fullName}
          <span className="sr-only">, </span>
          <span className="block text-muted">{person.role}</span>
        </h1>
      </div>

      <NameCanvas words={person.shortName} button={hero.lookInside} />

      <div className="page grid items-end gap-x-12 gap-y-6 md:grid-cols-[7fr_5fr]">
        <p className="display max-w-[15em] text-[clamp(2rem,3.6vw,3.25rem)] text-balance">
          {hero.tagline.before} <span className="wide text-accent">{hero.tagline.wide}</span>{" "}
          {hero.tagline.after}
        </p>
        <div>
          <p className="max-w-[40ch] text-base sm:text-lg">
            {hero.intro} {person.availability}.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#projects" className={`${button} border-ink bg-ink text-bg hover:border-accent hover:bg-accent`}>
                {hero.primaryAction}
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${person.email}`} className={`${button} border-line-strong hover:border-ink hover:bg-ink hover:text-bg`}>
                {hero.secondaryAction}
              </a>
            </Magnetic>
            {!isPlaceholder(person.resume) && (
              <a href={person.resume} download className={`${button} border-line-strong hover:border-ink hover:bg-ink hover:text-bg`}>
                {hero.resumeAction}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
