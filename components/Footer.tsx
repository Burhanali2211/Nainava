"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

const STORIES = [
  {
    title: "How Valley Harvest lifted digital order volume by 67% with WhatsApp sync",
    readTime: "3 min read",
    gradient: "from-emerald-100/70 to-teal-100/40"
  },
  {
    title: "How local retail stores automated inventory, POS billing and thermal receipts",
    readTime: "5 min read",
    gradient: "from-amber-100/70 to-orange-100/40"
  },
  {
    title: "How NIT Srinagar robotics teams achieved sub-millimeter tolerances in 48 hours",
    readTime: "3 min read",
    gradient: "from-sky-100/70 to-blue-100/40"
  }
];

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: ["Onboard", "Decide", "Lifecycle", "Automations"]
  },
  {
    title: "Platform",
    links: ["Nainava AI", "Policy Engine", "Firmware Hub", "Data Platform"]
  },
  {
    title: "Industries",
    links: ["Retail & Commerce", "Agritech & Storage", "Education & Labs", "Machine Repairs"]
  },
  {
    title: "Customers",
    links: ["Business Owners", "Innovators", "Research Labs", "Makers"]
  },
  {
    title: "Company",
    links: ["About", "News", "Careers", "Foundation"]
  },
  {
    title: "Resources",
    links: ["Trust", "Status", "Press", "Contact"]
  }
];

export default function Footer() {
  return (
    <div className="w-full bg-[#FAFAF9]">
      
      {/* Three Customer Stories Cards Row */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES.map((s, idx) => (
            <div
              key={idx}
              className="group cursor-pointer rounded-2xl bg-white border border-[#E7E5E4] shadow-sm overflow-hidden flex flex-col justify-between transition-all hover:border-[#1C1917]"
            >
              {/* Soft Gradient Visual Header */}
              <div className={`h-28 w-full bg-gradient-to-br ${s.gradient} border-b border-[#E7E5E4]/60 p-4 flex items-end`}>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#57534E] bg-white/70 backdrop-blur-sm px-2 py-0.5 rounded">
                  CASE STUDY 0{idx + 1}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h3 className="text-base font-semibold text-[#1C1917] leading-snug group-hover:text-black transition-colors mb-4">
                  {s.title}
                </h3>
                <span className="text-xs text-[#78716C] font-mono block">
                  {s.readTime}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Duna Full-Bleed Landscape Footer */}
      <footer className="relative w-full min-h-[550px] sm:min-h-[640px] flex flex-col justify-between overflow-hidden text-white">
        
        {/* Landscape Painting Artwork Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/duna/footer-landscape.jpg"
            alt="Duna Landscape Valley and Mountains Artwork"
            className="w-full h-full object-cover object-top sm:object-center select-none pointer-events-none"
          />
          {/* Subtle dark gradient overlay at top for navigation readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1C2833]/60 via-transparent to-[#1C1917]/70 pointer-events-none"></div>
        </div>

        {/* Top Footer Navigation Columns (Over Sky) */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 w-full">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
            {FOOTER_COLUMNS.map((col, i) => (
              <div key={i} className="space-y-3">
                <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                  {col.title}
                </h4>
                <ul className="space-y-2 text-xs text-white/80">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href="#contact"
                        className="hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar (Over Meadow/Grass) */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-16 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/90 font-mono">
          
          {/* Left: Copyright & Policies */}
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/80">
            <span>© Nainava 2026</span>
            <a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-white transition-colors">Candidate Privacy Policy</a>
            <a href="#contact" className="hover:text-white transition-colors">Trust</a>
          </div>

          {/* Right: AI Summary Pill Trigger */}
          <div className="flex items-center gap-2.5 text-[11px] text-white/90 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
            <span>Get an AI summary of Nainava:</span>
            <span className="text-white font-bold cursor-pointer hover:opacity-100 opacity-80">✱</span>
            <span className="text-white font-bold cursor-pointer hover:opacity-100 opacity-80">⨁</span>
            <Sparkles className="w-3 h-3 text-white/80 cursor-pointer hover:opacity-100" />
          </div>

        </div>

      </footer>

    </div>
  );
}
