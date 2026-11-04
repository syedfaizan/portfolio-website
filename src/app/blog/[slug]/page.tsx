import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import personalInfo from "@/app/personal-info.json";
import {
  formatPostDate,
  getAdjacentPosts,
  getPost,
  posts,
} from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Every post is prerendered. Requiring a static result means an unknown slug is
 * resolved to a real 404 instead of a streamed partial shell.
 */
export const ensureStatic = "navigation";

/**
 * `params` is read synchronously by this page; posts are already prerendered,
 * so there is nothing to stream and blocking here is the honest behaviour.
 */
export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {
      title: "Post not found",
      robots: { index: false, follow: false },
    };
  }

  const url = `/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/blog/rss.xml" },
    },
    openGraph: {
      type: "article",
      url,
      siteName: "Syed Faizan — Portfolio",
      title: post.title,
      description: post.description,
      publishedTime: new Date(`${post.date}T00:00:00Z`).toISOString(),
      modifiedTime: new Date(
        `${post.updated ?? post.date}T00:00:00Z`
      ).toISOString(),
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const { Content } = post;
  const { newer, older } = getAdjacentPosts(post.slug);
  const url = `${SITE_URL}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: new Date(`${post.date}T00:00:00Z`).toISOString(),
    dateModified: new Date(
      `${post.updated ?? post.date}T00:00:00Z`
    ).toISOString(),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Person",
      name: personalInfo.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: personalInfo.name,
      url: SITE_URL,
    },
    keywords: (post.tags ?? []).join(", "),
    articleSection: post.tags?.[0],
    inLanguage: "en",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Writing",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: url,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Link
        href="/blog"
        className="font-label text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
      >
        ← All writing
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-[11px] uppercase tracking-[0.18em] text-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {post.readingTime ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </>
          ) : null}
          {post.updated ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Updated {formatPostDate(post.updated)}</span>
            </>
          ) : null}
        </div>

        <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-7 text-ink-soft">
          {post.description}
        </p>

        {(post.tags ?? []).length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {(post.tags ?? []).map((tag) => (
              <li
                key={tag}
                className="chip rounded-full px-2.5 py-0.5 font-label text-[10px] uppercase tracking-wide"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <hr className="my-8 border-line" />

      <article>
        <Content />
      </article>

      <footer className="mt-14 border-t border-line pt-8">
        <p className="text-sm leading-relaxed text-ink-soft">
          Found this useful, or disagree with it?{" "}
          <Link
            href="/contact"
            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-deep"
          >
            Send me a note
          </Link>
          .
        </p>

        {newer || older ? (
          <nav
            aria-label="More posts"
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {newer ? (
              <Link
                href={`/blog/${newer.slug}`}
                className="panel panel-hover p-5"
              >
                <span className="font-label text-[10px] uppercase tracking-[0.18em] text-muted">
                  ← Newer
                </span>
                <span className="mt-1 block font-heading text-base font-semibold text-ink">
                  {newer.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}

            {older ? (
              <Link
                href={`/blog/${older.slug}`}
                className="panel panel-hover p-5 sm:text-right"
              >
                <span className="font-label text-[10px] uppercase tracking-[0.18em] text-muted">
                  Older →
                </span>
                <span className="mt-1 block font-heading text-base font-semibold text-ink">
                  {older.title}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </footer>
    </div>
  );
}
