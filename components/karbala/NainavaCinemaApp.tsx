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
import Reveal from "./Reveal";
import MobileMotion from "./MobileMotion";
import HomeLibrary from "@/components/prayers/HomeLibrary";

export default function NainavaCinemaApp() {
  const [selectedChronicle, setSelectedChronicle] = useState<ChronicleItem | null>(null);

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300 max-sm:overflow-x-clip">
      <MobileMotion />
      <CinemaNav onStartWatching={() => setSelectedChronicle(HERO_FEATURE)} />
      <CinemaHero onSelect={setSelectedChronicle} />
      <Reveal>
        <MonumentalQuote />
      </Reveal>
      <Reveal>
        <MuharramRail onSelect={setSelectedChronicle} />
      </Reveal>
      <Reveal>
        <FullBleedSpotlight onSelect={setSelectedChronicle} />
      </Reveal>
      <Reveal>
        <ChroniclesRail onSelect={setSelectedChronicle} />
      </Reveal>
      <Reveal>
        <EditorialArchive />
      </Reveal>
      <Reveal>
        <HomeLibrary />
      </Reveal>
      <CinemaFooter />
      <ChronicleModal
        item={selectedChronicle}
        onClose={() => setSelectedChronicle(null)}
      />
    </main>
  );
}
