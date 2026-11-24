"use client";

import React, { useState } from "react";
import { SERVICES, ServiceItem, WHATSAPP_NUMBER } from "@/lib/data";
import { Globe, Cpu, Printer, Clock, MessageSquare, ArrowRight, Check } from "lucide-react";

export default function ServicesSection() {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? SERVICES : SERVICES.filter(s => s.category === filter);

  return (
    <section id="services" className="py-16 bg-[#0B0C0E] border-b border-[#262A33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#262A33]">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#FF5C00] uppercase font-bold block mb-2">
              [ DIRECTORY 01 // CORE WORKSHOP CAPABILITIES ]
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F4F4F0] font-sans tracking-tight">
              Hardware fabrication, embedded circuits & software under one roof.
            </h2>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-[#121417] border border-[#262A33] rounded-sm font-mono text-xs">
            {[
              { id: "all", label: "ALL" },
              { id: "software", label: "SOFTWARE" },
              { id: "hardware", label: "EMBEDDED" },
              { id: "fabrication", label: "FABRICATION" },
            ].map(b => (
              <button
                key={b.id}
                onClick={() => setFilter(b.id)}
                className={`px-3 py-1.5 rounded-sm transition-all ${
                  filter === b.id ? "bg-[#FF5C00] text-black font-bold" : "text-[#8E95A5] hover:text-white"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rack units grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((service, idx) => (
            <div
              key={service.id}
              className="bg-[#121417] border border-[#262A33] p-6 rounded-sm flex flex-col justify-between font-mono text-xs relative"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#262A33] text-[#8E95A5] text-[11px]">
                  <span>UNIT 0{idx + 1} // {service.badge.toUpperCase()}</span>
                  <span className="text-emerald-400">{service.turnaroundTime}</span>
                </div>

                <h3 className="text-lg font-bold text-white mt-4 mb-1 font-sans">
                  {service.title}
                </h3>
                <span className="text-[11px] text-[#FF5C00] block mb-3">
                  {service.tagline}
                </span>

                <p className="text-xs text-[#8E95A5] leading-relaxed mb-6 font-sans">
                  {service.description}
                </p>

                {/* Practical examples */}
                <div className="p-3 bg-[#0B0C0E] border border-[#1F232B] rounded-sm mb-4">
                  <span className="text-[10px] text-white font-bold block mb-1">PRACTICAL USAGE:</span>
                  <ul className="space-y-1 text-[11px] text-[#8E95A5]">
                    {service.realWorldExamples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#FF5C00] font-bold">›</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables list */}
                <div className="space-y-1.5 mb-6 text-[11px] text-[#8E95A5]">
                  <span className="text-[10px] text-white font-bold block">INCLUDED WITH DELIVERY:</span>
                  {service.deliverables.map((del, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to commission: ${service.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#1A1D23] hover:bg-[#262A33] text-white border border-[#363B47] rounded-sm transition-all text-xs font-mono btn-tactile"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#FF5C00]" />
                <span>INQUIRE VIA WHATSAPP</span>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
