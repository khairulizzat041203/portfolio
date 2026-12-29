import type { Metadata } from "next";
import Link from "next/link";
import { NameCanvas } from "@/components/NameCanvas";
import { notFoundPage } from "@/content";

export const metadata: Metadata = { title: notFoundPage.title };

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100svh-var(--header)-4.5rem)] flex-col justify-center gap-10 py-10">
      <NameCanvas words={["404"]} button={notFoundPage.lookInside} />
      <div className="page">
        <h1 className="display text-[clamp(2.5rem,6vw,4.5rem)]">{notFoundPage.title}</h1>
        <p className="mt-4 max-w-[44ch]">{notFoundPage.text}</p>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
          <Link href="/" className="underline underline-offset-4 hover:text-accent">
            {notFoundPage.home}
          </Link>
          <Link href="/#projects" className="underline underline-offset-4 hover:text-accent">
            {notFoundPage.projects}
          </Link>
        </p>
      </div>
    </div>
  );
}
