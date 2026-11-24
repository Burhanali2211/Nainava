"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIAL_CARDS = [
  {
    bg: "bg-[#110909]",
    textColor: "text-white",
    subColor: "text-neutral-400",
    brand: "NONA COFFEE",
    quote: "Building our customer order portal with Nainava allowed us to automate receipts straight to WhatsApp. Our orders are processed three times faster with zero manual confusion.",
    name: "Melodi M.",
    role: "Founder, Nona Coffee",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#7522E8]",
    textColor: "text-white",
    subColor: "text-purple-200",
    brand: "ACERO VALLEY",
    quote: "Nainava built our cold-weather temperature telemetry system for apple storage. We receive real-time frost alerts and can monitor our units remotely from any smartphone.",
    name: "Mattias Österberg",
    role: "Operations Director, Acero",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#FF5277]",
    textColor: "text-white",
    subColor: "text-pink-100",
    brand: "JORDI LIGHT",
    quote: "We needed custom enclosures and a PCB prototype for our engineering thesis at NIT Srinagar. Nainava 3D printed and bench-tested the hardware in 48 hours.",
    name: "Robert Haddad",
    role: "Lead Hardware Engineer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#F03A96]",
    textColor: "text-white",
    subColor: "text-pink-100",
    brand: "BBQ QUÉBEC",
    quote: "The billing and inventory engine they implemented for our retail stores runs with zero downtime. It operates seamlessly offline and generates thermal invoices instantly.",
    name: "JP Lavoie",
    role: "Co-Founder, Retail Group",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#FF7A1A]",
    textColor: "text-white",
    subColor: "text-orange-100",
    brand: "KASHMIR CRAFT",
    quote: "From laser-engraved luxury wooden packaging to our export e-commerce portal, Nainava gave our brand a modern look that international buyers appreciate.",
    name: "Tariq Ahmad",
    role: "Founder, Valley Artisans",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=faces"
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIAL_CARDS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIAL_CARDS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white border-b border-[#EAEAEA] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Lookfor arrow controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7522E8] block mb-2 font-mono">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight">
              What our customers<br />say about us...
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Row with Lookfor folded-corner cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIAL_CARDS.slice(0, 3).map((card, idx) => (
            <div
              key={idx}
              className={`${card.bg} ${card.textColor} p-7 rounded-3xl relative overflow-hidden shadow-md flex flex-col justify-between min-h-[340px] transition-transform hover:-translate-y-1 duration-200`}
            >
              <div>
                <span className="text-xs font-bold tracking-widest uppercase opacity-80 block mb-6 font-mono">
                  {card.brand}
                </span>
                <p className="text-sm sm:text-base font-medium leading-relaxed mb-8">
                  "{card.quote}"
                </p>
              </div>

              {/* Author footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/20">
                <img
                  src={card.avatar}
                  alt={card.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white/40 shadow-sm"
                />
                <div>
                  <span className="text-sm font-bold block">{card.name}</span>
                  <span className={`text-xs ${card.subColor} block`}>{card.role}</span>
                </div>
              </div>

              {/* Lookfor Dog-Ear Corner Curl Effect at bottom right */}
              <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none">
                <svg viewBox="0 0 32 32" className="w-full h-full fill-white/25">
                  <path d="M 0 32 L 32 0 L 32 32 Z" />
                </svg>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
