import type { MDXContent } from "mdx/types";

import * as boringFrontendArchitecture from "@/content/blog/boring-frontend-architecture.mdx";
import * as ollamaUsbLocalLlm from "@/content/blog/ollama-usb-4gb-local-llm.mdx";
import * as reactPrReviewChecklist from "@/content/blog/react-pr-review-checklist.mdx";
import * as serverComponentsTeamBoundaries from "@/content/blog/server-components-team-boundaries.mdx";

export type BlogPostMeta = {
  /** Post title, used in the `<title>`, headings, RSS and structured data. */
  title: string;
  /** Short summary for listings, search results and social cards. */
  description: string;
  /** Publication date in `YYYY-MM-DD` form. */
  date: string;
  /** Optional ISO date for the last meaningful update. */
  updated?: string;
  /** Optional list of topic tags. */
  tags?: string[];
  /** Optional human-readable reading time, e.g. `6 min read`. */
  readingTime?: string;
  /** Draft posts are built nowhere: no listing, sitemap entry or route. */
  draft?: boolean;
};

type BlogPostModule = {
  default: MDXContent;
  metadata: BlogPostMeta;
};

export type BlogPost = BlogPostMeta & {
  slug: string;
  Content: MDXContent;
};

/**
 * Every post must be registered here so it can be statically imported (and
 * therefore statically generated). Add one import and one entry per new file in
 * `src/content/blog`.
 */
const registry: Record<string, BlogPostModule> = {
  "boring-frontend-architecture": boringFrontendArchitecture,
  "ollama-usb-4gb-local-llm": ollamaUsbLocalLlm,
  "react-pr-review-checklist": reactPrReviewChecklist,
  "server-components-team-boundaries": serverComponentsTeamBoundaries,
};

/** Published posts, newest first. */
export const posts: BlogPost[] = Object.entries(registry)
  .map(([slug, { default: Content, metadata }]) => ({
    slug,
    Content,
    ...metadata,
  }))
  .filter((post) => !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Newer and older neighbours for the post footer, if they exist. */
export function getAdjacentPosts(slug: string): {
  newer?: BlogPost;
  older?: BlogPost;
} {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};

  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

/** Formats an ISO date as a stable, human-readable date (e.g. 28 October 2026). */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/** Every tag in use, ordered by how often it appears. */
export function getAllTags(): string[] {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag);
}
