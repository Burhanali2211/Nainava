"use client";

import React, { useState } from "react";
import { MessageSquare, ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-4 z-50 px-4 sm:px-6 max-w-6xl mx-auto">
      <header className="bg-white/90 backdrop-blur-md border border-[#EAEAEA] rounded-full px-5 sm:px-6 py-2.5 flex items-center justify-between shadow-sm">
        
        {/* Brand Logo with Lookfor floral-ring mark */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#0B0909] text-white flex items-center justify-center font-bold text-xs tracking-tight">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="3" />
              <circle cx="12" cy="4" r="2" />
              <circle cx="12" cy="20" r="2" />
              <circle cx="4" cy="12" r="2" />
              <circle cx="20" cy="12" r="2" />
              <circle cx="6.34" cy="6.34" r="2" />
              <circle cx="17.66" cy="17.66" r="2" />
              <circle cx="6.34" cy="17.66" r="2" />
              <circle cx="17.66" cy="6.34" r="2" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-[#0B0909] font-sans">
            nainava
          </span>
        </a>

        {/* Center Pill Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#52525B]">
          <a href="#bento" className="hover:text-[#0B0909] transition-colors flex items-center gap-1">
            <span>Platform</span>
            <ChevronDown className="w-3 h-3 text-[#A1A1AA]" />
          </a>
          <a href="#software" className="hover:text-[#0B0909] transition-colors flex items-center gap-1">
            <span>Software</span>
            <ChevronDown className="w-3 h-3 text-[#A1A1AA]" />
          </a>
          <a href="#hardware" className="hover:text-[#0B0909] transition-colors flex items-center gap-1">
            <span>Hardware Lab</span>
            <ChevronDown className="w-3 h-3 text-[#A1A1AA]" />
          </a>
          <a href="#testimonials" className="hover:text-[#0B0909] transition-colors">Stories</a>
          <a href="#faq" className="hover:text-[#0B0909] transition-colors">FAQ</a>
        </nav>

        {/* CTAs */}
        <div className="hidden sm:flex items-center gap-3 text-xs">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I want to discuss a project.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#52525B] hover:text-[#0B0909] transition-colors px-2 py-1"
          >
            WhatsApp
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#0B0909] hover:bg-neutral-800 rounded-full transition-all shadow-sm"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-1.5 text-neutral-700"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 p-5 bg-white border border-[#EAEAEA] rounded-3xl shadow-lg space-y-3 text-sm font-medium text-[#110909]">
          <a href="#bento" onClick={() => setMobileOpen(false)} className="block py-1 text-[#52525B] hover:text-[#0B0909]">Platform</a>
          <a href="#software" onClick={() => setMobileOpen(false)} className="block py-1 text-[#52525B] hover:text-[#0B0909]">Software Solutions</a>
          <a href="#hardware" onClick={() => setMobileOpen(false)} className="block py-1 text-[#52525B] hover:text-[#0B0909]">Hardware & IoT Lab</a>
          <a href="#testimonials" onClick={() => setMobileOpen(false)} className="block py-1 text-[#52525B] hover:text-[#0B0909]">Customer Stories</a>
          <a href="#faq" onClick={() => setMobileOpen(false)} className="block py-1 text-[#52525B] hover:text-[#0B0909]">FAQ</a>
          <div className="pt-3 border-t border-[#EAEAEA]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I want to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-[#0B0909] text-white rounded-full text-xs font-semibold"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
