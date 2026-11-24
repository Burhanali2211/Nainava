import React from "react";

const REVIEWS = [
  {
    quote: "We needed a custom order catalog that connects directly to WhatsApp for our dry fruit and saffron business. Nainava delivered the entire website in 6 days. Our customers in Delhi and Mumbai place orders effortlessly now.",
    author: "Bashir Ahmad",
    role: "Founder, Valley Harvest Organics",
    location: "Pampore, Kashmir"
  },
  {
    quote: "Our final-year engineering robotics project required custom-toleranced chassis parts and an ESP32 telemetry link. Other vendors told us it would take three weeks. Nainava 3D printed and bench-tested the hardware in 48 hours.",
    author: "Zubair Mir",
    role: "B.Tech Final Year Team Lead",
    location: "NIT Srinagar"
  },
  {
    quote: "The billing system they set up for our retail store works without any internet hiccups. We can check our daily cash flow and stock balance directly from our phones every evening.",
    author: "Farooq Dar",
    role: "Managing Director, Dar Hardware & Electricals",
    location: "Lal Chowk, Srinagar"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#EAEAEA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7522E8] bg-[#F3EEFF] px-3 py-1 rounded-full">
            Customer Feedback
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight mt-3">
            What our customers say about us...
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B]">
            Real businesses, researchers, and students who rely on Nainava for digital and physical engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              className="bg-[#FAF9F6] p-7 rounded-3xl border border-[#EAEAEA] flex flex-col justify-between"
            >
              <p className="text-sm text-[#110909] leading-relaxed mb-6 font-normal">
                "{r.quote}"
              </p>

              <div className="pt-4 border-t border-[#EAEAEA]/80">
                <span className="text-sm font-bold text-[#0B0909] block">
                  {r.author}
                </span>
                <span className="text-xs text-[#7522E8] font-medium block">
                  {r.role}
                </span>
                <span className="text-[11px] text-[#6B6B6B] block mt-0.5">
                  {r.location}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
