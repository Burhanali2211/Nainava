"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    bg: "bg-[#110909]",
    brand: "NONA COFFEE",
    quote: "Nainava made it incredibly easy to automate customer billing and real-time inventory for our Srinagar cafes. Our orders process three times faster with zero manual friction.",
    name: "Melodi M.",
    role: "Founder, Nona Coffee",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#7522E8]",
    brand: "ACERO PADEL",
    quote: "I tested several IoT options, but none matched Nainava's hardware build quality. Their cold-weather telemetry and real-time WhatsApp alerts keep our facility running smoothly.",
    name: "Mattias Österberg",
    role: "Operations Director, Acero",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#F06A78]",
    brand: "JORDI LIGHT",
    quote: "Nainava transformed how we operate. Their custom 3D printed housings, PCB testing, and cloud dashboard integrated seamlessly. It is an indispensable partner for engineering projects.",
    name: "Robert Haddad",
    role: "Lead Hardware Engineer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#EB389B]",
    brand: "BBQ QUÉBEC",
    quote: "Working with the Nainava engineering team is always direct and responsive. They delivered our retail point-of-sale terminal software with offline thermal receipts in under two weeks.",
    name: "JP Lavoie",
    role: "Co-Founder, Retail Group",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces"
  },
  {
    bg: "bg-[#FA7921]",
    brand: "VALLEY HARVEST",
    quote: "From laser-cut precision panels to our export e-commerce portal, Nainava provided our brand with reliable engineering that stands up to international scrutiny.",
    name: "Tariq Ahmad",
    role: "Founder, Valley Organics",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=faces"
  }
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Get 3 consecutive cards wrapping around
  const visibleCards = [
    TESTIMONIALS[startIndex],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(startIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#EAEAEA] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7522E8] block mb-2 font-mono">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0909] tracking-tight">
              What our customers<br className="hidden sm:inline" /> say about us...
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-[#EAEAEA] bg-white hover:bg-neutral-100 flex items-center justify-center text-[#0B0909] shadow-sm transition-all active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-[#EAEAEA] bg-white hover:bg-neutral-100 flex items-center justify-center text-[#0B0909] shadow-sm transition-all active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleCards.map((card, idx) => (
            <div
              key={`${startIndex}-${idx}`}
              className={`${card.bg} text-white p-7 sm:p-8 rounded-3xl relative overflow-hidden shadow-lg flex flex-col justify-between min-h-[360px] sm:min-h-[380px] transition-all duration-300 hover:-translate-y-1`}
            >
              <div>
                {/* Brand Logo / Header */}
                <div className="text-xs font-bold tracking-widest uppercase opacity-90 font-mono mb-6">
                  {card.brand}
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base font-normal leading-relaxed text-white/95 mb-8">
                  "{card.quote}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-white/20">
                <img
                  src={card.avatar}
                  alt={card.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-white/50 shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-sm font-bold block text-white truncate">
                    {card.name}
                  </span>
                  <span className="text-xs text-white/70 block truncate">
                    {card.role}
                  </span>
                </div>
              </div>

              {/* Lookfor Dog-Ear Curled Sticker Corner at Bottom Right */}
              <div className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none">
                <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-[-3px_-3px_5px_rgba(0,0,0,0.25)]">
                  {/* Curled fold flap */}
                  <path
                    d="M 0 40 Q 20 40, 20 20 Q 20 0, 40 0 L 40 40 Z"
                    fill="rgba(255, 255, 255, 0.45)"
                  />
                  <path
                    d="M 6 40 Q 22 38, 22 22 Q 38 22, 40 6 L 40 40 Z"
                    fill="rgba(255, 255, 255, 0.85)"
                  />
                </svg>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
