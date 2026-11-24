"use client";

import React, { useState } from "react";
import { PRODUCTS, WHATSAPP_NUMBER } from "@/lib/data";
import { Check, MessageSquare } from "lucide-react";

export default function StoreSection() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Development Boards", "Sensors & Modules", "3D Printed Parts", "Project Kits"];

  const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="store" className="py-20 sm:py-28 bg-[#FAFAF9] border-b border-[#E7E5E4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block mb-2">
              PROTOTYPING INVENTORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
              Microcontrollers, sensor modules & kits in stock in Srinagar.
            </h2>
            <p className="mt-2 text-sm text-[#78716C]">
              Bench-tested hardware components ready for local pickup or expedited courier delivery.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filter === c
                    ? "bg-[#1C1917] text-white"
                    : "bg-white text-[#57534E] hover:text-[#1C1917] border border-[#E7E5E4]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => {
            const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello Nainava, I want to purchase: ${item.name} (INR ${item.price}). Please provide delivery/pickup details.`
            )}`;

            return (
              <div
                key={item.id}
                className="bg-white p-6 sm:p-7 rounded-2xl border border-[#E7E5E4] shadow-duna-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#78716C] mb-3 font-mono">
                    <span>{item.category}</span>
                    <span className="text-emerald-700 font-medium">In Stock</span>
                  </div>

                  <h3 className="text-base font-semibold text-[#1C1917] mb-1.5 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#78716C] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-[#F5F5F4] mb-6">
                    {item.specifications.map((sp, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#57534E]">
                        <Check className="w-3.5 h-3.5 text-[#A8A29E] shrink-0" />
                        <span>{sp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F5F5F4] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#A8A29E] uppercase font-mono block">Price</span>
                    <span className="text-lg font-bold font-mono text-[#1C1917]">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <a
                    href={orderLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#1C1917] bg-[#F5F5F4] hover:bg-[#E7E5E4] rounded-full transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Order via WhatsApp</span>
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
