"use client";

import React from "react";
import { MessageSquare, Calculator, ArrowUpRight, Cpu, Printer, Code2, Check, Shield } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE, WORKSHOP_LOCATION } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative pt-12 pb-16 border-b border-[#262A33] bg-[#0B0C0E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Machine Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262A33] pb-4 mb-10 text-[11px] font-mono text-[#8E95A5]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="text-[#F4F4F0]">LOCATION:</span>
            <span>SRINAGAR, KASHMIR</span>
          </div>
          <div className="flex items-center gap-4">
            <span>TURNAROUND: 24-48 HOURS</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">TOLERANCE: ±0.12 MM</span>
          </div>
        </div>

        {/* Main Industrial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <span className="inline-block text-[11px] font-mono tracking-widest text-[#FF5C00] uppercase font-bold mb-3">
              [ PHYSICAL ENGINEERING & SOFTWARE STUDIO ]
            </span>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F4F4F0] leading-[1.08] font-sans">
              WE BUILD PHYSICAL MACHINES, CIRCUITS & DIGITAL SOFTWARE.
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#8E95A5] leading-relaxed max-w-2xl font-sans">
              We design and manufacture functional prototypes right here in Srinagar. High-precision 3D printing, laser-cut acrylic enclosures, ESP32 and Arduino firmware, and fast custom websites for local businesses and innovators.
            </p>

            {/* Direct Hardware Action Triggers */}
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I have a project requirement and want to speak with an engineer.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF5C00] hover:bg-[#ff6e1a] text-black font-bold rounded-sm transition-all btn-tactile"
              >
                <MessageSquare className="w-4 h-4" />
                <span>DISCUSS ON WHATSAPP</span>
              </a>

              <a
                href="#estimator"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#1A1D23] hover:bg-[#262A33] text-[#F4F4F0] border border-[#363B47] font-medium rounded-sm transition-all"
              >
                <Calculator className="w-4 h-4 text-[#FF5C00]" />
                <span>CALCULATE PROJECT COST</span>
              </a>

              <a
                href="#store"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-[#8E95A5] hover:text-white"
              >
                <span>BROWSE PARTS & KITS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Machine Spec Blueprint Panel (Right Column) */}
          <div className="lg:col-span-4 bg-[#121417] border border-[#262A33] p-5 rounded-sm font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#262A33] text-[#8E95A5]">
              <span>SPECIFICATION SHEET</span>
              <span className="text-[#FF5C00]">REV 2.4</span>
            </div>

            <div className="mt-4 space-y-3.5 text-[#8E95A5]">
              <div>
                <span className="text-white block font-bold mb-0.5">3D PRINTING CAPABILITY</span>
                <span className="text-[11px] block">Materials: PLA+, PETG, High-Detail Resin</span>
                <span className="text-[11px] block text-emerald-400">Max Build Volume: 300 × 300 × 330 mm</span>
              </div>

              <div className="pt-3 border-t border-[#1F232B]">
                <span className="text-white block font-bold mb-0.5">LASER CUTTING & MILLING</span>
                <span className="text-[11px] block">Acrylic (2mm - 8mm), Birch Wood, Leather</span>
                <span className="text-[11px] block text-emerald-400">Kerf Tolerance: ±0.15 mm</span>
              </div>

              <div className="pt-3 border-t border-[#1F232B]">
                <span className="text-white block font-bold mb-0.5">EMBEDDED & FIRMWARE</span>
                <span className="text-[11px] block">ESP32-S3 / ESP8266, RP2040, Arduino Uno/Nano</span>
                <span className="text-[11px] block text-emerald-400">Protocols: Wi-Fi, BLE, I2C, SPI, MQTT</span>
              </div>

              <div className="pt-3 border-t border-[#1F232B]">
                <span className="text-white block font-bold mb-0.5">DIGITAL SYSTEMS</span>
                <span className="text-[11px] block">Next.js 14, Node, Python, SQLite/PostgreSQL</span>
                <span className="text-[11px] block text-emerald-400">Direct WhatsApp Notification Webhooks</span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#262A33] flex items-center justify-between text-[10px] text-[#8E95A5]">
              <span>VERIFIED WORKSHOP // SRINAGAR</span>
              <span className="text-emerald-400">READY</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
