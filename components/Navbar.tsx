"use client";

import React, { useState } from "react";
import { MessageSquare, ArrowRight, Menu, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 py-5 px-4 sm:px-8 max-w-7xl mx-auto flex items-center justify-between">
      
      {/* Duna Asterisk Brand Mark */}
      <a href="#" className="flex items-center gap-2 group">
        <span className="text-xl font-light text-[#1C1917] leading-none">✱</span>
        <span className="text-base font-bold tracking-widest text-[#1C1917] uppercase font-sans">
          NAINAVA
        </span>
      </a>

      {/* Center Nav Links directly on sky backdrop */}
      <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#292524]">
        <a href="#capabilities" className="hover:text-black transition-colors">Product</a>
        <a href="#modules" className="hover:text-black transition-colors">Solutions</a>
        <a href="#testimonial" className="hover:text-black transition-colors">Company</a>
        <a href="#store" className="hover:text-black transition-colors">Resources</a>
      </nav>

      {/* Right Duna Pill CTA */}
      <div className="hidden sm:flex items-center gap-3">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I want to discuss a project.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-[#292524] hover:text-black px-2 py-1 transition-colors"
        >
          WhatsApp
        </a>

        <a
          href="#contact"
          className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-[#0B0909] hover:bg-neutral-800 rounded-full transition-all shadow-sm"
        >
          <span>Schedule a demo</span>
        </a>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden p-1.5 text-neutral-800"
        aria-label="Toggle menu"
      >
        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="absolute top-full left-4 right-4 bg-white/95 backdrop-blur-md border border-[#E7E5E4] rounded-2xl p-5 shadow-xl space-y-3 text-sm font-medium text-[#1C1917]">
          <a href="#capabilities" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-black">Product Capabilities</a>
          <a href="#modules" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-black">Solutions & Software</a>
          <a href="#testimonial" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-black">Customer Stories</a>
          <a href="#store" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-black">Hardware Store</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-black">Contact</a>
          <div className="pt-3 border-t border-[#E7E5E4]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to schedule a demo.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-[#0B0909] text-white rounded-full text-xs font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Schedule on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
