# Khairul Izzat: portfolio

A portfolio for an AI / machine learning developer. Built with Next.js, TypeScript, Tailwind CSS and Motion. The design is explained in [DESIGN.md](DESIGN.md).

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.18 or newer. Open a terminal in this folder:

```
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. The page updates when you save a file. Press `Ctrl+C` in the terminal to stop.

On a Mac or Linux, write `npm` instead of `npm.cmd`.

## Change the words

All the text is in [src/content.ts](src/content.ts). You do not need to touch any other file.

**Fill in a missing fact.** Missing facts look like `todo("resume PDF file")` and show on the site as `[ADD: resume PDF file]`. Replace the whole `todo(...)` with your text in quotes:

```ts
resume: todo("resume PDF file") as string,   // before
resume: "/resume.pdf",                       // after
```

List everything still missing:

```
npm.cmd run placeholders
```

**Add your resume.** Put the PDF in the `public` folder, for example `public/resume.pdf`, then set `resume: "/resume.pdf"`. A download button appears in the hero and in the contact section. Check that the PDF has no street address or phone number, because the site is public.

**Add a project.** Copy an entry in `projects` and give it a new `slug`, which becomes its address: `/projects/your-slug`. The three existing projects have their own drawings in `src/components/drawings`. A new project works without one.

**Keep it safe to publish.** Describe internship work in general terms: no company data, internal names or screenshots.

## Check it before publishing

```
npm.cmd run lint
npm.cmd test
npm.cmd run build
```

`npm.cmd test` checks that the bars in the "Explain a prediction" demo always add up to the score.

## Publish on Vercel

1. Create an empty repository on GitHub, then push this folder to it.
2. Sign in at https://vercel.com with GitHub, choose **Add New > Project** and pick the repository.
3. Leave every setting as it is and press **Deploy**.

Each later push to `main` publishes again by itself.

If you connect your own domain, add an environment variable in Vercel called `NEXT_PUBLIC_SITE_URL` with the full address, such as `https://example.com`, and deploy again. Link previews and search engines use it.

## Secrets

The site needs no secrets. If you add any, put them in `.env.local`, which git ignores, and list only their names in `.env.example`.

## Where things are

| Path | What it is |
|---|---|
| `src/content.ts` | All the text |
| `src/app/globals.css` | Colours, type styles and motion |
| `src/app` | Pages, icons and the link preview image |
| `src/components` | Sections of the page |
| `src/components/drawings` | The project drawings |
| `src/lib/nameField.ts` | The interactive name in the hero |
| `src/lib/explain.ts` | The made-up model behind the demo |

The link preview image, `src/app/opengraph-image.png`, is a picture of the hero. If you change your name, role or tagline, replace it with a new 1200 x 630 PNG.
