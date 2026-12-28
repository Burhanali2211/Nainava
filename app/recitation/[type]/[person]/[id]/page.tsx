import { plain } from "@/lib/honorific";
import AudioPlayer from "@/components/karbala/AudioPlayer";
import DownloadPages from "@/components/karbala/DownloadPages";
import ShareButton from "@/components/karbala/ShareButton";
import { RECITATION_AUDIO, RECITATION_RECITERS } from "@/lib/recitations-audio";
import { photo } from "@/lib/photo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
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

type Props = { params: Promise<{ type: string; person: string; id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return RECITATIONS.flatMap((r) =>
    [r.person, ...r.also].map((code) => ({
      type: r.type,
      person: PERSONALITIES.find((p) => p.code === code)!.slug,
      id: r.id,
    }))
  );
}

function find(params: Awaited<Props["params"]>) {
  const person = getPersonality(params.person);
  if (!person || !isRecitationType(params.type)) return null;
  const items = getRecitations(params.type, person.code);
  const index = items.findIndex((r) => r.id === params.id);
  if (index < 0) return null;
  return { type: params.type, person, items, index };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const found = find(params);
  if (!found) return {};
  const { label } = RECITATION_TYPES[found.type];
  const item = found.items[found.index];
  const title = plain(`${item.name} — ${label}, ${found.person.name}`);
  const description = plain(`${item.urdu} — ${item.language} ${label} for ${found.person.name} by ${POET}.`);
  const url = `/recitation/${found.type}/${found.person.slug}/${item.id}`;
  // A recitation listed twice names its first page as the main one, for search engines
  const main = PERSONALITIES.find((p) => p.code === item.person)!.slug;
  // The top of the first page, cut to the shape that chat apps show (see public/images/share)
  const image = { url: `/images/share/${item.id}.jpg?v=3`, width: 1200, height: 630, alt: item.name };
  return {
    title,
    description,
    alternates: { canonical: `/recitation/${found.type}/${main}/${item.id}` },
    openGraph: { type: "article", siteName: "NAINAVA", title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function RecitationReaderPage(props: Props) {
  const params = await props.params;
  const found = find(params);
  if (!found) notFound();
  const { type, person, items, index } = found;
  const item = items[index];
  const t = RECITATION_TYPES[type];
  const base = `/recitation/${type}/${person.slug}`;
  const videoId = RECITATION_AUDIO[item.id];
  const prev = items[index - 1];
  const next = items[index + 1];
  const navClass =
    "inline-flex items-center gap-2 n-card px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors";

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      {/* Dark band so the transparent navigation stays readable in light mode */}
      <div className="h-24 bg-[#0A0807]" />

      <article className="max-w-3xl mx-auto px-5 sm:px-10 py-10">
        <div className="flex items-center justify-between gap-4 mb-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <Link href="/recitation" className="hover:text-[var(--crimson)]">Recitations</Link>
            <span aria-hidden>/</span>
            <Link href={`/recitation/${type}`} className="hover:text-[var(--crimson)]">{t.label}</Link>
            <span aria-hidden>/</span>
            <Link href={base} className="hover:text-[var(--crimson)]">{person.name}</Link>
          </nav>
          <ShareButton path={`${base}/${item.id}`} name={item.name} urdu={item.urdu} image={`/images/share/${item.id}.jpg?v=3`} />
        </div>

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
              <div className="n-card overflow-hidden !bg-[var(--paper)]">
                <img
                  {...photo(src, "(min-width: 768px) 690px, 100vw")}
                  alt={`${item.name}, page ${i + 1} of ${item.pages.length}`}
                  width={2000}
                  height={2829}
                  loading={i ? "lazy" : "eager"}
                  decoding="async"
                  className="n-wait-img w-full h-auto mix-blend-multiply"
                />
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-8">
          <DownloadPages name={item.name} pages={item.pages} />
        </div>

        {videoId && (
          <div className="mt-4">
            <AudioPlayer key={videoId} videoId={videoId} name={item.name} reciter={RECITATION_RECITERS[item.id]} />
          </div>
        )}

        <nav aria-label="More recitations" className="mt-12 pt-8 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
          {prev ? (
            <Link href={`${base}/${prev.id}`} className={navClass}><ChevronLeft className="w-4 h-4" /> Previous</Link>
          ) : <span />}
          {next ? (
            <Link href={`${base}/${next.id}`} className={navClass}>Next <ChevronRight className="w-4 h-4" /></Link>
          ) : <span />}
        </nav>
      </article>

    </main>
  );
}
