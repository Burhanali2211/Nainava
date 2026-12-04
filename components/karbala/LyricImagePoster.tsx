"use client";

import React, { useRef, useState } from "react";
import { Download, Check } from "lucide-react";
import { ManqabatItem } from "@/lib/manqabat-data";

interface LyricImagePosterProps {
  item: ManqabatItem;
}

export default function LyricImagePoster({ item }: LyricImagePosterProps) {
  const [downloaded, setDownloaded] = useState(false);
  const busyRef = useRef(false);

  const handleDownloadPng = async () => {
    if (busyRef.current) return;
    busyRef.current = true;

    try {
      const canvas = document.createElement("canvas");
      const width = 1200;
      const height = 1600;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Load background Karbala artwork
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image load failed"));
        img.src = item.image;
      });

      // Cover crop
      const scale = Math.max(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);

      // Deep cinema vignette for crisp lyric readability
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(10, 8, 7, 0.78)");
      grad.addColorStop(0.5, "rgba(10, 8, 7, 0.72)");
      grad.addColorStop(1, "rgba(10, 8, 7, 0.94)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Fine gold inner frame
      ctx.strokeStyle = "rgba(209, 169, 84, 0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(48, 48, width - 96, height - 96);

      // Header metadata
      ctx.fillStyle = "#D1A954";
      ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `NAINAVA  ·  ${item.occasion.toUpperCase()}  ·  ${item.year}`,
        width / 2,
        118
      );

      // Title
      ctx.fillStyle = "#F5EFE6";
      ctx.font = "600 54px 'Cinzel', Georgia, serif";
      ctx.fillText(item.title, width / 2, 198);

      // Urdu Title
      ctx.fillStyle = "#D1A954";
      ctx.font = "700 44px 'Amiri', serif";
      ctx.fillText(item.urduTitle, width / 2, 266);

      // Divider
      ctx.strokeStyle = "rgba(209, 169, 84, 0.4)";
      ctx.beginPath();
      ctx.moveTo(width / 2 - 140, 305);
      ctx.lineTo(width / 2 + 140, 305);
      ctx.stroke();

      // Refrain
      let y = 370;
      ctx.fillStyle = "#F5EFE6";
      ctx.font = "700 36px 'Amiri', serif";
      ctx.fillText(item.refrainUrdu, width / 2, y);
      y += 48;
      ctx.fillStyle = "#D1A954";
      ctx.font = "italic 26px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(item.refrainRoman, width / 2, y);

      // Stanzas
      y += 95;
      for (const stanza of item.stanzas) {
        const urduLines = stanza.urdu.split("\n");
        const romanLines = stanza.roman.split("\n");

        ctx.fillStyle = "#F5EFE6";
        ctx.font = "400 34px 'Amiri', serif";
        for (const line of urduLines) {
          ctx.fillText(line, width / 2, y);
          y += 50;
        }

        ctx.fillStyle = "rgba(245, 239, 230, 0.78)";
        ctx.font = "italic 24px 'Cormorant Garamond', Georgia, serif";
        for (const line of romanLines) {
          ctx.fillText(line, width / 2, y);
          y += 34;
        }

        y += 52;
      }

      // Footer
      ctx.fillStyle = "rgba(209, 169, 84, 0.8)";
      ctx.font = "500 18px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("NAINAVA · CHRONICLES & POETRY OF KARBALA", width / 2, height - 86);

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `${item.slug}-lyrics-nainava.png`;
      a.click();

      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2200);
    } finally {
      busyRef.current = false;
    }
  };

  return (
    <div className="space-y-4">
      {/* Live Visual Lyric-Image Sheet Preview */}
      <div className="relative overflow-hidden bg-[#0A0807] border border-[var(--hairline)] p-7 sm:p-10 text-center">
        <img
          src={item.image}
          alt={`${item.title} lyric poster background`}
          className="absolute inset-0 w-full h-full object-cover opacity-35 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0807]/75 via-[#0A0807]/70 to-[#0A0807]/95" />

        <div className="relative z-10 border border-[#D1A954]/35 p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#D1A954] block mb-2">
              NAINAVA LYRIC SHEET · {item.occasion} · {item.year}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#F5EFE6]">
              {item.title}
            </h3>
            <p dir="rtl" className="font-arabic text-2xl sm:text-3xl text-[#D1A954] mt-1">
              {item.urduTitle}
            </p>
          </div>

          <div className="py-4 border-y border-[#D1A954]/25 space-y-2">
            <p dir="rtl" className="font-arabic text-xl sm:text-2xl text-[#F5EFE6] leading-relaxed">
              {item.refrainUrdu}
            </p>
            <p className="font-editorial italic text-base sm:text-lg text-[#D1A954]">
              {item.refrainRoman}
            </p>
          </div>

          <div className="space-y-5">
            {item.stanzas.map((stanza, i) => (
              <div key={i} className="space-y-1.5">
                <p
                  dir="rtl"
                  className="font-arabic text-lg sm:text-xl text-[#F5EFE6] whitespace-pre-line leading-[1.8]"
                >
                  {stanza.urdu}
                </p>
                <p className="font-editorial italic text-sm sm:text-base text-[#F5EFE6]/75 whitespace-pre-line">
                  {stanza.roman}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[10px] uppercase tracking-[0.24em] text-[#D1A954]/75 pt-2">
            NAINAVA · نينوى
          </p>
        </div>
      </div>

      {/* Download HD PNG Button */}
      <button
        type="button"
        onClick={handleDownloadPng}
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-opacity"
      >
        {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
        <span>{downloaded ? "Lyric Image Saved (PNG)" : "Download HD Lyric Image (PNG)"}</span>
      </button>
    </div>
  );
}
