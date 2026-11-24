"use client";

import React from "react";
import { 
  Globe, 
  Smartphone, 
  Layers, 
  Receipt, 
  Database, 
  BellRing, 
  CheckCircle2, 
  ArrowUpRight,
  MessageSquare
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

const SOFTWARE_SOLUTIONS = [
  {
    icon: Globe,
    title: "Websites & Online Catalogs",
    tagline: "Fast, modern web presence for businesses and brands",
    description: "Mobile-optimized websites designed to showcase your products, services, or regional craft with zero loading delays.",
    features: [
      "Custom responsive design (smartphones, tablets, laptops)",
      "Instant WhatsApp inquiry and order buttons",
      "Fast page loads on 4G and broadband connections",
      "Search engine optimization (SEO) for local discovery"
    ],
    timeline: "5 to 10 days"
  },
  {
    icon: Receipt,
    title: "Billing & Retail Inventory Systems",
    tagline: "Software tailored to how your shop or warehouse operates",
    description: "Replace paperwork and complex generic software with a straightforward billing and stock tracking system.",
    features: [
      "Barcode scanning and instant thermal receipt printing",
      "Real-time stock alerts when items run low",
      "Daily and monthly sales summaries on your phone",
      "Offline operation during connectivity interruptions"
    ],
    timeline: "7 to 14 days"
  },
  {
    icon: Smartphone,
    title: "Custom Mobile & Admin Dashboards",
    tagline: "Manage your business operations from your smartphone",
    description: "Secure, simple web applications and Android APKs that let you update products, track orders, and view records on the go.",
    features: [
      "Intuitive interfaces with zero technical jargon",
      "Role-based staff logins with restricted permissions",
      "Automatic PDF generation for invoices and quotes",
      "Full data export to Excel or Google Sheets"
    ],
    timeline: "10 to 18 days"
  },
  {
    icon: BellRing,
    title: "WhatsApp & SMS Automation Bots",
    tagline: "Automate customer order updates and confirmations",
    description: "Connect your website or inventory system directly to WhatsApp to send automatic receipts and shipping confirmations.",
    features: [
      "Instant order receipt sent to customer WhatsApp",
      "Automated stock restock alerts to store owner",
      "Two-way customer inquiry routing",
      "Reliable webhook integration with cloud databases"
    ],
    timeline: "3 to 6 days"
  }
];

export default function SoftwareSection() {
  return (
    <section id="software" className="py-20 sm:py-28 bg-slate-50/60 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded">
            Software & Digital Engineering
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-950 mt-3">
            Applications built for clarity, speed, and real business workflows.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            We write clean, reliable code without unnecessary complexity. Every system is built so you and your team can manage it effortlessly from day one.
          </p>
        </div>

        {/* Software Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOFTWARE_SOLUTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white p-7 sm:p-8 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-slate-800" />
                    </div>
                    <span className="text-xs font-mono text-slate-500 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                      {item.timeline}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-950 mb-1">
                    {item.title}
                  </h3>
                  <span className="text-xs text-sky-700 font-medium block mb-3">
                    {item.tagline}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="space-y-2.5 mb-8 pt-4 border-t border-slate-100">
                    {item.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Nainava, I want to discuss developing: ${item.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-sky-700 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Inquire on WhatsApp</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
