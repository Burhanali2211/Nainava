"use client";

import React from "react";
import { Database, ShieldCheck, MessageSquare, ArrowRight, Cpu, Wifi, Terminal, Zap } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

const INTEGRATION_BADGES = [
  { name: "Next.js", label: "Web Core", icon: "▲", color: "bg-black text-white" },
  { name: "ESP32 / IoT", label: "Microcontrollers", icon: "⚡", color: "bg-[#7522E8] text-white" },
  { name: "WhatsApp", label: "Instant Alerts", icon: "💬", color: "bg-[#25D366] text-white" },
  { name: "Python", label: "Automation", icon: "🐍", color: "bg-[#387EB8] text-white" },
  { name: "Raspberry Pi", label: "Edge Hub", icon: "🍓", color: "bg-[#C51A4A] text-white" },
  { name: "Supabase", label: "Postgres Sync", icon: "⚡", color: "bg-[#3ECF8E] text-black" },
  { name: "MQTT", label: "Telemetry", icon: "📡", color: "bg-[#7522E8] text-white" },
  { name: "UPI / Stripe", label: "Payments", icon: "₹", color: "bg-[#635BFF] text-white" },
];

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#EAEAEA] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7522E8] block mb-2 font-mono">
            INTEGRATIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight">
            System integrations
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Connect software applications, local workshop machinery, and wireless hardware sensors into one synchronized loop.
          </p>
        </div>

        {/* Main Showcase Showcase Box */}
        <div className="relative rounded-3xl border border-[#EAEAEA] bg-white shadow-xl overflow-hidden p-6 sm:p-12">
          
          {/* Ambient 3D Curved Ribbon Graphic Backdrop */}
          <div className="relative w-full min-h-[260px] sm:min-h-[320px] rounded-2xl bg-gradient-to-b from-[#F9F7FD] via-[#FAF9F6] to-white flex items-center justify-center p-6 border border-[#EAEAEA]/80 overflow-hidden mb-8">
            
            {/* Left 3D Ribbon Accent */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-48 h-72 pointer-events-none opacity-85">
              <svg viewBox="0 0 200 300" className="w-full h-full filter drop-shadow-lg">
                <defs>
                  <linearGradient id="ribbonLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FA7921" />
                    <stop offset="50%" stopColor="#EB389B" />
                    <stop offset="100%" stopColor="#7522E8" />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 20 C 120 40, 160 120, 80 160 C 0 200, 40 280, 140 280"
                  fill="none"
                  stroke="url(#ribbonLeft)"
                  strokeWidth="38"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Right 3D Ribbon Accent */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-48 h-72 pointer-events-none opacity-85">
              <svg viewBox="0 0 200 300" className="w-full h-full filter drop-shadow-lg">
                <defs>
                  <linearGradient id="ribbonRight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7522E8" />
                    <stop offset="50%" stopColor="#EB389B" />
                    <stop offset="100%" stopColor="#FA7921" />
                  </linearGradient>
                </defs>
                <path
                  d="M 180 20 C 80 40, 40 120, 120 160 C 200 200, 160 280, 60 280"
                  fill="none"
                  stroke="url(#ribbonRight)"
                  strokeWidth="38"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Floating Circular Integration Cloud */}
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl w-full">
              {INTEGRATION_BADGES.map((b, idx) => (
                <div
                  key={idx}
                  className="bg-white/95 backdrop-blur-md rounded-2xl border border-[#EAEAEA] p-3.5 flex items-center gap-3 shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 duration-200"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-sm ${b.color}`}>
                    {b.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#0B0909] block truncate">{b.name}</span>
                    <span className="text-[10px] text-[#78716C] font-mono block truncate">{b.label}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* 3 Value Cards Row (Lookfor style) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            
            {/* Card 1 */}
            <div className="bg-[#FAF9F6] rounded-2xl p-6 sm:p-7 border border-[#EAEAEA] flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white border border-[#EAEAEA] flex items-center justify-center text-[#7522E8] shadow-sm mb-4">
                  <Database className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#0B0909] mb-2">
                  Real-time knowledge
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Stream live sensor feeds, inventory catalogs, and cold storage temperature records into a unified knowledge engine with zero delay.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FAF9F6] rounded-2xl p-6 sm:p-7 border border-[#EAEAEA] flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white border border-[#EAEAEA] flex items-center justify-center text-[#7522E8] shadow-sm mb-4">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#0B0909] mb-2">
                  Secure action
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Trigger physical relays, solenoid water valves, automatic WhatsApp invoices, and emergency thermal cutoffs safely through verified endpoints.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FAF9F6] rounded-2xl p-6 sm:p-7 border border-[#EAEAEA] flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white border border-[#EAEAEA] flex items-center justify-center text-[#7522E8] shadow-sm mb-4">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#0B0909] mb-2">
                  Contact center handoff
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  When hardware thresholds breach or clients request emergency assistance, inquiries route immediately to your phone with complete incident context.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Button */}
          <div className="mt-8 text-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to discuss integrating our hardware and web systems.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-[#EAEAEA] text-xs font-semibold text-[#0B0909] hover:bg-[#F5F5F7] shadow-sm transition-all"
            >
              <span>View All Integrations</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#78716C]" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
