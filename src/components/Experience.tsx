import { experience, experienceNote, type Job } from "@/content";
import { SectionShell } from "./SectionShell";

const parse = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return { year, month: month as number | undefined };
};

const firstYear = Math.min(...experience.map((job) => parse(job.start).year));
const lastYear = Math.max(...experience.map((job) => parse(job.end).year));
const months = (lastYear - firstYear + 1) * 12;
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);

const percent = (month: number) => `${(month / months) * 100}%`;

/** Positions in months from the first January. Year-only dates cover the whole year. */
function measure(job: Job) {
  const from = parse(job.start);
  const to = parse(job.end);
  const start = (from.year - firstYear) * 12 + (from.month ?? 1) - 1;
  const end = (to.year - firstYear) * 12 + (to.month ?? 12);
  return {
    start,
    end,
    solidStart: from.month ? start : start + 12,
    solidEnd: to.month ? end : end - 12,
  };
}

function Bar({ job }: { job: Job }) {
  const { start, end, solidStart, solidEnd } = measure(job);
  const work = job.kind === "Work";
  const share = (length: number) => `${(length / (end - start)) * 100}%`;
  const exact = solidStart === start && solidEnd === end;
  return (
    <div aria-hidden="true" className="relative h-10 md:h-full md:min-h-20">
      {years.map((year, index) => (
        <span key={year} className="absolute inset-y-0 w-px bg-line" style={{ left: percent(index * 12) }} />
      ))}
      <span
        className={`draw-x absolute top-3 h-4 ${exact ? "" : "border-[1.5px] border-ink"}`}
        style={{ left: percent(start), width: percent(end - start) }}
      >
        <span
          className={`absolute inset-y-0 ${work ? "bg-accent" : "bg-ink"}`}
          style={{ left: share(solidStart - start), width: share(solidEnd - solidStart) }}
        />
      </span>
    </div>
  );
}

export function Experience() {
  const columns = "md:grid md:grid-cols-[6fr_6fr] md:gap-x-12";
  return (
    <SectionShell id="experience">
      <div className={`${columns} mt-10 md:mt-16`} aria-hidden="true">
        <div className="relative h-8 md:col-start-2">
          {years.map((year, index) => (
            <span key={year} className="label absolute text-muted" style={{ left: percent(index * 12) }}>
              <span className="sm:hidden">&rsquo;{String(year).slice(2)}</span>
              <span className="max-sm:hidden">{year}</span>
            </span>
          ))}
        </div>
      </div>
      <ol className="border-b border-line">
        {experience.map((job) => (
          <li key={job.place} className={`${columns} border-t border-line`}>
            <div className="pt-6 pb-4 md:pb-8">
              <p className="label text-muted">
                {job.kind}, {job.dates}
              </p>
              <h3 className="mt-2 text-xl leading-snug font-semibold text-balance">{job.role}</h3>
              <p className="text-base text-muted">{job.place}</p>
              {job.points && (
                <ul className="mt-4 max-w-[52ch] text-base">
                  {job.points.map((point) => (
                    <li key={point} className="py-1 text-pretty">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Bar job={job} />
          </li>
        ))}
      </ol>
      <p className="label mt-4 text-muted">{experienceNote}</p>
    </SectionShell>
  );
}
