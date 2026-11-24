"use client";

import React from "react";

export default function MetricsRow() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large 2-Line Headline */}
        <div className="mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1917] tracking-tight leading-[1.12] font-sans">
            Agents collect the evidence.<br />
            Analysts do the judgment.
          </h2>
        </div>

        {/* Big Numbers Row */}
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 sm:items-start mb-16 sm:mb-20">
          
          {/* Metric 1 */}
          <div>
            <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#1C1917] font-sans block">
              10.6x
            </span>
            <span className="text-sm sm:text-base font-normal text-[#1C1917] mt-3 block">
              Faster onboarding
            </span>
          </div>

          {/* Metric 2 */}
          <div>
            <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#1C1917] font-sans block">
              4.8x
            </span>
            <span className="text-sm sm:text-base font-normal text-[#1C1917] mt-3 block">
              Analyst efficiency
            </span>
          </div>

          {/* Metric 3 */}
          <div>
            <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#1C1917] font-sans block">
              37%
            </span>
            <span className="text-sm sm:text-base font-normal text-[#1C1917] mt-3 block">
              Conversion increase
            </span>
          </div>

        </div>

        {/* Thin Horizontal Dividing Line */}
        <div className="w-full border-t border-[#E7E5E4] mb-12 sm:mb-14"></div>

        {/* Three Columns Feature Grid with Vertical Dividing Borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
          
          {/* Column 1 */}
          <div className="md:pr-10 lg:pr-12">
            {/* Outline Chart in Rounded Box Icon */}
            <div className="w-6 h-6 text-[#1C1917] mb-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M7 16l4-5 3 3 4-6" />
                <circle cx="18" cy="8" r="1" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-[#1C1917] mb-2 sm:mb-3">
              Acquire compliant customers
            </h3>
            <p className="text-xs sm:text-sm text-[#78716C] leading-relaxed font-normal">
              Eliminate friction and acquire customers faster, with the compliance checks running automatically.
            </p>
          </div>

          {/* Column 2 */}
          <div className="md:border-l md:border-[#E7E5E4] md:px-10 lg:px-12">
            {/* Outline Circle with Minus Icon */}
            <div className="w-6 h-6 text-[#1C1917] mb-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <circle cx="12" cy="12" r="9" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-[#1C1917] mb-2 sm:mb-3">
              Reduce cost per case
            </h3>
            <p className="text-xs sm:text-sm text-[#78716C] leading-relaxed font-normal">
              Give analysts the tools they need. Reduce the cost and time of every case by removing manual checks, endless emails, and long reviews.
            </p>
          </div>

          {/* Column 3 */}
          <div className="md:border-l md:border-[#E7E5E4] md:pl-10 lg:pl-12">
            {/* Outline Padlock Icon */}
            <div className="w-6 h-6 text-[#1C1917] mb-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <rect x="5" y="10" width="14" height="11" rx="3" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                <circle cx="10" cy="15" r="0.75" fill="currentColor" />
                <circle cx="14" cy="15" r="0.75" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-[#1C1917] mb-2 sm:mb-3">
              Auditable by default
            </h3>
            <p className="text-xs sm:text-sm text-[#78716C] leading-relaxed font-normal">
              Your KYC, KYB, and AML policy runs as code. Every decision arrives with the evidence behind it.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
