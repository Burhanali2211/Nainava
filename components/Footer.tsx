import React from "react";
import { WORKSHOP_LOCATION, COMPANY_PHONE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-12 text-slate-400 text-xs border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded bg-brand-surface border border-brand-accent/40 flex items-center justify-center text-brand-accent font-mono font-bold text-sm">
                N
              </div>
              <span className="text-base font-bold text-white tracking-wider">NAINAVA</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Physical & Digital Engineering Studio. We design, 3D print, cut, and write software for people who make things happen.
            </p>
            <p className="text-[11px] font-mono text-slate-500">
              {WORKSHOP_LOCATION}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider font-mono">Digital & Code</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-white transition-colors">Custom Websites</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Shop Billing & Inventory</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">WhatsApp Order Integrations</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Mobile Dashboards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider font-mono">Hardware & 3D</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-white transition-colors">Arduino & ESP32 Builds</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Raspberry Pi Automation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">PLA+/PETG 3D Printing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Laser Cutting & Engraving</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider font-mono">Hardware Store</h4>
            <ul className="space-y-2">
              <li><a href="#store" className="hover:text-white transition-colors">Development Boards</a></li>
              <li><a href="#store" className="hover:text-white transition-colors">Sensor Modules</a></li>
              <li><a href="#store" className="hover:text-white transition-colors">Student Project Kits</a></li>
              <li><a href="#estimator" className="hover:text-white transition-colors">Instant Project Calculator</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-brand-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px] font-mono">
          <div>
            © {new Date().getFullYear()} Nainava. Handcrafted with precision in Kashmir, India.
          </div>
          <div className="flex gap-4">
            <a href="#estimator" className="hover:text-slate-300">Estimator</a>
            <a href="#store" className="hover:text-slate-300">Store</a>
            <a href="#contact" className="hover:text-slate-300">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
