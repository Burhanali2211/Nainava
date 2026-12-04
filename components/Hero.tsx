"use client";

import React from "react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative w-full bg-white overflow-hidden flex flex-col justify-end items-center min-h-[85vh] sm:min-h-[92vh] lg:min-h-[96vh] pt-28 sm:pt-36 lg:pt-44 pb-12 sm:pb-16 lg:pb-20">
      
      {/* Full Artwork Background - Reaching 100% full top (y=0) and full left/right sides (w-full inset-x-0), fully responsive */}
      <div className="absolute top-0 inset-x-0 w-full h-[78%] sm:h-[84%] lg:h-[88%] pointer-events-none select-none z-0 overflow-hidden">
        <img
          src="/images/duna/hero-artwork.jpg"
          alt="Duna Landscape Painting Artwork"
          className="w-full h-full object-cover object-top sm:object-center block"
        />
        {/* Natural white fade blend at the base */}
        <div className="absolute inset-x-0 bottom-0 h-36 sm:h-52 md:h-72 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
      </div>

      {/* Floating Center Hero Content - Centered over lake reflection with seamless responsive hierarchy */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        
        {/* Floating Translucent Pill Badge in lake reflection area */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black/60 hover:bg-black/75 backdrop-blur-md text-white text-xs font-medium mb-5 sm:mb-6 transition-colors shadow-sm cursor-pointer border border-white/10">
          <span>seQura: 16.3x faster KYB reviews</span>
          <span className="text-white/60">›</span>
        </div>

        {/* Large Elegant Duna Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#1C1917] leading-[1.08] font-sans">
          Agentic client<br />lifecycle management
        </h1>

        {/* Lucid Subheading */}
        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-[#292524] leading-relaxed max-w-xl mx-auto font-normal">
          Duna helps banks and fintechs onboard more customers faster, lower the costs per case, and stay in control.
        </p>

        {/* Single Centered Black Pill CTA Button */}
        <div className="mt-7 sm:mt-8 flex items-center justify-center">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Duna/Nainava team, I would like to schedule a demo.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#0B0909] hover:bg-neutral-800 text-white font-medium text-sm transition-all shadow-md active:scale-95"
          >
            <span>Schedule a demo</span>
          </a>
        </div>

      </div>

    </section>
  );
}
