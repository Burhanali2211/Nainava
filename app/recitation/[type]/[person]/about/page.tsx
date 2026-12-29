import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CinemaNav from "@/components/karbala/CinemaNav";
import LifeFacts from "@/components/karbala/LifeFacts";
import { accentFor, AnisVerse } from "@/components/karbala/PersonAbout";
import RecitationHero from "@/components/karbala/RecitationHero";
import { BIOGRAPHIES } from "@/lib/biographies";
import { plain } from "@/lib/honorific";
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
    PERSONALITIES.filter((p) => BIOGRAPHIES[p.slug] && getRecitations(type, p.code).length > 0).map((p) => ({
      type,
      person: p.slug,
    }))
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const person = getPersonality(params.person);
  if (!person || !isRecitationType(params.type)) return {};
  // The words are the same under Noha and Manqabat, so search engines are told of one of them
  const main = getRecitations("manqabat", person.code).length > 0 ? "manqabat" : "noha";
  return {
    title: plain(`${person.urdu} — تعارف`),
    description: plain(`The life of ${person.name} in Urdu.`),
    alternates: { canonical: `/recitation/${main}/${person.slug}/about` },
  };
}

export default async function PersonLifePage(props: Props) {
  const params = await props.params;
  const { type } = params;
  const person = getPersonality(params.person);
  const about = person && BIOGRAPHIES[person.slug];
  if (!person || !about || !isRecitationType(type)) notFound();
  const t = RECITATION_TYPES[type];

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <RecitationHero
        image={person.image}
        urdu={person.urdu}
        title={person.name}
        description="Life and character, in Urdu."
        crumbs={[
          { label: "Recitations", href: "/recitation" },
          { label: t.label, href: `/recitation/${type}` },
          { label: person.name, href: `/recitation/${type}/${person.slug}` },
          { label: "About" },
        ]}
      />

      <article lang="ur" dir="rtl" className={`px-6 sm:px-10 py-10 sm:py-14 ${accentFor(type)}`}>
        <div className="max-w-2xl mx-auto">
          <p className="font-urdu text-xl text-pretty">{about.intro}</p>
          <AnisVerse lines={about.verse} />
          {about.facts && <LifeFacts facts={about.facts} full />}

          {about.sections.map((s) => (
            <section key={s.heading} className="mt-9">
              <h2 className="font-urdu text-2xl text-[var(--accent)]">{s.heading}</h2>
              <p className="font-urdu mt-2 text-lg text-pretty">{s.text}</p>
            </section>
          ))}

          <section className="mt-10 border-t border-[var(--hairline)] pt-6">
            <h2 className="font-urdu text-xl text-[var(--accent)]">شاعر: میر انیسؔ</h2>
            <p className="font-urdu mt-2 text-lg text-pretty">
              میر ببر علی انیسؔ (تقریباً ۱۸۰۳ء تا ۱۸۷۴ء) اردو کے سب سے بڑے مرثیہ نگاروں میں شمار ہوتے ہیں۔ فیض آباد میں
              پیدا ہوئے اور لکھنؤ میں وفات پائی۔ مشہور مثنوی ”سحر البیان“ کے شاعر میر حسن ان کے دادا تھے۔ انیسؔ نے اپنی
              شاعری کو اہلِ بیت ﵈ کے ذکر کے لیے وقف کیا اور کربلا کے منظر ایسے بیان کیے کہ سننے والا خود کو میدان میں
              محسوس کرتا ہے۔
            </p>
          </section>

          <section dir="ltr" lang="en" className="mt-10 border-t border-[var(--hairline)] pt-6 text-sm text-[var(--muted)]">
            <h2 className="font-semibold text-[var(--ink)]">Further reading</h2>
            <p className="mt-1">
              Dates were checked against{" "}
              <a href="https://en.wikishia.net" className="underline" target="_blank" rel="noreferrer">WikiShia</a>. More on
              the Ahlul Bayt at{" "}
              <a href="https://al-islam.org" className="underline" target="_blank" rel="noreferrer">Al-Islam.org</a>. Verses of
              Mir Anis as published on{" "}
              <a href="https://www.rekhta.org/poets/meer-anees" className="underline" target="_blank" rel="noreferrer">Rekhta</a>.
            </p>
          </section>

          <p className="mt-8 text-center">
            <Link href={`/recitation/${type}/${person.slug}`} className="font-urdu inline-block text-lg text-[var(--accent)] underline underline-offset-8">
              {t.urdu} کی طرف واپس
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}
