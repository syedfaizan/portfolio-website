/* eslint-disable @next/next/no-img-element */
import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/**
 * Typography for MDX content. Kept here (rather than in a global `prose` class)
 * so the notes inherit the same flat editorial language as the rest of the
 * site: Roboto with a pixel display accent, ink-on-paper text and a single
 * green accent.
 */
const components: MDXComponents = {
  h1: (props) => (
    <h1
      className="mt-2 mb-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="mt-12 mb-4 scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 mb-3 scroll-mt-24 font-heading text-xl font-semibold text-ink"
      {...props}
    />
  ),
  h4: (props) => (
    <h4 className="mt-6 mb-2 font-heading text-lg font-semibold text-ink" {...props} />
  ),
  p: (props) => (
    <p className="my-5 text-[15px] leading-7 text-ink-soft" {...props} />
  ),
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link
        href={href}
        className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-deep"
        {...props}
      />
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-deep"
        {...props}
      />
    ),
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  ul: (props) => (
    <ul
      className="my-5 list-disc space-y-2 pl-5 text-[15px] leading-7 text-ink-soft marker:text-accent"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="my-5 list-decimal space-y-2 pl-5 text-[15px] leading-7 text-ink-soft marker:text-accent"
      {...props}
    />
  ),
  li: (props) => <li className="pl-1" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-8 border-l-2 border-accent/60 pl-5 font-heading text-lg italic leading-8 text-ink-soft"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-line" />,
  code: (props) => (
    <code
      className="rounded bg-[#f0ede6] px-1.5 py-0.5 font-code text-[0.85em] text-ink"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border border-line bg-[#1c1917] p-4 font-code text-[13px] leading-6 text-[#f5f5f4] [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table
        className="w-full border-collapse text-left text-sm text-ink-soft"
        {...props}
      />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-line-strong px-3 py-2 font-label text-[11px] uppercase tracking-wide text-ink"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-line px-3 py-2 align-top" {...props} />
  ),
  img: ({ alt = "", ...props }) => (
    <img
      alt={alt}
      className="my-6 w-full rounded-xl border border-line"
      loading="lazy"
      {...props}
    />
  ),
  figure: (props) => <figure className="my-6" {...props} />,
  figcaption: (props) => (
    <figcaption
      className="mt-2 text-center font-label text-[11px] uppercase tracking-wide text-muted"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
