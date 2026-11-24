import React from "react";

const METRICS = [
  {
    value: "5 - 10 Days",
    label: "Production Software Delivery",
    desc: "From initial requirements to live deployment on high-speed infrastructure."
  },
  {
    value: "±0.12 mm",
    label: "Physical Tolerances",
    desc: "Precision calibrated 3D printing and laser fabrication for exact mechanical fit."
  },
  {
    value: "24/7 Direct",
    label: "WhatsApp & Local Support",
    desc: "Direct communication with engineers based in Srinagar, with zero robot delays."
  }
];

export default function MetricsRow() {
  return (
    <section className="py-16 bg-[#FAFAF9] border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {METRICS.map((m, i) => (
            <div key={i} className="space-y-2 border-l-2 border-[#1C1917] pl-5">
              <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] font-sans block">
                {m.value}
              </span>
              <span className="text-xs uppercase font-mono font-bold text-[#78716C] block">
                {m.label}
              </span>
              <p className="text-xs sm:text-sm text-[#78716C] leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
