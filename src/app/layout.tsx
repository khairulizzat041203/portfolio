import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { person, seo } from "@/content";
import { openGraph } from "@/lib/openGraph";
import { siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { display, mono, text } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s | ${person.shortName.join(" ")}` },
  description: seo.description,
  authors: [{ name: person.fullName }],
  openGraph,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0e100f",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main"
          className="label absolute left-4 z-20 -translate-y-full bg-ink px-4 py-3 text-bg focus:translate-y-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <footer className="border-t border-line">
          <p className="page label py-6 text-muted">
            {person.fullName}, {person.location}
          </p>
        </footer>
      </body>
    </html>
  );
}
