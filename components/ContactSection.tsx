"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE, WORKSHOP_LOCATION } from "@/lib/data";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("Custom Web / Mobile Application");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `[PROJECT INQUIRY - NAINAVA]\nName: ${name}\nPhone: ${phone}\nScope: ${projectType}\nDetails: ${description || "Please get in touch."}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-100 px-2.5 py-1 rounded">
                Contact & Workshop Access
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-950 mt-3">
                Let us discuss your project directly.
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Whether you need a software application, an automated microcontroller circuit, or rapid 3D printing, our team in Srinagar is ready to help.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I would like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors bg-slate-50/50"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-mono">Fastest Response</span>
                  <span className="text-sm font-semibold text-slate-900">WhatsApp Our Team</span>
                  <p className="text-xs text-slate-600 mt-0.5">Available 7 days a week for inquiries and updates</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-mono">Voice Line</span>
                  <span className="text-sm font-semibold text-slate-900">{COMPANY_PHONE}</span>
                  <p className="text-xs text-slate-600 mt-0.5">Monday to Saturday: 9:30 AM to 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-mono">Location</span>
                  <span className="text-sm font-semibold text-slate-900">{WORKSHOP_LOCATION}</span>
                  <p className="text-xs text-slate-600 mt-0.5">Local order pickup, technical review, and consultation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct project form */}
          <div className="lg:col-span-7 bg-slate-50 p-7 sm:p-9 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-950 mb-1">
              Start an Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6">
              Share a few details below and we will prepare a clear plan and estimate.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Ahmad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 7006XXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Project Classification</label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
                >
                  <option value="Custom Web / Mobile Application">Custom Web / Mobile Application</option>
                  <option value="Retail Inventory & Billing Software">Retail Inventory & Billing Software</option>
                  <option value="ESP32 / Arduino / Hardware Prototype">ESP32 / Arduino / Hardware Prototype</option>
                  <option value="3D Printing & Laser Cutting Service">3D Printing & Laser Cutting Service</option>
                  <option value="Student Project Kit / Mentorship">Student Project Kit / Mentorship</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Brief Description</label>
                <textarea
                  rows={4}
                  placeholder="Outline what you want to achieve or any specific requirements..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-all"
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
