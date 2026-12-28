import React from "react";
import CinemaNav from "./CinemaNav";
import CinemaHero from "./CinemaHero";
import MonumentalQuote from "./MonumentalQuote";
import MuharramRail from "./MuharramRail";
import FullBleedSpotlight from "./FullBleedSpotlight";
import ChroniclesRail from "./ChroniclesRail";
import EditorialArchive from "./EditorialArchive";
import CinemaFooter from "./CinemaFooter";
import Reveal from "./Reveal";
import MobileMotion from "./MobileMotion";
import HomeLibrary from "@/components/prayers/HomeLibrary";

export default function NainavaCinemaApp() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300 max-sm:overflow-x-clip">
      <MobileMotion />
      <CinemaNav />
      <CinemaHero />
      <Reveal>
        <MonumentalQuote />
      </Reveal>
      <Reveal>
        <MuharramRail />
      </Reveal>
      <Reveal>
        <FullBleedSpotlight />
      </Reveal>
      <Reveal>
        <ChroniclesRail />
      </Reveal>
      <Reveal>
        <EditorialArchive />
      </Reveal>
      <Reveal>
        <HomeLibrary />
      </Reveal>
      <CinemaFooter />
    </main>
  );
}
