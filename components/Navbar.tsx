"use client";

import React, { useState } from "react";
import { MessageSquare, ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF9]/90 backdrop-blur-md border-b border-[#E7E5E4]">
      
      {/* Top Duna-style Announcement Ribbon */}
      <div className="bg-[#1C1917] text-[#F5F5F4] text-[11px] font-mono py-1.5 px-4 text-center">
        <span>Nainava Engineering Lab: 24-48h Hardware & Web Prototyping in Srinagar</span>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava Lab, I want to inquire about engineering services.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 underline hover:text-white"
        >
          Inquire Now →
        </a>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Duna-style Geometric Brand Mark */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5">
              <span className="w-7 h-7 bg-[#1C1917] text-white flex items-center justify-center font-bold text-xs rounded-sm tracking-tight font-mono">
                N
              </span>
              <span className="text-lg font-bold tracking-tight text-[#1C1917] font-sans">
                nainava
              </span>
            </a>
          </div>

          {/* Duna Navigation Links with Dropdowns */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#57534E]">
            <a href="#capabilities" className="hover:text-[#1C1917] transition-colors flex items-center gap-1">
              <span>Product</span>
              <ChevronDown className="w-3 h-3 text-[#A8A29E]" />
            </a>
            <a href="#modules" className="hover:text-[#1C1917] transition-colors flex items-center gap-1">
              <span>Solutions</span>
              <ChevronDown className="w-3 h-3 text-[#A8A29E]" />
            </a>
            <a href="#hardware" className="hover:text-[#1C1917] transition-colors flex items-center gap-1">
              <span>Hardware Lab</span>
              <ChevronDown className="w-3 h-3 text-[#A8A29E]" />
            </a>
            <a href="#store" className="hover:text-[#1C1917] transition-colors">Store</a>
            <a href="#testimonial" className="hover:text-[#1C1917] transition-colors">Stories</a>
            <a href="#contact" className="hover:text-[#1C1917] transition-colors">Contact</a>
          </nav>

          {/* Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#57534E] hover:text-[#1C1917] px-2 py-1 transition-colors"
            >
              WhatsApp
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#292524] rounded-full transition-all shadow-sm"
            >
              <span>Schedule a Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-1.5 text-neutral-700"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-[#E7E5E4] px-6 py-4 space-y-3 text-sm font-medium text-[#1C1917]">
          <a href="#capabilities" onClick={() => setMenuOpen(false)} className="block py-1 text-[#57534E] hover:text-[#1C1917]">Product Capabilities</a>
          <a href="#modules" onClick={() => setMenuOpen(false)} className="block py-1 text-[#57534E] hover:text-[#1C1917]">Solutions & Software</a>
          <a href="#hardware" onClick={() => setMenuOpen(false)} className="block py-1 text-[#57534E] hover:text-[#1C1917]">Hardware & 3D Lab</a>
          <a href="#store" onClick={() => setMenuOpen(false)} className="block py-1 text-[#57534E] hover:text-[#1C1917]">Hardware Store</a>
          <a href="#testimonial" onClick={() => setMenuOpen(false)} className="block py-1 text-[#57534E] hover:text-[#1C1917]">Customer Stories</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="block py-1 text-[#57534E] hover:text-[#1C1917]">Contact</a>
          <div className="pt-3 border-t border-[#E7E5E4]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-[#1C1917] text-white rounded-full text-xs font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
