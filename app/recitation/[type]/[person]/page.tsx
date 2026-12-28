import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import RecitationHero from "@/components/karbala/RecitationHero";
import RecitationSearch from "@/components/karbala/RecitationSearch";
import RecitationCard from "@/components/karbala/RecitationCard";
import {
  PERSONALITIES,
  RECITATION_TYPES,
  RecitationType,
  getPersonality,
  getRecitations,
  isRecitationType,
} from "@/lib/recitations-data";

type Props = { params: { type: string; person: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(RECITATION_TYPES) as RecitationType[]).flatMap((type) =>
    PERSONALITIES.filter((p) => getRecitations(type, p.code).length > 0).map((p) => ({ type, person: p.slug }))
  );
}

export function generateMetadata({ params }: Props): Metadata {
  const person = getPersonality(params.person);
  if (!person || !isRecitationType(params.type)) return {};
  const { label } = RECITATION_TYPES[params.type];
  return {
    title: `${label} — ${person.name}`,
    description: `Read Kashmiri and Urdu ${label} for ${person.name}.`,
    alternates: { canonical: `/recitation/${params.type}/${person.slug}` },
  };
}

export default function RecitationPersonPage({ params }: Props) {
  const { type } = params;
  const person = getPersonality(params.person);
  if (!person || !isRecitationType(type)) notFound();
  const t = RECITATION_TYPES[type];
  const items = getRecitations(type, person.code);

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <RecitationHero
        image={person.image}
        urdu={person.urdu}
        title={person.name}
        description={`${items.length} ${t.label}. Tap one to read the full text.`}
        crumbs={[
          { label: "Recitations", href: "/recitation" },
          { label: t.label, href: `/recitation/${type}` },
          { label: person.name },
        ]}
      />

      <RecitationSearch type={type} personCode={person.code}>
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {items.map((item, i) => (
            <RecitationCard key={item.id} item={item} context={String(i + 1)} />
          ))}
        </section>
      </RecitationSearch>

      <CinemaFooter />
    </main>
  );
}
