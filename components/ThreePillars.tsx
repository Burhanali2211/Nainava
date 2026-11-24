import React from "react";
import { Code2, Cpu, Layers } from "lucide-react";

const PILLARS = [
  {
    icon: Code2,
    tag: "SOFTWARE // 01",
    title: "Acquire digital software platforms",
    desc: "Eliminate friction and launch bespoke websites, billing software, and mobile dashboards tailored directly to your workflow."
  },
  {
    icon: Cpu,
    tag: "HARDWARE // 02",
    title: "Reduce prototyping time & cost",
    desc: "Remove endless delays. We design, program, and bench-test ESP32, Arduino, and Raspberry Pi circuits locally."
  },
  {
    icon: Layers,
    tag: "FABRICATION // 03",
    title: "Auditable & robust by default",
    desc: "Every physical enclosure and codebase arrives with full ownership, transparent schematics, and ongoing local support."
  }
];

export default function ThreePillars() {
  return (
    <section id="capabilities" className="py-20 sm:py-28 bg-white border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Duna Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block mb-2">
            ENGINEERING METHODOLOGY
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#1C1917] tracking-tight">
            Code powers the logic. Hardware bridges the physical world.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#78716C] leading-relaxed">
            We operate at the intersection of digital software and physical devices so you never have to coordinate across fragmented vendors.
          </p>
        </div>

        {/* 3 Pillars Window Frame Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAFAF9] rounded-2xl border border-[#D6D3D1] shadow-sm overflow-hidden flex flex-col justify-between transition-all hover:border-[#A8A29E]"
              >
                {/* Window Chrome Header */}
                <div className="h-9 px-4 bg-[#F5F5F4] border-b border-[#E7E5E4] flex items-center justify-between text-[11px] font-mono text-[#78716C]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D6D3D1]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#D6D3D1]"></span>
                  </div>
                  <span>{p.tag}</span>
                </div>

                {/* Window Body */}
                <div className="p-7">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E7E5E4] flex items-center justify-center text-[#1C1917] mb-6 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1C1917] mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#78716C] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
