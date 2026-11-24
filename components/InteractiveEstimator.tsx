"use client";

import React, { useState } from "react";
import { Calculator, Printer, Cpu, Globe, MessageSquare, ArrowRight, Check, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

type TabType = "3d-print" | "iot-hardware" | "software";

export default function InteractiveEstimator() {
  const [activeTab, setActiveTab] = useState<TabType>("3d-print");

  // 3D Print State
  const [printWeight, setPrintWeight] = useState<number>(65); // grams
  const [material, setMaterial] = useState<string>("PLA+ (Durable Everyday)");
  const [infill, setInfill] = useState<string>("20% (Standard Strength)");
  const [laserService, setLaserService] = useState<boolean>(false);

  // IoT Hardware State
  const [controller, setController] = useState<string>("ESP32 Wi-Fi & Bluetooth");
  const [sensorCount, setSensorCount] = useState<number>(2);
  const [includeAlerts, setIncludeAlerts] = useState<boolean>(true);
  const [includeEnclosure, setIncludeEnclosure] = useState<boolean>(true);

  // Software State
  const [softwareType, setSoftwareType] = useState<string>("Store Website with WhatsApp Orders");
  const [needsAdminDashboard, setNeedsAdminDashboard] = useState<boolean>(true);
  const [needsInventorySync, setNeedsInventorySync] = useState<boolean>(false);

  // Calculations
  const calculate3D = () => {
    let ratePerGram = 4.5;
    if (material.includes("PETG")) ratePerGram = 5.5;
    if (material.includes("Resin")) ratePerGram = 8.0;

    let base = Math.round(printWeight * ratePerGram + 120); // base machine setup
    if (infill.includes("50%")) base += Math.round(printWeight * 0.8);
    if (infill.includes("100%")) base += Math.round(printWeight * 1.5);
    if (laserService) base += 350; // laser cut addition
    return Math.max(180, base);
  };

  const calculateIoT = () => {
    let base = 950;
    if (controller.includes("Arduino")) base = 750;
    if (controller.includes("Raspberry Pi")) base = 4800;

    base += sensorCount * 320;
    if (includeAlerts) base += 850; // firmware + WhatsApp bot logic
    if (includeEnclosure) base += 350; // custom 3D enclosure
    return base;
  };

  const calculateSoftware = () => {
    let base = 6500;
    if (softwareType.includes("Store Website")) base = 8500;
    if (softwareType.includes("Billing & Inventory")) base = 12500;
    if (softwareType.includes("Custom Mobile App")) base = 18000;

    if (needsAdminDashboard) base += 2500;
    if (needsInventorySync) base += 3000;
    return base;
  };

  // Generate WhatsApp Message
  const getWhatsAppMessage = () => {
    let text = "";
    if (activeTab === "3d-print") {
      text = `Hello Nainava! I used your online estimator for 3D Printing / Laser Cutting:\n- Approx Weight: ${printWeight}g\n- Material: ${material}\n- Infill: ${infill}\n- Laser service included: ${laserService ? "Yes" : "No"}\n- Estimated Price: approx ₹${calculate3D()}.\nCan you confirm this project for me?`;
    } else if (activeTab === "iot-hardware") {
      text = `Hello Nainava! I used your online estimator for an IoT / Hardware project:\n- Controller: ${controller}\n- Number of Sensors: ${sensorCount}\n- WhatsApp/Mobile Alerts: ${includeAlerts ? "Yes" : "No"}\n- 3D Printed Enclosure: ${includeEnclosure ? "Yes" : "No"}\n- Estimated Price: approx ₹${calculateIoT()}.\nI would like to discuss this build.`;
    } else {
      text = `Hello Nainava! I used your online estimator for a Website / Software project:\n- Project Type: ${softwareType}\n- Phone Admin Dashboard: ${needsAdminDashboard ? "Yes" : "No"}\n- Inventory Tracking: ${needsInventorySync ? "Yes" : "No"}\n- Estimated Price: approx ₹${calculateSoftware()}.\nCan we talk about starting this?`;
    }
    return encodeURIComponent(text);
  };

  return (
    <section id="estimator" className="py-20 bg-brand-surface/40 border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-mono mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Project Estimator</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Know the cost before you start. Clear and straightforward.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            No waiting for days just to get a quotation. Select what you need below to see an instant estimate. When satisfied, click to send your exact parameters straight to our workshop on WhatsApp.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="mt-10 flex flex-wrap gap-2 p-1.5 bg-brand-dark rounded-xl border border-brand-border max-w-xl">
          <button
            onClick={() => setActiveTab("3d-print")}
            className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "3d-print"
                ? "bg-brand-surface text-brand-accent border border-brand-accent/40 shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>3D & Laser Cutting</span>
          </button>

          <button
            onClick={() => setActiveTab("iot-hardware")}
            className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "iot-hardware"
                ? "bg-brand-surface text-brand-amber border border-brand-amber/40 shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Hardware & IoT</span>
          </button>

          <button
            onClick={() => setActiveTab("software")}
            className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeTab === "software"
                ? "bg-brand-surface text-brand-emerald border border-brand-emerald/40 shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Websites & Apps</span>
          </button>
        </div>

        {/* Estimator Card Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (8 Cols) */}
          <div className="lg:col-span-7 bg-brand-surface p-6 sm:p-8 rounded-2xl border border-brand-border space-y-6">
            
            {/* 3D PRINT TAB */}
            {activeTab === "3d-print" && (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-200">
                      Approximate Part Weight (or Size)
                    </label>
                    <span className="font-mono text-brand-accent font-bold text-sm bg-brand-dark px-2.5 py-1 rounded border border-brand-border">
                      {printWeight} grams
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="5"
                    value={printWeight}
                    onChange={(e) => setPrintWeight(Number(e.target.value))}
                    className="w-full h-2 bg-brand-dark rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                    <span>10g (small clip/bracket)</span>
                    <span>150g (enclosure)</span>
                    <span>500g (large model)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Material Type
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {["PLA+ (Durable Everyday)", "PETG (Heat & Weather Resistant)", "Resin (Fine Detail)"].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMaterial(m)}
                        className={`p-3 rounded-lg border text-left text-xs font-medium transition-all ${
                          material === m
                            ? "bg-brand-accent/10 border-brand-accent text-white"
                            : "bg-brand-dark/50 border-brand-border text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Strength / Infill Density
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {["20% (Standard)", "50% (Heavy Duty)", "100% (Solid)"].map((inf) => (
                      <button
                        key={inf}
                        type="button"
                        onClick={() => setInfill(inf)}
                        className={`p-2.5 rounded-lg border text-center text-xs font-medium transition-all ${
                          infill === inf
                            ? "bg-brand-accent/10 border-brand-accent text-white"
                            : "bg-brand-dark/50 border-brand-border text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {inf}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-brand-border">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={laserService}
                      onChange={(e) => setLaserService(e.target.checked)}
                      className="w-4 h-4 rounded text-brand-accent bg-brand-dark border-brand-border focus:ring-0"
                    />
                    <span className="text-xs sm:text-sm text-slate-300">
                      Include laser cut acrylic faceplate / baseboard (+₹350)
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* IOT HARDWARE TAB */}
            {activeTab === "iot-hardware" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Main Controller Board
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {["ESP32 Wi-Fi & Bluetooth", "Arduino Uno R3", "Raspberry Pi 4 Mini PC"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setController(c)}
                        className={`p-3 rounded-lg border text-left text-xs font-medium transition-all ${
                          controller === c
                            ? "bg-amber-500/10 border-amber-500 text-white"
                            : "bg-brand-dark/50 border-brand-border text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-200">
                      Number of Sensors or Relays / Switches
                    </label>
                    <span className="font-mono text-brand-amber font-bold text-sm bg-brand-dark px-2.5 py-1 rounded border border-brand-border">
                      {sensorCount} Sensors / Relays
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="6"
                    step="1"
                    value={sensorCount}
                    onChange={(e) => setSensorCount(Number(e.target.value))}
                    className="w-full h-2 bg-brand-dark rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                    <span>1 (e.g. Single Temperature sensor)</span>
                    <span>3 (Multi-sensor monitoring)</span>
                    <span>6 (Full system automation)</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-brand-border">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeAlerts}
                      onChange={(e) => setIncludeAlerts(e.target.checked)}
                      className="w-4 h-4 rounded text-brand-amber bg-brand-dark border-brand-border focus:ring-0"
                    />
                    <span className="text-xs sm:text-sm text-slate-300">
                      Connect to Phone / WhatsApp for instant alerts (+₹850)
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeEnclosure}
                      onChange={(e) => setIncludeEnclosure(e.target.checked)}
                      className="w-4 h-4 rounded text-brand-amber bg-brand-dark border-brand-border focus:ring-0"
                    />
                    <span className="text-xs sm:text-sm text-slate-300">
                      Custom 3D printed protective casing included (+₹350)
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* SOFTWARE TAB */}
            {activeTab === "software" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    What Kind of Digital Solution Do You Need?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      "Business Showcase Website",
                      "Store Website with WhatsApp Orders",
                      "Retail Billing & Inventory System",
                      "Custom Mobile App for Android"
                    ].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSoftwareType(st)}
                        className={`p-3 rounded-lg border text-left text-xs font-medium transition-all ${
                          softwareType === st
                            ? "bg-emerald-500/10 border-emerald-500 text-white"
                            : "bg-brand-dark/50 border-brand-border text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-brand-border">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needsAdminDashboard}
                      onChange={(e) => setNeedsAdminDashboard(e.target.checked)}
                      className="w-4 h-4 rounded text-emerald-500 bg-brand-dark border-brand-border focus:ring-0"
                    />
                    <span className="text-xs sm:text-sm text-slate-300">
                      Easy Phone Admin Dashboard (add products/edit text from phone) (+₹2,500)
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needsInventorySync}
                      onChange={(e) => setNeedsInventorySync(e.target.checked)}
                      className="w-4 h-4 rounded text-emerald-500 bg-brand-dark border-brand-border focus:ring-0"
                    />
                    <span className="text-xs sm:text-sm text-slate-300">
                      Stock alert warnings and invoice PDF generator (+₹3,000)
                    </span>
                  </label>
                </div>
              </div>
            )}

          </div>

          {/* Price & Summary Breakdown (5 Cols) */}
          <div className="lg:col-span-5 bg-brand-dark p-6 sm:p-8 rounded-2xl border border-brand-border relative">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Estimated Project Cost</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <Sparkles className="w-3 h-3" />
                No Hidden Fees
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-extrabold font-mono text-white tracking-tight">
                ₹{activeTab === "3d-print" && calculate3D().toLocaleString("en-IN")}
                {activeTab === "iot-hardware" && calculateIoT().toLocaleString("en-IN")}
                {activeTab === "software" && calculateSoftware().toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-slate-400 font-mono">approx</span>
            </div>

            <p className="text-xs text-slate-400 mt-2">
              * Final amount depends on exact drawing complexity or sensor specifications.
            </p>

            {/* Turnaround Time Badge */}
            <div className="mt-6 p-3.5 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-between text-xs">
              <span className="text-slate-300">Estimated Delivery:</span>
              <span className="font-mono font-semibold text-brand-accent">
                {activeTab === "3d-print" && "24 - 48 Hours"}
                {activeTab === "iot-hardware" && "3 - 6 Days"}
                {activeTab === "software" && "5 - 10 Days"}
              </span>
            </div>

            {/* Checklist of what's included */}
            <div className="mt-6 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Local inspection & testing before handover</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pickup in Srinagar or direct courier delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct phone assistance if you have questions</span>
              </div>
            </div>

            {/* WhatsApp CTA Action */}
            <div className="mt-8">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send this Estimate to WhatsApp</span>
              </a>
              <p className="text-[11px] text-center text-slate-500 mt-2">
                Opens directly in WhatsApp with your chosen options filled in.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
