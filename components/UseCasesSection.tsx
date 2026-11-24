"use client";

import React from "react";
import { USE_CASES, WHATSAPP_NUMBER } from "@/lib/data";
import { ArrowUpRight, Check, AlertCircle } from "lucide-react";

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="py-16 bg-[#0B0C0E] border-b border-[#262A33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="pb-6 border-b border-[#262A33]">
          <span className="text-[11px] font-mono tracking-widest text-[#FF5C00] uppercase font-bold block mb-2">
            [ FIELD NOTES 04 // REAL REGIONAL DEPLOYMENTS ]
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F4F4F0] font-sans tracking-tight">
            Built for problems faced right here in Kashmir.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#8E95A5] font-sans max-w-2xl">
            Practical hardware and software solutions engineered for students, local businesses, agriculture, and technicians.
          </p>
        </div>

        {/* Case Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {USE_CASES.map((uc, i) => (
            <div
              key={i}
              className="bg-[#121417] border border-[#262A33] p-6 rounded-sm font-mono text-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#262A33] text-[10px] text-[#8E95A5]">
                  <span>CASE FILE 0{i + 1}</span>
                  <span className="text-white font-bold">{uc.audience.toUpperCase()}</span>
                </div>

                <h3 className="text-base font-bold text-white mb-4 font-sans">
                  {uc.title}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="p-3 bg-[#0B0C0E] border border-[#1F232B] rounded-sm">
                    <span className="text-[10px] text-red-400 font-bold block mb-1">THE BOTTLENECK:</span>
                    <p className="text-xs text-[#8E95A5] font-sans leading-relaxed">{uc.problem}</p>
                  </div>

                  <div className="p-3 bg-[#0B0C0E] border border-[#1F232B] rounded-sm">
                    <span className="text-[10px] text-[#FF5C00] font-bold block mb-1">WHAT WE ASSEMBLED:</span>
                    <p className="text-xs text-white font-sans leading-relaxed">{uc.solution}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#262A33] flex items-center justify-between">
                <span className="text-[11px] text-emerald-400 font-bold">
                  OUTCOME: {uc.benefit}
                </span>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to discuss a project similar to: ${uc.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FF5C00] hover:underline"
                >
                  <span>INQUIRE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
