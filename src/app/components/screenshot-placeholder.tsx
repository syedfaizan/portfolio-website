type ScreenshotPlaceholderProps = {
  /** Short caption for the missing screenshot. */
  title: string;
  /** What the screenshot should show, used as guidance for the author. */
  description: string;
  /** Public path the finished image should live at. */
  image: string;
};

/**
 * A deliberate placeholder for a hand-taken screenshot. Replace the usage in
 * the post with a normal `<img>` (or `<figure>`) once the image exists.
 */
export function ScreenshotPlaceholder({
  title,
  description,
  image,
}: ScreenshotPlaceholderProps) {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-dashed border-line-strong bg-card">
      <div className="flex min-h-48 flex-col items-center justify-center gap-2 px-6 py-10 text-center">
        <span className="font-label text-[10px] uppercase tracking-[0.22em] text-muted">
          Screenshot placeholder
        </span>
        <p className="font-heading text-lg font-semibold text-ink">{title}</p>
        <p className="max-w-md text-xs leading-relaxed text-ink-soft">
          {description}
        </p>
      </div>
      <figcaption className="border-t border-dashed border-line px-4 py-3 text-center font-label text-[10px] uppercase tracking-wide text-muted">
        Replace with <code className="text-ink normal-case">{image}</code> · 1600 px wide
      </figcaption>
    </figure>
  );
}
