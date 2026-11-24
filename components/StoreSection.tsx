"use client";

import React, { useState } from "react";
import { PRODUCTS, WHATSAPP_NUMBER } from "@/lib/data";
import { ShoppingBag, Check, MessageSquare, ArrowUpRight } from "lucide-react";

export default function StoreSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Development Boards", "Sensors & Modules", "3D Printed Parts", "Project Kits"];

  const filtered = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="store" className="py-20 sm:py-28 bg-slate-50/60 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-200/70 px-2.5 py-1 rounded">
              Hardware & Component Store
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-950 mt-3">
              Components and kits ready for local pickup or courier.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Bench-tested modules and starter packs stocked directly in Srinagar.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => {
            const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello Nainava, I want to purchase: ${item.name} (INR ${item.price}). Please provide payment and delivery details.`
            )}`;

            return (
              <div
                key={item.id}
                className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-mono">{item.category}</span>
                    <span className="text-emerald-700 font-medium">In Stock</span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 mb-1.5 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-100 mb-6">
                    {item.specifications.map((sp, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{sp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Price</span>
                    <span className="text-lg font-bold font-mono text-slate-900">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <a
                    href={orderLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-all"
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
