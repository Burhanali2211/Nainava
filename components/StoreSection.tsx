"use client";

import React, { useState } from "react";
import { PRODUCTS, ProductItem, WHATSAPP_NUMBER } from "@/lib/data";
import { ShoppingBag, Check, MessageSquare, ShieldCheck, ArrowRight } from "lucide-react";

export default function StoreSection() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Development Boards", "Sensors & Modules", "3D Printed Parts", "Project Kits"];

  const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="store" className="py-16 bg-[#0B0C0E] border-b border-[#262A33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#262A33]">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#FF5C00] uppercase font-bold block mb-2">
              [ INVENTORY 03 // TESTED HARDWARE COMPONENTS ]
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F4F4F0] font-sans tracking-tight">
              Microcontrollers, sensors and project kits in stock in Srinagar.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#121417] border border-[#262A33] rounded-sm font-mono text-xs">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-3 py-1.5 rounded-sm transition-all ${
                  filter === c ? "bg-[#FF5C00] text-black font-bold" : "text-[#8E95A5] hover:text-white"
                }`}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => {
            const orderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello Nainava, I want to buy: ${product.name} (₹${product.price}). Please provide pickup or courier details.`
            )}`;

            return (
              <div
                key={product.id}
                className="bg-[#121417] border border-[#262A33] p-5 rounded-sm flex flex-col justify-between font-mono text-xs"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#262A33] text-[10px] text-[#8E95A5]">
                    <span>PART #{product.id.toUpperCase()}</span>
                    <span className="text-emerald-400 font-bold">IN_STOCK // SRINAGAR</span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1.5 font-sans">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#8E95A5] leading-relaxed mb-4 font-sans">
                    {product.description}
                  </p>

                  <div className="p-3 bg-[#0B0C0E] border border-[#1F232B] rounded-sm space-y-1 mb-6 text-[11px] text-[#8E95A5]">
                    <span className="text-[10px] text-white font-bold block mb-1">SPECIFICATIONS:</span>
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-[#FF5C00] shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#262A33] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#8E95A5] block">PRICE</span>
                    <span className="text-xl font-black text-white font-mono">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF5C00] hover:bg-[#ff6e1a] text-black font-bold rounded-sm transition-all btn-tactile text-xs font-mono"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>BUY VIA WHATSAPP</span>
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
