"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageSquare, ArrowRight, Star, ArrowUpRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-between pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden bg-white">
      
      {/* Left-Side 3D Tubular Artwork Asset */}
      <div className="absolute left-0 top-0 md:top-8 w-[240px] sm:w-[380px] lg:w-[460px] xl:w-[540px] pointer-events-none select-none z-0 opacity-90 transition-all">
        <img
          src="/images/left-side.avif"
          alt="3D Fluid Ribbon Left"
          className="w-full h-auto object-contain object-left"
        />
      </div>

      {/* Right-Side 3D Tubular Artwork Asset */}
      <div className="absolute right-0 top-0 md:top-8 w-[240px] sm:w-[380px] lg:w-[460px] xl:w-[540px] pointer-events-none select-none z-0 opacity-90 transition-all">
        <img
          src="/images/right-side.avif"
          alt="3D Fluid Ribbon Right"
          className="w-full h-auto object-contain object-right"
        />
      </div>

      {/* Center Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto">
        
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0B0909] leading-[1.08] font-sans">
          Scalable Engineering & Software Platform for Modern Innovators
        </h1>

        {/* Subhead */}
        <p className="mt-6 text-base sm:text-xl text-[#52525B] leading-relaxed max-w-2xl mx-auto font-normal">
          We build custom web applications, retail billing software, smart IoT circuits, and rapid 3D prototypes with precision in Srinagar, Kashmir.
        </p>

        {/* Dual Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#bento"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F5F7] text-[#0B0909] border border-[#EAEAEA] font-semibold text-sm transition-all shadow-sm"
          >
            <span>See How It Works</span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to book a project consultation.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-[#0B0909] hover:bg-neutral-800 text-white font-semibold text-sm transition-all shadow-md"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4 text-neutral-300" />
          </a>
        </div>

      </div>

      {/* Social Proof Footer Strip */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center mt-12 sm:mt-16">
        <p className="text-xs sm:text-sm text-[#71717A] font-medium leading-relaxed">
          Leading businesses, engineering labs, and creators build their technology with Nainava.
          <br className="hidden sm:inline" /> Built with care, shaped by you.
        </p>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#18181B]">
          <div className="flex items-center text-amber-500">
            <span className="font-bold text-sm text-[#18181B] mr-1.5 font-mono">4.9</span>
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-neutral-300">|</span>
          <span className="text-neutral-600 font-normal">
            Handling 100+ projects and hardware prototypes locally
          </span>
        </div>
      </div>

    </section>
  );
}
