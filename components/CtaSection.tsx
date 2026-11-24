"use client";

import React from "react";
import { MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function CtaSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Lookfor-style Giant Dark Capsule */}
        <div className="relative bg-[#0B0909] text-white p-10 sm:p-16 rounded-3xl sm:rounded-4xl overflow-hidden shadow-2xl text-center">
          
          {/* Subtle purple radial glow */}
          <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#7522E8]/20 blur-[130px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-xs font-semibold text-purple-200 mb-6 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Ready to Build</span>
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Let us turn your idea into working reality.
            </h2>

            <p className="mt-5 text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl mx-auto">
              Discuss your software application, IoT device, or 3D prototyping requirements directly with our engineers in Srinagar today.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to discuss a project with your team.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0B0909] font-bold text-sm transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Start on WhatsApp</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-sm transition-all"
              >
                <span>Submit Detailed Inquiry</span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
