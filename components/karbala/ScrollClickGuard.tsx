"use client";

import { useEffect } from "react";

/** How long after the last movement of a scroll a press still counts as part of it. */
const SETTLE_MS = 180;
/** A finger or pointer that travelled further than this was scrolling, not tapping. */
const MOVE_PX = 10;

/** Stops cards from opening when the press was really part of scrolling. */
export default function ScrollClickGuard() {
  useEffect(() => {
    let lastScroll = 0;
    let press = { x: 0, y: 0, at: 0, whileScrolling: false };

    const onScroll = () => (lastScroll = performance.now());
    const onDown = (e: PointerEvent) => {
      const at = performance.now();
      press = { x: e.clientX, y: e.clientY, at, whileScrolling: at - lastScroll < SETTLE_MS };
    };
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) return; // keyboard
      const card = (e.target as Element).closest?.("a, button");
      if (!card?.querySelector("img")) return; // only cards with a picture
      const moved = Math.hypot(e.clientX - press.x, e.clientY - press.y) > MOVE_PX;
      if (press.whileScrolling || moved || lastScroll > press.at) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    // Capture phase: also hears scrolling inside sideways rows, and runs before links and buttons
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    document.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    window.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
