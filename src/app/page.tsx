import type { Metadata } from "next";
import Link from "next/link";
import personalInfo from "./personal-info.json";
import { SocialLinks } from "./components/social-links";
import { formatPostDate, getAllTags, posts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const description =
  "Syed Faizan is a Technical Lead with 11.5 years of experience in React, Next.js, TypeScript and Node.js. Articles on architecture, tooling and local models.";

export const metadata: Metadata = {
  title: { absolute: "Syed Faizan — Technical Lead" },
  description,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/blog/rss.xml" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Syed Faizan — Portfolio",
    title: "Syed Faizan — Technical Lead",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Faizan — Technical Lead",
    description,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${personalInfo.name} — Technical Lead`,
  url: SITE_URL,
  description,
  inLanguage: "en",
  author: {
    "@type": "Person",
    name: personalInfo.name,
    url: SITE_URL,
    sameAs: [personalInfo.github, personalInfo.linkedin],
  },
};

export default function HomePage() {
  const latestPosts = posts.slice(0, 3);
  const topics = getAllTags().slice(0, 6);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <section className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-start md:gap-12">
        <div>
          <p className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
            <span className="h-1.5 w-1.5 bg-accent" />
            Syed Faizan · Technical Lead
          </p>

          <h1 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            I build web platforms. I write about the{" "}
            <span className="text-gradient-green italic">
              engineering decisions
            </span>{" "}
            behind them.
          </h1>

          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-ink-soft md:text-base">
            11.5 years with React, Next.js, TypeScript and Node.js, mostly on
            e-commerce and media platforms for clients in the UAE and India.
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-ink-soft">
            Articles cover architecture, code review, developer tooling and
            local language models.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/blog"
              className="btn-primary rounded-lg px-5 py-2.5 text-sm font-medium"
            >
              Read articles
            </Link>
            <Link
              href="/contact"
              className="btn-outline rounded-lg px-5 py-2.5 text-sm font-medium"
            >
              Contact
            </Link>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <aside className="panel p-6 md:mt-1">
          <p className="font-label text-[11px] uppercase tracking-[0.2em] text-accent">
            Currently
          </p>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-label text-[10px] uppercase tracking-wide text-muted">
                Role
              </dt>
              <dd className="mt-0.5 text-ink">Technical Lead (React) at NuLogic</dd>
            </div>
            <div>
              <dt className="font-label text-[10px] uppercase tracking-wide text-muted">
                Location
              </dt>
              <dd className="mt-0.5 text-ink">{personalInfo.location}</dd>
            </div>
            <div>
              <dt className="font-label text-[10px] uppercase tracking-wide text-muted">
                Focus
              </dt>
              <dd className="mt-0.5 text-ink">
                Frontend architecture · Node.js · local models
              </dd>
            </div>
            <div>
              <dt className="font-label text-[10px] uppercase tracking-wide text-muted">
                Status
              </dt>
              <dd className="mt-0.5 text-ink">
                Open to Technical Lead and senior engineering roles
              </dd>
            </div>
          </dl>
          <div className="mt-5 border-t border-line pt-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="font-label text-xs text-accent transition-colors hover:text-accent-deep"
            >
              {personalInfo.email}
            </a>
          </div>
        </aside>
      </section>

      <section className="mt-16 border-t border-line pt-10 md:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-accent">
              Articles
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Latest articles
            </h2>
          </div>
          <Link
            href="/blog"
            className="font-label text-xs text-accent transition-colors hover:text-accent-deep"
          >
            All articles →
          </Link>
        </div>

        <ol className="mt-6 divide-y divide-line border-y border-line">
          {latestPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-1.5 py-5 sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
              >
                <time
                  dateTime={post.date}
                  className="font-label text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  {formatPostDate(post.date)}
                </time>
                <span>
                  <span className="block font-heading text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                    {post.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                    {post.description}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="hidden font-label text-sm text-muted transition-colors group-hover:text-accent sm:block"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <ul className="mt-5 flex flex-wrap items-center gap-2">
          <li className="font-label text-[10px] uppercase tracking-[0.18em] text-muted">
            Topics
          </li>
          {topics.map((tag) => (
            <li
              key={tag}
              className="chip rounded-full px-2.5 py-0.5 font-label text-[10px] uppercase tracking-wide"
            >
              {tag}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-line pt-10 md:mt-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-accent">
              Resume
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Experience and projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Full work history, selected projects, education and tools.
            </p>
          </div>
          <Link
            href="/resume"
            className="btn-primary shrink-0 rounded-lg px-5 py-2.5 text-sm font-medium"
          >
            View resume →
          </Link>
        </div>

        <p className="mt-6 font-label text-[11px] text-muted">
          Switch to{" "}
          <Link
            href="/list"
            className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-deep"
          >
            list view
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
