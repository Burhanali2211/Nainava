"use client";

import { useEffect } from "react";

/** Sections whose own address is not a page, and where "back" should go instead. */
const STAND_INS: Record<string, string | null> = { "/watch": "/chronicles", "/reciter": null };

/** The pages above this one, outermost first: /, /recitation, /recitation/noha ... */
function parents(path: string) {
  const parts = path.split("/").filter(Boolean);
  if (!parts.length) return [];
  const above = parts.slice(0, -1).map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  return ["/", ...above.map((p) => (p in STAND_INS ? STAND_INS[p] : p)).filter((p): p is string => !!p)];
}

/**
 * Someone who opens a shared link has nothing to go back to, so "back" would leave
 * the site. This puts the parent pages behind the first page they see.
 */
export default function BackToParent() {
  useEffect(() => {
    // After Next.js has noted the current page in the history entry
    const later = setTimeout(() => {
      const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      // Reloads and back/forward visits already have their history
      if (entry?.type !== "navigate") return;
      const fromOutside = !document.referrer.startsWith(window.location.origin + "/");
      if (!fromOutside && window.history.length > 1) return;
      if (window.history.state?.seeded) return;

      const above = parents(window.location.pathname);
      if (!above.length) return;
      const here = window.location.href;
      const state = { ...window.history.state, seeded: true };
      // The browser's own methods, not Next's: an entry without Next's mark
      // makes Next load that address properly when "back" reaches it
      const { replaceState, pushState } = History.prototype;
      replaceState.call(window.history, { seeded: true }, "", above[0]);
      above.slice(1).forEach((url) => pushState.call(window.history, { seeded: true }, "", url));
      pushState.call(window.history, state, "", here);
    }, 0);
    return () => clearTimeout(later);
  }, []);

  return null;
}
