import React from "react";
import { WORKSHOP_LOCATION, COMPANY_PHONE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#FAFAF9] py-12 text-xs text-[#78716C] border-t border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          <div className="space-y-2.5 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-[#1C1917] text-white font-mono font-bold flex items-center justify-center text-xs rounded-sm">
                N
              </span>
              <span className="text-base font-semibold text-[#1C1917] tracking-tight">nainava</span>
            </div>
            <p className="text-xs text-[#78716C] leading-relaxed">
              Physical & digital engineering studio. Bespoke software, IoT hardware, and sub-millimeter 3D prototyping.
            </p>
            <p className="text-[11px] font-mono text-[#A8A29E]">
              {WORKSHOP_LOCATION}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#1C1917] mb-3 text-xs uppercase tracking-wider font-mono">Product</h4>
            <ul className="space-y-2">
              <li><a href="#modules" className="hover:text-[#1C1917]">Custom Web Applications</a></li>
              <li><a href="#modules" className="hover:text-[#1C1917]">Retail Billing Software</a></li>
              <li><a href="#modules" className="hover:text-[#1C1917]">WhatsApp Order Engines</a></li>
              <li><a href="#modules" className="hover:text-[#1C1917]">Admin Dashboards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1C1917] mb-3 text-xs uppercase tracking-wider font-mono">Hardware Lab</h4>
            <ul className="space-y-2">
              <li><a href="#modules" className="hover:text-[#1C1917]">ESP32 & Arduino Builds</a></li>
              <li><a href="#modules" className="hover:text-[#1C1917]">Raspberry Pi Systems</a></li>
              <li><a href="#modules" className="hover:text-[#1C1917]">Precision 3D Printing</a></li>
              <li><a href="#modules" className="hover:text-[#1C1917]">Laser Cutting & Acrylic</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1C1917] mb-3 text-xs uppercase tracking-wider font-mono">Direct Access</h4>
            <ul className="space-y-2">
              <li><a href="#store" className="hover:text-[#1C1917]">Component Store</a></li>
              <li><a href="#testimonial" className="hover:text-[#1C1917]">Customer Stories</a></li>
              <li><a href="#contact" className="hover:text-[#1C1917]">Contact Workshop</a></li>
              <li><span className="text-[#A8A29E]">{COMPANY_PHONE}</span></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-[#E7E5E4] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#A8A29E] text-[11px] font-mono">
          <div>
            © {new Date().getFullYear()} Nainava. Built with precision in Kashmir, India.
          </div>
          <div className="flex gap-4">
            <a href="#capabilities" className="hover:text-[#1C1917]">Capabilities</a>
            <a href="#modules" className="hover:text-[#1C1917]">Solutions</a>
            <a href="#store" className="hover:text-[#1C1917]">Store</a>
            <a href="#contact" className="hover:text-[#1C1917]">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
