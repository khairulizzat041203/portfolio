const publicAddress = "https://khairulizzat.vercel.app";

/** The site's address, used in link previews and the sitemap. NEXT_PUBLIC_SITE_URL overrides it. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL ? publicAddress : "http://localhost:3000");
