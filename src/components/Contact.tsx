import type { ReactNode } from "react";
import { person } from "@/content";
import { CopyEmail } from "./CopyEmail";
import { Fact } from "./Fact";
import { SectionShell } from "./SectionShell";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-t border-line py-4">
      <dt className="label text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Contact() {
  return (
    <SectionShell id="contact">
      <div className="mt-10 grid gap-12 md:mt-16 md:grid-cols-[7fr_5fr]">
        <div>
          <a href={`mailto:${person.email}`} className="line-link text-xl break-all sm:text-[1.875rem]">
            {person.email}
          </a>
          <div className="mt-6">
            <CopyEmail />
          </div>
        </div>
        <dl className="border-b border-line text-base">
          <Row label="Available">{person.availability.replace("Available f", "F")}</Row>
          <Row label="Based in">{person.location}</Row>
          <Row label="LinkedIn">
            <a href={person.linkedin} className="line-link break-words">
              {person.linkedin.split("/in/")[1]}
            </a>
          </Row>
          <Row label="GitHub">
            <Fact value={person.github}>
              <a href={person.github} className="line-link">
                {person.github.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            </Fact>
          </Row>
          <Row label="Resume">
            <Fact value={person.resume}>
              <a
                href={person.resume}
                download
                className="inline-block rounded-[2px] border border-line-strong px-4 py-2 font-semibold transition-[scale,border-color] duration-150 ease-out hover:border-ink active:scale-[.97]"
              >
                Download PDF
              </a>
            </Fact>
          </Row>
        </dl>
      </div>
    </SectionShell>
  );
}
