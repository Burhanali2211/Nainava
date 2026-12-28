import { plain } from "@/lib/honorific";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CinemaNav from "@/components/karbala/CinemaNav";
import PersonAbout from "@/components/karbala/PersonAbout";
import RecitationHero from "@/components/karbala/RecitationHero";
import RecitationSearch from "@/components/karbala/RecitationSearch";
import {
  PERSONALITIES,
  RECITATION_TYPES,
  RecitationType,
  getPersonality,
  getRecitations,
  isRecitationType,
} from "@/lib/recitations-data";

type Props = { params: Promise<{ type: string; person: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(RECITATION_TYPES) as RecitationType[]).flatMap((type) =>
    PERSONALITIES.filter((p) => getRecitations(type, p.code).length > 0).map((p) => ({ type, person: p.slug }))
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const person = getPersonality(params.person);
  if (!person || !isRecitationType(params.type)) return {};
  const { label } = RECITATION_TYPES[params.type];
  return {
    title: plain(`${label} — ${person.name}`),
    description: plain(`Read Kashmiri and Urdu ${label} for ${person.name}.`),
    alternates: { canonical: `/recitation/${params.type}/${person.slug}` },
  };
}

export default async function RecitationPersonPage(props: Props) {
  const params = await props.params;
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

      <PersonAbout slug={person.slug} type={type} />

      <RecitationSearch type={type} personCode={person.code} />

    </main>
  );
}
