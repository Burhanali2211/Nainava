"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, MapPin, Send, Check } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE, WORKSHOP_LOCATION } from "@/lib/data";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState("3D Printing / Laser Cutting");
  const [notes, setNotes] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `[PROJECT INQUIRY - NAINAVA WORKSHOP]\n- Name: ${name}\n- Phone: ${contact}\n- Capability Needed: ${category}\n- Description: ${notes || "None provided."}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contact" className="py-16 bg-[#0B0C0E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct channels (5 cols) */}
          <div className="lg:col-span-5 font-mono text-xs space-y-4">
            <div className="pb-4 border-b border-[#262A33]">
              <span className="text-[11px] font-mono tracking-widest text-[#FF5C00] uppercase font-bold block mb-2">
                [ ACCESS 05 // WORKSHOP CONTACT CHANNELS ]
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F0] font-sans tracking-tight">
                Direct engineer dialogue. No customer service queues.
              </h2>
            </div>

            <div className="p-4 bg-[#121417] border border-[#262A33] rounded-sm space-y-3">
              <span className="text-[10px] text-[#8E95A5] block">PRIMARY MESSAGING CHANNEL</span>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava Lab, I want to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 bg-[#FF5C00] hover:bg-[#ff6e1a] text-black font-bold rounded-sm transition-all btn-tactile"
              >
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>WHATSAPP WORKSHOP</span>
                </div>
                <span>7 DAYS // 9AM - 9PM</span>
              </a>
            </div>

            <div className="p-4 bg-[#121417] border border-[#262A33] rounded-sm space-y-2">
              <span className="text-[10px] text-[#8E95A5] block">DIRECT WORKSHOP VOICE LINE</span>
              <div className="flex items-center justify-between text-white">
                <span className="font-bold text-sm">{COMPANY_PHONE}</span>
                <span className="text-[#8E95A5] text-[10px]">MON - SAT</span>
              </div>
            </div>

            <div className="p-4 bg-[#121417] border border-[#262A33] rounded-sm space-y-2">
              <span className="text-[10px] text-[#8E95A5] block">PHYSICAL WORKSHOP LOCATION</span>
              <div className="text-white font-bold">
                {WORKSHOP_LOCATION}
              </div>
              <span className="text-[11px] text-[#8E95A5] block">
                Local order pickup, dimensional checking and sample review available.
              </span>
            </div>
          </div>

          {/* Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#121417] border border-[#262A33] p-6 rounded-sm font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#262A33] text-[#8E95A5] mb-6">
              <span>COMMISSION INQUIRY DISPATCH</span>
              <span className="text-[#FF5C00]">TERMINAL</span>
            </div>

            <form onSubmit={handleSend} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-bold mb-1">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Ahmad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 bg-[#0B0C0E] border border-[#262A33] text-white rounded-sm focus:outline-none focus:border-[#FF5C00]"
                  />
                </div>

                <div>
                  <label className="block text-white font-bold mb-1">PHONE / WHATSAPP NUMBER</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 7006XXXXXX"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full p-2.5 bg-[#0B0C0E] border border-[#262A33] text-white rounded-sm focus:outline-none focus:border-[#FF5C00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-bold mb-1">ENGINEERING CLASSIFICATION</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 bg-[#0B0C0E] border border-[#262A33] text-white rounded-sm focus:outline-none focus:border-[#FF5C00]"
                >
                  <option value="3D Printing & Laser Fabrication">3D Printing & Laser Fabrication</option>
                  <option value="Embedded Firmware (ESP32/Arduino)">Embedded Firmware (ESP32/Arduino)</option>
                  <option value="Custom Business Website / Application">Custom Business Website / Application</option>
                  <option value="Engineering Final-Year Project Kit">Engineering Final-Year Project Kit</option>
                  <option value="Machine Part Reverse Engineering">Machine Part Reverse Engineering</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-bold mb-1">TECHNICAL SPECIFICATIONS / REQUIREMENTS</label>
                <textarea
                  rows={4}
                  placeholder="Describe dimensions, materials, or features needed..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 bg-[#0B0C0E] border border-[#262A33] text-white rounded-sm focus:outline-none focus:border-[#FF5C00]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#FF5C00] hover:bg-[#ff6e1a] text-black font-bold rounded-sm transition-all btn-tactile text-xs font-mono"
              >
                SUBMIT INQUIRY STRAIGHT TO WHATSAPP
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
