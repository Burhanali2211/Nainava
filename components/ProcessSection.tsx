"use client";

import React from "react";
import { PROCESS_STEPS, WHATSAPP_NUMBER } from "@/lib/data";
import { MessageSquare, CheckCircle, ArrowRight } from "lucide-react";

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 bg-brand-surface/40 border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono mb-4">
            <span>Straightforward Roadmap</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            How a project moves from your head to reality.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            No lengthy paperwork or confusing contracts. We make the steps easy to follow from the day you reach out to final delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-brand-surface rounded-2xl border border-brand-border p-6 sm:p-8 relative flex flex-col justify-between"
            >
              <div>
                <span className="text-4xl font-black font-mono text-brand-accent/20 block mb-4">
                  {step.step}
                </span>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center gap-2 text-xs text-brand-emerald font-mono">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Zero guesswork at this stage</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-brand-surface to-brand-card border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base sm:text-lg font-bold text-white">Have an idea on a piece of paper or in your phone?</h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">Send a photo of your sketch or description to our workshop right now.</p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I have a rough sketch of my idea that I want to show you.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm transition-all shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send Sketch on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
