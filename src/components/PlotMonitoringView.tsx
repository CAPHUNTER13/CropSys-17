/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import {
  Sprout,
  Calendar,
  Map,
  Edit3,
  Thermometer,
  Sparkles,
  ArrowRight,
  TrendingUp,
  X,
  Plus,
  Compass,
  Satellite,
  Grid,
  Image as ImageIcon,
  CheckCircle,
  FileText
} from "lucide-react";
import { Plot, InterventionLog, FieldImage, UpcomingTask } from "../types";

interface PlotMonitoringViewProps {
  plots: Plot[];
  activePlot: Plot;
  interventionLogs: InterventionLog[];
  fieldImages: FieldImage[];
  upcomingTasks: UpcomingTask[];
  temp: number;
  moisture: number;
  onAddLog: (log: Omit<InterventionLog, "id">) => void;
  onAddImage: (img: Omit<FieldImage, "id">) => void;
  onRescheduleTask: (taskId: string, newDate: string) => void;
  onUpdatePlotMetadata: (plotId: string, updatedFields: Partial<Plot>) => void;
  onSwitchToDashboardTab: () => void;
}

export default function PlotMonitoringView({
  plots,
  activePlot,
  interventionLogs,
  fieldImages,
  upcomingTasks,
  temp,
  moisture,
  onAddLog,
  onAddImage,
  onRescheduleTask,
  onUpdatePlotMetadata,
  onSwitchToDashboardTab,
}: PlotMonitoringViewProps) {
  const [chartRange, setChartRange] = useState<"3m" | "ytd">("3m");
  const [logFilter, setLogFilter] = useState<"all" | "manual" | "automated" | "inspection">("all");
  const [showManageModal, setShowManageModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState<string | null>(null);

  // Manage plot fields state
  const [metaName, setMetaName] = useState(activePlot.name);
  const [metaVariety, setMetaVariety] = useState(activePlot.variety);
  const [metaPlanted, setMetaPlanted] = useState(activePlot.plantingDate);
  const [metaNitrogen, setMetaNitrogen] = useState(activePlot.nitrogenLevel);

  // Reschedule state
  const [rescheduleDate, setRescheduleDate] = useState("");

  // Simulated image upload ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateMeta = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePlotMetadata(activePlot.id, {
      name: metaName,
      variety: metaVariety,
      plantingDate: metaPlanted,
      nitrogenLevel: metaNitrogen as any,
    });
    setShowManageModal(false);
  };

  const handleRescheduleSubmit = (taskId: string) => {
    if (!rescheduleDate) return;
    onRescheduleTask(taskId, rescheduleDate);
    setShowRescheduleModal(null);
    setRescheduleDate("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onAddImage({
          url: event.target.result as string,
          title: `UPLOADED - ${file.name.toUpperCase().substring(0, 15)}`,
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        });
      }
    };
    reader.readAsDataURL(file);
  };

  // SVG Chart Bars Mock Data
  const chartBars3M = [
    { label: "Apr 12", val: 32, labelH: "3.2m", leafIdx: "2.1" },
    { label: "Apr 28", val: 45, labelH: "3.4m", leafIdx: "2.3" },
    { label: "May 05", val: 38, labelH: "3.6m", leafIdx: "2.4" },
    { label: "May 20", val: 51, labelH: "3.8m", leafIdx: "2.8" },
    { label: "May 28", val: 68, labelH: "4.1m", leafIdx: "3.1" },
    { label: "Jun 10", val: 75, labelH: "4.3m", leafIdx: "3.2" },
    { label: "Jun 15", val: 70, labelH: "4.4m", leafIdx: "3.4" },
    { label: "Jul 01", val: 92, labelH: "4.8m", leafIdx: "3.8", max: true },
  ];

  const chartBarsYTD = [
    { label: "Jan", val: 12, labelH: "1.2m", leafIdx: "0.8" },
    { label: "Feb", val: 18, labelH: "1.8m", leafIdx: "1.1" },
    { label: "Mar", val: 28, labelH: "2.5m", leafIdx: "1.5" },
    { label: "Apr", val: 42, labelH: "3.1m", leafIdx: "2.1" },
    { label: "May", val: 65, labelH: "3.9m", leafIdx: "2.9" },
    { label: "Jun", val: 82, labelH: "4.5m", leafIdx: "3.5" },
    { label: "Jul", val: 95, labelH: "4.9m", leafIdx: "3.9", max: true },
  ];

  const activeBars = chartRange === "3m" ? chartBars3M : chartBarsYTD;

  // Filter logs
  const filteredLogs = interventionLogs.filter((log) => {
    if (logFilter === "all") return true;
    return log.type === logFilter;
  });

  return (
    <div className="space-y-8 animate-fadeIn" id="plot-monitoring-view">
      {/* Header section with Metadata and controls */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-on-surface-variant/80 uppercase tracking-widest">
            <span>Plot Monitoring</span>
            <span>/</span>
            <span className="text-brand-primary">{activePlot.codeName}</span>
          </div>
          <h2 className="text-3xl font-black text-brand-primary tracking-tight mt-1.5">{activePlot.name}</h2>
          
          <div className="flex flex-wrap gap-2.5 mt-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-tertiary/10 text-brand-tertiary rounded-full text-xs font-bold border border-brand-tertiary/20">
              <Sprout className="w-3.5 h-3.5 text-brand-tertiary" />
              <span>{activePlot.healthStatus}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-container-highest/60 text-brand-on-secondary-container rounded-full text-xs font-bold border border-brand-outline-variant/20">
              <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
              <span>Planted: {activePlot.plantingDate}</span>
            </span>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={onSwitchToDashboardTab}
            className="px-5 py-2.5 border border-brand-primary text-brand-primary rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-brand-primary/5 transition-colors cursor-pointer outline-none shadow-xs"
          >
            <Map className="w-4.5 h-4.5" />
            <span>Map Grid</span>
          </button>
          <button
            onClick={() => {
              setMetaName(activePlot.name);
              setMetaVariety(activePlot.variety);
              setMetaPlanted(activePlot.plantingDate);
              setMetaNitrogen(activePlot.nitrogenLevel);
              setShowManageModal(true);
            }}
            className="px-5 py-2.5 bg-brand-primary text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-brand-primary/95 transition-all cursor-pointer outline-none shadow-xs"
          >
            <Edit3 className="w-4.5 h-4.5" />
            <span>Manage Plot</span>
          </button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Growth Tracking Graphic Chart Box */}
        <div className="lg:col-span-8 bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg font-black text-brand-secondary">Growth Tracking</h3>
              <p className="text-xs text-brand-on-surface-variant font-medium">Height and leaf area index development (Sentinel-2 calibrate)</p>
            </div>
            <select
              value={chartRange}
              onChange={(e) => setChartRange(e.target.value as any)}
              className="bg-brand-container-highest/50 border-0 focus:ring-1 focus:ring-brand-primary text-xs font-bold py-1.5 pl-3.5 pr-8 rounded-lg outline-none cursor-pointer"
            >
              <option value="3m">Last 3 Months</option>
              <option value="ytd">Year to Date (YTD)</option>
            </select>
          </div>

          {/* SVG Custom Interactive Chart */}
          <div className="h-64 relative flex items-end justify-between gap-2.5 px-3 border-b border-brand-outline-variant/15 pb-2">
            {/* Guide Grid Y lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="border-b border-brand-outline"></div>
              <div className="border-b border-brand-outline"></div>
              <div className="border-b border-brand-outline"></div>
              <div className="border-b border-brand-outline"></div>
            </div>

            {/* Custom Bars Map */}
            {activeBars.map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center group relative cursor-pointer z-10 h-full justify-end">
                {/* Popover Hover details */}
                <div className="absolute bottom-[102%] opacity-0 group-hover:opacity-100 transition-opacity bg-brand-on-surface text-white p-2.5 rounded-lg text-[10px] w-28 text-center pointer-events-none z-50 shadow-md">
                  <p className="font-bold text-brand-on-primary-container">{bar.label}</p>
                  <p className="mt-1">Height: <strong className="font-mono text-white">{bar.labelH}</strong></p>
                  <p>Leaf Index: <strong className="font-mono text-white">{bar.leafIdx} LAI</strong></p>
                </div>

                {/* Growth bar segment */}
                <div
                  className={`w-full rounded-t-sm transition-all duration-500 hover:brightness-105 ${
                    bar.max ? "bg-brand-primary" : "bg-brand-on-primary-container/70"
                  }`}
                  style={{ height: `${bar.val}%` }}
                >
                  {bar.max && (
                    <div className="text-center font-bold text-[9px] text-white pt-1">
                      MAX
                    </div>
                  )}
                </div>

                {/* Label indicator bottom */}
                <span className="text-[10px] font-bold text-brand-on-surface-variant font-mono mt-3 leading-none truncate w-full text-center">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Current vitals & Upcoming task Column panel */}
        <div className="lg:col-span-4 space-y-6">
          {/* Soil status vitals list */}
          <div className="bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm p-6">
            <h4 className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-4">Current Vitals</h4>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 bg-brand-container rounded-xl">
                <div className="flex items-center gap-3">
                  <Sprout className="w-5 h-5 text-brand-primary" />
                  <span className="text-xs font-bold">Soil Moisture</span>
                </div>
                <span className="font-mono font-bold text-brand-primary">{activePlot.id === "plot-1" ? moisture : activePlot.soilMoisture}% VWC</span>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-brand-container rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-brand-secondary font-bold text-lg leading-none">🌡️</span>
                  <span className="text-xs font-bold">Ambient Temp</span>
                </div>
                <span className="font-mono font-bold text-brand-primary">{activePlot.id === "plot-1" ? temp : activePlot.ambientTemp}°C</span>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-brand-container rounded-xl">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-brand-secondary" />
                  <span className="text-xs font-bold">Nutritional Level</span>
                </div>
                <span className="font-bold text-brand-primary">{activePlot.nitrogenLevel}</span>
              </div>
            </div>
          </div>

          {/* Upcoming Scheduled Task block */}
          {upcomingTasks.length > 0 && (
            <div className="bg-brand-secondary-container/25 rounded-3xl border border-brand-secondary/10 p-6 flex flex-col justify-between min-h-[140px]">
              <div>
                <h4 className="text-[11px] font-bold text-brand-on-secondary-container/90 uppercase tracking-wider mb-2 leading-none">
                  UPCOMING WORK EVENT
                </h4>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-11 h-11 bg-brand-secondary text-white rounded-xl flex items-center justify-center shadow-lg font-bold">
                    <span>⚡</span>
                  </div>
                  <div>
                    <p className="font-extrabold text-brand-on-secondary-container text-xs">{upcomingTasks[0].title}</p>
                    <p className="text-[11px] text-brand-on-surface-variant font-medium mt-1">Scheduled: {upcomingTasks[0].scheduledTime}</p>
                    <button
                      onClick={() => {
                        setRescheduleDate(upcomingTasks[0].scheduledTime);
                        setShowRescheduleModal(upcomingTasks[0].id);
                      }}
                      className="mt-3.5 text-xs font-bold text-brand-secondary hover:text-brand-primary underline underline-offset-4 cursor-pointer outline-none"
                    >
                      Reschedule Action
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Timeline Section and Field Photo Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Intervention log list (Interactive with filters) */}
        <section className="lg:col-span-5 bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm p-6 flex flex-col h-[480px]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-black text-brand-secondary">Intervention Log</h3>
              <p className="text-[10px] text-brand-on-surface-variant mt-0.5">Historical field modifications</p>
            </div>
          </div>

          {/* filter bubbles */}
          <div className="flex gap-1 overflow-x-auto pb-3.5 border-b border-brand-outline-variant/10 mb-4 whitespace-nowrap scrollbar-none">
            {(["all", "manual", "automated", "inspection"] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setLogFilter(filter)}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg uppercase tracking-wider transition-all cursor-pointer outline-none ${
                  logFilter === filter
                    ? "bg-brand-primary text-white scale-[0.98]"
                    : "bg-brand-container text-brand-on-surface-variant hover:bg-brand-container-highest"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Timeline scrolling element */}
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-5 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-brand-outline-variant/30">
            {filteredLogs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-brand-on-surface-variant py-8">
                <FileText className="w-8 h-8 text-brand-outline mx-auto mb-2 opacity-50" />
                <p className="font-bold text-xs">No matching logs</p>
                <p className="text-[10px] mt-0.5">Use "Quick Log" to trigger a new entry.</p>
              </div>
            ) : (
              filteredLogs.map((log) => (
                <div key={log.id} className="relative pl-10 animate-fadeIn">
                  <div className="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-brand-primary ring-4 ring-brand-surface shrink-0" />
                  <p className="text-[10px] font-mono font-bold text-brand-on-surface-variant/70 mb-0.5">{log.date}</p>
                  <h5 className="font-extrabold text-brand-on-surface text-xs leading-snug">{log.title}</h5>
                  <p className="text-[11px] text-brand-on-surface-variant/90 mt-1 leading-snug">{log.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {log.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-brand-container-highest text-brand-on-secondary-container rounded text-[9px] font-black uppercase tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Photo Gallery & NDVI satellites update */}
        <section className="lg:col-span-7 bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm p-6 flex flex-col h-[480px]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-black text-brand-secondary">Field Imagery</h3>
              <p className="text-[11px] text-brand-on-surface-variant mt-0.5">High-contrast visuals from field crop inspect</p>
            </div>
            <div className="flex items-center gap-1 bg-brand-container p-1 rounded-lg">
              <button className="p-1 px-2 rounded hover:bg-brand-container-highest/60 text-brand-primary shrink-0 transition-all text-xs font-bold leading-none flex items-center gap-1 cursor-pointer">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>

          {/* Photo Gallery grid items */}
          <div className="grid grid-cols-3 gap-3">
            {fieldImages.map((img) => (
              <div key={img.id} className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer border border-brand-outline-variant/20 shadow-xs bg-brand-container">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2</p>">
                  <span className="text-white text-[9px] font-black uppercase tracking-wider">{img.title}</span>
                  <span className="text-white/70 text-[8px] font-mono leading-none mt-0.5">{img.date}</span>
                </div>
              </div>
            ))}

            {/* upload Photo block */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="group aspect-square rounded-2xl border-2 border-dashed border-brand-outline-variant hover:border-brand-primary hover:bg-brand-primary/5 transition-all flex flex-col items-center justify-center cursor-pointer bg-brand-container/40 p-2 text-center"
            >
              <Compass className="w-8 h-8 text-brand-on-surface-variant group-hover:text-brand-primary transition-colors stroke-[1.5]" />
              <span className="text-[11px] font-bold text-brand-on-surface-variant group-hover:text-brand-primary mt-2">Upload Photo</span>
              <span className="text-[9px] text-brand-on-surface-variant/60 leading-none mt-0.5">Drag &amp; Drop file</span>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>
          </div>

          {/* NDVI satellite alert at footer of photogallery */}
          <div className="mt-auto p-4 bg-brand-primary/5 rounded-2xl border border-brand-primary/10 flex items-center gap-4">
            <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary shrink-0">
              <Satellite className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-brand-primary leading-none">Satellite NDVI Biomass Map</p>
              <p className="text-[11px] text-brand-on-surface-variant/90 leading-tight mt-1.5">New sentinel spectral signature available (Captured 2h ago)</p>
            </div>
            <button className="text-brand-primary font-bold text-xs hover:underline shrink-0 px-2.5 py-1.5 bg-white border border-brand-outline-variant/35 rounded-lg">
              Analyze
            </button>
          </div>
        </section>
      </div>

      {/* --- INLINE MANAGING MODALS --- */}
      {/* Manage plot details */}
      {showManageModal && (
        <div className="fixed inset-0 bg-brand-on-surface/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/30 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowManageModal(false)}
              className="absolute right-4 top-4 p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-black text-brand-primary flex items-center gap-2">
              <Edit3 className="w-5 h-5" /> Coordinate: {activePlot.codeName}
            </h3>
            
            <form onSubmit={handleUpdateMeta} className="mt-4 space-y-4 text-xs font-bold">
              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Plot Name</label>
                <input
                  type="text"
                  value={metaName}
                  onChange={(e) => setMetaName(e.target.value)}
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Fruit Variety</label>
                <input
                  type="text"
                  value={metaVariety}
                  onChange={(e) => setMetaVariety(e.target.value)}
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-35">
                <div>
                  <label className="block text-brand-on-surface-variant mb-1.5">Planting Date</label>
                  <input
                    type="text"
                    value={metaPlanted}
                    onChange={(e) => setMetaPlanted(e.target.value)}
                    placeholder="e.g. Mar 2021"
                    className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-brand-on-surface-variant mb-1.5">Nutrition State</label>
                  <select
                    value={metaNitrogen}
                    onChange={(e) => setMetaNitrogen(e.target.value)}
                    className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-semibold focus:ring-2 focus:ring-brand-primary outline-none"
                  >
                    <option value="Optimal">Optimal</option>
                    <option value="Low">Low Nutrition</option>
                    <option value="Decline">Decline Risk</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowManageModal(false)}
                  className="flex-1 py-3 bg-brand-container hover:bg-brand-container-highest border border-brand-outline-variant/20 rounded-xl font-extrabold text-brand-on-surface transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl font-extrabold border border-brand-primary transition-all"
                >
                  Save Coordinates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reschedule Task Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-brand-on-surface/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/30 rounded-3xl max-w-xs w-full p-5 shadow-2xl relative animate-scaleUp">
            <h4 className="text-sm font-black text-brand-primary mb-3">Reschedule Maintenance</h4>
            <p className="text-[11px] text-brand-on-surface-variant mb-4">Input a new custom date, time, or frequency for this irrigation cycle.</p>
            
            <div className="space-y-4">
              <input
                type="text"
                value={rescheduleDate}
                onChange={(e) => setRescheduleDate(e.target.value)}
                placeholder="e.g. July 04 2026, 05:00 AM"
                className="w-full bg-brand-container border border-brand-outline-variant/35 p-2.5 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-brand-primary outline-none"
              />
              
              <div className="flex gap-2 text-xs font-bold">
                <button
                  onClick={() => setShowRescheduleModal(null)}
                  className="flex-1 py-2.5 bg-brand-container border border-brand-outline-variant/20 rounded-xl text-brand-on-surface"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleRescheduleSubmit(showRescheduleModal)}
                  className="flex-1 py-2.5 bg-brand-primary text-white rounded-xl border border-brand-primary"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
