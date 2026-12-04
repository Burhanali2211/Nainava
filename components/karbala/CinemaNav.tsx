"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

interface CinemaNavProps {
  onStartWatching: () => void;
}

export default function CinemaNav({ onStartWatching }: CinemaNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("nainava-theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("nainava-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      window.localStorage.setItem("nainava-theme", "light");
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--canvas)]/92 backdrop-blur-md border-b border-[var(--hairline)] py-3.5"
          : "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 flex items-center justify-between gap-6">
        {/* Wordmark */}
        <a href="#" className="flex items-baseline gap-3 group">
          <span
            className={`font-display text-xl sm:text-2xl font-bold tracking-[0.26em] transition-colors ${
              scrolled ? "text-[var(--ink)]" : "text-[#F5EFE6]"
            }`}
          >
            NAINAVA
          </span>
          <span
            className={`font-arabic text-base sm:text-lg hidden sm:inline ${
              scrolled ? "text-[var(--gold)]" : "text-[#D1A954]"
            }`}
          >
            نينوى
          </span>
        </a>

        {/* Primary Links */}
        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center gap-9 text-xs uppercase tracking-[0.2em] font-medium ${
            scrolled ? "text-[var(--muted)]" : "text-[#F5EFE6]/80"
          }`}
        >
          <a href="#muharram" className="hover:text-[var(--crimson)] transition-colors">
            Muharram
          </a>
          <a href="#euphrates" className="hover:text-[var(--crimson)] transition-colors">
            Al-Furat
          </a>
          <a href="#chronicles" className="hover:text-[var(--crimson)] transition-colors">
            Chronicles
          </a>
          <a href="#archive" className="hover:text-[var(--crimson)] transition-colors">
            Voices
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs tracking-wider uppercase border transition-colors ${
              scrolled
                ? "border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--ink)]"
                : "border-white/25 text-[#F5EFE6] bg-black/25 hover:bg-black/50"
            }`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
          </button>

          <button
            type="button"
            onClick={onStartWatching}
            className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-sm bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-opacity"
          >
            Watch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className={`md:hidden p-1.5 ${scrolled ? "text-[var(--ink)]" : "text-[#F5EFE6]"}`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--canvas)] border-b border-[var(--hairline)] px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-4 text-xs uppercase tracking-[0.2em] text-[var(--ink)]">
            <a href="#muharram" onClick={() => setMobileOpen(false)}>
              Muharram
            </a>
            <a href="#euphrates" onClick={() => setMobileOpen(false)}>
              Al-Furat
            </a>
            <a href="#chronicles" onClick={() => setMobileOpen(false)}>
              Chronicles
            </a>
            <a href="#archive" onClick={() => setMobileOpen(false)}>
              Voices
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
