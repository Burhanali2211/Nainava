"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";

interface CinemaNavProps {
  onStartWatching?: () => void;
}

const NAV_LINKS = [
  { href: "/muharram", label: "Muharram" },
  { href: "/al-furat", label: "Al-Furat" },
  { href: "/chronicles", label: "Chronicles" },
  { href: "/recitation/noha", label: "Noha" },
  { href: "/recitation/manqabat", label: "Manqabat" },
  { href: "/recitation", label: "Recitation" },
  { href: "/duas", label: "Duas" },
  { href: "/ziyarat", label: "Ziyarat" },
  { href: "/library", label: "Library" },
  { href: "/blog", label: "Journal" },
  { href: "/voices", label: "Voices" },
];

export default function CinemaNav({ onStartWatching }: CinemaNavProps) {
  const pathname = usePathname();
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
    onScroll();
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
          ? "bg-[color-mix(in_srgb,var(--canvas)_94%,transparent)] backdrop-blur-md border-b border-[var(--hairline)] py-3.5"
          : "bg-gradient-to-b from-black/75 via-black/35 to-transparent py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 flex items-center justify-between gap-6">
        {/* Wordmark */}
        <Link href="/" className="flex items-baseline gap-3 group">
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
        </Link>

        {/* Primary Links */}
        <nav
          aria-label="Primary"
          className={`hidden xl:flex items-center gap-3.5 text-[10.5px] tracking-[0.06em] 2xl:gap-5 2xl:text-xs 2xl:tracking-[0.1em] uppercase font-medium ${
            scrolled ? "text-[var(--muted)]" : "text-[#F5EFE6]/80"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const within = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
            // "Recitation" gives way to the more specific Noha and Manqabat links
            const isActive =
              within(link.href) && !NAV_LINKS.some((o) => o.href.startsWith(`${link.href}/`) && within(o.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[var(--crimson)] font-semibold"
                    : "hover:text-[var(--crimson)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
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

          {onStartWatching ? (
            <button
              type="button"
              onClick={onStartWatching}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-sm bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-opacity"
            >
              Watch
            </button>
          ) : (
            <Link
              href="/watch/stand-of-karbala"
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-sm bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-opacity"
            >
              Watch
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className={`xl:hidden p-1.5 ${scrolled ? "text-[var(--ink)]" : "text-[#F5EFE6]"}`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[var(--canvas)] border-b border-[var(--hairline)] px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-4 text-xs uppercase tracking-[0.2em] text-[var(--ink)]">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={pathname === link.href ? "text-[var(--crimson)] font-semibold" : ""}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/watch/stand-of-karbala"
              onClick={() => setMobileOpen(false)}
              className="text-[var(--crimson)] font-semibold pt-2 border-t border-[var(--hairline)]"
            >
              Watch Screening Room
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
