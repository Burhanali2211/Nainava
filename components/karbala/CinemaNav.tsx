"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Moon, Sun, Menu, X } from "lucide-react";

type NavLink = { href: string; label: string };
type NavItem = NavLink | { label: string; links: NavLink[] };

const NAV_ITEMS: NavItem[] = [
  {
    label: "Karbala",
    links: [
      { href: "/muharram", label: "Muharram" },
      { href: "/al-furat", label: "Al-Furat" },
      { href: "/chronicles", label: "Chronicles" },
      { href: "/blog", label: "Journal" },
      { href: "/voices", label: "Voices" },
    ],
  },
  { href: "/recitation/noha", label: "Noha" },
  { href: "/recitation/manqabat", label: "Manqabat" },
  { href: "/recitation", label: "Recitation" },
  {
    label: "Devotion",
    links: [
      { href: "/duas", label: "Duas" },
      { href: "/ziyarat", label: "Ziyarat" },
      { href: "/library", label: "Library" },
    ],
  },
  {
    label: "About",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const NAV_LINKS = NAV_ITEMS.flatMap((item) => ("links" in item ? item.links : [item]));

/** In the phone menu these are drawn as a tree: Recitation, branching into Noha and Manqabat. */
const BRANCHES = [
  // Noha is mourning, in blood red; Manqabat is praise, in green
  { href: "/recitation/noha", label: "Noha", urdu: "نوحہ", colour: "bg-[#8E1414] border-[#8E1414]" },
  { href: "/recitation/manqabat", label: "Manqabat", urdu: "منقبت", colour: "bg-[#1C5B3C] border-[#1C5B3C]" },
];
const IN_TREE = ["/recitation", ...BRANCHES.map((b) => b.href)];

export default function CinemaNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // A drop-down closes on Escape, on a click elsewhere and after moving to another page
  useEffect(() => setOpenMenu(null), [pathname]);
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    const onClick = (e: MouseEvent) => !(e.target as Element).closest("[data-menu]") && setOpenMenu(null);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [openMenu]);

  // The phone menu closes on a tap anywhere else, on Escape and after moving to another page
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    const onClick = (e: MouseEvent) => !(e.target as Element).closest("[data-drawer]") && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [mobileOpen]);

  const within = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // "Recitation" gives way to the more specific Noha and Manqabat links
  const isActive = (href: string) =>
    within(href) && !NAV_LINKS.some((o) => o.href.startsWith(`${href}/`) && within(o.href));
  const tone = (active: boolean) => (active ? "text-[var(--crimson)] font-semibold" : "hover:text-[var(--crimson)]");

  useEffect(() => {
    const saved = window.localStorage.getItem("nainava-theme");
    // Light unless the reader has chosen dark
    const dark = saved === "dark";
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);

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

  // The open phone menu needs the solid bar, so the close button reads clearly
  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solid
          ? "bg-[color-mix(in_srgb,var(--canvas)_94%,transparent)] backdrop-blur-md border-b border-[var(--hairline)] py-3.5"
          : "bg-gradient-to-b from-black/75 via-black/35 to-transparent py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 flex items-center justify-between gap-6">
        {/* Wordmark */}
        <Link href="/" className="flex items-baseline gap-3 group">
          <span
            className={`font-display text-xl sm:text-2xl font-bold tracking-[0.26em] transition-colors ${
              solid ? "text-[var(--ink)]" : "text-[#F5EFE6]"
            }`}
          >
            NAINAVA<span className="-ml-[0.18em] text-[#E02424]">.</span>
          </span>
          <span
            className={`font-arabic text-base sm:text-lg hidden sm:inline ${
              solid ? "text-[var(--gold)]" : "text-[#D1A954]"
            }`}
          >
            نينوى
          </span>
        </Link>

        {/* Primary Links */}
        <nav
          aria-label="Primary"
          className={`hidden lg:flex items-center gap-5 xl:gap-7 text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.2em] font-medium ${
            solid ? "text-[var(--muted)]" : "text-[#F5EFE6]/80"
          }`}
        >
          {NAV_ITEMS.map((item) =>
            "links" in item ? (
              <div key={item.label} data-menu className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === item.label}
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  className={`inline-flex items-center gap-1.5 uppercase tracking-[inherit] transition-colors ${tone(
                    item.links.some((l) => isActive(l.href))
                  )}`}
                >
                  {item.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`} />
                </button>
                {openMenu === item.label && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 min-w-[190px] py-2 bg-[var(--canvas)] border border-[var(--hairline)] shadow-2xl text-[var(--ink)]">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpenMenu(null)}
                        className={`block px-5 py-2.5 whitespace-nowrap transition-colors ${tone(isActive(link.href))}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`whitespace-nowrap transition-colors ${tone(isActive(item.href))}`}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs tracking-wider uppercase border transition-colors ${
              solid
                ? "border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--ink)]"
                : "border-white/25 text-[#F5EFE6] bg-black/25 hover:bg-black/50"
            }`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline lg:hidden xl:inline">{isDark ? "Light" : "Dark"}</span>
          </button>

          <Link
              href="/watch/stand-of-karbala"
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-sm bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-opacity"
            >
              Story
            </Link>

          <button
            type="button"
            data-drawer
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 -my-1.5 rounded-full border ${
              mobileOpen ? "border-current" : "border-transparent"
            } ${solid ? "text-[var(--ink)]" : "text-[#F5EFE6]"}`}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
        {/* Dims the page, and takes the tap that closes the menu so nothing underneath opens */}
        <div aria-hidden className="lg:hidden absolute inset-x-0 top-full h-screen bg-black/55 touch-none" />
        <div data-drawer className="relative mt-3.5 -mb-3.5 border-t lg:hidden max-h-[80vh] overflow-y-auto bg-[var(--canvas)] border-b border-[var(--hairline)] px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-4 text-xs uppercase tracking-[0.2em] text-[var(--ink)]">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <div className="border-t border-[var(--hairline)] pt-4">
              <div className="w-full max-w-sm mx-auto text-center">
                <Link
                  href="/recitation"
                  onClick={() => setMobileOpen(false)}
                  aria-current={pathname === "/recitation" ? "page" : undefined}
                  className="inline-flex min-h-11 min-w-[60%] items-center justify-center gap-3 rounded-lg border-2 border-[var(--gold)] bg-[var(--card)] px-5 text-[11px] font-semibold tracking-[0.18em] shadow-sm active:scale-95"
                >
                  <span>Recitation</span>
                  <span lang="ur" className="font-arabic text-base tracking-normal text-[var(--gold)]">کلام</span>
                </Link>
                {/* The branches of the tree */}
                <div aria-hidden className="mx-auto h-4 w-px bg-[var(--gold)]" />
                <div aria-hidden className="relative h-4">
                  <span className="absolute top-0 left-[calc(25%-3px)] right-[calc(25%-3px)] h-full rounded-t-lg border-x border-t border-[var(--gold)]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {BRANCHES.map((b) => (
                    <Link
                      key={b.href}
                      href={b.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={within(b.href) ? "page" : undefined}
                      className={`flex min-h-16 flex-col items-center justify-center rounded-lg border text-white shadow-sm active:scale-95 ${b.colour} ${
                        within(b.href) ? "ring-2 ring-[var(--gold)] ring-offset-2 ring-offset-[var(--canvas)]" : ""
                      }`}
                    >
                      <span lang="ur" className="font-arabic text-lg leading-relaxed tracking-normal">{b.urdu}</span>
                      <span className="text-[10px] font-semibold tracking-[0.16em]">{b.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {NAV_ITEMS.filter((item) => !("href" in item && IN_TREE.includes(item.href))).map((item) =>
              "links" in item ? (
                <div key={item.label} className="border-t border-[var(--hairline)] pt-4">
                  <span className="block mb-3 text-[10px] text-[var(--crimson)]">{item.label}</span>
                  <div className="grid grid-cols-2 gap-4">
                    {item.links.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className={tone(isActive(link.href))}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`${tone(isActive(item.href))} border-t border-[var(--hairline)] pt-4`}>
                  {item.label}
                </Link>
              )
            )}
            <Link
              href="/watch/stand-of-karbala"
              onClick={() => setMobileOpen(false)}
              className="text-[var(--crimson)] font-semibold pt-2 border-t border-[var(--hairline)]"
            >
              Read the Story
            </Link>
          </nav>
        </div>
        </>
      )}
    </header>
  );
}
