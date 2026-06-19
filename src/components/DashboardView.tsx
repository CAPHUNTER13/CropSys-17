/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  MapPin,
  Flame,
  Droplets,
  AlertOctagon,
  TrendingUp,
  Sliders,
  Sun,
  ShieldAlert,
  ChevronRight,
  Info,
  Layers,
  Search,
  CheckCircle,
  HelpCircle,
  Users
} from "lucide-react";
import { Alert, Plot } from "../types";

interface DashboardViewProps {
  plots: Plot[];
  activeAlerts: Alert[];
  onAcknowledgeAlert: (id: string) => void;
  onSelectPlot: (plot: Plot) => void;
  temp: number;
  onTempChange: (val: number) => void;
  moisture: number;
  onMoistureChange: (val: number) => void;
}

export default function DashboardView({
  plots,
  activeAlerts,
  onAcknowledgeAlert,
  onSelectPlot,
  temp,
  onTempChange,
  moisture,
  onMoistureChange,
}: DashboardViewProps) {
  const [selectedPlotId, setSelectedPlotId] = useState<string>("plot-1");
  const [mapOverlay, setMapOverlay] = useState<"health" | "irrigation" | "satellite">("health");
  const [nitrogenInput, setNitrogenInput] = useState<number>(85);
  const [phosphorusInput, setPhosphorusInput] = useState<number>(75);

  const activePlot = plots.find((p) => p.id === selectedPlotId) || plots[0];

  // Calculated soil nutrient score based on sliders
  const nutrientIdx = Math.round((nitrogenInput + phosphorusInput) / 2);

  // Status badge helpers
  const getHealthBadgeClass = (status: "Healthy" | "Warning" | "Critical") => {
    switch (status) {
      case "Healthy":
        return "bg-brand-tertiary/10 text-brand-tertiary border-brand-tertiary/20";
      case "Warning":
        return "bg-brand-secondary-container text-brand-on-secondary-container border-brand-secondary/20";
      case "Critical":
        return "bg-brand-error-container text-brand-on-error-container border-brand-error/20";
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="dashboard-view">
      {/* Dynamic Map and Vital Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Plot Overview */}
        <section className="lg:col-span-8 bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm overflow-hidden min-h-[460px] relative flex flex-col group p-6 justify-between">
          {/* Top Control Overlay */}
          <div className="relative z-10 flex flex-wrap gap-2 items-center justify-between pointer-events-auto">
            <div className="bg-indigo-950/60 backdrop-blur px-4 py-2 rounded-full border border-brand-primary/30 shadow-lg flex items-center gap-2">
              <span className="w-3 h-3 bg-brand-primary rounded-full animate-ping"></span>
              <span className="text-xs font-bold text-brand-on-primary-container">Live GPS Tracking</span>
            </div>

            {/* Overlay Mode Selector */}
            <div className="bg-slate-950/60 backdrop-blur-md p-1 rounded-full border border-brand-outline-variant/25 flex gap-1">
              {(["health", "irrigation", "satellite"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setMapOverlay(mode)}
                  className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider transition-colors cursor-pointer outline-none ${
                    mapOverlay === mode
                      ? "bg-brand-primary text-white"
                      : "text-brand-on-surface-variant hover:bg-brand-container"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Map Image Base */}
          <div className="absolute inset-0 z-0">
            {mapOverlay === "satellite" ? (
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWCRrWXGcUzgcbJAqwjlr1xfDLVBsjldbFVpiWTNeEx-Hi0qLbxqpuz76ZagHOLzkt3mfqR5HfADt8MpHHpAgd6LHnpxZOkRfyjUsjvJmpGbD5nTnnHn2gJjLpDtEj1wG4TAtW47IbFSkKm_SQ7Fhf9O5o2gD5J3C7xJ6_HtUvHcAtmpZG73vDRwHCFI9-40lxtwH81ZuMSmdxH_o_YwZnRqUobuP7oE7msxnYBlaKgGXNyjC1QSflhSjfHbxSPhX8097_80iHJhmK"
                alt="Satellite View"
                className="w-full h-full object-cover brightness-[0.9] contrast-[1.05]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaTD5GxF_CIlcsFaapI4a43kTYPaXA3jD-a0VlA8HovN4r9eCpfOFUULcUxO5XWCDELyOjqA4-ZYCUxgZwsQCVq9wYpEaEC731gvHYVMCQP5YvM7fjAkVkqaVQkUVlSkQXT4n375dYpA8zDUlTbCxTdhbuAq-GtlaAWIInf_9MwPMaunEKZ6hCXyyeB90N9x3nR9SzAYFII3tDoPQ32367HM2CAYNceYU9wAKWGPFIcG3zRY9_mYSckyj0N6g_ZqCqwS872lPspLSn"
                alt="Orchard Grid Overlay Map"
                className="w-full h-full object-cover brightness-[0.98] contrast-100"
                referrerPolicy="no-referrer"
              />
            )}

            {/* Semi-transparent grid masks based on overlay status */}
            {mapOverlay === "health" && (
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/5 via-transparent to-brand-secondary/5 mix-blend-overlay" />
            )}
            {mapOverlay === "irrigation" && (
              <div className="absolute inset-0 bg-sky-500/10 mix-blend-difference" />
            )}
          </div>

          {/* Interactive Clickable Plot Pins */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            {/* North Sector Pin */}
            <button
              onClick={() => setSelectedPlotId("plot-1")}
              className={`absolute top-[40%] left-[28%] pointer-events-auto p-2 bg-white rounded-full border-2 transform hover:scale-110 active:scale-95 shadow-md flex items-center justify-center transition-all cursor-pointer ${
                selectedPlotId === "plot-1" ? "border-brand-primary ring-4 ring-brand-primary/30" : "border-brand-outline-variant"
              }`}
              title="Pin: North Plot (Honeycrisp)"
            >
              <MapPin className="w-5 h-5 text-brand-primary fill-brand-primary/10" />
            </button>

            {/* South Sector Pin */}
            <button
              onClick={() => setSelectedPlotId("plot-2")}
              className={`absolute bottom-[35%] right-[40%] pointer-events-auto p-2 bg-white rounded-full border-2 transform hover:scale-110 active:scale-95 shadow-md flex items-center justify-center transition-all cursor-pointer ${
                selectedPlotId === "plot-2" ? "border-brand-secondary ring-4 ring-brand-secondary/30" : "border-brand-outline-variant"
              }`}
              title="Pin: South Plot (Fuji)"
            >
              <MapPin className="w-5 h-5 text-brand-secondary fill-brand-secondary/10" />
            </button>

            {/* East Sector Pin */}
            <button
              onClick={() => setSelectedPlotId("plot-3")}
              className={`absolute top-[28%] right-[22%] pointer-events-auto p-2 bg-white rounded-full border-2 transform hover:scale-110 active:scale-95 shadow-md flex items-center justify-center transition-all cursor-pointer ${
                selectedPlotId === "plot-3" ? "border-brand-primary ring-4 ring-brand-primary/30" : "border-brand-outline-variant"
              }`}
              title="Pin: East Plot (Gala)"
            >
              <MapPin className="w-5 h-5 text-brand-primary fill-brand-primary/10" />
            </button>

            {/* West Sector Pin (Critical/Warning status) */}
            <button
              onClick={() => setSelectedPlotId("plot-4")}
              className={`absolute bottom-[24%] left-[24%] pointer-events-auto p-2 bg-white rounded-full border-2 transform hover:scale-[1.15] active:scale-95 shadow-lg flex items-center justify-center transition-all cursor-pointer animate-pulse ${
                selectedPlotId === "plot-4" ? "border-brand-error ring-4 ring-brand-error/30 animate-none" : "border-brand-error/60"
              }`}
              title="Pin: West Plot (Granny Smith - Needs Attention!)"
            >
              <AlertOctagon className="w-5 h-5 text-brand-error shrink-0" />
            </button>
          </div>

          {/* Bottom Card Overlay: Details of Selected Pin */}
          <div className="relative z-10 mt-auto min-h-[120px] max-w-lg bg-slate-950/75 backdrop-blur-md p-4 rounded-2xl border border-brand-outline-variant/25 shadow-2xl flex items-start gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-extrabold text-brand-primary">Plot {activePlot.codeName}</h4>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getHealthBadgeClass(activePlot.healthStatus)}`}>
                  {activePlot.healthStatus}
                </span>
              </div>
              <p className="text-xs font-semibold text-brand-on-surface-variant/80 mt-1">{activePlot.name}</p>
              <div className="grid grid-cols-3 gap-2 mt-3 text-[11px] font-medium border-t border-brand-outline-variant/10 pt-2 text-brand-on-surface-variant">
                <div>
                  <span className="block text-[10px] text-brand-on-surface-variant/60 font-semibold uppercase">Variety</span>
                  <span className="font-bold text-brand-on-surface">{activePlot.variety}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-brand-on-surface-variant/60 font-semibold uppercase">Moisture</span>
                  <span className="font-bold text-brand-on-surface">{activePlot.id === "plot-1" ? moisture : activePlot.soilMoisture}%</span>
                </div>
                <div>
                  <span className="block text-[10px] text-brand-on-surface-variant/60 font-semibold uppercase">Nitrogen</span>
                  <span className="font-bold text-brand-on-surface">{activePlot.nitrogenLevel}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onSelectPlot(activePlot)}
              className="p-2.5 bg-brand-primary text-white rounded-lg hover:bg-brand-primary/90 transition-colors shrink-0 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <span>Inspect</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Right Widgets: Soil & Micro-climate metrics */}
        <section className="lg:col-span-4 space-y-6">
          {/* Soil Nutrient Index */}
          <div className="bg-brand-container-lowest rounded-3xl p-6 shadow-sm border border-brand-outline-variant/10 flex flex-col justify-between border-l-4 border-brand-primary">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xs font-bold text-brand-secondary uppercase tracking-widest leading-none">Soil Nutrient Index</h3>
                <p className="text-3xl font-extrabold text-brand-primary mt-1.5">
                  {nutrientIdx}
                  <span className="text-xs text-brand-on-surface-variant/50 ml-1 font-medium">/100 Vitals</span>
                </p>
              </div>
              <div className="bg-brand-tertiary/10 p-2 rounded-xl text-brand-tertiary">
                <Sliders className="w-5 h-5" />
              </div>
            </div>

            {/* Reactive N & P Sliders for interactive simulation */}
            <div className="space-y-4 mt-6">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant">
                  <span className="flex items-center gap-1 text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-brand-primary"></span> Nitrogen (N)
                  </span>
                  <span className="font-bold text-brand-primary font-mono">{nitrogenInput}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={nitrogenInput}
                  onChange={(e) => setNitrogenInput(Number(e.target.value))}
                  className="w-full accent-brand-primary h-1 rounded bg-brand-container cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant">
                  <span className="flex items-center gap-1 text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-brand-on-primary-container"></span> Phosphorus (P)
                  </span>
                  <span className="font-bold text-brand-primary font-mono">{phosphorusInput}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={phosphorusInput}
                  onChange={(e) => setPhosphorusInput(Number(e.target.value))}
                  className="w-full accent-brand-primary h-1 rounded bg-brand-container cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-brand-outline-variant/10 text-[11px] font-medium text-brand-on-surface-variant flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-brand-tertiary shrink-0" />
              <span>Bio-nutrition level is optimal for Honeycrisp ripening.</span>
            </div>
          </div>

          {/* Micro-climate Weather Controller widget */}
          <div className="bg-brand-container-lowest rounded-3xl p-6 shadow-sm border border-brand-outline-variant/10 flex flex-col border-l-4 border-brand-secondary justify-between">
            <div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-brand-secondary/15 rounded-xl text-brand-secondary">
                    <Sun className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
                  </span>
                  <div>
                    <p className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wider">Atmospheric Controller</p>
                    <h3 className="text-xl font-extrabold text-brand-on-surface leading-snug">{temp}°C</h3>
                  </div>
                </div>
                <span className="text-xs bg-brand-secondary-container/60 px-2.5 py-1 rounded-full text-brand-on-secondary-container font-mono font-bold shrink-0">
                  {Math.round(112 - temp * 2)}% Hum.
                </span>
              </div>

              {/* Sparkline Visual Simulation reflecting Temp parameter */}
              <div className="h-14 mt-4 flex items-end gap-1.5 px-1 border-b border-brand-outline-variant/10">
                <div className="flex-1 bg-brand-secondary/15 rounded-t-sm" style={{ height: `${Math.min(95, Math.max(15, temp * 2))}%` }}></div>
                <div className="flex-1 bg-brand-secondary/15 rounded-t-sm" style={{ height: `${Math.min(95, Math.max(15, temp * 2.3))}%` }}></div>
                <div className="flex-1 bg-brand-secondary/15 rounded-t-sm" style={{ height: `${Math.min(95, Math.max(15, temp * 1.8))}%` }}></div>
                <div className="flex-1 bg-brand-secondary/35 rounded-t-sm" style={{ height: `${Math.min(95, Math.max(15, temp * 3.1))}%` }}></div>
                <div className="flex-1 bg-brand-secondary rounded-t-sm" style={{ height: `${Math.min(95, Math.max(15, temp * 3.4))}%` }}></div>
                <div className="flex-1 bg-brand-secondary/20 rounded-t-sm animate-pulse" style={{ height: `${Math.min(95, Math.max(15, temp * 2.5))}%` }}></div>
              </div>
            </div>

            {/* Interactive sliders to simulate environmental shifts */}
            <div className="mt-4 space-y-3">
              <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant">
                <span>Simulate Ambient Temp</span>
                <span className="font-bold text-brand-secondary font-mono">{temp}°C</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="45"
                step="0.5"
                value={temp}
                onChange={(e) => onTempChange(Number(e.target.value))}
                className="w-full h-1 bg-brand-container accent-brand-secondary rounded-full cursor-pointer outline-none"
              />

              <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant pt-1">
                <span>Simulate Soil Moisture</span>
                <span className="font-bold text-brand-primary font-mono">{moisture}% VWC</span>
              </div>
              <input
                type="range"
                min="5"
                max="85"
                step="1"
                value={moisture}
                onChange={(e) => onMoistureChange(Number(e.target.value))}
                className="w-full h-1 bg-brand-container accent-brand-primary rounded-full cursor-pointer outline-none"
              />

              <p className="text-[10px] text-brand-on-surface-variant/70 italic text-center leading-relaxed bg-brand-container/30 py-1.5 rounded-lg border border-brand-outline-variant/10">
                ⚠️ Slide to test alarms (Temp &lt; 2°C triggers frost warning, Moisture &lt; 25% triggers dry event!)
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Second Row: Active Alerts Feed (Tall) and Harvest Pipeline (Wide) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Alerts Center */}
        <section className="lg:col-span-4 bg-brand-container-lowest rounded-3xl p-6 shadow-sm border border-brand-outline-variant/10 flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-base font-bold text-brand-primary flex items-center gap-2">
              <span>Active Alarms</span>
              {activeAlerts.length > 0 && (
                <span className="bg-brand-error text-white text-[11px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                  {activeAlerts.length}
                </span>
              )}
            </h3>
          </div>

          {/* Alerts List container */}
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-3">
            {activeAlerts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-brand-on-surface-variant/70 py-6">
                <CheckCircle className="w-10 h-10 text-brand-tertiary mb-2 opacity-60" />
                <p className="font-bold text-xs uppercase text-brand-tertiary">All Systems Secure</p>
                <p className="text-[11px] mt-1 pr-4 pl-4 leading-normal">Orchard sensor nodes are transmitting within set limits.</p>
              </div>
            ) : (
              activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    alert.type === "critical"
                      ? "bg-brand-error-container/20 border-brand-error/15 text-brand-on-error-container hover:bg-brand-error-container/25"
                      : "bg-brand-secondary-container/25 border-brand-secondary/15 hover:bg-brand-secondary-container/30"
                  }`}
                >
                  <div className="flex gap-3">
                    <div
                      className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center ${
                        alert.type === "critical" ? "bg-brand-error/10 text-brand-error" : "bg-brand-secondary/15 text-brand-secondary"
                      }`}
                    >
                      <ShieldAlert className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <p className="font-extrabold text-xs text-brand-on-surface">{alert.title}</p>
                        <span className="text-[9px] font-semibold text-brand-on-surface-variant/70 shrink-0 font-mono mt-0.5">
                          {alert.timeAgo}
                        </span>
                      </div>
                      <p className="text-[11px] text-brand-on-surface-variant mt-1 leading-relaxed">{alert.description}</p>
                      <div className="mt-2.5 flex items-center justify-end">
                        <button
                          onClick={() => onAcknowledgeAlert(alert.id)}
                          className="px-2.5 py-1 bg-brand-primary-container hover:bg-brand-primary/30 border border-brand-outline-variant/35 text-brand-on-primary-container text-[10px] font-extrabold rounded-lg font-mono tracking-wider transition-all cursor-pointer shadow-xs uppercase"
                        >
                          Acknowledge
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Harvest Pipeline Visual Gauge */}
        <section className="lg:col-span-8 bg-brand-container-lowest rounded-3xl shadow-sm border border-brand-outline-variant/10 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
          {/* Left Block Image Section */}
          <div className="md:col-span-5 relative group min-h-[180px]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuChUy8R7I2TeF1fxbtn4advxRvk5HHpvglgRd1vefm1e8FyVPeH3blAY3btUnbL88kS_4lWtQaQoLGabtMrh3MxgTQUbusw1EzDTuwqtBpJSOwWY0hsYL77nEqIvdcqL1iiO2PcVKaQu7h-ghDy1RJF7fwIXq8ceuP8tLPCMvuuoomL3Y2rm_f4nUBXxxaqQ4FNIIpP143GdSxBARxZ3vgAzNk29JGLPIxHoHKQOYAMrTxdW7xfo7XFSq0oMskRYU1o5-DA0LCeE0rV"
              alt="Honeycrisp Block B"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.88] contrast-[1.02]"
              referrerPolicy="no-referrer"
            />
            {/* Visual gradient anchor on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white text-shadow">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-brand-on-primary-container leading-none mb-1 text-shadow-sm">
                Target Harvest Area
              </span>
              <h4 className="text-xl font-black mb-1">Honeycrisp Block B</h4>
              <p className="text-xs font-medium opacity-90">Expected Peak maturity next month.</p>
            </div>
          </div>

          {/* Right Harvest Matrix Section */}
          <div className="md:col-span-7 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-base font-extrabold text-brand-primary">Harvest Pipeline</h3>
                  <p className="text-[11px] text-brand-on-surface-variant font-medium">Automatic calculation based on sugar and color peak indices.</p>
                </div>
                <span className="p-2 bg-brand-container-highest/45 rounded-xl text-brand-on-surface">
                  <TrendingUp className="w-5 h-5 text-brand-primary" />
                </span>
              </div>

              {/* Grid: Days countdown */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4 text-center p-4 rounded-2xl bg-brand-container border border-brand-outline-variant/10">
                  <span className="block text-[10px] font-mono leading-none tracking-wider text-brand-on-surface-variant/80 uppercase font-bold">
                    Days To
                  </span>
                  <p className="text-4xl font-black text-brand-primary tracking-tight mt-1.5 leading-none">12</p>
                </div>

                <div className="sm:col-span-8 space-y-2 text-xs font-semibold text-brand-on-surface-variant">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary"></span>
                    <span>Target Date: <strong className="text-brand-on-surface font-extrabold font-mono">Oct 24, 2026</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-brand-on-surface-variant/80 stroke-2" />
                    <span>Harvest Crew: <strong className="text-brand-on-surface">Crew Alpha assigned (12 personnel)</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <TrendingUp className="w-4 h-4 text-brand-tertiary" />
                    <span>Projected Yield: <strong className="text-brand-tertiary font-extrabold">+15% seasonal average</strong></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality thresholds indicators */}
            <div className="pt-6 border-t border-brand-outline-variant/15 mt-4 grid grid-cols-4 gap-2 text-center text-[10px] font-bold text-brand-on-surface-variant">
              <div>
                <div className="h-1.5 w-full bg-brand-primary rounded-full mb-1.5"></div>
                <p className="opacity-90">Skin Color (94%)</p>
              </div>
              <div>
                <div className="h-1.5 w-full bg-brand-primary rounded-full mb-1.5"></div>
                <p className="opacity-90">Caliber (88%)</p>
              </div>
              <div>
                <div className="h-1.5 w-full bg-brand-primary/30 rounded-full mb-1.5"></div>
                <p className="opacity-70">Starch (64%)</p>
              </div>
              <div>
                <div className="h-1.5 w-full bg-brand-primary/30 rounded-full mb-1.5"></div>
                <p className="opacity-70">Sols/Sugars (48%)</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
