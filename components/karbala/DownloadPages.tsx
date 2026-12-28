"use client";

import React, { useState } from "react";
import { Download, Loader2 } from "lucide-react";

/** Larger canvases fail on many phones, so beyond this each page is saved on its own. */
const MAX_PIXELS = 16_700_000;

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

function save(href: string, filename: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/** All pages one below the other in a single JPEG, at the original page width. */
async function joinPages(pages: string[]) {
  const images = await Promise.all(pages.map(load));
  const width = Math.max(...images.map((i) => i.naturalWidth));
  const heights = images.map((i) => Math.round((i.naturalHeight * width) / i.naturalWidth));
  const height = heights.reduce((a, b) => a + b, 0);
  if (width * height > MAX_PIXELS) return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, width, height);
  images.reduce((top, image, n) => {
    context.drawImage(image, 0, top, width, heights[n]);
    return top + heights[n];
  }, 0);
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.95));
}

export default function DownloadPages({ name, pages }: { name: string; pages: string[] }) {
  const [busy, setBusy] = useState(false);

  const download = async () => {
    setBusy(true);
    try {
      const joined = await joinPages(pages).catch(() => null);
      if (joined) {
        const url = URL.createObjectURL(joined);
        save(url, `${name}.jpg`);
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
      } else {
        // Could not be joined: save the original pages one by one
        for (let i = 0; i < pages.length; i++) {
          save(pages[i], `${name} - page ${i + 1}.webp`);
          await new Promise((r) => setTimeout(r, 400));
        }
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={download}
      disabled={busy}
      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[var(--crimson)] hover:opacity-90 disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm"
    >
      {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
      <span aria-live="polite">{busy ? "Preparing, please wait…" : "Download"}</span>
    </button>
  );
}
