import type { Metadata } from "next";
import PrayerList from "@/components/prayers/PrayerList";

export const metadata: Metadata = {
  title: "Ziyarat of the Ahlul Bayt — Arabic, Transliteration & English",
  description: "Read and listen to Ziyarat with Arabic text, transliteration and English translation.",
  alternates: { canonical: "/ziyarat" },
};

export default function ZiyaratPage() {
  return <PrayerList kind="ziyarat" />;
}
