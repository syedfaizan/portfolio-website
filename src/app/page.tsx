import type { Metadata } from "next";
import Link from "next/link";
import personalInfo from "./personal-info.json";
import { SocialLinks } from "./components/social-links";
import { SITE_URL } from "@/lib/site";
import SplitText from "@/components/react-bits/SplitText";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import DotGrid from "@/components/react-bits/DotGrid";

const description =
  "Syed Faizan is a Technical Lead with 12 years of experience building production web platforms with React, Next.js, TypeScript and Node.js. Selected work, experience and contact.";

export const metadata: Metadata = {
  title: { absolute: "Syed Faizan — Technical Lead" },
  description,
  alternates: { canonical: "/" },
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

const capabilities = [
  {
    number: "01",
    title: "Frontend architecture",
    description:
      "React and Next.js application structure, design systems and state management for large, content-heavy products.",
  },
  {
    number: "02",
    title: "Full-stack delivery",
    description:
      "Node.js and NestJS services, GraphQL and REST APIs, commerce integrations and data flows that hold up under real traffic.",
  },
  {
    number: "03",
    title: "Performance and quality",
    description:
      "Core Web Vitals, caching and build tooling, plus code review and mentoring for small product teams.",
  },
];

export default function HomePage() {
  const featuredProject = personalInfo.projects[0];
  const otherProjects = personalInfo.projects.slice(1, 3);
  const recentRoles = personalInfo.experience.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <section className="relative isolate grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-start md:gap-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_90%_at_30%_20%,#000_55%,transparent_100%)]"
        >
          <DotGrid
            dotSize={4}
            gap={22}
            baseColor="#cfc9bc"
            activeColor="#15803d"
            proximity={130}
            glow={0.35}
            swell={0.5}
            stretch={0.35}
            intro={true}
            clickShock={false}
            opacity={0.55}
          />
        </div>
        <div>
          <p className="font-label inline-flex items-center gap-2 text-[11px] text-ink-soft">
            <span className="h-1.5 w-1.5 bg-accent" />
            Syed Faizan · Technical Lead
          </p>

          <SplitText
            tag="h1"
            text="Commerce and media platforms, built to stay up."
            className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            splitType="words"
            delay={45}
            duration={0.55}
            trigger="load"
            effect="rise"
            textAlign="left"
          />

          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-ink-soft md:text-base">
            12 years with React, Next.js, TypeScript and Node.js, building
            e-commerce and media platforms for clients in the UAE and India.
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-ink-soft">
            I lead frontend architecture, ship full-stack features and care
            about the performance, maintainability and operational details that
            keep a product reliable.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/resume#projects"
              className="btn-primary rounded-lg px-5 py-2.5 text-sm font-medium"
            >
              View selected work
            </Link>
            <Link
              href="/resume"
              className="btn-outline rounded-lg px-5 py-2.5 text-sm font-medium"
            >
              Resume
            </Link>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <aside className="panel p-6 md:mt-1">
          <p className="font-label text-[11px] text-muted">
            Currently
          </p>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-label text-[10px] text-muted">
                Role
              </dt>
              <dd className="mt-0.5 text-ink">Technical Lead (React) at NuLogic</dd>
            </div>
            <div>
              <dt className="font-label text-[10px] text-muted">
                Location
              </dt>
              <dd className="mt-0.5 text-ink">{personalInfo.location}</dd>
            </div>
            <div>
              <dt className="font-label text-[10px] text-muted">
                Focus
              </dt>
              <dd className="mt-0.5 text-ink">
                Frontend architecture · Node.js · performance
              </dd>
            </div>
            <div>
              <dt className="font-label text-[10px] text-muted">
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
        <div className="max-w-2xl">
          <p className="font-label text-[11px] text-muted">
            What I do
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Product engineering, end to end
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {capabilities.map((capability) => (
            <SpotlightCard
              key={capability.number}
              theme="light"
              spotlightColor="#15803d"
              intensity={0.07}
              spotlightSize={220}
              softness={0.85}
              borderGlow={0.5}
              flare={false}
              grain={0}
              style={{ borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 1px 2px rgba(28, 25, 23, 0.05)" }}
            >
              <p className="font-label text-[10px] text-muted">
                {capability.number}
              </p>
              <h3 className="mt-3 font-heading text-lg font-semibold tracking-tight text-ink">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {capability.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-10 md:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-label text-[11px] text-muted">
              Work
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Selected projects
            </h2>
          </div>
          <Link
            href="/resume#projects"
            className="font-label text-xs text-accent transition-colors hover:text-accent-deep"
          >
            Full work history →
          </Link>
        </div>

        <article className="panel panel-hover mt-6 p-7 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="font-heading text-xl font-semibold tracking-tight text-ink">
              {featuredProject.title}
            </h3>
            <span className="chip shrink-0 rounded-md px-2 py-0.5 font-label text-[11px]">
              Featured
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {featuredProject.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {featuredProject.tags.map((tag) => (
              <span
                key={tag}
                className="chip font-label rounded-md px-2.5 py-1 text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
          {featuredProject.link !== "#" ? (
            <a
              href={featuredProject.link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-label text-xs font-medium text-accent transition-colors hover:text-accent-deep"
            >
              Visit rivolishop.com ↗
            </a>
          ) : null}
        </article>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {otherProjects.map((project) => (
            <article key={project.title} className="panel panel-hover p-6">
              <h3 className="font-heading text-lg font-semibold tracking-tight text-ink">
                {project.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="chip font-label rounded-md px-2 py-0.5 text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-10 md:mt-20">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12">
          <div>
            <p className="font-label text-[11px] text-muted">
              Experience
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Recent roles
            </h2>

            <ol className="mt-6 space-y-4">
              {recentRoles.map((job) => (
                <li key={`${job.role}-${job.period}`} className="panel p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-sm font-semibold text-ink">{job.role}</p>
                    <span className="font-label text-[10px] text-muted">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-accent">
                    {job.company.split("\n")[0]}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                    {job.achievements[0]}
                  </p>
                </li>
              ))}
            </ol>

            <Link
              href="/resume#resume"
              className="mt-5 inline-flex font-label text-xs text-accent transition-colors hover:text-accent-deep"
            >
              View full experience →
            </Link>
          </div>

          <div>
            <p className="font-label text-[11px] text-muted">
              Toolkit
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Core stack
            </h2>

            <div className="mt-6 space-y-4">
              {personalInfo.skills.map((group) => (
                <div key={group.category}>
                  <p className="mb-2 text-[11px] font-semibold text-ink-soft">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="chip font-label rounded-md px-2 py-0.5 text-[11px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-10 md:mt-20">
        <div className="panel relative p-8 text-center sm:p-12">
          <p className="font-label text-xs text-muted">
            Open to work
          </p>
          <h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Let&apos;s build something reliable.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
            Open to Technical Lead and senior engineering roles. Email is the
            best way to reach me.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="btn-primary rounded-lg px-6 py-3 text-sm font-medium"
            >
              Contact
            </Link>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-outline rounded-lg px-6 py-3 text-sm font-medium"
            >
              Email
            </a>
          </div>
          <p className="mt-4 text-xs text-muted">
            Replies usually within 24 hours.
          </p>
        </div>
      </section>
    </div>
  );
}
