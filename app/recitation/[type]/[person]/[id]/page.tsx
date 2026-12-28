import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import {
  PERSONALITIES,
  POET,
  RECITATIONS,
  RECITATION_TYPES,
  getPersonality,
  getRecitations,
  isRecitationType,
  pageLabel,
} from "@/lib/recitations-data";

type Props = { params: { type: string; person: string; id: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return RECITATIONS.map((r) => ({
    type: r.type,
    person: PERSONALITIES.find((p) => p.code === r.person)!.slug,
    id: r.id,
  }));
}

function find(params: Props["params"]) {
  const person = getPersonality(params.person);
  if (!person || !isRecitationType(params.type)) return null;
  const items = getRecitations(params.type, person.code);
  const index = items.findIndex((r) => r.id === params.id);
  if (index < 0) return null;
  return { type: params.type, person, items, index };
}

export function generateMetadata({ params }: Props): Metadata {
  const found = find(params);
  if (!found) return {};
  const { label } = RECITATION_TYPES[found.type];
  const item = found.items[found.index];
  return {
    title: `${item.name} — ${label}, ${found.person.name}`,
    description: `${item.urdu} — ${item.language} ${label} for ${found.person.name} by ${POET}.`,
  };
}

export default function RecitationReaderPage({ params }: Props) {
  const found = find(params);
  if (!found) notFound();
  const { type, person, items, index } = found;
  const item = items[index];
  const t = RECITATION_TYPES[type];
  const base = `/recitation/${type}/${person.slug}`;
  const prev = items[index - 1];
  const next = items[index + 1];
  const navClass =
    "inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.18em] transition-colors";

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      {/* Dark band so the transparent navigation stays readable in light mode */}
      <div className="h-24 bg-[#0A0807]" />

      <article className="max-w-3xl mx-auto px-5 sm:px-10 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 mb-5 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          <Link href="/recitation" className="hover:text-[var(--crimson)]">Recitations</Link>
          <span aria-hidden>/</span>
          <Link href={`/recitation/${type}`} className="hover:text-[var(--crimson)]">{t.label}</Link>
          <span aria-hidden>/</span>
          <Link href={base} className="hover:text-[var(--crimson)]">{person.name}</Link>
        </nav>

        <p dir="rtl" className="font-urdu text-3xl sm:text-4xl text-[var(--gold)] leading-[2.2] text-left mb-3">
          <bdi>{item.urdu}</bdi>
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-semibold leading-snug">{item.name}</h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          {person.name} · {item.language} {t.label} ·{" "}
          <Link href="/reciter/mir-gulshan" className="underline hover:text-[var(--gold)]">{POET}</Link> · {item.year} · {pageLabel(item)} · {index + 1} of {items.length}
        </p>

        <div className="mt-8 space-y-6">
          {item.pages.map((src, i) => (
            <figure key={src}>
              <div className="bg-[#F5EFE6] border border-[var(--hairline)]">
                <img
                  src={src}
                  alt={`${item.name}, page ${i + 1} of ${item.pages.length}`}
                  width={2000}
                  height={2829}
                  loading={i ? "lazy" : "eager"}
                  decoding="async"
                  className="w-full h-auto mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-2 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                <span>Page {i + 1} of {item.pages.length}</span>
                <a href={src} download={`${item.name} - page ${i + 1}.webp`} className="inline-flex items-center gap-1.5 hover:text-[var(--crimson)]">
                  <Download className="w-3.5 h-3.5" /> Download image
                </a>
              </figcaption>
            </figure>
          ))}
        </div>

        <nav aria-label="More recitations" className="mt-12 pt-8 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
          {prev ? (
            <Link href={`${base}/${prev.id}`} className={navClass}><ChevronLeft className="w-4 h-4" /> Previous</Link>
          ) : <span />}
          {next ? (
            <Link href={`${base}/${next.id}`} className={navClass}>Next <ChevronRight className="w-4 h-4" /></Link>
          ) : <span />}
        </nav>
      </article>

      <CinemaFooter />
    </main>
  );
}
