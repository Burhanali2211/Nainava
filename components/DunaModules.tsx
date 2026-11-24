"use client";

import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

const MODULES = [
  {
    tag: "MODULE 01 // DIGITAL PLATFORMS",
    title: "Drive revenues with bespoke software & web applications",
    desc: "Fast, high-converting digital storefronts, billing engines, and mobile portals designed to operate seamlessly across Kashmir and India.",
    bullets: [
      "Sub-second load times on mobile 4G networks",
      "Direct WhatsApp order dispatch and customer confirmations",
      "Offline continuous billing without internet disruption"
    ],
    image: "/images/duna/ui-onboard.png",
    alt: "Digital Platform Architecture"
  },
  {
    tag: "MODULE 02 // IOT INFRASTRUCTURE",
    title: "Automate monitoring with ESP32 & Arduino hardware",
    desc: "From freezing cold warnings in agricultural apple storage to automated water controllers, we build circuits that directly trigger phone alerts.",
    bullets: [
      "Industrial sensor channels: temperature, humidity, and liquid level",
      "Instant WhatsApp webhook triggers without third-party fees",
      "Bench-tested circuit boards delivered ready to plug in"
    ],
    image: "/images/duna/ui-cases.png",
    alt: "IoT Hardware Telemetry"
  },
  {
    tag: "MODULE 03 // RAPID FABRICATION",
    title: "Sub-millimeter 3D printing & precision laser milling",
    desc: "Fabricate snap-fit electronic casings, laser-engraved acrylic display stands, and replacement mechanical parts locally in 24 to 48 hours.",
    bullets: [
      "Materials: PLA+, PETG (75°C heat-resistant), optical resin",
      "Dimensional tolerances verified at ±0.12mm",
      "Local pickup in Srinagar or courier delivery"
    ],
    image: "/images/duna/ui-workflow.png",
    alt: "3D Printing & Laser Fabrication Workflow"
  }
];

export default function DunaModules() {
  return (
    <section id="modules" className="py-24 sm:py-32 lg:py-36 bg-white border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 sm:space-y-36">
        
        {MODULES.map((mod, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <div
              key={idx}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                isEven ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text Side (5 cols) */}
              <div className={`lg:col-span-5 space-y-6 ${isEven ? "lg:order-2" : ""}`}>
                <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
                  {mod.tag}
                </span>

                <h3 className="text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight leading-tight">
                  {mod.title}
                </h3>

                <p className="text-sm sm:text-base text-[#78716C] leading-relaxed">
                  {mod.desc}
                </p>

                <div className="space-y-3 pt-2">
                  {mod.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#44403C]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to discuss: ${mod.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C1917] hover:underline"
                  >
                    <span>Discuss Requirements on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Aesthetic Artwork Showcase Canvas (7 cols) */}
              <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : ""}`}>
                <div className="group relative rounded-3xl overflow-hidden bg-[#FAFAF9] border border-[#E7E5E4] shadow-[0_20px_50px_rgba(28,25,23,0.07)] transition-all duration-500 hover:shadow-[0_28px_60px_rgba(28,25,23,0.12)] hover:border-[#D6D3D1]">
                  
                  {/* Generous natural breathing canvas */}
                  <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-[#F5F5F4]">
                    <img
                      src={mod.image}
                      alt={mod.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Soft gradient bottom vignette for subtle editorial depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none opacity-40 group-hover:opacity-20 transition-opacity duration-500" />
                  </div>

                </div>
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}
