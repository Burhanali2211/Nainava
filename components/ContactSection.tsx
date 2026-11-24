"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, MapPin, Send } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE, WORKSHOP_LOCATION } from "@/lib/data";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("Custom Web / Mobile Application");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `[PROJECT INQUIRY - NAINAVA]\nName: ${name}\nPhone: ${phone}\nScope: ${type}\nDetails: ${notes || "None provided."}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block mb-2">
                DIRECT CONSULTATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                Schedule a project review with our engineering team.
              </h2>
              <p className="mt-3 text-sm text-[#78716C] leading-relaxed">
                Whether you need a custom software application, an intelligent IoT microcontroller circuit, or rapid 3D fabrication, we are ready to assist.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I want to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl border border-[#E7E5E4] hover:border-[#1C1917] transition-colors bg-[#FAFAF9]"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#78716C] block font-mono">Fastest Response</span>
                  <span className="text-sm font-semibold text-[#1C1917]">WhatsApp Our Workshop</span>
                  <p className="text-xs text-[#78716C] mt-0.5">Available 7 days a week for requirements and updates</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-2xl border border-[#E7E5E4] bg-[#FAFAF9]">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#78716C] block font-mono">Direct Voice Line</span>
                  <span className="text-sm font-semibold text-[#1C1917]">{COMPANY_PHONE}</span>
                  <p className="text-xs text-[#78716C] mt-0.5">Monday to Saturday: 9:30 AM to 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl border border-[#E7E5E4] bg-[#FAFAF9]">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#78716C] block font-mono">Workshop Location</span>
                  <span className="text-sm font-semibold text-[#1C1917]">{WORKSHOP_LOCATION}</span>
                  <p className="text-xs text-[#78716C] mt-0.5">Local order pickup, technical review, and sample inspection</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAFAF9] p-7 sm:p-9 rounded-3xl border border-[#E7E5E4]">
            <h3 className="text-lg font-semibold text-[#1C1917] mb-1">
              Start an Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-[#78716C] mb-6">
              Share your project scope below. We will respond with an exact architecture plan and timeline.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Ahmad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E5E4] text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#1C1917]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#44403C] mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 7006XXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E5E4] text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#1C1917]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] mb-1">Project Classification</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E5E4] text-sm text-[#1C1917] focus:outline-none focus:border-[#1C1917]"
                >
                  <option value="Custom Web / Mobile Application">Custom Web / Mobile Application</option>
                  <option value="Retail Inventory & Billing Software">Retail Inventory & Billing Software</option>
                  <option value="ESP32 / Arduino / Hardware Prototype">ESP32 / Arduino / Hardware Prototype</option>
                  <option value="3D Printing & Laser Cutting Service">3D Printing & Laser Cutting Service</option>
                  <option value="College Final-Year Project Kit">College Final-Year Project Kit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] mb-1">Requirements / Details</label>
                <textarea
                  rows={4}
                  placeholder="Outline dimensions, features, or deadlines..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E5E4] text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#1C1917]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#1C1917] hover:bg-[#292524] text-white font-medium text-sm transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry via WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
