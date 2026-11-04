import type { Metadata } from "next";
import Link from "next/link";
import { formatPostDate, getAllTags, posts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing — React, Next.js & frontend leadership",
  description:
    "Notes on building and leading frontend teams: React, Next.js, TypeScript, architecture decisions and the unglamorous work of keeping a codebase healthy.",
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/blog/rss.xml" },
  },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: "Syed Faizan — Portfolio",
    title: "Writing — React, Next.js & frontend leadership",
    description:
      "Notes on building and leading frontend teams: React, Next.js, TypeScript, architecture decisions and the unglamorous work of keeping a codebase healthy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing — React, Next.js & frontend leadership",
    description:
      "Notes on building and leading frontend teams: React, Next.js, TypeScript, architecture decisions and the unglamorous work of keeping a codebase healthy.",
  },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Syed Faizan — Writing",
  description:
    "Notes on React, Next.js, TypeScript and leading frontend teams.",
  url: `${SITE_URL}/blog`,
  author: {
    "@type": "Person",
    name: "Syed Faizan",
    url: SITE_URL,
  },
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
  })),
};

export default function BlogIndexPage() {
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <header className="max-w-2xl">
        <p className="font-label text-xs uppercase tracking-[0.25em] text-accent">
          Writing
        </p>
        <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Notes from the field
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-ink-soft">
          Short, practical essays on React, Next.js and the parts of frontend
          work that happen before the first commit — architecture, review
          culture, and keeping teams unblocked.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="panel mt-10 p-6 text-sm text-ink-soft">
          No posts yet. Check back soon.
        </p>
      ) : (
        <ol className="mt-10 space-y-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <article className="panel panel-hover p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-[11px] uppercase tracking-[0.18em] text-muted">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  {post.readingTime ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </>
                  ) : null}
                </div>

                <h2 className="mt-3 font-heading text-xl font-semibold tracking-tight text-ink md:text-2xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
                  {post.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <ul className="flex flex-wrap gap-2">
                    {(post.tags ?? []).map((tag) => (
                      <li
                        key={tag}
                        className="chip rounded-full px-2.5 py-0.5 font-label text-[10px] uppercase tracking-wide"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-label text-xs text-accent transition-colors hover:text-accent-deep"
                  >
                    Read post →
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-label text-xs text-muted">
        <p>
          {posts.length} {posts.length === 1 ? "post" : "posts"} · Topics:{" "}
          {tags.join(", ")}
        </p>
        <a
          href="/blog/rss.xml"
          className="transition-colors hover:text-accent"
          type="application/rss+xml"
        >
          RSS feed
        </a>
      </div>
    </div>
  );
}
