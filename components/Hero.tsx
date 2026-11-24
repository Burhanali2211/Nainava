"use client";

import React from "react";
import { MessageSquare, Calculator, ShieldCheck, ArrowRight, CheckCircle2, Wrench, Cpu, Printer, Globe } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden bg-grid-pattern border-b border-brand-border">
      {/* Background radial gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-accent/5 blur-[120px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Localized verification badge */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-surface border border-brand-border text-xs text-slate-300 font-mono">
            <span className="w-2 h-2 rounded-full bg-brand-emerald"></span>
            <span>Workshop in Srinagar, Kashmir</span>
            <span className="text-slate-500">|</span>
            <span className="text-brand-accent">Delivering Pan-India</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-amber/10 border border-brand-amber/30 text-xs text-brand-amber font-mono">
            <span>Direct WhatsApp & Call Support</span>
          </div>
        </div>

        {/* Plain-English high-impact headline */}
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
            We build working technology.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-cyan-200 to-emerald-400">
              From 3D printed parts and circuits to custom websites.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl">
            No confusing tech jargon. Whether you need a smart controller built with ESP32 or Arduino, custom 3D printing and laser cutting, or software for your shop or startup, we design and test everything locally in our workshop.
          </p>

          {/* Action triggers */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I have a project idea and would like to discuss it.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-emerald-950/50"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Talk to an Engineer on WhatsApp</span>
            </a>

            <a
              href="#estimator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-brand-surface hover:bg-brand-card text-white border border-brand-border font-medium text-sm sm:text-base transition-all"
            >
              <Calculator className="w-5 h-5 text-brand-accent" />
              <span>Instant Cost Estimator</span>
            </a>
          </div>

          {/* 4 Pillars quick overview */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-8 border-t border-brand-border/60">
            <div className="p-3.5 rounded-lg bg-brand-surface/70 border border-brand-border">
              <div className="w-8 h-8 rounded bg-cyan-500/10 text-brand-accent flex items-center justify-center mb-2.5">
                <Globe className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-semibold text-white">Websites & Apps</h2>
              <p className="text-xs text-slate-400 mt-1">Easy to manage from your phone. Built for shops and businesses.</p>
            </div>

            <div className="p-3.5 rounded-lg bg-brand-surface/70 border border-brand-border">
              <div className="w-8 h-8 rounded bg-amber-500/10 text-brand-amber flex items-center justify-center mb-2.5">
                <Cpu className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-semibold text-white">IoT & Electronics</h2>
              <p className="text-xs text-slate-400 mt-1">ESP32, Arduino, Raspberry Pi. Smart alerts and automation.</p>
            </div>

            <div className="p-3.5 rounded-lg bg-brand-surface/70 border border-brand-border">
              <div className="w-8 h-8 rounded bg-emerald-500/10 text-brand-emerald flex items-center justify-center mb-2.5">
                <Printer className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-semibold text-white">3D & Laser Making</h2>
              <p className="text-xs text-slate-400 mt-1">Durable plastic parts, acrylic cutting, and custom enclosures.</p>
            </div>

            <div className="p-3.5 rounded-lg bg-brand-surface/70 border border-brand-border">
              <div className="w-8 h-8 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center mb-2.5">
                <Wrench className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-semibold text-white">Parts & Kits Store</h2>
              <p className="text-xs text-slate-400 mt-1">Tested boards, sensors, and starter packs in stock.</p>
            </div>
          </div>

          {/* Trust anchors */}
          <div className="mt-8 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              24-48 hr 3D print turnaround
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              Local pickup in Srinagar or courier
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              Direct phone guidance when stuck
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
