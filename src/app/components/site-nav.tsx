"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteNav() {
  const pathname = usePathname();
  const isResume = pathname === "/resume";
  const isList = pathname === "/list";
  const onPortfolio = isResume || isList;

  // The section anchors only exist on the two portfolio layouts, so from any
  // other page they have to point at the resume first.
  const sectionHref = (hash: string) => (onPortfolio ? hash : `/resume${hash}`);

  const navLinks = [
    { href: "/resume", label: "Resume" },
    { href: sectionHref("#projects"), label: "Projects" },
    { href: sectionHref("#resume"), label: "Experience" },
    { href: "/blog", label: "Articles" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/blog") return pathname.startsWith("/blog");
    if (href === "/resume") return onPortfolio;
    if (href === "/contact") return pathname === "/contact";
    return false;
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2">
          <Image
            src="/logo.png"
            alt="Syed Faizan logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-sm"
            priority
          />
          <span className="font-heading text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
            Syed Faizan<span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 text-sm lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 transition-colors hover:bg-card hover:text-ink ${
                isActive(link.href) ? "text-ink" : "text-ink-soft"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Compact navigation for phones and tablets, where the full row
              does not fit next to the layout toggle. */}
          <div className="flex items-center gap-1 text-sm lg:hidden">
            <Link
              href="/blog"
              aria-current={isActive("/blog") ? "page" : undefined}
              className={`rounded-md px-2.5 py-1.5 transition-colors hover:bg-card hover:text-ink ${
                isActive("/blog") ? "text-ink" : "text-ink-soft"
              }`}
            >
              Articles
            </Link>
            <Link
              href="/resume"
              aria-current={onPortfolio ? "page" : undefined}
              className={`rounded-md px-2.5 py-1.5 transition-colors hover:bg-card hover:text-ink ${
                onPortfolio ? "text-ink" : "text-ink-soft"
              }`}
            >
              Resume
            </Link>
          </div>

          {/* The layout switch only makes sense on the two resume layouts. */}
          {onPortfolio ? (
            <div className="hidden items-center gap-0.5 rounded-lg border border-line p-0.5 font-label text-[11px] lg:flex">
              <Link
                href="/resume"
                aria-current={isResume ? "page" : undefined}
                className={
                  isResume
                    ? "rounded-md bg-ink px-2.5 py-1 text-paper"
                    : "rounded-md px-2.5 py-1 text-ink-soft transition-colors hover:text-ink"
                }
              >
                Grid
              </Link>
              <Link
                href="/list"
                aria-current={isList ? "page" : undefined}
                className={
                  isList
                    ? "rounded-md bg-ink px-2.5 py-1 text-paper"
                    : "rounded-md px-2.5 py-1 text-ink-soft transition-colors hover:text-ink"
                }
              >
                List
              </Link>
            </div>
          ) : null}

          <Link
            href="/contact"
            className="btn-primary hidden rounded-lg px-3.5 py-1.5 text-xs font-medium sm:inline-flex"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </nav>
  );
}
