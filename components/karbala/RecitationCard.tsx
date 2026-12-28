import React from "react";
import Link from "next/link";
import { ArrowUpRight, HeadphoneOff, Headphones } from "lucide-react";
import { Recitation, pageLabel } from "@/lib/recitations-data";
import { personalityOf } from "@/lib/recitation-search";
import { RECITATION_AUDIO } from "@/lib/recitations-audio";

interface RecitationCardProps {
  item: Recitation;
  /** Short line under the name, before language, year and page count. */
  context: string;
  /** On the first row: fetch its picture at once instead of when scrolled to. */
  priority?: boolean;
  /** Personality page to open it under, when that is not its first one. */
  under?: string;
}

export default function RecitationCard({ item, context, priority, under }: RecitationCardProps) {
  const audio = Boolean(RECITATION_AUDIO[item.id]);
  const Sound = audio ? Headphones : HeadphoneOff;
  const sound = audio ? "Audio available" : "No audio yet";
  return (
    <Link href={`/recitation/${item.type}/${under || personalityOf(item).slug}/${item.id}`} className="n-card group flex h-full flex-col overflow-hidden">
      {/* Top of the first page: heading and opening lines */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--paper)] border-b border-[var(--card-border)]">
        <img
          src={`/images/thumbs/${item.id}.webp`}
          alt={`${item.name}, opening lines`}
          width={640}
          height={480}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="n-wait-img w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p dir="rtl" className="font-urdu text-xl text-[var(--gold)] leading-[2.3] text-left">
            <bdi>{item.urdu}</bdi>
          </p>
          <h2 className="font-display text-base leading-snug group-hover:text-[var(--crimson)] transition-colors">
            {item.name}
          </h2>
          <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            {context} · {item.language} · {item.year} · {pageLabel(item)}
          </span>
        </div>
        <div className="mt-3 flex shrink-0 flex-col items-center justify-between gap-3 self-stretch">
          <ArrowUpRight className="w-4 h-4 text-[var(--crimson)]" />
          <span title={sound} className={audio ? "text-[var(--crimson)]" : "text-[var(--muted)] opacity-45"}>
            <Sound className="w-4 h-4" aria-hidden />
            <span className="sr-only">{sound}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
