"use client";

import React, { useState } from "react";
import { MessageSquare, ArrowRight, CheckCircle2, Sparkles, Smartphone, Code2, Cpu, Globe, Database } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"software" | "iot" | "fabrication">("software");

  return (
    <section className="pt-16 pb-20 sm:pt-20 sm:pb-28 lookfor-grid overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Lookfor-style Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAEAEA] shadow-sm text-xs font-medium text-[#6B6B6B] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#7522E8] animate-pulse"></span>
          <span>High-Performance Software & Hardware Studio</span>
          <span className="text-neutral-300">/</span>
          <span className="text-[#0B0909] font-semibold">Srinagar Lab</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0B0909] leading-[1.08] max-w-4xl mx-auto">
          Two directions.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B0909] via-[#7522E8] to-[#0B0909]">
            One seamless experience.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-[#6B6B6B] leading-relaxed max-w-2xl mx-auto font-normal">
          We design, build, and deploy custom web platforms, retail billing software, and physical connected hardware for businesses and innovators.
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I have a project to discuss.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B0909] hover:bg-neutral-800 text-white font-semibold text-sm transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Consult on WhatsApp</span>
          </a>

          <a
            href="#bento"
            className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F5F7] text-[#0B0909] border border-[#EAEAEA] font-semibold text-sm transition-all shadow-sm"
          >
            <span>Explore Platform</span>
            <ArrowRight className="w-4 h-4 text-neutral-400" />
          </a>
        </div>

        {/* Lookfor-style Interactive Dashboard Preview Container */}
        <div className="mt-14 max-w-5xl mx-auto bg-white rounded-3xl border border-[#EAEAEA] shadow-float p-4 sm:p-7 text-left relative">
          
          {/* Top Window Bar */}
          <div className="flex flex-wrap items-center justify-between pb-4 border-b border-[#EAEAEA] gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-mono text-neutral-400 ml-2">nainava-core-platform.app</span>
            </div>

            {/* Segmented Mode Selector */}
            <div className="flex items-center gap-1 p-1 bg-[#F5F5F7] rounded-full text-xs font-medium text-[#6B6B6B]">
              <button
                onClick={() => setActiveTab("software")}
                className={`px-3 py-1 rounded-full transition-all ${
                  activeTab === "software" ? "bg-white text-[#0B0909] shadow-sm font-semibold" : "hover:text-[#0B0909]"
                }`}
              >
                Web & Mobile Apps
              </button>
              <button
                onClick={() => setActiveTab("iot")}
                className={`px-3 py-1 rounded-full transition-all ${
                  activeTab === "iot" ? "bg-white text-[#0B0909] shadow-sm font-semibold" : "hover:text-[#0B0909]"
                }`}
              >
                IoT & Electronics
              </button>
              <button
                onClick={() => setActiveTab("fabrication")}
                className={`px-3 py-1 rounded-full transition-all ${
                  activeTab === "fabrication" ? "bg-white text-[#0B0909] shadow-sm font-semibold" : "hover:text-[#0B0909]"
                }`}
              >
                3D & Fabrication
              </button>
            </div>
          </div>

          {/* Interactive Screen Body */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Left Side: Live Activity Feed */}
            <div className="md:col-span-5 bg-[#F8FAFC] p-5 rounded-2xl border border-slate-100 space-y-4">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Active Workshop Dispatches</span>
                <span className="text-emerald-600 flex items-center gap-1 text-[11px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live Sync
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-sm flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Kashmir Handloom Order System</span>
                    <span className="text-[11px] text-slate-500">WhatsApp notification dispatched · Order #2910</span>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 font-mono px-2 py-0.5 rounded font-semibold">Done</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-sm flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Orchard Cold Weather Telemetry</span>
                    <span className="text-[11px] text-slate-500">ESP32 sensor readings: -2.4°C normal</span>
                  </div>
                  <span className="text-[10px] bg-sky-50 text-sky-700 font-mono px-2 py-0.5 rounded font-semibold">Active</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-sm flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">NIT Final-Year Drone Housing</span>
                    <span className="text-[11px] text-slate-500">PETG 3D print finished · Tolerances verified</span>
                  </div>
                  <span className="text-[10px] bg-purple-50 text-purple-700 font-mono px-2 py-0.5 rounded font-semibold">Ready</span>
                </div>
              </div>
            </div>

            {/* Right Side: Visual Architecture View */}
            <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-[#EAEAEA] flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase text-[#7522E8] font-bold block mb-1">
                  Engineered For Speed & Direct Control
                </span>
                <h3 className="text-xl font-bold text-[#0B0909]">
                  {activeTab === "software" && "Next.js Web Applications & Mobile Portals"}
                  {activeTab === "iot" && "Connected Sensor Nodes & ESP32 Telemetry"}
                  {activeTab === "fabrication" && "Sub-Millimeter 3D Printing & Laser Milling"}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                  {activeTab === "software" && "We architect custom database engines, retail billing modules, and phone dashboards that give you full ownership with zero recurring SaaS penalties."}
                  {activeTab === "iot" && "From frost alarms in agricultural orchards to water tank automation, we build firmware that directly connects to WhatsApp and your phone."}
                  {activeTab === "fabrication" && "Produce high-strength enclosures, custom acrylic faceplates, and rapid replacement gears locally within 24 to 48 hours."}
                </p>

                {/* Key Metrics Row */}
                <div className="mt-6 grid grid-cols-3 gap-3 pt-4 border-t border-[#EAEAEA]">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-mono block">Speed</span>
                    <span className="text-lg font-bold text-[#0B0909] font-mono">
                      {activeTab === "software" ? "100/100" : activeTab === "iot" ? "1.2s Alert" : "±0.12mm"}
                    </span>
                    <span className="text-[10px] text-neutral-500 block">Performance</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-mono block">Delivery</span>
                    <span className="text-lg font-bold text-[#0B0909] font-mono">
                      {activeTab === "software" ? "5-10 Days" : activeTab === "iot" ? "3-5 Days" : "24-48 Hrs"}
                    </span>
                    <span className="text-[10px] text-neutral-500 block">Turnaround</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-mono block">Support</span>
                    <span className="text-lg font-bold text-emerald-600 font-mono">Direct</span>
                    <span className="text-[10px] text-neutral-500 block">Srinagar Team</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAEAEA] flex items-center justify-between">
                <span className="text-xs text-neutral-500">
                  Ready to commission this capability?
                </span>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to discuss: ${activeTab}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7522E8] hover:underline"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
