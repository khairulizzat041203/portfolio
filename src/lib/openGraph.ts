import type { Metadata } from "next";
import { hero, person, seo } from "@/content";

/** Link preview details shared by every page. */
export const openGraph: Metadata["openGraph"] = {
  type: "website",
  locale: "en_MY",
  siteName: person.shortName.join(" "),
  title: seo.title,
  description: seo.description,
  url: "/",
  // The file is app/opengraph-image.png. Pages that set their own title need it named here.
  images: [
    {
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: `${person.shortName.join(" ")}. ${hero.tagline.before} ${hero.tagline.wide} ${hero.tagline.after}`,
    },
  ],
};
