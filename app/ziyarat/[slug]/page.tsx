import { plain } from "@/lib/honorific";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readFile } from "fs/promises";
import path from "path";
import PrayerPage from "@/components/prayers/PrayerPage";
import { getPrayers } from "@/lib/prayers-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPrayers("ziyarat").map((p) => ({ slug: p.slug }));

const find = (slug: string) => getPrayers("ziyarat").find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const prayer = find((await params).slug);
  if (!prayer) return {};
  return {
    title: plain(`${prayer.name} (${prayer.arabic}) — Arabic & English`),
    description: plain(prayer.about),
    alternates: { canonical: `/ziyarat/${prayer.slug}` },
  };
}

export default async function Page({ params }: Props) {
  const prayer = find((await params).slug);
  if (!prayer) notFound();
  const file = path.join(process.cwd(), "lib", "prayers", `${prayer.slug}.json`);
  return <PrayerPage prayer={prayer} rows={JSON.parse(await readFile(file, "utf8"))} />;
}
