"use client";

import React from "react";
import { MessageSquare, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28 duna-grid border-b border-[#E7E5E4] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Duna Monospace Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E7E5E4] shadow-sm text-xs font-mono text-[#57534E] mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          <span>PHYSICAL-TO-DIGITAL INNOVATION INFRASTRUCTURE</span>
        </div>

        {/* Duna Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#1C1917] leading-[1.08] max-w-4xl mx-auto font-sans">
          Full-stack digital engineering & physical fabrication.
        </h1>

        {/* Duna Subheading */}
        <p className="mt-6 text-base sm:text-xl text-[#78716C] leading-relaxed max-w-3xl mx-auto font-normal">
          Nainava helps businesses, innovators, and institutions build bespoke software applications, intelligent IoT devices, and precision 3D prototypes with zero friction.
        </p>

        {/* Duna Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I would like to schedule a consultation.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-sm transition-all shadow-sm"
          >
            <span>Schedule a Demo</span>
            <ArrowRight className="w-4 h-4 text-[#A8A29E]" />
          </a>

          <a
            href="#capabilities"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F5F4] text-[#1C1917] border border-[#E7E5E4] font-medium text-sm transition-all shadow-sm"
          >
            <span>Explore Capabilities</span>
          </a>
        </div>

        {/* Duna Large Hero Dashboard Image */}
        <div className="mt-14 max-w-5xl mx-auto rounded-2xl sm:rounded-3xl border border-[#E7E5E4] bg-white p-2.5 sm:p-4 shadow-duna-hero">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-[#E7E5E4]/80">
            <img
              src="/images/duna/hero-dashboard.png"
              alt="Nainava Core Engineering Interface"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
