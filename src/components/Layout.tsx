import type { ReactNode } from "react";
import { pageImages } from "../config/images";
import { site } from "../config/content";
import type { PageId } from "../types";
import { Img, Mark } from "./ui";

interface Props {
  page: PageId;
  /** Replaces the default full-bleed page image (used by Works). */
  backdrop?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Layout({ page, backdrop, className = "", children }: Props) {
  return (
    <div className={`site-shell page-${page} min-h-screen text-[#f2efe8] ${className}`}>
      {backdrop ?? (
        <div className="page-backdrop" aria-hidden="true">
          {page !== "works" && <Img file={pageImages[page]} fetchPriority="high" />}
        </div>
      )}
      <header className="relative z-30 flex h-20 items-center justify-between px-5 md:h-24 md:px-10 lg:px-14">
        <a href="#/home" className="flex items-center gap-3 transition-opacity hover:opacity-60" aria-label="Home">
          <Mark />
          <span className="hidden text-[10px] font-medium uppercase leading-[1.15] tracking-[0.24em] sm:block">
            {site.brand[0]}
            <br />
            {site.brand[1]}
          </span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-5 text-[10px] uppercase tracking-[0.2em] sm:gap-8 md:gap-10">
          {site.nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#/${id}`}
              aria-current={page === id ? "page" : undefined}
              className={`nav-link relative py-2 transition-opacity hover:opacity-55 ${page === id ? "is-active" : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      {children}
    </div>
  );
}
