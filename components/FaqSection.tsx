"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What kind of onboarding and support can we expect for custom web apps and hardware?",
    a: "Our implementation is straightforward, and onboarding is designed to be fast. We design and launch your software or hardware prototypes within days, provide complete source code and schematics, and offer direct local phone and WhatsApp support whenever you need assistance."
  },
  {
    q: "How fast is Nainava's 3D printing and laser cutting turnaround in Srinagar?",
    a: "Standard functional 3D prints (in PLA+, PETG, or ABS) and precision laser-cut acrylic panels are completed within 24 to 48 hours. You can inspect and collect your finished parts directly at our Srinagar workshop or have them dispatched via local courier across Jammu & Kashmir."
  },
  {
    q: "Can you create custom IoT agents to trigger relays, alert via WhatsApp, or log telemetry?",
    a: "Yes. We build embedded controllers using ESP32, STM32, and Raspberry Pi that send automatic sensor alerts (temperature thresholds, water levels, or security triggers) and receipts directly to WhatsApp without requiring expensive monthly third-party cloud subscriptions."
  },
  {
    q: "Do you build final-year engineering projects for college students?",
    a: "Yes. We assist students from NIT Srinagar, Kashmir University, SSM, IUST, and polytechnics with genuine microcontrollers, verified sensor kits, custom 3D-printed housings, and functional circuit testing so your viva demonstration is completely ready and fully functional."
  },
  {
    q: "How does Nainava count development milestones and transparent pricing?",
    a: "We believe in transparent, upfront estimates with zero hidden fees. We provide a milestone-based roadmap: an initial advance to begin prototyping, live progress review links, and the final payment upon delivery and handover."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#EAEAEA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Clear, transparent details about our engineering process and workshop in Srinagar.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-[#EAEAEA] overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#0B0909] leading-snug">
                    {item.q}
                  </span>

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? "bg-[#0B0909] text-white" : "bg-[#F5F5F7] text-[#0B0909] hover:bg-[#EAEAEA]"
                  }`}>
                    {isOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-xs sm:text-sm text-[#52525B] leading-relaxed border-t border-[#F5F5F7] pt-4 font-normal">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
