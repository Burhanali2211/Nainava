"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, ArrowUpRight, Menu, X } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="w-7 h-7 bg-slate-900 text-white font-mono font-bold flex items-center justify-center text-xs rounded">
              N
            </span>
            <div className="flex flex-col">
              <span className="text-base font-semibold tracking-tight text-slate-900 font-sans">
                Nainava
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                Srinagar, Kashmir
              </span>
            </div>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#software" className="hover:text-slate-900 transition-colors">Software & Apps</a>
            <a href="#hardware" className="hover:text-slate-900 transition-colors">IoT & Hardware</a>
            <a href="#fabrication" className="hover:text-slate-900 transition-colors">3D & Fabrication</a>
            <a href="#store" className="hover:text-slate-900 transition-colors">Store</a>
            <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
          </nav>

          {/* Direct CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to discuss a software/hardware project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-all"
            >
              <span>Start a Project</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3 text-sm font-medium text-slate-700">
          <a href="#software" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-slate-900">Software & Apps</a>
          <a href="#hardware" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-slate-900">IoT & Hardware</a>
          <a href="#fabrication" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-slate-900">3D & Fabrication</a>
          <a href="#store" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-slate-900">Products & Store</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-slate-900">Contact Us</a>
          <div className="pt-3 border-t border-slate-100">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava, I want to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-slate-900 text-white rounded-md text-xs font-semibold"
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
