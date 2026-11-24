import React from "react";

export default function DunaTestimonial() {
  return (
    <section id="testimonial" className="py-20 sm:py-28 bg-[#FAFAF9] border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl border border-[#E7E5E4] p-8 sm:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Quote Side (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              <span className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                TRUSTED BY REGIONAL LEADERS
              </span>

              <blockquote className="text-2xl sm:text-4xl font-normal text-[#1C1917] leading-tight font-sans">
                "Engineering precision is mission-critical to our business. Nainava delivered both our custom web dashboard and the 3D-printed telemetry enclosures in 48 hours with flawless accuracy."
              </blockquote>

              <div className="flex items-center gap-4 pt-2">
                <div>
                  <span className="text-base font-semibold text-[#1C1917] block">
                    Tariq Ahmad
                  </span>
                  <span className="text-xs text-[#78716C] block">
                    Founder and CEO, Valley Organics & Agritech
                  </span>
                </div>
              </div>
            </div>

            {/* Image / Partner Side (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center sm:items-end justify-center gap-4">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border border-[#E7E5E4] shadow-sm">
                <img
                  src="/images/duna/testimonial-founder.jpg"
                  alt="Founder Portrait"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="h-8 opacity-75">
                <img
                  src="/images/duna/testimonial-moss.png"
                  alt="Partner Logo"
                  className="h-full object-contain"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
