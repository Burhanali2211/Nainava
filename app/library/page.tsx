import type { Metadata } from "next";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import RecitationHero from "@/components/karbala/RecitationHero";
import BookShelf from "@/components/prayers/BookShelf";

export const metadata: Metadata = {
  title: "Library — Books of the Ahlul Bayt",
  description: "Nahj al-Balagha, al-Sahifa al-Sajjadiyya and more, free to read online.",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <RecitationHero
        image="/images/shrines/imam-ali.jpg"
        urdu="المكتبة"
        title="Library"
        description="Books that carry the voice of the Ahlul Bayt (ع) across fourteen centuries."
        verse={{ arabic: "أَنَا مَدِينَةُ الْعِلْمِ وَعَلِيٌّ بَابُهَا", translation: "I am the city of knowledge and Ali is its gate.", source: "The Prophet (ص) — al-Mustadrak of al-Hakim" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Library" }]}
      />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
        <BookShelf />
      </section>
      <CinemaFooter />
    </main>
  );
}
