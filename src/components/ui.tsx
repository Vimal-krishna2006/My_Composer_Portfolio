import { useState, type ImgHTMLAttributes } from "react";
import { asset } from "../config/images";

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

import logoPng from "/public/images/pages/logo.png";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoPng}
      alt=""
      aria-hidden="true"
      className={`h-8 w-8 object-contain mix-blend-screen ${className}`}
    />
  );
}

/** Image from config/images.ts. If the file is missing it renders nothing, so the dark base shows through. */
export function Img({ file, ...props }: { file: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, "src">) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <img src={asset(file)} alt="" decoding="async" onError={() => setFailed(true)} {...props} />;
}

/** Underlined call-to-action link with a sliding arrow. */
export function CtaLink({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <a href={href} className={`group flex w-fit items-center gap-10 text-[10px] uppercase tracking-[0.22em] ${className}`}>
      {children}
      <span className="transition-transform group-hover:translate-x-2">
        <Arrow />
      </span>
    </a>
  );
}
