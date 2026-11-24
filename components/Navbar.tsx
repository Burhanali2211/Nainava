"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Terminal, Menu, X } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE, WORKSHOP_LOCATION } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0B0C0E]/95 backdrop-blur-md border-b border-[#262A33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Mark */}
          <div className="flex items-center space-x-3">
            <a href="#" className="flex items-center space-x-2.5">
              <span className="w-7 h-7 bg-[#FF5C00] text-black font-mono font-black flex items-center justify-center text-sm rounded-sm">
                N
              </span>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-[#F4F4F0] font-mono">
                  NAINAVA
                </span>
                <span className="text-[10px] text-[#8E95A5] font-mono tracking-wider">
                  LAB-01 // SRINAGAR
                </span>
              </div>
            </a>
          </div>

          {/* Machine Menu Links */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-mono text-[#8E95A5]">
            <a href="#services" className="hover:text-[#F4F4F0] transition-colors">
              [ 01_CAPABILITIES ]
            </a>
            <a href="#estimator" className="hover:text-[#F4F4F0] transition-colors text-[#F4F4F0]">
              [ 02_COST_CALCULATOR ]
            </a>
            <a href="#store" className="hover:text-[#F4F4F0] transition-colors">
              [ 03_HARDWARE_PARTS ]
            </a>
            <a href="#use-cases" className="hover:text-[#F4F4F0] transition-colors">
              [ 04_REGIONAL_WORK ]
            </a>
            <a href="#contact" className="hover:text-[#F4F4F0] transition-colors">
              [ 05_CONTACT ]
            </a>
          </nav>

          {/* Action Button */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava Lab, I want to discuss an engineering project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1D23] hover:bg-[#262A33] text-[#F4F4F0] border border-[#363B47] text-xs font-mono rounded-sm transition-all btn-tactile"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>WHATSAPP WORKSHOP</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 text-[#8E95A5] hover:text-white border border-[#262A33] rounded-sm"
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#121417] border-b border-[#262A33] px-4 py-4 space-y-3 font-mono text-xs">
          <a
            href="#services"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#8E95A5] hover:text-white"
          >
            01 // CAPABILITIES
          </a>
          <a
            href="#estimator"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-white"
          >
            02 // COST CALCULATOR
          </a>
          <a
            href="#store"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#8E95A5] hover:text-white"
          >
            03 // HARDWARE STORE
          </a>
          <a
            href="#use-cases"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#8E95A5] hover:text-white"
          >
            04 // REGIONAL WORK
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#8E95A5] hover:text-white"
          >
            05 // WORKSHOP CONTACT
          </a>
          <div className="pt-2 border-t border-[#262A33]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava Lab, I want to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-2 bg-[#FF5C00] text-black font-bold rounded-sm"
            >
              CHAT ON WHATSAPP
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
