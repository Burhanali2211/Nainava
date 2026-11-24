"use client";

import React, { useState } from "react";
import { PRODUCTS, ProductItem, WHATSAPP_NUMBER } from "@/lib/data";
import { ShoppingBag, Check, MessageSquare, Tag, Cpu, ShieldCheck } from "lucide-react";

export default function StoreSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Development Boards", "Sensors & Modules", "3D Printed Parts", "Project Kits"];

  const filteredProducts = selectedCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <section id="store" className="py-20 bg-brand-surface/40 border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-brand-amber text-xs font-mono mb-4">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Hardware & Electronics Store</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Genuine boards, sensors, and custom parts in stock.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              No waiting weeks for online deliveries from distant warehouses. Pick up directly in Srinagar or receive fast courier delivery anywhere in India.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-surface text-brand-amber border border-brand-amber/40"
                    : "bg-brand-dark text-slate-400 hover:text-white border border-brand-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => {
            const whatsappOrderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello Nainava, I would like to order: ${product.name} (Price: ₹${product.price}). Is it currently available for pickup or delivery?`
            )}`;

            return (
              <div
                key={product.id}
                className="bg-brand-surface rounded-xl border border-brand-border p-6 flex flex-col justify-between hover:border-slate-600 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-brand-dark text-slate-400 border border-brand-border">
                      {product.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      In Stock
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {/* Spec bullets */}
                  <div className="space-y-1 pt-3 border-t border-brand-border/60 mb-6">
                    {product.specifications.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-400">
                        <Check className="w-3 h-3 text-brand-accent shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price and Order Button */}
                <div className="pt-4 border-t border-brand-border flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Price</span>
                    <span className="text-xl font-bold font-mono text-white">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all shadow"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Store Trust Notice */}
        <div className="mt-10 p-4 rounded-xl bg-brand-dark border border-brand-border flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-accent" />
            <span>All microcontrollers and sensor modules are tested before dispatch.</span>
          </div>
          <div className="font-mono text-slate-300">
            Need bulk components for your lab or college? Contact us for institutional discounts.
          </div>
        </div>

      </div>
    </section>
  );
}
