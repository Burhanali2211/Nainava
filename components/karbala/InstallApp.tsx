"use client";

import { useEffect, useState } from "react";
import { Share, X } from "lucide-react";

/** Chrome's offer to install, which TypeScript does not know about. */
type InstallEvent = Event & {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISSED = "nainava-install-dismissed";
const WAIT_DAYS = 14;

function recentlyDismissed() {
  try {
    return Date.now() - Number(localStorage.getItem(DISMISSED) || 0) < WAIT_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

/** Registers the service worker and offers to put the site on the phone. */
export default function InstallApp() {
  const [offer, setOffer] = useState<InstallEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);
  const [settled, setSettled] = useState(false);

  // Wait, so the card does not cover the first screen as soon as it opens
  useEffect(() => {
    const show = () => setSettled(true);
    const onScroll = () => window.scrollY > 200 && show();
    const timer = window.setTimeout(show, 20_000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    // Not while developing, where saved files would hide new changes
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const phone = window.matchMedia("(pointer: coarse)").matches;
    if (installed || !phone || recentlyDismissed()) return;

    const onOffer = (event: Event) => {
      event.preventDefault();
      setOffer(event as InstallEvent);
    };
    const onInstalled = () => setOffer(null);
    window.addEventListener("beforeinstallprompt", onOffer);
    window.addEventListener("appinstalled", onInstalled);

    // Apple phones have no install offer, so say how it is done
    const ios =
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (ios) setIosHint(true);

    return () => {
      window.removeEventListener("beforeinstallprompt", onOffer);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!settled || (!offer && !iosHint)) return null;

  const close = () => {
    try {
      localStorage.setItem(DISMISSED, String(Date.now()));
    } catch {}
    setOffer(null);
    setIosHint(false);
  };

  const install = async () => {
    if (!offer) return;
    await offer.prompt();
    const { outcome } = await offer.userChoice;
    if (outcome === "dismissed") close();
    else setOffer(null);
  };

  return (
    <div
      role="region"
      aria-label="Install the app"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[90] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 text-[var(--ink)] shadow-2xl"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">Install NAINAVA</p>
        <p className="text-xs leading-snug text-[var(--muted)]">
          {offer ? (
            "Open it from your home screen like any app."
          ) : (
            <>
              Tap Share <Share className="inline h-3.5 w-3.5 align-text-bottom" aria-hidden />, then “Add to Home
              Screen”.
            </>
          )}
        </p>
      </div>
      {offer && (
        <button
          type="button"
          onClick={install}
          className="shrink-0 rounded-full bg-[var(--crimson)] px-4 py-2 text-sm font-semibold text-white"
        >
          Install
        </button>
      )}
      <button type="button" onClick={close} aria-label="Not now" className="shrink-0 p-2 text-[var(--muted)]">
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
