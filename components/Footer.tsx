import React from "react";
import { WORKSHOP_LOCATION, COMPANY_PHONE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200/80 text-xs text-slate-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          <div className="space-y-2.5 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-slate-900 text-white font-mono font-bold flex items-center justify-center text-xs rounded">
                N
              </span>
              <span className="text-base font-semibold text-slate-900 tracking-tight">Nainava</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Software engineering, IoT electronics, and rapid physical fabrication studio based in Srinagar, Kashmir.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3 text-xs uppercase tracking-wider">Software</h4>
            <ul className="space-y-2 text-slate-600">
              <li><a href="#software" className="hover:text-slate-900">Custom Web Applications</a></li>
              <li><a href="#software" className="hover:text-slate-900">Retail Inventory Systems</a></li>
              <li><a href="#software" className="hover:text-slate-900">Mobile Admin Dashboards</a></li>
              <li><a href="#software" className="hover:text-slate-900">WhatsApp Automation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3 text-xs uppercase tracking-wider">Hardware</h4>
            <ul className="space-y-2 text-slate-600">
              <li><a href="#hardware" className="hover:text-slate-900">ESP32 & Arduino Builds</a></li>
              <li><a href="#hardware" className="hover:text-slate-900">Raspberry Pi Automation</a></li>
              <li><a href="#hardware" className="hover:text-slate-900">3D Printing (PLA+ / PETG)</a></li>
              <li><a href="#hardware" className="hover:text-slate-900">Laser Cutting & Engraving</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3 text-xs uppercase tracking-wider">Direct Access</h4>
            <ul className="space-y-2 text-slate-600">
              <li><a href="#store" className="hover:text-slate-900">Hardware Store</a></li>
              <li><a href="#contact" className="hover:text-slate-900">Consultation</a></li>
              <li><span className="text-slate-400">{WORKSHOP_LOCATION}</span></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Nainava. Built with precision in Kashmir, India.
          </div>
          <div className="flex gap-4">
            <a href="#software" className="hover:text-slate-900">Software</a>
            <a href="#hardware" className="hover:text-slate-900">Hardware</a>
            <a href="#store" className="hover:text-slate-900">Store</a>
            <a href="#contact" className="hover:text-slate-900">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
