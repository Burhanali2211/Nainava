"use client";

import { useEffect, useRef } from "react";

/**
 * Phone-only entrance motion. Any element marked data-m="up|left|right|zoom" animates in
 * when it reaches the screen. The styles live in globals.css and do nothing on wider screens.
 */
export default function MobileMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current?.closest("main");
    if (!root || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-seen", "");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    root.querySelectorAll("[data-m]").forEach((el) => observer.observe(el));
    root.classList.add("js-motion");

    return () => {
      observer.disconnect();
      root.classList.remove("js-motion");
    };
  }, []);

  return <span ref={ref} hidden />;
}
