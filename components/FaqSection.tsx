"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What kind of onboarding and support can we expect for software and custom apps?",
    a: "Our onboarding is direct and straightforward. We design and launch your website or billing application, train your team in plain words, and provide hands-on local support via phone and WhatsApp whenever you need assistance."
  },
  {
    q: "How fast is your 3D printing and laser cutting turnaround in Srinagar?",
    a: "Standard 3D prints in PLA+ or PETG and laser-cut acrylic panels are completed within 24 to 48 hours. You can inspect and collect your finished parts directly at our Srinagar workshop or have them dispatched via local courier."
  },
  {
    q: "Can you build custom IoT hardware that connects directly to WhatsApp or my phone?",
    a: "Yes. We build embedded controllers using ESP32, Arduino, and Raspberry Pi that send automatic alerts, sensor thresholds (such as temperature, water levels, or security triggers), and receipts straight to WhatsApp without requiring expensive third-party subscriptions."
  },
  {
    q: "Do you build final-year engineering projects for college students?",
    a: "Yes. We assist students from NIT Srinagar, Kashmir University, IUST, and polytechnics with genuine microcontrollers, sensor kits, custom 3D printed housings, and functional circuit testing so your demonstration is completely ready for viva."
  },
  {
    q: "How does pricing and payment work for custom development?",
    a: "We believe in transparent, upfront estimates with zero hidden fees. We provide a milestone-based roadmap: an initial advance to begin prototyping, progress review links, and the final payment upon delivery and handover."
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
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Everything you need to know about our engineering process and workshop in Srinagar.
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
