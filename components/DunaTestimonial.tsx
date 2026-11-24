"use client";

import React from "react";

export default function DunaTestimonial() {
  return (
    <section id="testimonial" className="py-20 sm:py-28 bg-[#FAFAF9] border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large Testimonial Card with Landscape Artwork as Background */}
        <div className="relative rounded-3xl border border-[#E7E5E4] overflow-hidden shadow-sm p-8 sm:p-14">
          
          {/* Full-Card Landscape Artwork Background */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/duna/hero-artwork.webp"
              alt="Section Backdrop Artwork"
              className="w-full h-full object-cover object-center pointer-events-none select-none"
            />
            {/* Soft Translucent White / Chalk Wash so text has perfect contrast */}
            <div className="absolute inset-0 bg-[#FAFAF9]/80 backdrop-blur-[2px]"></div>
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Quote Side (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
                TRUSTED BY REGIONAL LEADERS
              </span>

              <blockquote className="text-2xl sm:text-4xl font-normal text-[#1C1917] leading-tight font-sans">
                "Engineering precision is mission-critical to our business. Nainava delivered both our custom web dashboard and the 3D-printed telemetry enclosures in 48 hours with flawless accuracy."
              </blockquote>

              <div className="pt-2">
                <span className="text-base font-semibold text-[#1C1917] block">
                  Tariq Ahmad
                </span>
                <span className="text-xs text-[#78716C] block">
                  Founder and CEO, Valley Organics & Agritech
                </span>
              </div>
            </div>

            {/* Person's Image on the Right Side (5 cols) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-2 border-white/90 shadow-xl bg-white">
                <img
                  src="/images/duna/person-portrait.png"
                  alt="Tariq Ahmad Portrait"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
