"use client";

import { useEffect } from "react";

/** A picture that fails on a weak connection is asked for again, instead of staying broken. */
export default function ImageRetry() {
  useEffect(() => {
    const retry = (img: HTMLImageElement) => {
      const tries = Number(img.dataset.tries ?? 0);
      const src = img.getAttribute("src");
      if (tries >= 3 || !src?.startsWith("/")) return;
      img.dataset.tries = String(tries + 1);
      setTimeout(() => {
        img.removeAttribute("srcset");
        img.src = `${src.split("?")[0]}?try=${tries + 1}`;
      }, 1000 * (tries + 1) ** 2);
    };
    const onError = (e: Event) => e.target instanceof HTMLImageElement && retry(e.target);
    // "error" does not bubble, so listen on the way down
    document.addEventListener("error", onError, true);
    // Pictures that failed before this code arrived
    Array.from(document.images)
      .filter((img) => img.complete && !img.naturalWidth && img.getAttribute("loading") !== "lazy")
      .forEach(retry);
    return () => document.removeEventListener("error", onError, true);
  }, []);

  return null;
}
