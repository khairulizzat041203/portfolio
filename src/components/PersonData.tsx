import { education, isPlaceholder, person, seo } from "@/content";
import { siteUrl } from "@/lib/site";

/** Tells search engines who this site is about. */
export function PersonData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.fullName,
    alternateName: person.shortName.join(" "),
    description: seo.description,
    url: siteUrl,
    sameAs: [person.linkedin, person.github].filter((link) => !isPlaceholder(link)),
    alumniOf: education.map((name) => ({ "@type": "CollegeOrUniversity", name })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
