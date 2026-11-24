"use client";

import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

const MODULES = [
  {
    tag: "MODULE 01 // DIGITAL PLATFORMS",
    title: "Drive revenues with bespoke software & web applications",
    desc: "Fast, high-converting digital storefronts, billing engines, and mobile portals designed to operate seamlessly across Kashmir and India.",
    windowTitle: "nainava.app / customer-onboarding",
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
    windowTitle: "esp32-gateway.local / telemetry-feed",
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
    windowTitle: "fabrication-cad.cam / toolpath-inspector",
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
    <section id="modules" className="py-20 sm:py-28 bg-white border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {MODULES.map((mod, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <div
              key={idx}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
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

              {/* Duna Window-Like Frame (7 cols) */}
              <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : ""}`}>
                <div className="rounded-2xl border border-[#D6D3D1] bg-white shadow-sm overflow-hidden transition-all hover:border-[#A8A29E]">
                  
                  {/* macOS Style Window Frame Top Bar */}
                  <div className="h-10 px-4 bg-[#F5F5F4] border-b border-[#E7E5E4] flex items-center justify-between">
                    {/* Window Controls */}
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4] border border-[#D6D3D1]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4] border border-[#D6D3D1]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4] border border-[#D6D3D1]"></span>
                    </div>

                    {/* Window Title / Address Bar */}
                    <div className="px-3 py-1 rounded bg-white border border-[#E7E5E4] text-[11px] font-mono text-[#78716C] shadow-2xs">
                      {mod.windowTitle}
                    </div>

                    <div className="w-10"></div>
                  </div>

                  {/* Window Content Canvas */}
                  <div className="p-3 sm:p-5 bg-[#FAFAF9]">
                    <div className="rounded-xl border border-[#E7E5E4] overflow-hidden shadow-2xs">
                      <img
                        src={mod.image}
                        alt={mod.alt}
                        className="w-full h-auto object-cover"
                      />
                    </div>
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
