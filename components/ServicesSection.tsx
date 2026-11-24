"use client";

import React, { useState } from "react";
import { SERVICES, ServiceItem, WHATSAPP_NUMBER } from "@/lib/data";
import { Globe, Cpu, Printer, CheckCircle2, Clock, MessageSquare, ArrowRight } from "lucide-react";

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredServices = activeCategory === "all" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-20 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-brand-accent text-xs font-mono mb-4">
              <span>What We Build</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Three clear engineering capabilities under one roof.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              No need to hire three different companies for hardware, software, and physical casings. We handle everything from the initial drawing to working delivery.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Capabilities" },
              { id: "software", label: "Web & Apps" },
              { id: "hardware", label: "IoT & Electronics" },
              { id: "fabrication", label: "3D & Laser" },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === tab.id
                    ? "bg-brand-surface text-brand-accent border border-brand-accent/40"
                    : "bg-brand-surface/40 text-slate-400 hover:text-white border border-brand-border"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map(service => {
            const isSoftware = service.category === "software";
            const isHardware = service.category === "hardware";

            return (
              <div
                key={service.id}
                className="flex flex-col justify-between bg-brand-surface rounded-2xl border border-brand-border hover:border-slate-600 transition-all p-6 sm:p-7 relative group"
              >
                <div>
                  {/* Category icon & turnaround */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isSoftware ? "bg-cyan-500/10 text-brand-accent" :
                      isHardware ? "bg-amber-500/10 text-brand-amber" :
                      "bg-emerald-500/10 text-brand-emerald"
                    }`}>
                      {isSoftware && <Globe className="w-5 h-5" />}
                      {isHardware && <Cpu className="w-5 h-5" />}
                      {!isSoftware && !isHardware && <Printer className="w-5 h-5" />}
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-brand-dark px-2.5 py-1 rounded border border-brand-border">
                      <Clock className="w-3 h-3 text-brand-accent" />
                      {service.turnaroundTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                  <p className="text-xs text-brand-accent font-medium mb-3">{service.tagline}</p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">{service.description}</p>

                  {/* Real World Applications */}
                  <div className="mb-6 pt-4 border-t border-brand-border/60">
                    <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block mb-2">
                      Practical Examples:
                    </span>
                    <ul className="space-y-1.5">
                      {service.realWorldExamples.map((ex, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-1.5 shrink-0"></span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables checklist */}
                  <div className="pt-4 border-t border-brand-border/60 mb-6">
                    <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block mb-2">
                      What You Receive:
                    </span>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((del, i) => (
                        <li key={i} className="text-xs text-slate-200 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to discuss your service: ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-brand-dark hover:bg-brand-card text-white border border-brand-border text-xs font-medium transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-brand-accent" />
                  <span>Ask About This on WhatsApp</span>
                </a>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
