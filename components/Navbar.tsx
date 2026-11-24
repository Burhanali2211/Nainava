"use client";

import React, { useState } from "react";
import { MessageSquare, ArrowRight, Menu, X, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-4 z-50 px-4 sm:px-6 max-w-5xl mx-auto">
      <header className="bg-white/85 backdrop-blur-md border border-[#EAEAEA] rounded-full px-5 sm:px-6 py-3 flex items-center justify-between shadow-sm">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-[#0B0909] text-white flex items-center justify-center font-bold text-xs tracking-wider">
            N
          </span>
          <span className="text-base font-bold tracking-tight text-[#0B0909]">
            nainava
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B6B6B]">
          <a href="#solutions" className="hover:text-[#0B0909] transition-colors">Solutions</a>
          <a href="#bento" className="hover:text-[#0B0909] transition-colors">Platform</a>
          <a href="#hardware" className="hover:text-[#0B0909] transition-colors">Hardware Lab</a>
          <a href="#store" className="hover:text-[#0B0909] transition-colors">Store</a>
          <a href="#contact" className="hover:text-[#0B0909] transition-colors">Contact</a>
        </nav>

        {/* CTAs */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I want to discuss a project.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B0909] bg-[#F5F5F7] hover:bg-[#EAEAEA] rounded-full transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B0909] hover:bg-neutral-800 rounded-full transition-all shadow-sm"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-1.5 text-neutral-700"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 p-5 bg-white border border-[#EAEAEA] rounded-3xl shadow-lg space-y-3 text-sm font-medium text-[#110909]">
          <a href="#solutions" onClick={() => setMobileOpen(false)} className="block py-1 text-[#6B6B6B] hover:text-[#0B0909]">Solutions</a>
          <a href="#bento" onClick={() => setMobileOpen(false)} className="block py-1 text-[#6B6B6B] hover:text-[#0B0909]">Platform</a>
          <a href="#hardware" onClick={() => setMobileOpen(false)} className="block py-1 text-[#6B6B6B] hover:text-[#0B0909]">Hardware Lab</a>
          <a href="#store" onClick={() => setMobileOpen(false)} className="block py-1 text-[#6B6B6B] hover:text-[#0B0909]">Store</a>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="block py-1 text-[#6B6B6B] hover:text-[#0B0909]">Contact</a>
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
