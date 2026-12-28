"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import RecitationCard from "./RecitationCard";
import {
  PERSONALITIES,
  RECITATIONS,
  RECITATION_TYPES,
  RecitationType,
} from "@/lib/recitations-data";
import { matches, personalityOf } from "@/lib/recitation-search";

const PAGE_SIZE = 24;
const EMPTY = { q: "", type: "", person: "", language: "", year: "" };
type Filters = typeof EMPTY;

interface RecitationSearchProps {
  /** Limit the search to Manqabat or Noha. */
  type?: RecitationType;
  /** Limit the search to one personality (its code). */
  personCode?: string;
  /** Shown while nothing is being searched or filtered. */
  children: React.ReactNode;
}

const unique = (values: string[]) => Array.from(new Set(values)).sort();

export default function RecitationSearch({ type, personCode, children }: RecitationSearchProps) {
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [shown, setShown] = useState(PAGE_SIZE);
  const [ready, setReady] = useState(false);

  // Keep the search in the address bar so Back and shared links restore it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const restored = { ...EMPTY };
    (Object.keys(EMPTY) as (keyof Filters)[]).forEach((k) => (restored[k] = params.get(k) ?? ""));
    setFilters(restored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
    const query = params.toString();
    window.history.replaceState(window.history.state, "", query ? `?${query}` : window.location.pathname);
  }, [filters, ready]);

  const update = (key: keyof Filters, value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setShown(PAGE_SIZE);
  };

  const scope = useMemo(
    () => RECITATIONS.filter((r) => (!type || r.type === type) && (!personCode || r.person === personCode)),
    [type, personCode]
  );

  const active = Object.values(filters).some((v) => v.trim());

  const results = useMemo(
    () =>
      scope.filter(
        (r) =>
          (!filters.type || r.type === filters.type) &&
          (!filters.person || personalityOf(r).slug === filters.person) &&
          (!filters.language || r.language === filters.language) &&
          (!filters.year || r.year === filters.year) &&
          (!filters.q.trim() || matches(r, filters.q))
      ),
    [scope, filters]
  );

  const people = PERSONALITIES.filter((p) => scope.some((r) => r.person === p.code));
  const languages = unique(scope.map((r) => r.language));
  const years = unique(scope.map((r) => r.year)).reverse();

  const select = (key: keyof Filters, label: string, options: [string, string][]) => (
    <select
      value={filters[key]}
      onChange={(e) => update(key, e.target.value)}
      aria-label={label}
      className="min-w-0 bg-[var(--surface)] border border-[var(--hairline)] focus:border-[var(--crimson)] focus:outline-none px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]"
    >
      <option value="">{label}</option>
      {options.map(([value, text]) => (
        <option key={value} value={value}>{text}</option>
      ))}
    </select>
  );

  return (
    <>
      <section role="search" className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-8 pb-6 border-b border-[var(--hairline)] space-y-5">
        <div className="relative">
          <Search className="w-5 h-5 text-[var(--muted)] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.q}
            onChange={(e) => update("q", e.target.value)}
            placeholder="Search by name — Ya Ali, علی…"
            aria-label="Search recitations by name"
            dir="auto"
            className="w-full pl-8 pr-9 py-3 bg-transparent border-b border-[var(--hairline)] focus:border-[var(--crimson)] text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none transition-colors [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.q && (
            <button type="button" onClick={() => update("q", "")} aria-label="Clear search" className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!type &&
            select("type", "Manqabat & Noha", (Object.keys(RECITATION_TYPES) as RecitationType[]).map((t) => [t, RECITATION_TYPES[t].label]))}
          {!personCode && select("person", "All personalities", people.map((p) => [p.slug, p.name]))}
          {languages.length > 1 && select("language", "All languages", languages.map((l) => [l, l]))}
          {years.length > 1 && select("year", "All years", years.map((y) => [y, y]))}
          {active && (
            <button type="button" onClick={() => { setFilters(EMPTY); setShown(PAGE_SIZE); }} className="px-3 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[var(--crimson)] hover:underline">
              Clear all
            </button>
          )}
          <span aria-live="polite" className="ml-auto text-xs font-mono text-[var(--muted)]">
            {results.length} {results.length === 1 ? "RECITATION" : "RECITATIONS"}
          </span>
        </div>
      </section>

      {!active ? (
        children
      ) : results.length === 0 ? (
        <p className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 text-center text-[var(--muted)]">
          No recitation matches. Try a shorter word or clear a filter. Search looks at names, not at the lines inside a poem.
        </p>
      ) : (
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {results.slice(0, shown).map((item) => (
              <RecitationCard
                key={item.id}
                item={item}
                context={`${RECITATION_TYPES[item.type].label} · ${personalityOf(item).name}`}
              />
            ))}
          </div>
          {results.length > shown && (
            <div className="mt-12 text-center">
              <button type="button" onClick={() => setShown((n) => n + PAGE_SIZE)} className="px-6 py-3 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.2em] transition-colors">
                Show more ({results.length - shown} left)
              </button>
            </div>
          )}
        </section>
      )}
    </>
  );
}
