"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Sections whose own address is not a page, and where "back" should go instead. */
const STAND_INS: Record<string, string | null> = { "/watch": "/chronicles", "/reciter": null };

/** The pages above this one, outermost first: /, /recitation, /recitation/noha ... */
function parents(path: string) {
  const parts = path.split("/").filter(Boolean);
  if (!parts.length) return [];
  const above = parts.slice(0, -1).map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  return ["/", ...above.map((p) => (p in STAND_INS ? STAND_INS[p] : p)).filter((p): p is string => !!p)];
}

// The browser's own methods: Next's versions would treat these entries as page changes
const push = (state: unknown, url: string) => History.prototype.pushState.call(window.history, state, "", url);
const replace = (state: unknown, url: string) => History.prototype.replaceState.call(window.history, state, "", url);

/**
 * "Back" always goes one level up (recitation, then its personality, then Noha or Manqabat,
 * then Recitations, then Home), however the reader got here. From Home it leaves the site.
 *
 * Every page keeps at least as many history entries behind it as it has pages above it. What
 * those entries hold does not matter: on "back" we open the parent page ourselves.
 */
export default function BackToParent() {
  const pathname = usePathname();
  const router = useRouter();
  const here = useRef("");
  /** History entries behind this one that "back" can use without loading the site again. */
  const behind = useRef(0);
  /** How each page was left, to come back to the same list page and the same spot. */
  const left = useRef(new Map<string, { url: string; y: number }>());
  /** Where to scroll once the parent page is showing. */
  const scrollTo = useRef<number | null>(null);

  /** Adds entries behind this one until there is one for every page above it. */
  const fill = () => {
    const above = parents(window.location.pathname);
    const missing = above.length - behind.current;
    if (missing > 0) {
      const url = window.location.href;
      const state = window.history.state;
      const under = above.slice(behind.current);
      replace({ ...state, level: behind.current }, under[0]);
      under.slice(1).forEach((u, i) => push({ ...state, level: behind.current + i + 1 }, u));
      behind.current = above.length;
      push({ ...state, level: behind.current }, url);
    } else {
      replace({ ...window.history.state, level: behind.current }, window.location.href);
    }
  };

  useEffect(() => {
    const first = !here.current;
    const moved = here.current !== pathname;
    here.current = pathname;

    if (scrollTo.current !== null) {
      const y = scrollTo.current;
      scrollTo.current = null;
      // After the page has laid itself out, including the list page it was on
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" })));
    }

    // After Next.js has noted the page in its history entry
    const later = setTimeout(() => {
      // A link added an entry; coming "back" or "forward" did not (those carry their level)
      if (!first && moved && window.history.state?.level === undefined) behind.current += 1;
      fill();
    }, 0);
    return () => clearTimeout(later);
  }, [pathname]);

  useEffect(() => {
    const onClick = () => {
      const { pathname, search } = window.location;
      left.current.set(pathname, { url: pathname + search, y: window.scrollY });
    };

    const onPop = (e: PopStateEvent) => {
      // A jump to a part of this page (#...), not "back"
      if (e.state === null) return;
      e.stopImmediatePropagation(); // Next.js must not restore the old entry itself

      const level: number = e.state.level ?? behind.current - 1;
      // "Forward": open the address it landed on
      if (level > behind.current) {
        behind.current = level;
        here.current = window.location.pathname;
        router.replace(window.location.pathname + window.location.search);
        return;
      }
      behind.current = level;

      const above = parents(here.current);
      const up = above[above.length - 1];
      // Already at Home: keep going, out of the site
      if (!up) return window.history.back();

      const was = left.current.get(up);
      here.current = up;
      scrollTo.current = was?.y ?? 0;
      router.replace(was?.url ?? up, { scroll: false });
      window.dispatchEvent(new Event("nainava:opening"));
    };

    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop, true);
    };
  }, [router]);

  return null;
}
