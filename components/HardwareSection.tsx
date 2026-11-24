"use client";

import React from "react";
import { Cpu, Printer, Layers, Sliders, CheckCircle2, MessageSquare, ArrowUpRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

const HARDWARE_PILLARS = [
  {
    category: "Microcontrollers & IoT",
    title: "ESP32, Arduino & Raspberry Pi Development",
    tagline: "Custom electronics designed and programmed locally",
    description: "We design and assemble tested circuit prototypes for automation, environmental monitoring, and student projects.",
    specs: [
      "Microcontroller platforms: ESP32-S3 (Wi-Fi/BLE), Arduino Uno/Nano, Raspberry Pi",
      "Sensor integrations: Temperature, humidity, ultrasonic, gas, water level, and GPS",
      "Control outputs: 10A relays, solenoid valves, servo motors, and pumps",
      "Telemetry protocols: MQTT, HTTP REST, and direct WhatsApp webhook triggers"
    ],
    turnaround: "3 to 6 days"
  },
  {
    category: "Physical Fabrication",
    title: "Precision 3D Printing & Laser Cutting",
    tagline: "Turn CAD designs and rough sketches into physical parts",
    description: "From durable snap-fit electronics casings to laser-cut acrylic display panels and replacement machine components.",
    specs: [
      "Materials: PLA+ (high impact), PETG (heat & weather resistant), optical resin",
      "Layer resolution: 0.12mm (high detail) to 0.28mm (rapid functional draft)",
      "Dimensional tolerance: ±0.15mm on calibrated FDM and laser systems",
      "Laser cutting: 2mm to 8mm clear acrylic, plywood, and custom marking"
    ],
    turnaround: "24 to 48 hours"
  }
];

export default function HardwareSection() {
  return (
    <section id="hardware" className="py-20 sm:py-28 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded">
            Physical Engineering & Fabrication
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-950 mt-3">
            Hardware prototyping from bench testing to final casing.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            We bridge the gap between digital software and physical devices. Every circuit and 3D print is inspected and verified in our Srinagar workshop.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HARDWARE_PILLARS.map((col, idx) => (
            <div
              key={idx}
              className="bg-slate-50/70 p-7 sm:p-8 rounded-xl border border-slate-200/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {col.category}
                  </span>
                  <span className="text-xs font-mono text-slate-600 bg-white px-2.5 py-1 rounded border border-slate-200">
                    Lead time: {col.turnaround}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-slate-950 mb-1">
                  {col.title}
                </h3>
                <span className="text-xs text-amber-800 font-medium block mb-3">
                  {col.tagline}
                </span>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {col.description}
                </p>

                <div className="space-y-2 mb-8 pt-4 border-t border-slate-200/60">
                  <span className="text-xs font-semibold text-slate-800 uppercase tracking-wide block mb-2">
                    Technical Specifications:
                  </span>
                  {col.specs.map((sp, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{sp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/60">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to discuss hardware development: ${col.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-amber-800 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Consult an Engineer on WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
