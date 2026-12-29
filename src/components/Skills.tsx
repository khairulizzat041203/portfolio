import { skills } from "@/content";
import { SectionShell } from "./SectionShell";

export function Skills() {
  return (
    <SectionShell id="skills">
      <dl className="mt-10 border-b border-line md:mt-16">
        {skills.map(({ group, items }) => (
          <div key={group} className="grid gap-x-12 gap-y-4 border-t border-line py-6 md:grid-cols-[3fr_9fr] md:py-8">
            <dt className="text-base text-muted md:pt-1.5">{group}</dt>
            <dd>
              <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                {items.map(({ name, usedIn }) => (
                  <li key={name} className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className="display text-xl md:text-[1.875rem]">{name}</span>
                    {usedIn && <span className="label text-muted">{usedIn}</span>}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  );
}
