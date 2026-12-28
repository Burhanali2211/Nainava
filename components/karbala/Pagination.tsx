import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  total: number;
  onChange: (page: number) => void;
}

/** First, last and the pages around the current one, with gaps between. */
function pageList(page: number, total: number): (number | "…")[] {
  const wanted = Array.from({ length: total }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === total || Math.abs(n - page) <= 1
  );
  return wanted.flatMap((n, i) => (i && n - wanted[i - 1] > 1 ? (["…", n] as const) : [n]));
}

const button =
  "min-w-10 h-10 px-3 rounded-lg inline-flex items-center justify-center border text-xs font-mono transition-colors disabled:opacity-30 disabled:pointer-events-none";
const idle = "border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--card-border-hover)]";

export default function Pagination({ page, total, onChange }: PaginationProps) {
  if (total < 2) return null;
  return (
    <nav aria-label="Pages" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)} className={`${button} ${idle}`}>
        <ChevronLeft className="w-4 h-4" />
      </button>
      {pageList(page, total).map((n, i) =>
        n === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-[var(--muted)]">…</span>
        ) : (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
            className={`${button} ${n === page ? "border-[var(--crimson)] bg-[var(--crimson)] text-white" : idle}`}
          >
            {n}
          </button>
        )
      )}
      <button type="button" aria-label="Next page" disabled={page === total} onClick={() => onChange(page + 1)} className={`${button} ${idle}`}>
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
