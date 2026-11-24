"use client";

import React from "react";
import { ArrowRight, Code2, Cpu, Layers, MessageSquare, CheckCircle2 } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle pill tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>Based in Srinagar, Kashmir</span>
          <span className="text-slate-300">/</span>
          <span>Software & Hardware Engineering</span>
        </div>

        {/* Clear, spacious headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-950 leading-[1.12]">
          We build custom software, web applications, and physical electronics.
        </h1>

        {/* Lucid plain-English subtext */}
        <p className="mt-6 text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
          From fast business websites, retail billing systems, and mobile dashboards to smart ESP32 devices and custom 3D printed parts. Clear communication, straightforward pricing, and direct local support.
        </p>

        {/* Direct Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I would like to consult with you on a project.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Discuss on WhatsApp</span>
          </a>

          <a
            href="#software"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-all"
          >
            <span>Explore Software Services</span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </a>
        </div>

        {/* Core Pillars Overview */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-slate-100">
          <div className="space-y-2">
            <div className="w-8 h-8 rounded bg-sky-50 text-sky-700 flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">Custom Web & Apps</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Business websites, retail inventory software, and phone-friendly order portals designed for your specific workflow.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded bg-amber-50 text-amber-700 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">IoT & Microcontrollers</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Automated controllers with ESP32, Arduino, and Raspberry Pi. Sensor monitoring with instant WhatsApp alerts.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded bg-slate-100 text-slate-700 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">3D Printing & Laser</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Protective enclosures for circuits, acrylic faceplates, and replacement parts fabricated locally in 24 to 48 hours.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
