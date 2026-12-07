/**
 * Types for MDX files imported as modules.
 *
 * Notes live in `src/content/blog` and export a `metadata` object, which
 * `@next/mdx` re-exports from the compiled module alongside the default
 * content component.
 */
declare module "*.mdx" {
  import type { MDXContent } from "mdx/types";
  import type { BlogPostMeta } from "@/lib/blog";

  export const metadata: BlogPostMeta;

  const MDXContentComponent: MDXContent;
  export default MDXContentComponent;
}
