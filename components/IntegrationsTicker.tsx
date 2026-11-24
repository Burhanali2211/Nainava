import React from "react";

const STACKS = [
  "Next.js 14",
  "React & TypeScript",
  "ESP32-S3 Firmware",
  "WhatsApp Business API",
  "3D Printing (PLA+ / PETG)",
  "Raspberry Pi Automation",
  "Retail Billing Engines",
  "Precision Laser Cutting",
  "Python & FastAPIs",
  "PostgreSQL & SQLite",
  "Arduino Microcontrollers",
  "Thermal Receipt Printing"
];

export default function IntegrationsTicker() {
  return (
    <section className="py-10 border-y border-[#EAEAEA] bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 mb-4 text-center">
        <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider font-mono">
          Supported Technologies & Production Tooling
        </span>
      </div>

      <div className="relative w-full flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-4 whitespace-nowrap">
          {STACKS.concat(STACKS).map((item, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F7] border border-[#EAEAEA] text-xs font-medium text-[#110909]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7522E8]"></span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
