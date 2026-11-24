"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, MapPin, Mail, Send, CheckCircle2 } from "lucide-react";
import { WHATSAPP_NUMBER, COMPANY_PHONE, WORKSHOP_LOCATION } from "@/lib/data";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("3D Printing / Laser Cutting");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Nainava! My name is ${name} (${phone}).\nI am inquiring about: ${service}.\nDetails: ${details || "Please contact me to discuss."}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Direct Details (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-mono mb-4">
                <span>Direct Access</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Talk directly to the engineers building your project.
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                We are based right here in Srinagar. You don't have to navigate call centers or robot chatbots. Reach out to us directly.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nainava team, I would like to visit or discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl bg-brand-surface border border-brand-border hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-mono">Instant Chat (Fastest Response)</span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-300">WhatsApp Our Workshop</span>
                  <p className="text-xs text-slate-400 mt-0.5">Available 7 days a week for project discussions</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-brand-surface border border-brand-border">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 text-brand-accent flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-mono">Direct Phone Call</span>
                  <span className="text-sm font-bold text-white">{COMPANY_PHONE}</span>
                  <p className="text-xs text-slate-400 mt-0.5">Mon - Sat: 9:30 AM to 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-brand-surface border border-brand-border">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-brand-amber flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-mono">Workshop Location</span>
                  <span className="text-sm font-bold text-white">{WORKSHOP_LOCATION}</span>
                  <p className="text-xs text-slate-400 mt-0.5">Local order pickup & parts inspection available</p>
                </div>
              </div>
            </div>

          </div>

          {/* Quick RFQ Form (7 Cols) */}
          <div className="lg:col-span-7 bg-brand-surface p-6 sm:p-8 rounded-2xl border border-brand-border">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              Send a Direct Project Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6">
              Fill in what you need below. Clicking submit will transfer your message directly into WhatsApp so you get a response in minutes.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Ahmad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-brand-dark border border-brand-border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-accent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-brand-dark border border-brand-border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">What Do You Need?</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-brand-dark border border-brand-border text-sm text-white focus:outline-none focus:border-brand-accent"
                >
                  <option value="3D Printing / Rapid Prototype">3D Printing / Rapid Prototype</option>
                  <option value="Precision Laser Cutting / Acrylic">Precision Laser Cutting / Acrylic</option>
                  <option value="Arduino / ESP32 / IoT Controller">Arduino / ESP32 / IoT Controller</option>
                  <option value="Website or Shop Billing Software">Website or Shop Billing Software</option>
                  <option value="Final-Year College Engineering Project">Final-Year College Engineering Project</option>
                  <option value="Purchasing Hardware Components / Kits">Purchasing Hardware Components / Kits</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Brief Description of the Project or Idea</label>
                <textarea
                  rows={4}
                  placeholder="Explain what you want to achieve in plain words..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-brand-dark border border-brand-border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-accent"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-accent hover:bg-cyan-300 text-slate-950 font-bold text-sm transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit & Open in WhatsApp</span>
              </button>

              {submitted && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Connecting to WhatsApp... If it did not open, reach us directly at {COMPANY_PHONE}</span>
                </div>
              )}
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
