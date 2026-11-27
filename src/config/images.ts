/**
 * Every image on the site is declared here.
 * Swap a picture by either:
 *   1. replacing the file in /public/images/ (keep the filename), or
 *   2. changing the path below. Paths are relative to /public/images/;
 *      full URLs (https://…) also work.
 */
import type { PageId } from "../types";

export const pageImages: Record<Exclude<PageId, "works">, string> = {
  home: "pages/home.webp",
  about: "pages/about.webp",
  enquire: "pages/enquire.webp",
};

export const workImages: Record<string, string> = {
  "romance": "works/romance.webp",
  "rural-drama": "works/rural-drama.webp",
  "family-drama": "works/family-drama.webp",
  "travel-montage": "works/travel-montage.webp",
  "psychological-thriller": "works/psychological-thriller.webp",
  "crime-investigation": "works/crime-investigation.webp",
  "political-social-drama": "works/political-social-drama.webp",
  "WhereTwoTidesMeet": "works/WhereTwoTidesMeet.webp",
  "comedy": "works/comedy.webp",
  "MenOnMission": "works/MenOnMission.webp",
  "historical-epic": "works/historical-epic.webp",
};

/** Resolves a path from this file to a URL (respects Vite's base path). */
export const asset = (path: string) =>
  /^(https?:)?\/\/|^data:/.test(path) ? path : `${import.meta.env.BASE_URL}images/${path}`;
