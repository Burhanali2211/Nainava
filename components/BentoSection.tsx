"use client";

import React from "react";
import { Globe, Cpu, Printer, Receipt, MessageSquare, ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function BentoSection() {
  return (
    <section id="bento" className="py-20 sm:py-28 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7522E8] bg-[#F3EEFF] px-3 py-1 rounded-full">
            Modular Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight mt-3">
            Two directions. One experience.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Whether you need custom code running in the cloud or microcontrollers and enclosures on a workbench, we build it directly.
          </p>
        </div>

        {/* Lookfor Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Large 8-col Web & SaaS */}
          <div className="md:col-span-8 bg-white p-7 sm:p-9 rounded-3xl border border-[#EAEAEA] shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#F3EEFF] text-[#7522E8] flex items-center justify-center mb-5">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-[#7522E8] uppercase tracking-wider block mb-1">
                Digital Systems
              </span>
              <h3 className="text-2xl font-bold text-[#0B0909] mb-2">
                Custom Web Applications & E-Commerce
              </h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed max-w-xl mb-6">
                Fast web applications, storefronts for Kashmiri handicrafts and local trade, and phone admin dashboards. Engineered with Next.js for sub-second load times.
              </p>

              {/* Interactive Mockup snippet */}
              <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#EAEAEA] space-y-3">
                <div className="flex items-center justify-between text-xs text-neutral-500 font-mono">
                  <span>LIVE DASHBOARD // REVENUE & ORDERS</span>
                  <span className="text-emerald-600 font-semibold">+34% vs Last Month</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-neutral-400 block font-mono">Active Customers</span>
                    <span className="text-base font-bold text-neutral-900 font-mono">1,420</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-neutral-400 block font-mono">Avg Load Time</span>
                    <span className="text-base font-bold text-emerald-600 font-mono">0.42s</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-neutral-400 block font-mono">Order Channel</span>
                    <span className="text-base font-bold text-[#7522E8] font-mono">WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#EAEAEA] flex items-center justify-between">
              <span className="text-xs text-neutral-500 font-medium">Turnaround: 5 to 10 days</span>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to build a custom website or web app.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7522E8] hover:underline"
              >
                <span>Consult on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: 4-col Retail Billing & Invoicing */}
          <div className="md:col-span-4 bg-white p-7 sm:p-9 rounded-3xl border border-[#EAEAEA] shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-5">
                <Receipt className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider block mb-1">
                Retail Engine
              </span>
              <h3 className="text-xl font-bold text-[#0B0909] mb-2">
                Billing & Inventory
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed mb-6">
                Straightforward point-of-sale software. Barcode scanning, PDF thermal receipts, and daily sales summaries sent straight to your WhatsApp.
              </p>

              <div className="space-y-2 bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#EAEAEA] text-xs text-neutral-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Works offline without internet</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Thermal receipt printer ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Instant phone stock alerts</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#EAEAEA]">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want retail billing and inventory software.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B0909] hover:underline"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: 4-col Hardware & IoT */}
          <div className="md:col-span-4 bg-white p-7 sm:p-9 rounded-3xl border border-[#EAEAEA] shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center mb-5">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-sky-700 uppercase tracking-wider block mb-1">
                Embedded Circuits
              </span>
              <h3 className="text-xl font-bold text-[#0B0909] mb-2">
                IoT & Microcontrollers
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed mb-6">
                Automated controllers built with ESP32 and Arduino. Real-time temperature monitoring, agricultural alerts, and student projects.
              </p>

              <div className="space-y-2 bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#EAEAEA] text-xs font-mono text-neutral-600">
                <div className="flex justify-between">
                  <span>ESP32 Wi-Fi Node:</span>
                  <span className="text-emerald-600 font-bold">ONLINE</span>
                </div>
                <div className="flex justify-between">
                  <span>Cold Alert Threshold:</span>
                  <span className="text-neutral-900 font-bold">-2.0°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Trigger Method:</span>
                  <span className="text-[#7522E8] font-bold">WhatsApp Bot</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#EAEAEA]">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to commission an IoT or Arduino circuit.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B0909] hover:underline"
              >
                <span>Discuss Hardware</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 4: Large 8-col 3D & Laser Fabrication */}
          <div className="md:col-span-8 bg-white p-7 sm:p-9 rounded-3xl border border-[#EAEAEA] shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center mb-5">
                <Printer className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1">
                Rapid Fabrication
              </span>
              <h3 className="text-2xl font-bold text-[#0B0909] mb-2">
                High-Tolerance 3D Printing & Laser Cutting
              </h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed max-w-xl mb-6">
                Send a CAD drawing or bring a physical part to our workshop. We manufacture durable electronic casings, laser-engraved acrylic faceplates, and replacement parts in 24 to 48 hours.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#EAEAEA]">
                  <span className="text-xs font-bold text-neutral-900 block">PLA+ & PETG</span>
                  <span className="text-[11px] text-neutral-500 block mt-1">High-impact, heat resistant up to 75°C</span>
                </div>
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#EAEAEA]">
                  <span className="text-xs font-bold text-neutral-900 block">±0.12mm Accuracy</span>
                  <span className="text-[11px] text-neutral-500 block mt-1">Calibrated dimensional fit for screws & ports</span>
                </div>
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#EAEAEA]">
                  <span className="text-xs font-bold text-neutral-900 block">Laser Acrylic</span>
                  <span className="text-[11px] text-neutral-500 block mt-1">Flame polished edges, 2mm to 8mm thickness</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#EAEAEA] flex items-center justify-between">
              <span className="text-xs text-neutral-500 font-medium">Turnaround: 24 to 48 hours</span>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want 3D printing or laser cutting.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7522E8] hover:underline"
              >
                <span>Upload Design on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
