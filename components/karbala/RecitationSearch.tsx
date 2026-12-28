"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import Pagination from "./Pagination";
import RecitationCard from "./RecitationCard";
import { PERSONALITIES, RECITATIONS, RECITATION_TYPES, RecitationType, getPersonality, isUnder } from "@/lib/recitations-data";
import { matches, personalityOf } from "@/lib/recitation-search";

const PAGE_SIZE = 24;
interface RecitationSearchProps {
  /** Limit the search to Manqabat or Noha. */
  type?: RecitationType;
  /** Limit the search to one personality (its code). */
  personCode?: string;
  /** Shown while nothing is being searched or filtered. Without it, the whole scope is listed. */
  children?: React.ReactNode;
}

export default function RecitationSearch({ type, personCode, children }: RecitationSearchProps) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  // Keep the search in the address bar so Back and shared links restore it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQ(params.get("q") ?? "");
    setPage(Math.max(1, Math.floor(Number(params.get("page")) || 1)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (page > 1) params.set("page", String(page));
    const query = params.toString();
    window.history.replaceState(window.history.state, "", query ? `?${query}` : window.location.pathname);
  }, [q, page, ready]);

  const update = (value: string) => {
    setQ(value);
    setPage(1);
  };

  const goTo = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView();
  };

  const scope = useMemo(
    () => RECITATIONS.filter((r) => (!type || r.type === type) && (!personCode || isUnder(r, personCode))),
    [type, personCode]
  );

  // The personality whose list is showing, so a card opens the page under that name
  const under = PERSONALITIES.find((p) => p.code === personCode)?.slug;

  const active = Boolean(q.trim());

  const results = useMemo(() => (q.trim() ? scope.filter((r) => matches(r, q)) : scope), [scope, q]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const first = (current - 1) * PAGE_SIZE;

  return (
    <>
      <section role="search" className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-8 pb-6 border-b border-[var(--hairline)] space-y-5">
        <div className="relative">
          <Search className="w-5 h-5 text-[var(--muted)] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={q}
            onChange={(e) => update(e.target.value)}
            placeholder="Search by name — Ya Ali, علی…"
            aria-label="Search recitations by name"
            dir="auto"
            className="w-full pl-8 pr-9 py-3 bg-transparent border-b border-[var(--hairline)] focus:border-[var(--crimson)] text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none transition-colors [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button type="button" onClick={() => update("")} aria-label="Clear search" className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <p aria-live="polite" className="text-right text-xs font-mono text-[var(--muted)]">
          {results.length} {results.length === 1 ? "RECITATION" : "RECITATIONS"}
        </p>
      </section>

      {!active && children ? (
        children
      ) : results.length === 0 ? (
        <p className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 text-center text-[var(--muted)]">
          No recitation matches. Try a shorter word. Search looks at names, not at the lines inside a poem.
        </p>
      ) : (
        <section ref={listRef} className="scroll-mt-20 max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
          {/* Every card is in the HTML so search engines find each link; off-page ones are hidden and load no image */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {results.map((item, i) => (
              <div key={item.id} className={i >= first && i < first + PAGE_SIZE ? undefined : "hidden"}>
                <RecitationCard
                  item={item}
                  under={under}
                  priority={i >= first && i < first + 3}
                  context={active ? `${RECITATION_TYPES[item.type].label} · ${(getPersonality(under ?? "") ?? personalityOf(item)).name}` : String(i + 1)}
                />
              </div>
            ))}
          </div>
          <Pagination page={current} total={totalPages} onChange={goTo} />
        </section>
      )}
    </>
  );
}
