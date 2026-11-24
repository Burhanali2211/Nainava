"use client";

import React from "react";
import { USE_CASES, WHATSAPP_NUMBER } from "@/lib/data";
import { GraduationCap, Store, Sprout, Wrench, MessageSquare, ArrowRight } from "lucide-react";

export default function UseCasesSection() {
  const getIcon = (tag: string) => {
    switch (tag) {
      case "Academic": return <GraduationCap className="w-5 h-5 text-brand-accent" />;
      case "Local Business": return <Store className="w-5 h-5 text-brand-emerald" />;
      case "Agriculture": return <Sprout className="w-5 h-5 text-brand-amber" />;
      default: return <Wrench className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="use-cases" className="py-20 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-brand-emerald text-xs font-mono mb-4">
            <span>Built For Real People in Kashmir</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            How we solve everyday problems for businesses, students, and makers.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            We don't deal in hypothetical theories. Here are four real ways we help people right here in our valley every single week.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {USE_CASES.map((item, idx) => (
            <div
              key={idx}
              className="bg-brand-surface rounded-2xl border border-brand-border p-6 sm:p-7 flex flex-col justify-between hover:border-slate-600 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-dark flex items-center justify-center border border-brand-border">
                    {getIcon(item.tag)}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-brand-dark text-slate-400 border border-brand-border">
                    {item.audience}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="p-3 rounded-lg bg-brand-dark/60 border border-brand-border/70">
                    <span className="text-[11px] font-mono uppercase text-red-400 font-bold block mb-1">
                      The Obstacle:
                    </span>
                    <p>{item.problem}</p>
                  </div>

                  <div className="p-3 rounded-lg bg-brand-dark/60 border border-brand-border/70">
                    <span className="text-[11px] font-mono uppercase text-brand-accent font-bold block mb-1">
                      Our Practical Solution:
                    </span>
                    <p>{item.solution}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-emerald-400">
                  Result: {item.benefit}
                </span>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I have a requirement similar to: ${item.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-brand-accent hover:underline font-mono shrink-0"
                >
                  <span>Ask about this</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
