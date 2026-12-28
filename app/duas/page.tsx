import type { Metadata } from "next";
import PrayerList from "@/components/prayers/PrayerList";

export const metadata: Metadata = {
  title: "Duas of the Ahlul Bayt — Arabic, Transliteration & English",
  description: "Read and listen to Duas with Arabic text, transliteration and English translation.",
  alternates: { canonical: "/duas" },
};

export default function DuasPage() {
  return <PrayerList kind="duas" />;
}
