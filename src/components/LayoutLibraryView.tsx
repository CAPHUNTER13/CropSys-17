/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  LayoutGrid,
  FileText,
  Image,
  Sparkles,
  Plus,
  Trash2,
  Copy,
  FolderPlus,
  Check,
  Eye,
  Settings,
  Flame,
  Droplets,
  AlertTriangle,
  Lightbulb,
  Maximize2,
  Minimize2,
  Layers,
  ChevronRight,
  ArrowRight,
  Code,
  Info
} from "lucide-react";
import { LayoutTemplate, TemplateCard, CustomizedScreen } from "../types";

// Curated stock image options for quick dynamic link setup
const CURATED_IMAGES = [
  {
    name: "Sunlit Orchard Rows",
    url: "https://images.unsplash.com/photo-1543508472-4edd67562828?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Precision Grapevines",
    url: "https://images.unsplash.com/photo-1506306400029-e43551ac9923?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Smart Agricultural Sensor",
    url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Dynamic Weather Drone Shot",
    url: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Hydrated Soil Block",
    url: "https://images.unsplash.com/photo-1463121859909-013e6ca5d92e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Premium Honey Crisp Apples",
    url: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80"
  }
];

// Helper presets to allow 1-click HTML insertions
const HTML_SNIPPETS = [
  {
    label: "Progress Meter",
    description: "Liquid hydration gauge with glowing bar",
    code: `<div class="space-y-2 mt-2">
  <div class="flex justify-between text-xs font-mono font-bold text-white/70">
    <span>HYDRATION LEVEL</span>
    <span class="text-emerald-400">82% OPTIMAL</span>
  </div>
  <div class="h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/5">
    <div class="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)]" style="width: 82%"></div>
  </div>
  <p class="text-[10px] text-white/50 leading-relaxed">Automatic valve is set to active flow.</p>
</div>`
  },
  {
    label: "Status Indicator Table",
    description: "Sleek compact telemetries dashboard table",
    code: `<div class="overflow-x-auto mt-3">
  <table class="w-full text-left border-collapse">
    <thead>
      <tr class="border-b border-white/10 text-[9px] uppercase tracking-wider text-slate-400 font-bold">
        <th class="pb-1.5 font-normal">Plot Code</th>
        <th class="pb-1.5 font-normal text-right">Moisture</th>
        <th class="pb-1.5 font-normal text-right">Status</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-white/5 text-[11px] font-semibold text-white/90">
      <tr>
        <td class="py-2 flex items-center gap-1.5 text-indigo-200">
          <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping"></span> Block A-3
        </td>
        <td class="py-2 text-right">42.5%</td>
        <td class="py-2 text-right text-emerald-400 font-mono">DENSE</td>
      </tr>
      <tr>
        <td class="py-2 text-slate-300">Block B-12</td>
        <td class="py-2 text-right">24.1%</td>
        <td class="py-2 text-right text-orange-400 font-mono font-bold">PARCHED</td>
      </tr>
      <tr>
        <td class="py-2 text-slate-300">Block C-9</td>
        <td class="py-2 text-right">38.9%</td>
        <td class="py-2 text-right text-emerald-400 font-mono">STABLE</td>
      </tr>
    </tbody>
  </table>
</div>`
  },
  {
    label: "Stats Bento Cells",
    description: "Compact 2x2 network grid readout",
    code: `<div class="grid grid-cols-2 gap-2.5 mt-3">
  <div class="p-2 bg-white/5 border border-white/10 rounded-xl">
    <span class="block text-[8px] uppercase tracking-widest text-slate-400">NITROGEN</span>
    <span class="text-xs font-bold font-mono text-white">85 ppm</span>
  </div>
  <div class="p-2 bg-white/5 border border-white/10 rounded-xl">
    <span class="block text-[8px] uppercase tracking-widest text-slate-400">PHOSPHATE</span>
    <span class="text-xs font-bold font-mono text-white">72 ppm</span>
  </div>
  <div class="p-2 bg-white/5 border border-white/10 rounded-xl">
    <span class="block text-[8px] uppercase tracking-widest text-slate-400">POTASSIUM</span>
    <span class="text-xs font-bold font-mono text-indigo-300">114 ppm</span>
  </div>
  <div class="p-2 bg-white/5 border border-white/10 rounded-xl">
    <span class="block text-[8px] uppercase tracking-widest text-slate-400">PH LEVEL</span>
    <span class="text-xs font-bold font-mono text-emerald-300">6.82 pH</span>
  </div>
</div>`
  },
  {
    label: "Warnings Bulletin",
    description: "Frosted notice banner container",
    code: `<div class="p-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex gap-2 w-full mt-3">
  <span class="p-1.5 bg-rose-500/20 rounded-lg text-rose-300 text-[11px] self-start font-bold">⚠️ CRITICAL</span>
  <div class="flex-1 min-w-0">
    <h5 class="text-xs font-black text-rose-200">Wind chill threat</h5>
    <p class="text-[10px] text-rose-200/70 leading-normal mt-0.5">Wind speeds over 28km/h can impact critical vine anchors. Activate row shield blankets prior to 18:00.</p>
  </div>
</div>`
  }
];

// Predefined responsive template definitions
const LAYOUT_PRESETS: LayoutTemplate[] = [
  {
    id: "bento-grid",
    name: "Bento Grid Dashboard",
    description: "Contemporary 3-column mosaic layout centering a dominant video/picture feed, dynamic telemetry readout, and progress meters. Highly recommended for rich vitals screens.",
    icon: "LayoutGrid",
    gridColsClass: "grid-cols-1 md:grid-cols-3 gap-6",
    cards: [
      {
        id: "bento-1",
        title: "Main Crop Showcase",
        subtitle: "Lumina Block Area Drone View",
        badge: "LIVE CAM HD",
        htmlContent: `<div class="space-y-2 mt-1">
  <p class="text-sm font-semibold text-slate-200 leading-relaxed">
    Precision drone imagery tracking real-time orchard block transitions and foliage density indexes. Overlapping sectors report optimized green canopy development index.
  </p>
  <div class="flex gap-2.5 mt-4">
    <span class="px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-bold text-indigo-300 border border-white/5 uppercase tracking-wider">Sector A: Active</span>
    <span class="px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-bold text-emerald-300 border border-white/5 uppercase tracking-wider">Health 98%</span>
  </div>
</div>`,
        imageUrl: "https://images.unsplash.com/photo-1543508472-4edd67562828?auto=format&fit=crop&w=800&q=80",
        accent: "indigo",
        heightClass: "md:col-span-2 row-span-1 min-h-[340px]"
      },
      {
        id: "bento-2",
        title: "Telemetry Quick Node",
        subtitle: "Active Hydro System Vitals",
        badge: "FAST SYNC",
        htmlContent: `<div class="space-y-4">
  <p class="text-xs text-white/70">Hydraulic block valves telemetry metrics showing instantaneous pipe throughput rates and backpressure.</p>
  <div class="p-3 bg-white/5 border border-white/10 rounded-2xl">
    <div class="flex justify-between items-center text-xs">
      <span class="text-slate-400 font-medium">Flow Rate</span>
      <span class="font-mono text-emerald-400 font-bold">14.2 Litres/s</span>
    </div>
  </div>
  <div class="p-3 bg-white/5 border border-white/10 rounded-2xl">
    <div class="flex justify-between items-center text-xs">
      <span class="text-slate-400 font-medium">Backpressure</span>
      <span class="font-mono text-white font-bold">2.41 Bar</span>
    </div>
  </div>
</div>`,
        accent: "emerald",
        heightClass: "col-span-1 min-h-[340px]"
      },
      {
        id: "bento-3",
        title: "Moisture Index Monitoring",
        subtitle: "VWC Soil Hydration Analytics",
        badge: "ALERT LIMITS",
        imageUrl: "https://images.unsplash.com/photo-1463121859909-013e6ca5d92e?auto=format&fit=crop&w=800&q=80",
        htmlContent: `<div class="space-y-3 mt-1">
  <div class="flex justify-between text-xs font-mono font-bold text-white/80">
    <span>ROOT COORDINATES HYDRATION</span>
    <span class="text-indigo-400">42% STABLE</span>
  </div>
  <div class="h-2 bg-white/10 rounded-full overflow-hidden">
    <div class="h-full bg-indigo-500 shadow-glow" style="width: 42%"></div>
  </div>
  <p class="text-[10px] text-white/50 leading-relaxed">Drip injectors scheduled to activate for 20 mins at midnight.</p>
</div>`,
        accent: "indigo",
        heightClass: "col-span-1 min-h-[260px]"
      },
      {
        id: "bento-4",
        title: "Yield Bulletins & Weather",
        subtitle: "Weekly Harvest Log Summary",
        badge: "FORECAST: CLEAR",
        htmlContent: `<div class="mt-2 space-y-2">
  <div class="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-left">
    <p class="text-xs font-bold text-indigo-300">🍎 Apple Yield Forecast</p>
    <p class="text-[10px] text-slate-300 mt-1">Harvest cycle is 12 days ahead of target averages. Initial grade evaluations show 94% Class-A quality index.</p>
  </div>
  <div class="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-left">
    <p class="text-xs font-bold text-orange-300">🍂 Frost Risk: Low</p>
    <p class="text-[10px] text-slate-300 mt-1">Daily lows stabilizing at +9.5°C over next 96 hrs. Active wind guard systems are placed on soft standby mode.</p>
  </div>
</div>`,
        accent: "orange",
        heightClass: "col-span-1 md:col-span-2 min-h-[260px]"
      }
    ]
  },
  {
    id: "split-explorer",
    name: "Split Column Explorer",
    description: "Dual-column layout dividing complex data tables, log files, or text lists on the left from a full-length, high-resolution live picture on the right.",
    icon: "Layers",
    gridColsClass: "grid-cols-1 lg:grid-cols-12 gap-8",
    cards: [
      {
        id: "split-left",
        title: "Field Intelligence Matrix",
        subtitle: "Comprehensive sensor feed & logging logs",
        badge: "CENTRAL MATRIX",
        htmlContent: `<div class="space-y-4">
  <p class="text-xs text-slate-300 leading-relaxed">Centralized logging feed recording physical ground telemetry adjustments, chemical balancing indexes, and visual evaluations.</p>
  <div class="space-y-2.5">
    <div class="p-3 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center">
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 bg-emerald-400 rounded-full"></span>
        <span class="text-xs font-bold text-white">Block C Soil Balance</span>
      </div>
      <span class="text-[11px] font-mono text-slate-400">Checked: 14m ago</span>
    </div>
    <div class="p-3 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center">
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 bg-indigo-400 rounded-full"></span>
        <span class="text-xs font-bold text-white">Foliage Chlorophyll reading</span>
      </div>
      <span class="text-[11px] font-mono text-slate-400">92% Optimal</span>
    </div>
    <div class="p-3 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center">
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 bg-orange-400 rounded-full"></span>
        <span class="text-xs font-bold text-white">Drip Nozzles pressure check</span>
      </div>
      <span class="text-[11px] font-mono text-orange-400 font-bold">WARNING: LOW</span>
    </div>
  </div>
  <p class="text-[10px] text-slate-400/90 leading-tight">Click on individual registers to focus diagnostic routing keys.</p>
</div>`,
        accent: "indigo",
        heightClass: "lg:col-span-7 flex flex-col justify-between min-h-[440px]"
      },
      {
        id: "split-right",
        title: "High Precision Imagery Module",
        subtitle: "Autonomous Drone Sector Capture",
        badge: "OPTICAL SENSING",
        imageUrl: "https://images.unsplash.com/photo-1506306400029-e43551ac9923?auto=format&fit=crop&w=800&q=80",
        htmlContent: `<div class="space-y-2.5 mt-auto bg-slate-950/85 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
  <p class="text-xs font-bold text-pink-300">Spectral Canopy Optimization</p>
  <p class="text-[10px] text-white/70 leading-relaxed">This viewport monitors grape vine color variance maps to evaluate micro-nutrient uptake. Red-shift flags point out high iron deficiencies.</p>
</div>`,
        accent: "pink",
        heightClass: "lg:col-span-5 flex flex-col justify-end min-h-[440px] relative overflow-hidden"
      }
    ]
  },
  {
    id: "tabbed-dock",
    name: "Interactive Tabbed Deck",
    description: "Tab-operated responsive screen structure, perfect for space-saving. Clicking tabs dynamically updates the main visual container card instantly.",
    icon: "FileText",
    gridColsClass: "grid-cols-1 gap-6",
    cards: [
      {
        id: "tab-header",
        title: "Dynamic Deck Controls",
        subtitle: "Interactive Multi-Tab Dispatch Console",
        badge: "ACTIVE DOCK",
        htmlContent: `<div class="flex flex-col gap-4">
  <p class="text-xs text-white/70">Switch between active operation panels below. These templates support inline Javascript simulated events for high user fidelity.</p>
  <div class="flex gap-2 flex-wrap">
    <button class="px-4 py-2 bg-indigo-500 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-indigo-500/20">💧 Hydration Status</button>
    <button class="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 rounded-xl text-xs font-semibold border border-white/5">📋 Tasks Schedule</button>
    <button class="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 rounded-xl text-xs font-semibold border border-white/5">📦 Warehouse Inventory</button>
  </div>
</div>`,
        accent: "indigo",
        heightClass: "col-span-1 min-h-[140px]"
      },
      {
        id: "tab-content-active",
        title: "Selected System View Status",
        subtitle: "Hydration Valve Network Overview",
        badge: "TAB 1 VIEW",
        imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
        htmlContent: `<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
  <div class="space-y-2.5">
    <span class="text-[10px] font-bold text-indigo-400 block uppercase tracking-wide">SYSTEM DETAILS</span>
    <p class="text-xs text-slate-200">Valve manifold set #4 is operating normal. Instant water allocation yields 1,200 gallons/hr.</p>
    <ul class="space-y-1.5 text-[11px] text-slate-300">
      <li class="flex items-center gap-1.5">✓ Main pumps pressure: 42 PSI</li>
      <li class="flex items-center gap-1.5">✓ Filter backwash: CLEAN</li>
      <li class="flex items-center gap-1.5">✓ Flow meter battery: 94%</li>
    </ul>
  </div>
  <div class="p-3 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between">
    <div class="flex justify-between items-center">
      <span class="text-[10px] uppercase font-bold text-slate-400">Auto Drip Loop</span>
      <span class="text-[9px] bg-emerald-400/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full">ACTIVE</span>
    </div>
    <p class="text-[11px] text-white/80 mt-2">Drip zones A, B, and D are currently pressurized to optimal root moisture parameters.</p>
  </div>
</div>`,
        accent: "emerald",
        heightClass: "col-span-1 min-h-[300px]"
      }
    ]
  },
  {
    id: "console-cmd",
    name: "Command Center Grid",
    description: "A dark tactical visual board resembling security command dashboards. Combines multi-status lists, alert thresholds, and glowing emergency alerts.",
    icon: "Layers",
    gridColsClass: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
    cards: [
      {
        id: "cmd-alert",
        title: "System Threat Register",
        subtitle: "Ongoing Security & Environmental Breaches",
        badge: "EMERGENCY BOARD",
        htmlContent: `<div class="space-y-3">
  <div class="p-3 bg-rose-500/15 border border-rose-500/25 rounded-2xl flex items-start gap-2.5">
    <span class="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping mt-1.5 shrink-0"></span>
    <div>
      <p class="text-xs font-extrabold text-rose-200">Frost alarm triggered: Block N-1</p>
      <p class="text-[10px] text-rose-200/75 mt-0.5 leading-snug">Temperature dipped to 0.4°C. Active heaters have initiated heater fan relay protocol.</p>
    </div>
  </div>
  <p class="text-[10px] text-slate-400 leading-normal">System operations log syncs automatically over standard UHF radios every 90 seconds.</p>
</div>`,
        accent: "pink",
        heightClass: "col-span-1 min-h-[220px]"
      },
      {
        id: "cmd-camera",
        title: "Perimeter Drone Feed",
        subtitle: "Foliage & Perimeter surveillance video",
        badge: "CAM ZONE-12",
        imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
        htmlContent: `<div class="mt-auto bg-slate-950/80 p-3 rounded-xl border border-white/10 text-[10px] text-slate-300">
  Tracking coordinates: HD-N01 • Pan: 42° • Pitch: -12° • Signal: 100%
</div>`,
        accent: "indigo",
        heightClass: "col-span-1 min-h-[220px]"
      },
      {
        id: "cmd-system",
        title: "Network Nodes Heartbeat",
        subtitle: "UHF Wireless Mesh Health Checklist",
        badge: "9 NODES LIVE",
        htmlContent: `<div class="space-y-3">
  <div class="flex justify-between items-center text-xs pb-1 border-b border-white/5">
    <span class="text-white/80 font-medium">Node TEMP-01 (Frost Watch)</span>
    <span class="text-[10px] font-mono text-emerald-400 font-bold">ONLINE</span>
  </div>
  <div class="flex justify-between items-center text-xs pb-1 border-b border-white/5">
    <span class="text-white/80 font-medium">Node HYDR-12 (Soil Drip Area)</span>
    <span class="text-[10px] font-mono text-emerald-400 font-bold">ONLINE</span>
  </div>
  <div class="flex justify-between items-center text-xs">
    <span class="text-white/80 font-medium">Node ANEM-04 (Weather Mast)</span>
    <span class="text-[10px] font-mono text-orange-400 font-bold">BATTERY LOW</span>
  </div>
  <div class="mt-4 pt-1 border-t border-white/5 flex gap-2">
    <button class="px-2.5 py-1 bg-white/10 hover:bg-white/15 text-white text-[10px] font-bold rounded-lg transition-colors w-full uppercase">Mesh Diagnostic</button>
  </div>
</div>`,
        accent: "emerald",
        heightClass: "col-span-1 md:col-span-2 lg:col-span-1 min-h-[220px]"
      }
    ]
  }
];

export default function LayoutLibraryView() {
  // Saved customized screens persisted state
  const [savedScreens, setSavedScreens] = useState<CustomizedScreen[]>(() => {
    const saved = localStorage.getItem("orchard_saved_screens");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    // Pre-populate with a gorgeous default custom screen
    return [
      {
        id: "screen-default-1",
        title: "Irrigation Watch Central",
        category: "Soil Health",
        templateId: "bento-grid",
        lastModified: new Date().toLocaleDateString(),
        cards: [
          {
            id: "bento-1",
            title: "Block A-2 Vine Irrigation View",
            subtitle: "Main drip loop operational dashboard",
            badge: "PRECISION",
            htmlContent: `<div class="space-y-2 mt-1">
  <p class="text-sm font-semibold text-indigo-100 leading-relaxed">
    Precision water dosage parameters are applied here. Drip systems are linked to actual vapor-pressure deficit calculations.
  </p>
  <div class="flex gap-2.5 mt-3">
    <span class="px-2 py-0.5 bg-indigo-500/30 text-indigo-300 rounded-md text-[10px] font-bold border border-indigo-500/30">VPD Score: 1.24 kPa</span>
  </div>
</div>`,
            imageUrl: "https://images.unsplash.com/photo-1506306400029-e43551ac9923?auto=format&fit=crop&w=800&q=80",
            accent: "indigo"
          },
          {
            id: "bento-2",
            title: "Soil Vitals Block D",
            subtitle: "Sensor HYDR-E12 readings",
            badge: "98% CORRECT",
            htmlContent: `<div class="space-y-3">
  <div class="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
    <span class="text-[10px] uppercase font-bold text-emerald-400 block">Root System Temperature</span>
    <span class="text-lg font-bold font-mono text-white">18.4 °C</span>
  </div>
  <div class="p-2.5 bg-teal-500/10 border border-teal-500/20 rounded-xl">
    <span class="text-[10px] uppercase font-bold text-teal-400 block">Salinity level</span>
    <span class="text-lg font-bold font-mono text-white">1.15 dS/m</span>
  </div>
</div>`,
            accent: "emerald"
          },
          {
            id: "bento-3",
            title: "Hydration Progress",
            subtitle: "Sector moisture levels",
            badge: "ACTIVE",
            imageUrl: "https://images.unsplash.com/photo-1463121859909-013e6ca5d92e?auto=format&fit=crop&w=800&q=80",
            htmlContent: `<div class="space-y-3 mt-1">
  <div class="flex justify-between text-xs font-mono font-bold text-white/80">
    <span>HYDRATION ACCUMULATION</span>
    <span class="text-indigo-400">76% FULL</span>
  </div>
  <div class="h-2 bg-white/10 rounded-full overflow-hidden">
    <div class="h-full bg-indigo-500" style="width: 76%"></div>
  </div>
</div>`,
            accent: "indigo"
          },
          {
            id: "bento-4",
            title: "Flow Schedule Bulletins",
            subtitle: "Optimal allocation timetables",
            badge: "SYS LOG",
            htmlContent: `<div class="space-y-1.5 text-xs text-slate-300">
  <p>• Drip line wash: scheduled tomorrow 05:00</p>
  <p>• Reservoir volume: 82,100 gallons stable</p>
  <p>• High-pressure warning triggers: ACTIVE</p>
</div>`,
            accent: "orange"
          }
        ]
      }
    ];
  });

  // Master Template state selection
  const [activePreset, setActivePreset] = useState<LayoutTemplate>(LAYOUT_PRESETS[0]);
  
  // Custom screen currently editing
  const [editorTitle, setEditorTitle] = useState("My Orchard View");
  const [editorCategory, setEditorCategory] = useState("General");
  const [editorCards, setEditorCards] = useState<TemplateCard[]>(LAYOUT_PRESETS[0].cards);
  
  // Currently focused card in visual customization form
  const [selectedCardId, setSelectedCardId] = useState<string>(LAYOUT_PRESETS[0].cards[0].id);

  // Search filter for saved screens
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSavedScreenId, setActiveSavedScreenId] = useState<string | null>(null);

  // Projection / Fullscreen mode toggling
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Status to trigger success animation on safe triggers
  const [isSavedIndicator, setIsSavedIndicator] = useState(false);

  // Sync saved screens state to storage
  useEffect(() => {
    localStorage.setItem("orchard_saved_screens", JSON.stringify(savedScreens));
  }, [savedScreens]);

  // When changing the master template preset, load its stock cards into the template editor
  const handleSelectPreset = (preset: LayoutTemplate) => {
    setActivePreset(preset);
    setEditorCards(JSON.parse(JSON.stringify(preset.cards))); // deep clone
    setSelectedCardId(preset.cards[0].id);
    setActiveSavedScreenId(null);
    setEditorTitle(`Customized ${preset.name}`);
  };

  // Focus a specific card in the customizer
  const handleFocusCard = (cardId: string) => {
    setSelectedCardId(cardId);
  };

  // Modify a field on the selected card inside the editor
  const handleUpdateCardField = (field: keyof TemplateCard, value: any) => {
    setEditorCards((prev) =>
      prev.map((c) => (c.id === selectedCardId ? { ...c, [field]: value } : c))
    );
  };

  // Insert a quick HTML snippet into the focused card's HTML content field
  const handleInjectSnippet = (html: string) => {
    const focusedCard = editorCards.find((c) => c.id === selectedCardId);
    if (!focusedCard) return;
    const currentHtml = focusedCard.htmlContent || "";
    // Append or replace
    handleUpdateCardField("htmlContent", currentHtml + "\n" + html);
  };

  // Save the currently active template layout + custom cards configuration as a custom screen
  const handleSaveScreen = () => {
    if (!editorTitle.trim()) {
      alert("Please specify a valid title for this custom layout!");
      return;
    }

    const newScreen: CustomizedScreen = {
      id: activeSavedScreenId || `screen-${Date.now()}`,
      title: editorTitle,
      category: editorCategory || "General",
      templateId: activePreset.id,
      cards: editorCards,
      lastModified: new Date().toLocaleDateString()
    };

    setSavedScreens((prev) => {
      const exists = prev.some((s) => s.id === newScreen.id);
      if (exists) {
        return prev.map((s) => (s.id === newScreen.id ? newScreen : s));
      } else {
        return [newScreen, ...prev];
      }
    });

    setActiveSavedScreenId(newScreen.id);
    setIsSavedIndicator(true);
    setTimeout(() => setIsSavedIndicator(false), 2000);
  };

  // Load a saved customized screen from the library
  const handleLoadSavedScreen = (screen: CustomizedScreen) => {
    setActiveSavedScreenId(screen.id);
    setEditorTitle(screen.title);
    setEditorCategory(screen.category);
    setEditorCards(JSON.parse(JSON.stringify(screen.cards))); // deep clone
    
    const presetMatch = LAYOUT_PRESETS.find((p) => p.id === screen.templateId);
    if (presetMatch) {
      setActivePreset(presetMatch);
    }
    if (screen.cards.length > 0) {
      setSelectedCardId(screen.cards[0].id);
    }
  };

  // Delete a saved custom layout screen
  const handleDeleteSavedScreen = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Confirm: Are you sure you want to permanently delete this screen from your library?")) {
      setSavedScreens((prev) => prev.filter((s) => s.id !== id));
      if (activeSavedScreenId === id) {
        setActiveSavedScreenId(null);
      }
    }
  };

  // Clone/Duplicate a saved screen
  const handleDuplicateSavedScreen = (screen: CustomizedScreen, e: React.MouseEvent) => {
    e.stopPropagation();
    const cloned: CustomizedScreen = {
      ...screen,
      id: `screen-cloned-${Date.now()}`,
      title: `${screen.title} (Copy)`,
      lastModified: new Date().toLocaleDateString()
    };
    setSavedScreens((prev) => [cloned, ...prev]);
  };

  // Get accent class for card borders and glows
  const getAccentClass = (accent: "indigo" | "pink" | "emerald" | "orange", isFocused: boolean) => {
    const focusGlow = isFocused ? "ring-2 " : "";
    switch (accent) {
      case "indigo":
        return `${focusGlow}border-indigo-500/30 hover:border-indigo-400/50 shadow-[0_0_15px_rgba(99,102,241,0.06)] ${
          isFocused ? "shadow-[0_0_25px_rgba(99,102,241,0.22)] border-indigo-400" : ""
        }`;
      case "pink":
        return `${focusGlow}border-pink-500/30 hover:border-pink-400/50 shadow-[0_0_15px_rgba(236,72,153,0.06)] ${
          isFocused ? "shadow-[0_0_25px_rgba(236,72,153,0.22)] border-pink-400" : ""
        }`;
      case "emerald":
        return `${focusGlow}border-emerald-500/30 hover:border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.06)] ${
          isFocused ? "shadow-[0_0_25px_rgba(16,185,129,0.22)] border-emerald-400" : ""
        }`;
      case "orange":
        return `${focusGlow}border-amber-500/30 hover:border-amber-400/50 shadow-[0_0_15px_rgba(245,158,11,0.06)] ${
          isFocused ? "shadow-[0_0_25px_rgba(245,158,11,0.22)] border-amber-400" : ""
        }`;
    }
  };

  // Get accent text/badge classes
  const getBadgeAccentClass = (accent: "indigo" | "pink" | "emerald" | "orange") => {
    switch (accent) {
      case "indigo":
        return "bg-indigo-500/20 text-indigo-300 border-indigo-500/35";
      case "pink":
        return "bg-pink-500/20 text-pink-300 border-pink-500/35";
      case "emerald":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/35";
      case "orange":
        return "bg-amber-500/20 text-orange-300 border-amber-500/35";
    }
  };

  // Find targeted active card data being modified
  const activeCard = editorCards.find((c) => c.id === selectedCardId) || editorCards[0];

  // Filter saved customized screens
  const filteredScreens = savedScreens.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fadeIn" id="layout-library-view">
      {/* View Header with quick intro and actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-brand-container-lowest border border-brand-outline-variant/15 p-6 rounded-3xl backdrop-blur-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-brand-primary-container text-brand-on-primary-container rounded-lg text-[10px] font-bold tracking-wider uppercase">
              Tactile Customizer
            </span>
            <span className="text-xs text-brand-on-surface-variant/40">•</span>
            <span className="text-xs text-brand-on-surface-variant font-mono">Precision Layout Desks</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <LayoutGrid className="w-6 h-6 text-brand-primary" /> Predefined Screen Templates
          </h2>
          <p className="text-brand-on-surface-variant text-xs max-w-2xl leading-relaxed">
            Create high-fidelity responsive monitors for your orchard block screens. Select a structural template preset,
            embed secure custom HTML widgets with 1-click styling snippets, link live high-res imagery, and project the final dashboard fullscreen.
          </p>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={() => setIsFullscreen(true)}
            className="px-4 py-2.5 bg-brand-container-highest/60 hover:bg-brand-container-highest border border-brand-outline-variant/30 text-white rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all active:scale-[0.97]"
          >
            <Eye className="w-4 h-4 text-brand-primary" /> Present Screen View
          </button>
        </div>
      </div>

      {/* Grid: 3 Main Modules */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN (4 cols): Template Selector, Snippets, & Library list */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Section 1: Template presets */}
          <div className="bg-brand-container-lowest border border-brand-outline-variant/15 rounded-3xl p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-brand-outline-variant/10">
              <span className="text-xs font-black text-indigo-300 tracking-wider uppercase font-mono">1. Select Layout Structure</span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-bold">4 presets available</span>
            </div>
            <p className="text-[11px] text-slate-400">Choose a responsive grid blueprint to start your design:</p>
            <div className="grid grid-cols-2 gap-3">
              {LAYOUT_PRESETS.map((preset) => {
                const isSelected = activePreset.id === preset.id && !activeSavedScreenId;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`p-3 text-left rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-[105px] overflow-hidden ${
                      isSelected
                        ? "bg-brand-primary-container text-brand-on-primary-container border-brand-primary/60 active-glow"
                        : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`p-1.5 rounded-lg ${isSelected ? "bg-brand-primary text-white" : "bg-slate-800 text-slate-400"}`}>
                        <LayoutGrid className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider leading-none">
                        {preset.id.split("-").join(" ")}
                      </span>
                    </div>
                    <div className="mt-2 text-[11px] font-bold text-white line-clamp-1">{preset.name}</div>
                    <div className="text-[9px] text-slate-400 line-clamp-2 leading-tight mt-0.5 font-normal">
                      {preset.cards.length} cards customizable
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Image quick links catalog & Custom snippets library */}
          <div className="bg-brand-container-lowest border border-brand-outline-variant/15 rounded-3xl p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-brand-outline-variant/10">
              <span className="text-xs font-black text-emerald-300 tracking-wider uppercase font-mono">2. Design Helpers Catalog</span>
              <span className="text-[10px] bg-emerald-950/40 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">Quick Injects</span>
            </div>
            
            {/* HTML insertion snippets */}
            <div className="space-y-3.5">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">A. 1-Click Code Components</span>
                <div className="grid grid-cols-1 gap-2">
                  {HTML_SNIPPETS.map((snip, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => handleInjectSnippet(snip.code)}
                      className="p-2.5 text-left bg-white/5 hover:bg-indigo-950/20 hover:border-indigo-500/30 border border-white/5 rounded-xl transition-all cursor-pointer group flex items-start gap-2 justify-between"
                    >
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-black text-white block group-hover:text-indigo-300 transition-colors">
                          {snip.label}
                        </span>
                        <span className="text-[10px] text-slate-400 block line-clamp-1">
                          {snip.description}
                        </span>
                      </div>
                      <span className="p-1.5 bg-indigo-500/10 text-indigo-300 rounded-lg text-[10px] font-mono font-bold group-hover:scale-105 transition-transform shrink-0">
                        + INJECT
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic linked photo catalog */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">B. Live Linked Image Presets</span>
                <div className="grid grid-cols-3 gap-2">
                  {CURATED_IMAGES.map((img, iIdx) => (
                    <button
                      key={iIdx}
                      onClick={() => handleUpdateCardField("imageUrl", img.url)}
                      title={img.name}
                      className="group relative h-12 bg-slate-900 border border-white/5 rounded-lg overflow-hidden cursor-pointer transition-transform hover:scale-[1.04]"
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-full object-cover group-hover:opacity-100 opacity-60 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-[8px] font-bold text-white text-center leading-normal px-1">Link URL</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Saved customized screens library */}
          <div className="bg-brand-container-lowest border border-brand-outline-variant/15 rounded-3xl p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-brand-outline-variant/10">
              <h4 className="text-xs font-black text-pink-300 tracking-wider uppercase font-mono flex items-center gap-1.5">
                Saved Custom Screens
              </h4>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-bold">
                {savedScreens.length} Total
              </span>
            </div>

            {/* Search filter for custom screens */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved layouts..."
              className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
            />

            {filteredScreens.length === 0 ? (
              <div className="py-6 text-center text-slate-500 text-xs">
                No custom layout screens saved matching search query. Customise a preset and hit "Save Screen Layout".
              </div>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
                {filteredScreens.map((screen) => {
                  const isActive = activeSavedScreenId === screen.id;
                  return (
                    <div
                      key={screen.id}
                      onClick={() => handleLoadSavedScreen(screen)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isActive
                          ? "bg-brand-secondary-container/20 border-brand-secondary text-brand-on-secondary-container"
                          : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${isActive ? "bg-brand-secondary" : "bg-slate-500"}`}></span>
                          <span className="text-xs font-extrabold text-white truncate block">
                            {screen.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 text-[9px] text-slate-400 font-mono">
                          <span className="uppercase font-bold text-indigo-300">{screen.category}</span>
                          <span>•</span>
                          <span>{screen.lastModified}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => handleDuplicateSavedScreen(screen, e)}
                          title="Duplicate Screen Layout"
                          className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteSavedScreen(screen.id, e)}
                          title="Delete Permanently"
                          className="p-1.5 hover:bg-rose-500/20 rounded-lg text-slate-400 hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* MIDDLE COLUMN (5 cols): The Interactive Live Visual Canvas PREVIEW */}
        <div className="xl:col-span-5 space-y-4">
          <div className="flex items-center justify-between bg-brand-container-lowest border border-brand-outline-variant/15 px-4 py-2.5 rounded-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="w-2.5 h-2.5 bg-brand-primary rounded-full animate-pulse"></span>
              <span>SCREEN CANVAS: {editorTitle || "Untitled layout"}</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">Click elements directly to edit</span>
          </div>

          {/* Visual Grid canvas itself */}
          <div className="p-4 bg-slate-950/40 rounded-[32px] border border-brand-outline-variant/15 backdrop-blur-md relative overflow-hidden min-h-[580px]">
            {/* Background elements to match the template look */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 blur-[60px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/15 blur-[60px] rounded-full"></div>
            
            {/* Real-time Dynamic Grid container */}
            <div className={`grid ${activePreset.gridColsClass} relative z-10 w-full h-full`}>
              {editorCards.map((card) => {
                const isFocused = selectedCardId === card.id;
                return (
                  <div
                    key={card.id}
                    onClick={() => handleFocusCard(card.id)}
                    className={`glass-card rounded-[24px] p-5 relative overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                      card.heightClass || "min-h-[220px]"
                    } ${getAccentClass(card.accent, isFocused)}`}
                  >
                    {/* Shadow / Glow Overlay when focused */}
                    {isFocused && (
                      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-primary via-indigo-400 to-brand-primary shadow-glow"></div>
                    )}

                    {/* Image block link */}
                    {card.imageUrl && (
                      <div className="absolute inset-0 z-0">
                        <img
                          src={card.imageUrl}
                          alt={card.title}
                          className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-all"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/70 to-slate-950"></div>
                      </div>
                    )}

                    <div className="relative z-10 flex justify-between items-start gap-2">
                      <div className="flex flex-col gap-0.5">
                        <span className={`text-[9px] uppercase tracking-widest font-black ${isFocused ? "text-white" : "text-slate-400"}`}>
                          {card.subtitle}
                        </span>
                        <h4 className="text-sm text-white font-extrabold leading-tight tracking-tight mt-0.5">
                          {card.title}
                        </h4>
                      </div>

                      {card.badge && (
                        <span className={`px-2.5 py-0.5 border rounded-full text-[8px] font-extrabold uppercase tracking-wider ${getBadgeAccentClass(card.accent)}`}>
                          {card.badge}
                        </span>
                      )}
                    </div>

                    {/* Dangerous Inner HTML rendering client content */}
                    <div className="relative z-10 my-4 text-xs">
                      {card.htmlContent ? (
                        <div
                          dangerouslySetInnerHTML={{ __html: card.htmlContent }}
                          className="space-y-2 text-slate-300 font-normal leading-relaxed overflow-x-auto text-left"
                        />
                      ) : (
                        <p className="text-slate-500 italic text-[11px]">No widget HTML code provided. Type code on the right.</p>
                      )}
                    </div>

                    <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/5 mt-auto text-[10px]">
                      <span className="font-mono text-slate-500">ID: {card.id}</span>
                      {isFocused ? (
                        <span className="px-2 py-0.5 bg-indigo-500 text-white rounded text-[8px] font-black tracking-wider uppercase flex items-center gap-1 animate-pulse">
                          <span>EDITING</span>
                          <span className="w-1 h-1 bg-white rounded-full animate-ping"></span>
                        </span>
                      ) : (
                        <span className="text-slate-500 hover:text-white transition-colors uppercase font-bold text-[8px] tracking-wider">Configure Card</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (3 cols): Visual Card Builder Editor & Content Input form */}
        <div className="xl:col-span-3 space-y-6">
          
          {/* Section 1: Template Title & Master metadata block */}
          <div className="bg-brand-container-lowest border border-brand-outline-variant/15 rounded-3xl p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-brand-outline-variant/10">
              <span className="text-xs font-black text-orange-300 tracking-wider uppercase font-mono">3. Document Settings</span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-bold">Metadata</span>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Master Screen Name</label>
                <input
                  type="text"
                  value={editorTitle}
                  onChange={(e) => setEditorTitle(e.target.value)}
                  placeholder="e.g. Yield Summary & Field Cam"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Grouping/Category Label</label>
                <input
                  type="text"
                  value={editorCategory}
                  onChange={(e) => setEditorCategory(e.target.value)}
                  placeholder="e.g. Irrigation Planner"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
                />
              </div>

              {/* SAVE ACTION CTA */}
              <button
                onClick={handleSaveScreen}
                className={`w-full py-3 px-4 rounded-xl font-extrabold text-xs tracking-wider uppercase border flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                  isSavedIndicator
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                    : "bg-brand-primary hover:bg-brand-primary/95 text-white border-brand-primary shadow-xl hover:-translate-y-0.5"
                }`}
              >
                {isSavedIndicator ? <Check className="w-4 h-4 animate-bounce" /> : <FolderPlus className="w-4 h-4 text-white" />}
                <span>{isSavedIndicator ? "Screen Layout Saved!" : "Save Layout Screen"}</span>
              </button>
            </div>
          </div>

          {/* Section 2: Component Customizer Builder inputs */}
          <div className="bg-brand-container-lowest border border-brand-outline-variant/15 rounded-3xl p-5 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-brand-outline-variant/10">
              <span className="text-xs font-black text-indigo-300 tracking-wider uppercase font-mono flex items-center gap-1">
                <Code className="w-3.5 h-3.5" /> 4. Configure Focused Card
              </span>
              <span className="text-[10px] bg-slate-800 text-indigo-300 px-2.5 py-0.5 rounded-full font-bold font-mono uppercase">
                {selectedCardId}
              </span>
            </div>

            {/* Selecting card from dropdown as well as visual pointer click */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Select Active Designing Card</label>
              <select
                value={selectedCardId}
                onChange={(e) => setSelectedCardId(e.target.value)}
                className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-primary cursor-pointer font-bold"
              >
                {editorCards.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id} - {c.title || "Untitled Card"}
                  </option>
                ))}
              </select>
            </div>

            {/* Editing state fields */}
            <div className="space-y-4 pt-1">
              {/* Heading */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Title Text</label>
                <input
                  type="text"
                  value={activeCard.title}
                  onChange={(e) => handleUpdateCardField("title", e.target.value)}
                  placeholder="Card main header"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                />
              </div>

              {/* Subheading */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Subtitle Overlay</label>
                <input
                  type="text"
                  value={activeCard.subtitle}
                  onChange={(e) => handleUpdateCardField("subtitle", e.target.value)}
                  placeholder="Secondary indicator"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                />
              </div>

              {/* Top Status Badge */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Badge Content Text</label>
                <input
                  type="text"
                  value={activeCard.badge || ""}
                  onChange={(e) => handleUpdateCardField("badge", e.target.value)}
                  placeholder="e.g. LIVE, FAULT, ACTIVE"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                />
              </div>

              {/* Accent style picker */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Glow Accent Theme Color</label>
                <div className="grid grid-cols-4 gap-2 text-center mt-1">
                  {(["indigo", "emerald", "pink", "orange"] as const).map((accent) => {
                    const isColSelected = activeCard.accent === accent;
                    const accentStyles = {
                      indigo: "bg-indigo-500 border-indigo-400 ring-indigo-500/20 text-indigo-100",
                      emerald: "bg-emerald-500 border-emerald-400 ring-emerald-500/20 text-emerald-100",
                      pink: "bg-pink-500 border-pink-400 ring-pink-500/20 text-pink-100",
                      orange: "bg-amber-500 border-amber-400 ring-amber-500/20 text-amber-100"
                    };
                    return (
                      <button
                        key={accent}
                        onClick={() => handleUpdateCardField("accent", accent)}
                        className={`py-1.5 text-[9px] font-extrabold uppercase rounded-lg border text-white transition-all cursor-pointer ${
                          isColSelected
                            ? "ring-2 ring-offset-2 ring-offset-slate-900 border-white " + accentStyles[accent]
                            : "bg-transparent border-white/10 text-slate-400 hover:border-white/20"
                        }`}
                      >
                        {accent}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Image Dynamic Link URL */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Dynamic Background Image URL</label>
                <input
                  type="text"
                  value={activeCard.imageUrl || ""}
                  onChange={(e) => handleUpdateCardField("imageUrl", e.target.value)}
                  placeholder="Paste URL (or select preset above)"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                />
                <span className="block text-[9px] text-slate-500 mt-1 leading-normal font-mono">
                  This background image updates dynamically in the layout preview.
                </span>
              </div>

              {/* HTML code textarea workspace */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Card Grid Content HTML</label>
                  <span className="text-[9px] bg-slate-900 text-indigo-400 px-1.5 py-0.5 rounded font-bold font-mono">HTML OK</span>
                </div>
                <textarea
                  value={activeCard.htmlContent || ""}
                  onChange={(e) => handleUpdateCardField("htmlContent", e.target.value)}
                  rows={8}
                  placeholder="<div class='text-white'>...</div>"
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-3 text-[11px] text-indigo-100 font-mono focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 leading-normal"
                ></textarea>
                <div className="p-3 bg-indigo-950/15 border border-indigo-500/10 rounded-2xl flex gap-2 w-full mt-2">
                  <Info className="w-4 h-4 text-indigo-300 shrink-0 mt-0.5" />
                  <p className="text-[9px] text-indigo-200/80 leading-normal">
                    You can use Tailwind classes: <code className="text-white">font-mono</code>, <code className="text-emerald-400">text-emerald-400</code>, <code className="text-white">bg-white/5</code> inside this snippet workspace.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* FULL SCREEN DOCK/PROJECTION MODE OVERLAY */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col justify-between animate-fadeIn text-white p-8 overflow-y-auto">
          {/* Header controls overlay */}
          <div className="flex justify-between items-center border-b border-white/10 pb-5 mb-8">
            <div className="flex items-center gap-4">
              <span className="p-3 bg-brand-primary rounded-2xl text-white shadow-xl">
                <LayoutGrid className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-mono">
                  Live Screening Projection Engine
                </span>
                <h3 className="text-2xl font-black text-white leading-tight">
                  {editorTitle || "Custom Field Monitor"}
                </h3>
              </div>
              <span className="px-3 py-1 bg-brand-secondary/20 text-brand-on-secondary-container border border-brand-secondary/20 rounded-full text-xs font-bold uppercase tracking-wider">
                {editorCategory}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsFullscreen(false)}
                className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 font-extrabold text-xs tracking-wider uppercase rounded-xl transition-colors cursor-pointer shadow-lg shadow-indigo-500/10 flex items-center gap-2"
              >
                <Minimize2 className="w-4.5 h-4.5 text-white" /> Exit Projection Mode
              </button>
            </div>
          </div>

          {/* Full Screen Grid Layout Container */}
          <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full py-6">
            <div className={`grid ${activePreset.gridColsClass} w-full`}>
              {editorCards.map((card) => (
                <div
                  key={card.id}
                  className={`glass p-8 rounded-[36px] relative overflow-hidden flex flex-col justify-between ${
                    card.heightClass || "min-h-[300px]"
                  } border-2 hover:scale-[1.01] transition-transform`}
                  style={{
                    boxShadow: card.accent === "indigo" ? "0 0 40px rgba(99, 102, 241, 0.15)" :
                               card.accent === "pink" ? "0 0 40px rgba(236, 72, 153, 0.15)" :
                               card.accent === "emerald" ? "0 0 40px rgba(16, 185, 129, 0.15)" :
                               "0 0 40px rgba(245, 158, 11, 0.15)"
                  }}
                >
                  {/* Image Background */}
                  {card.imageUrl && (
                    <div className="absolute inset-0 z-0">
                      <img
                        src={card.imageUrl}
                        alt={card.title}
                        className="w-full h-full object-cover opacity-25"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/85 to-slate-950"></div>
                    </div>
                  )}

                  <div className="relative z-10 flex justify-between items-start gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                        {card.subtitle}
                      </span>
                      <h4 className="text-xl font-light text-white tracking-tight">
                        {card.title}
                      </h4>
                    </div>

                    {card.badge && (
                      <span className={`px-3 py-1 border rounded-full text-[9px] font-black tracking-wider uppercase ${getBadgeAccentClass(card.accent)}`}>
                        {card.badge}
                      </span>
                    )}
                  </div>

                  {/* Dangerous HTML inside projected card */}
                  <div className="relative z-10 my-6 text-sm">
                    {card.htmlContent ? (
                      <div
                        dangerouslySetInnerHTML={{ __html: card.htmlContent }}
                        className="space-y-3 text-slate-200"
                      />
                    ) : (
                      <p className="text-slate-500 italic text-xs">No widget HTML set.</p>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/5 text-[10px] text-slate-500 font-mono">
                    <span>SECTOR TARGET: {card.id}</span>
                    <span className="uppercase text-slate-400 font-black tracking-widest">Active Screen Loop</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer of Projection View */}
          <div className="mt-12 text-center text-xs text-slate-500 font-medium">
            <p>Crop Sys 13 Pro Projection Desk • {new Date().toLocaleTimeString()} • Secured Telemetry Loop Active</p>
          </div>
        </div>
      )}
    </div>
  );
}
