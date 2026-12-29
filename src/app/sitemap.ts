import type { MetadataRoute } from "next";
import { projects } from "@/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, ...projects.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}` }))];
}
