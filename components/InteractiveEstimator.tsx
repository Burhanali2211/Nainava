"use client";

import React, { useState } from "react";
import { Calculator, Printer, Cpu, Code2, MessageSquare, Plus, Minus, Check, Layers } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

type TabMode = "3d" | "iot" | "software";

export default function InteractiveEstimator() {
  const [tab, setTab] = useState<TabMode>("3d");

  // 3D Printing State
  const [weight, setWeight] = useState<number>(75);
  const [material, setMaterial] = useState<"PLA+" | "PETG" | "RESIN">("PLA+");
  const [infill, setInfill] = useState<number>(20);
  const [layerHeight, setLayerHeight] = useState<"0.28mm (Draft)" | "0.20mm (Standard)" | "0.12mm (Fine)">("0.20mm (Standard)");
  const [laserCutAddon, setLaserCutAddon] = useState<boolean>(false);

  // IoT Hardware State
  const [board, setBoard] = useState<"ESP32-S3" | "Arduino Uno" | "Raspberry Pi 4">("ESP32-S3");
  const [sensorCount, setSensorCount] = useState<number>(2);
  const [whatsappAlerts, setWhatsappAlerts] = useState<boolean>(true);
  const [customEnclosure, setCustomEnclosure] = useState<boolean>(true);

  // Software State
  const [softType, setSoftType] = useState<"Showcase Website" | "WhatsApp Store" | "Retail Billing" | "Custom Mobile App">("WhatsApp Store");
  const [phoneAdmin, setPhoneAdmin] = useState<boolean>(true);
  const [inventoryAlerts, setInventoryAlerts] = useState<boolean>(false);

  // Precision Calculations
  const calculate3D = () => {
    let rate = 4.5;
    if (material === "PETG") rate = 5.8;
    if (material === "RESIN") rate = 8.5;

    let base = Math.round(weight * rate);
    if (infill === 50) base += Math.round(weight * 0.9);
    if (infill === 100) base += Math.round(weight * 1.8);
    if (layerHeight.includes("0.12mm")) base += 120; // extended machine time
    if (laserCutAddon) base += 350;
    return Math.max(200, base + 90); // include base setup & bed prep
  };

  const calculateIoT = () => {
    let base = 850;
    if (board === "Arduino Uno") base = 650;
    if (board === "Raspberry Pi 4") base = 5200;

    base += sensorCount * 320;
    if (whatsappAlerts) base += 850;
    if (customEnclosure) base += 400;
    return base;
  };

  const calculateSoftware = () => {
    let base = 7000;
    if (softType === "WhatsApp Store") base = 9500;
    if (softType === "Retail Billing") base = 13500;
    if (softType === "Custom Mobile App") base = 19000;

    if (phoneAdmin) base += 2500;
    if (inventoryAlerts) base += 3000;
    return base;
  };

  const getExportMessage = () => {
    let text = "";
    if (tab === "3d") {
      text = `[NAINAVA WORKSHOP ESTIMATE - 3D FABRICATION]\n- Material: ${material}\n- Estimated Weight: ${weight}g\n- Infill: ${infill}%\n- Layer Resolution: ${layerHeight}\n- Laser Cut Faceplate: ${laserCutAddon ? "YES" : "NO"}\n- Calculated Price: ₹${calculate3D()}.\nPlease confirm turnaround time.`;
    } else if (tab === "iot") {
      text = `[NAINAVA WORKSHOP ESTIMATE - HARDWARE / IOT]\n- Microcontroller: ${board}\n- Sensor Channels: ${sensorCount}\n- WhatsApp Alerts: ${whatsappAlerts ? "YES" : "NO"}\n- Custom Enclosure: ${customEnclosure ? "YES" : "NO"}\n- Calculated Price: ₹${calculateIoT()}.\nI would like to start this build.`;
    } else {
      text = `[NAINAVA WORKSHOP ESTIMATE - SOFTWARE]\n- Architecture: ${softType}\n- Phone Admin Dashboard: ${phoneAdmin ? "YES" : "NO"}\n- Inventory Warnings: ${inventoryAlerts ? "YES" : "NO"}\n- Calculated Price: ₹${calculateSoftware()}.\nLet's discuss requirements.`;
    }
    return encodeURIComponent(text);
  };

  return (
    <section id="estimator" className="py-16 bg-[#0B0C0E] border-b border-[#262A33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#262A33]">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#FF5C00] uppercase font-bold block mb-2">
              [ TOOL 02 // INSTANT PROJECT SLICER & ESTIMATOR ]
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F4F4F0] font-sans tracking-tight">
              Real engineering estimates. No hidden margins.
            </h2>
          </div>

          {/* Mode Selector Tabs */}
          <div className="flex items-center p-1 bg-[#121417] border border-[#262A33] rounded-sm font-mono text-xs">
            <button
              onClick={() => setTab("3d")}
              className={`px-4 py-2 rounded-sm transition-all ${
                tab === "3d" ? "bg-[#FF5C00] text-black font-bold" : "text-[#8E95A5] hover:text-white"
              }`}
            >
              3D_FABRICATION
            </button>
            <button
              onClick={() => setTab("iot")}
              className={`px-4 py-2 rounded-sm transition-all ${
                tab === "iot" ? "bg-[#FF5C00] text-black font-bold" : "text-[#8E95A5] hover:text-white"
              }`}
            >
              EMBEDDED_IOT
            </button>
            <button
              onClick={() => setTab("software")}
              className={`px-4 py-2 rounded-sm transition-all ${
                tab === "software" ? "bg-[#FF5C00] text-black font-bold" : "text-[#8E95A5] hover:text-white"
              }`}
            >
              WEB_SOFTWARE
            </button>
          </div>
        </div>

        {/* Machine Configurator Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Machine Controls (7 Cols) */}
          <div className="lg:col-span-7 bg-[#121417] border border-[#262A33] p-6 rounded-sm space-y-6">
            
            {/* 3D FABRICATION CONTROLS */}
            {tab === "3d" && (
              <div className="space-y-6 font-mono text-xs">
                
                {/* Weight Stepper */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#F4F4F0] font-bold">FILAMENT WEIGHT (ESTIMATED GRAMS)</span>
                    <span className="text-[#FF5C00] font-bold text-sm bg-[#1A1D23] px-2 py-0.5 border border-[#262A33]">
                      {weight} g
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setWeight(Math.max(10, weight - 10))}
                      className="w-10 h-10 bg-[#1A1D23] hover:bg-[#262A33] text-white flex items-center justify-center border border-[#363B47] rounded-sm btn-tactile"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="range"
                      min="10"
                      max="600"
                      step="5"
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="flex-1 h-2 bg-[#1A1D23] rounded appearance-none cursor-pointer accent-[#FF5C00]"
                    />
                    <button
                      onClick={() => setWeight(Math.min(800, weight + 10))}
                      className="w-10 h-10 bg-[#1A1D23] hover:bg-[#262A33] text-white flex items-center justify-center border border-[#363B47] rounded-sm btn-tactile"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#8E95A5] mt-1">
                    <span>10g: Small bracket/gear</span>
                    <span>120g: Full circuit enclosure</span>
                    <span>500g: Large mechanical frame</span>
                  </div>
                </div>

                {/* Material Selection */}
                <div>
                  <span className="text-[#F4F4F0] font-bold block mb-2">ENGINEERING MATERIAL</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: "PLA+", label: "PLA+ Rigid", desc: "Impact 12kJ/m² · Everyday parts" },
                      { id: "PETG", label: "PETG High-Temp", desc: "Heat 75°C · Outdoor & UV proof" },
                      { id: "RESIN", label: "Optical Resin", desc: "50-Micron · Ultra smooth finish" }
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMaterial(m.id as any)}
                        className={`p-3 text-left border rounded-sm transition-all ${
                          material === m.id
                            ? "bg-[#1A1D23] border-[#FF5C00] text-white"
                            : "bg-[#0B0C0E] border-[#262A33] text-[#8E95A5] hover:text-white"
                        }`}
                      >
                        <span className="font-bold block text-white text-xs">{m.label}</span>
                        <span className="text-[10px] text-[#8E95A5] block mt-1">{m.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Infill Density & Layer Resolution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[#F4F4F0] font-bold block mb-2">INFILL DENSITY</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[20, 50, 100].map((inf) => (
                        <button
                          key={inf}
                          onClick={() => setInfill(inf)}
                          className={`py-2 text-center border rounded-sm ${
                            infill === inf
                              ? "bg-[#FF5C00] text-black font-bold border-[#FF5C00]"
                              : "bg-[#1A1D23] border-[#262A33] text-[#8E95A5]"
                          }`}
                        >
                          {inf}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[#F4F4F0] font-bold block mb-2">LAYER RESOLUTION</span>
                    <select
                      value={layerHeight}
                      onChange={(e) => setLayerHeight(e.target.value as any)}
                      className="w-full py-2 px-2 bg-[#1A1D23] border border-[#262A33] text-white rounded-sm focus:outline-none"
                    >
                      <option value="0.28mm (Draft)">0.28mm (Rapid Draft)</option>
                      <option value="0.20mm (Standard)">0.20mm (Standard Production)</option>
                      <option value="0.12mm (Fine)">0.12mm (Ultra High Precision)</option>
                    </select>
                  </div>
                </div>

                {/* Laser cutting add-on */}
                <div className="pt-3 border-t border-[#262A33]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={laserCutAddon}
                      onChange={(e) => setLaserCutAddon(e.target.checked)}
                      className="w-4 h-4 bg-[#1A1D23] border-[#363B47] text-[#FF5C00] rounded-sm focus:ring-0"
                    />
                    <span className="text-[#F4F4F0]">
                      Add laser-cut transparent acrylic faceplate or base (+₹350)
                    </span>
                  </label>
                </div>

              </div>
            )}

            {/* IOT CONTROLS */}
            {tab === "iot" && (
              <div className="space-y-6 font-mono text-xs">
                <div>
                  <span className="text-[#F4F4F0] font-bold block mb-2">MAIN MICROCONTROLLER BOARD</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: "ESP32-S3", label: "ESP32-S3 Dual Core", desc: "Wi-Fi + BLE 5.0 · 240MHz" },
                      { id: "Arduino Uno", label: "Arduino Uno R3", desc: "ATmega328P · 5V Standard" },
                      { id: "Raspberry Pi 4", label: "Raspberry Pi 4 Mini PC", desc: "Quad ARM · Linux OS" }
                    ].map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBoard(b.id as any)}
                        className={`p-3 text-left border rounded-sm transition-all ${
                          board === b.id
                            ? "bg-[#1A1D23] border-[#FF5C00] text-white"
                            : "bg-[#0B0C0E] border-[#262A33] text-[#8E95A5] hover:text-white"
                        }`}
                      >
                        <span className="font-bold block text-white text-xs">{b.label}</span>
                        <span className="text-[10px] text-[#8E95A5] block mt-1">{b.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#F4F4F0] font-bold">SENSOR & RELAY CHANNELS</span>
                    <span className="text-[#FF5C00] font-bold text-sm bg-[#1A1D23] px-2 py-0.5 border border-[#262A33]">
                      {sensorCount} Channels
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSensorCount(Math.max(1, sensorCount - 1))}
                      className="w-10 h-10 bg-[#1A1D23] hover:bg-[#262A33] text-white flex items-center justify-center border border-[#363B47] rounded-sm btn-tactile"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="range"
                      min="1"
                      max="6"
                      step="1"
                      value={sensorCount}
                      onChange={(e) => setSensorCount(Number(e.target.value))}
                      className="flex-1 h-2 bg-[#1A1D23] rounded appearance-none cursor-pointer accent-[#FF5C00]"
                    />
                    <button
                      onClick={() => setSensorCount(Math.min(8, sensorCount + 1))}
                      className="w-10 h-10 bg-[#1A1D23] hover:bg-[#262A33] text-white flex items-center justify-center border border-[#363B47] rounded-sm btn-tactile"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#262A33]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whatsappAlerts}
                      onChange={(e) => setWhatsappAlerts(e.target.checked)}
                      className="w-4 h-4 bg-[#1A1D23] border-[#363B47] text-[#FF5C00] rounded-sm focus:ring-0"
                    />
                    <span className="text-[#F4F4F0]">
                      Direct WhatsApp alert trigger webhook (+₹850)
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={customEnclosure}
                      onChange={(e) => setCustomEnclosure(e.target.checked)}
                      className="w-4 h-4 bg-[#1A1D23] border-[#363B47] text-[#FF5C00] rounded-sm focus:ring-0"
                    />
                    <span className="text-[#F4F4F0]">
                      Custom 3D printed protective casing included (+₹400)
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* SOFTWARE CONTROLS */}
            {tab === "software" && (
              <div className="space-y-6 font-mono text-xs">
                <div>
                  <span className="text-[#F4F4F0] font-bold block mb-2">APPLICATION ARCHITECTURE</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { id: "Showcase Website", desc: "Fast business site with contact integration" },
                      { id: "WhatsApp Store", desc: "Product catalog with instant WhatsApp order funnel" },
                      { id: "Retail Billing", desc: "Barcode/inventory tracking and invoice generator" },
                      { id: "Custom Mobile App", desc: "Android APK with local offline database sync" }
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSoftType(s.id as any)}
                        className={`p-3 text-left border rounded-sm transition-all ${
                          softType === s.id
                            ? "bg-[#1A1D23] border-[#FF5C00] text-white"
                            : "bg-[#0B0C0E] border-[#262A33] text-[#8E95A5] hover:text-white"
                        }`}
                      >
                        <span className="font-bold block text-white text-xs">{s.id}</span>
                        <span className="text-[10px] text-[#8E95A5] block mt-1">{s.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#262A33]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={phoneAdmin}
                      onChange={(e) => setPhoneAdmin(e.target.checked)}
                      className="w-4 h-4 bg-[#1A1D23] border-[#363B47] text-[#FF5C00] rounded-sm focus:ring-0"
                    />
                    <span className="text-[#F4F4F0]">
                      Phone Admin Portal (Update prices & items from smartphone) (+₹2,500)
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inventoryAlerts}
                      onChange={(e) => setInventoryAlerts(e.target.checked)}
                      className="w-4 h-4 bg-[#1A1D23] border-[#363B47] text-[#FF5C00] rounded-sm focus:ring-0"
                    />
                    <span className="text-[#F4F4F0]">
                      Automated low-stock WhatsApp warnings (+₹3,000)
                    </span>
                  </label>
                </div>
              </div>
            )}

          </div>

          {/* Machine Price & Output Panel (5 Cols) */}
          <div className="lg:col-span-5 bg-[#121417] border border-[#262A33] p-6 rounded-sm font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#262A33] text-[#8E95A5]">
              <span>ESTIMATED BOM // TOTAL</span>
              <span className="text-emerald-400">CALCULATED</span>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                ₹{tab === "3d" && calculate3D().toLocaleString("en-IN")}
                {tab === "iot" && calculateIoT().toLocaleString("en-IN")}
                {tab === "software" && calculateSoftware().toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-[#8E95A5] font-mono">NET INR</span>
            </div>

            <div className="mt-4 p-3 bg-[#0B0C0E] border border-[#262A33] rounded-sm space-y-1.5 text-[11px] text-[#8E95A5]">
              <div className="flex justify-between">
                <span>WORKSHOP LEAD TIME:</span>
                <span className="text-white font-bold">
                  {tab === "3d" && "24 - 48 HOURS"}
                  {tab === "iot" && "3 - 5 DAYS"}
                  {tab === "software" && "5 - 10 DAYS"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>HANDOVER METHOD:</span>
                <span className="text-white">PICKUP IN SRINAGAR / COURIER</span>
              </div>
              <div className="flex justify-between">
                <span>INSPECTION:</span>
                <span className="text-emerald-400">BENCH TESTED BEFORE DISPATCH</span>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <div className="mt-6">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${getExportMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-[#FF5C00] hover:bg-[#ff6e1a] text-black font-bold rounded-sm transition-all btn-tactile text-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>CONFIRM THIS SPECIFICATION ON WHATSAPP</span>
              </a>
              <span className="block text-center text-[10px] text-[#8E95A5] mt-2">
                Sends the exact breakdown to our engineers in Srinagar.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
