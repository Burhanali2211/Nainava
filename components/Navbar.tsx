"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Menu, X, Cpu, Layers, Code, ShoppingBag } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE } from "@/lib/data";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Operational Status */}
          <div className="flex items-center space-x-3">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded bg-brand-surface border border-brand-accent/40 flex items-center justify-center text-brand-accent font-mono font-bold text-lg glow-cyan">
                N
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider text-white">NAINAVA</span>
                <span className="text-[10px] text-slate-400 font-mono tracking-wide flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
                  Workshop Active · Srinagar
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-brand-accent transition-colors">Services</a>
            <a href="#estimator" className="hover:text-brand-accent transition-colors flex items-center gap-1">
              <span>Cost Estimator</span>
              <span className="text-[10px] bg-brand-accent/20 text-brand-accent px-1.5 py-0.5 rounded font-mono">Live</span>
            </a>
            <a href="#store" className="hover:text-brand-accent transition-colors">Hardware Store</a>
            <a href="#use-cases" className="hover:text-brand-accent transition-colors">Local Projects</a>
            <a href="#process" className="hover:text-brand-accent transition-colors">How We Work</a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I would like to discuss a project with you.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded text-xs font-semibold bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30 transition-all glow-emerald"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold bg-brand-accent text-slate-950 hover:bg-cyan-300 transition-all"
            >
              <span>Get Free Quote</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-slate-400 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-surface border-b border-brand-border px-4 pt-3 pb-6 space-y-3">
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 hover:text-brand-accent"
          >
            Services & Capabilities
          </a>
          <a
            href="#estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 hover:text-brand-accent"
          >
            Instant Cost Estimator
          </a>
          <a
            href="#store"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 hover:text-brand-accent"
          >
            Hardware Store & Parts
          </a>
          <a
            href="#use-cases"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 hover:text-brand-accent"
          >
            Local Projects & Case Studies
          </a>
          <a
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-200 hover:text-brand-accent"
          >
            How We Work
          </a>
          <div className="pt-3 border-t border-brand-border flex flex-col gap-2">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I want to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-emerald-600 text-white font-medium text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-brand-card border border-brand-border text-slate-200 font-medium text-sm"
            >
              Contact Workshop
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
