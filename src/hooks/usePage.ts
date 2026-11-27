import { useEffect, useState } from "react";
import { site } from "../config/content";
import type { PageId } from "../types";

const ids = site.nav.map((n) => n.id);

const read = (): PageId => {
  const id = location.hash.replace(/^#\/?/, "") as PageId;
  return ids.includes(id) ? id : "home";
};

/** Tiny hash router: works on any static host and supports the back button. */
export function usePage(): PageId {
  const [page, setPage] = useState<PageId>(read);

  useEffect(() => {
    const onChange = () => {
      setPage(read());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  useEffect(() => {
    const label = site.nav.find((n) => n.id === page)?.label;
    document.title = page === "home" ? site.brand.join(" ") : `${label} · ${site.brand[0]}`;
  }, [page]);

  return page;
}
