import Link from "next/link";
import { person, sections } from "@/content";
import { Menu } from "./Menu";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 site-header h-(--header) bg-bg">
      <div className="page flex h-full items-center justify-between gap-6">
        <Link href="/" className="label line-link py-2 font-medium">
          {person.shortName.join(" ")}
        </Link>
        <div className="flex items-center gap-6 md:gap-8">
          <nav aria-label="Main" className="flex gap-8">
            {sections
              .filter((section) => section.inHeader)
              .map((section) => (
                <Link
                  key={section.id}
                  href={`/#${section.id}`}
                  className={`label line-link py-2 text-muted hover:text-ink ${section.id === "contact" ? "" : "max-md:hidden"}`}
                >
                  {section.label}
                </Link>
              ))}
          </nav>
          <ThemeToggle className="label line-link py-2 text-muted hover:text-ink max-md:hidden" />
          <Menu />
        </div>
      </div>
    </header>
  );
}
