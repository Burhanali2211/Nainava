"use client";

import React from "react";
import { MessageSquare, ArrowRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function DunaCta() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Duna Giant Minimalist Card */}
        <div className="bg-[#1C1917] text-white rounded-3xl sm:rounded-4xl p-10 sm:p-16 text-center shadow-xl">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-xs font-mono uppercase tracking-wider text-[#A8A29E] block">
              SCHEDULE A DEMO
            </span>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
              Build your next physical or digital project with Nainava.
            </h2>

            <p className="text-sm sm:text-base text-[#A8A29E] leading-relaxed max-w-xl mx-auto">
              Discuss your custom software application, IoT hardware prototype, or 3D fabrication requirements directly with our engineering team in Srinagar.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I would like to schedule a consultation.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F5F4] text-[#1C1917] font-semibold text-sm transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Start on WhatsApp</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#292524] hover:bg-[#44403C] text-white border border-[#44403C] font-semibold text-sm transition-all"
              >
                <span>Submit Written Inquiry</span>
                <ArrowRight className="w-4 h-4 text-[#A8A29E]" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
