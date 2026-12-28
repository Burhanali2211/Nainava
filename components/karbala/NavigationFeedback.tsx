"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** After this long the message admits the connection is slow. */
const SLOW_MS = 6000;
/** After this long something went wrong: take the message away. */
const GIVE_UP_MS = 30_000;

/**
 * Says "Opening…" the moment a link to another page is pressed, on the card or link itself and at
 * the foot of the screen, until that page is showing. Listens to every link on the site.
 */
export default function NavigationFeedback() {
  const pathname = usePathname();
  const pressed = useRef<HTMLAnchorElement | null>(null);
  const [state, setState] = useState<"idle" | "opening" | "slow">("idle");

  const clear = () => {
    pressed.current?.removeAttribute("data-opening");
    pressed.current = null;
    setState("idle");
  };

  // The new page is showing
  useEffect(clear, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Already refused (a press that was part of scrolling), or opening in another tab
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const to = new URL(link.href, window.location.href);
      // Other sites, e-mail links, and jumps within this page show nothing
      if (to.origin !== window.location.origin) return;
      if (to.pathname === window.location.pathname && to.search === window.location.search) return;

      // Pressed again while still opening: once is enough
      if (link === pressed.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      pressed.current?.removeAttribute("data-opening");
      pressed.current = link;
      link.setAttribute("data-opening", link.querySelector("img") || link.matches(".n-card") ? "card" : "link");
      setState("opening");
    };

    window.addEventListener("click", onClick, true);
    // Coming back with the browser's Back button must not find the message still there
    window.addEventListener("pageshow", clear);
    window.addEventListener("popstate", clear);
    // "Back" opening the parent page (see BackToParent)
    const opening = () => setState("opening");
    window.addEventListener("nainava:opening", opening);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", clear);
      window.removeEventListener("popstate", clear);
      window.removeEventListener("nainava:opening", opening);
    };
  }, []);

  const busy = state !== "idle";
  useEffect(() => {
    if (!busy) return;
    const slow = setTimeout(() => setState("slow"), SLOW_MS);
    const giveUp = setTimeout(clear, GIVE_UP_MS);
    return () => {
      clearTimeout(slow);
      clearTimeout(giveUp);
    };
  }, [busy]);

  return (
    <div role="status" aria-live="polite">
      {busy && (
        <div className="n-opening">
          <div className="n-opening-bar" />
          <p className="n-opening-pill">
            <span className="n-spinner" aria-hidden />
            {state === "slow" ? "Slow connection, still opening. Please wait…" : "Opening, please wait…"}
          </p>
        </div>
      )}
    </div>
  );
}
