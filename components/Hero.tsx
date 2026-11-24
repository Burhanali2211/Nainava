"use client";

import React from "react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 sm:pt-36 lg:pt-48 pb-16 sm:pb-24">
      
      {/* Full Artwork Background - Fitted naturally without cropping or artificial zoom */}
      <div className="absolute top-0 inset-x-0 w-full flex justify-center pointer-events-none select-none z-0">
        <img
          src="/images/duna/hero-artwork.webp"
          alt="Duna Landscape Painting Artwork"
          className="w-full max-w-[1920px] h-auto object-contain object-top"
        />
      </div>

      {/* Floating Center Hero Content matching Duna Reference */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 sm:pt-32 lg:pt-44">
        
        {/* Floating Translucent Pill Badge in lake reflection area */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black/60 hover:bg-black/75 backdrop-blur-md text-white text-xs font-medium mb-6 transition-colors shadow-sm cursor-pointer border border-white/10">
          <span>seQura: 16.3x faster KYB reviews</span>
          <span className="text-white/60">›</span>
        </div>

        {/* Large Elegant Duna Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#1C1917] leading-[1.08] font-sans">
          Agentic client<br />lifecycle management
        </h1>

        {/* Lucid Subheading */}
        <p className="mt-5 text-sm sm:text-lg text-[#292524] leading-relaxed max-w-xl mx-auto font-normal">
          Duna helps banks and fintechs onboard more customers faster, lower the costs per case, and stay in control.
        </p>

        {/* Single Centered Black Pill CTA Button */}
        <div className="mt-8 flex items-center justify-center">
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
