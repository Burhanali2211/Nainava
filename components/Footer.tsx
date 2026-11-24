import React from "react";
import { WORKSHOP_LOCATION, COMPANY_PHONE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#0B0C0E] py-10 border-t border-[#262A33] font-mono text-xs text-[#8E95A5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="w-5 h-5 bg-[#FF5C00] text-black font-black flex items-center justify-center text-xs rounded-sm">
              N
            </span>
            <span className="text-white font-bold">NAINAVA HARDWARE & DIGITAL LAB</span>
          </div>

          <div className="text-[11px] text-[#8E95A5]">
            ENGINEERED & MANUFACTURED IN SRINAGAR, KASHMIR
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <a href="#estimator" className="hover:text-white">ESTIMATOR</a>
            <a href="#store" className="hover:text-white">STORE</a>
            <a href="#contact" className="hover:text-white">CONTACT</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
