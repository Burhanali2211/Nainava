"use client";

import React, { useState } from "react";

/** Arabic text with transliteration and translation that can each be hidden. */
export default function PrayerText({ rows }: { rows: string[][] }) {
  const [showRoman, setShowRoman] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);

  const toggle = (label: string, on: boolean, set: (v: boolean) => void) => (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => set(!on)}
      className={`px-4 py-2 border text-[11px] uppercase tracking-[0.18em] transition-colors ${
        on ? "border-[var(--crimson)] bg-[var(--crimson)] text-white" : "border-[var(--hairline)] text-[var(--muted)]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <div className="flex gap-3">
        {toggle("Transliteration", showRoman, setShowRoman)}
        {toggle("English", showEnglish, setShowEnglish)}
      </div>
      <ol className="mt-6">
        {rows.map(([arabic, roman, english], i) => (
          <li key={i} className="py-5 border-b border-[var(--hairline)] text-center">
            <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl leading-[2.1]">{arabic}</p>
            {showRoman && roman && <p className="mt-2 text-sm italic text-[var(--muted)]">{roman}</p>}
            {showEnglish && english && <p className="mt-2 text-base leading-relaxed">{english}</p>}
          </li>
        ))}
      </ol>
    </>
  );
}
