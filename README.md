# Syed Faizan — Portfolio

Personal portfolio of **Syed Faizan**, a Technical Lead specialising in full-stack JavaScript (React.js, Next.js, TypeScript, Node.js) with 11.5+ years of experience building scalable platforms for e-commerce, media, and enterprise clients.

Built with **Next.js 16** (App Router) and **Tailwind CSS v4**.

## Views

- `/` — Lightweight intro: who I am, what I write about, latest posts, and a link to the résumé
- `/resume` — Grid (bento) résumé layout
- `/list` — Classic list/timeline résumé layout

## Content

All site content lives in [`src/app/personal-info.json`](src/app/personal-info.json) — projects, experience, education, publications, skills, socials, and contact details. Edit that file to update the site.

## Blog

Posts are MDX files in [`src/content/blog`](src/content/blog), rendered by Next.js at build time. Each file starts with an exported `metadata` object:

```mdx
export const metadata = {
  title: "Post title",
  description: "One-sentence summary used for SEO and listings.",
  date: "2026-11-01",
  tags: ["React", "Next.js"],
  readingTime: "6 min read",
};
```

Then register the file in [`src/lib/blog.ts`](src/lib/blog.ts) (one import plus one entry in `registry`) so it is statically imported and prerendered.

- `/blog` — post index, newest first
- `/blog/[slug]` — individual post
- `/blog/rss.xml` — RSS feed

Every post gets its own title/description, canonical URL, Open Graph `article` metadata, `BlogPosting` + `BreadcrumbList` structured data, a sitemap entry, and an RSS item. Set `draft: true` in a post's metadata to keep it out of all of those.

Screenshots live in `public/blog/<slug>/`. Posts can import the `ScreenshotPlaceholder` component from `@/app/components/screenshot-placeholder` while an image is still missing; replace the placeholder with a normal `<img>` once the file exists, and reuse the placeholder's description as the image's `alt` text.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command          | Description                     |
| ---------------- | ------------------------------- |
| `npm run dev`    | Start the dev server            |
| `npm run build`  | Production build                |
| `npm run start`  | Serve the production build      |
| `npm run lint`   | Run ESLint                      |

## Deploy

App Router site, deploys as-is on Vercel with the default Next.js preset. No environment variables or extra configuration required.