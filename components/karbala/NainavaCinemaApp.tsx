"use client";

import React, { useState } from "react";
import { ChronicleItem, HERO_FEATURE } from "@/lib/karbala-data";
import CinemaNav from "./CinemaNav";
import CinemaHero from "./CinemaHero";
import MonumentalQuote from "./MonumentalQuote";
import MuharramRail from "./MuharramRail";
import FullBleedSpotlight from "./FullBleedSpotlight";
import ChroniclesRail from "./ChroniclesRail";
import EditorialArchive from "./EditorialArchive";
import CinemaFooter from "./CinemaFooter";
import ChronicleModal from "./ChronicleModal";

export default function NainavaCinemaApp() {
  const [selectedChronicle, setSelectedChronicle] = useState<ChronicleItem | null>(null);

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav onStartWatching={() => setSelectedChronicle(HERO_FEATURE)} />
      <CinemaHero onSelect={setSelectedChronicle} />
      <MonumentalQuote />
      <MuharramRail onSelect={setSelectedChronicle} />
      <FullBleedSpotlight onSelect={setSelectedChronicle} />
      <ChroniclesRail onSelect={setSelectedChronicle} />
      <EditorialArchive />
      <CinemaFooter />
      <ChronicleModal
        item={selectedChronicle}
        onClose={() => setSelectedChronicle(null)}
      />
    </main>
  );
}
