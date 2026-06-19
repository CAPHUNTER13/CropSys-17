/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Activity,
  BatteryCharging,
  AlertTriangle,
  Search,
  CheckCircle,
  Thermometer,
  Droplets,
  Wind,
  Wifi,
  MoreVertical,
  PlusCircle,
  Settings2,
  Trash2,
  Lock,
  Compass,
  AlertCircle
} from "lucide-react";
import { Sensor, Alert } from "../types";

interface AlertsSensorsViewProps {
  sensors: Sensor[];
  activeAlerts: Alert[];
  searchQuery: string;
  onAcknowledgeAlert: (id: string) => void;
  onSimulateFault: (sensorId: string) => void;
  onAddSensor: (sensor: Omit<Sensor, "status">) => void;
  onDeleteSensor: (id: string) => void;
  onSwitchToDashboardTab: () => void;
  frostThreshold: number;
  onFrostThresholdChange: (val: number) => void;
  irrigationThreshold: number;
  onIrrigationThresholdChange: (val: number) => void;
  frostRuleEnabled: boolean;
  onFrostRuleToggle: (val: boolean) => void;
  irrigationRuleEnabled: boolean;
  onIrrigationRuleToggle: (val: boolean) => void;
  temp: number;
  moisture: number;
}

export default function AlertsSensorsView({
  sensors,
  activeAlerts,
  searchQuery,
  onAcknowledgeAlert,
  onSimulateFault,
  onAddSensor,
  onDeleteSensor,
  onSwitchToDashboardTab,
  frostThreshold,
  onFrostThresholdChange,
  irrigationThreshold,
  onIrrigationThresholdChange,
  frostRuleEnabled,
  onFrostRuleToggle,
  irrigationRuleEnabled,
  onIrrigationRuleToggle,
  temp,
  moisture,
}: AlertsSensorsViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Add Sensor Form State
  const [newId, setNewId] = useState("");
  const [newLoc, setNewLoc] = useState("");
  const [newType, setNewType] = useState<"temp" | "moisture" | "wind">("temp");
  const [newRawVal, setNewRawVal] = useState(20);

  // Search filter
  const filteredSensors = sensors.filter((s) => {
    const term = searchQuery.toLowerCase();
    return s.id.toLowerCase().includes(term) || s.location.toLowerCase().includes(term);
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newId || !newLoc) return;

    let metricLabel = "Temperature";
    let metricValue = `${newRawVal}°C`;
    if (newType === "moisture") {
      metricLabel = "Moisture";
      metricValue = `${newRawVal}% VWC`;
    } else if (newType === "wind") {
      metricLabel = "Wind Speed";
      metricValue = `${newRawVal} km/h`;
    }

    onAddSensor({
      id: newId.toUpperCase(),
      name: newId.toUpperCase(),
      location: newLoc,
      metricLabel,
      metricValue,
      rawValue: newRawVal,
      battery: 100,
      signal: 4,
      type: newType,
    });

    setShowAddModal(false);
    setNewId("");
    setNewLoc("");
  };

  // Helper values
  const avgBattery = Math.round(sensors.reduce((acc, curr) => acc + curr.battery, 0) / sensors.length);

  return (
    <div className="space-y-8 animate-fadeIn" id="alerts-sensors-view">
      {/* Tab Title */}
      <div>
        <h2 className="text-2xl font-black text-brand-primary tracking-tight">Alerts &amp; Sensors</h2>
        <p className="text-xs text-brand-on-surface-variant font-medium mt-1">Real-time metrics, node battery tracking, and threshold alarm toggles.</p>
      </div>

      {/* Top Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-brand-container-lowest p-5 rounded-2xl border border-brand-outline-variant/10 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
            <Activity className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-brand-on-surface-variant/70 leading-none">Active Sensors</p>
            <p className="text-lg font-black text-brand-primary mt-1.5">{sensors.filter((s) => s.status !== "Offline").length} / {sensors.length}</p>
          </div>
        </div>

        <div className="bg-brand-container-lowest p-5 rounded-2xl border border-brand-outline-variant/10 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 bg-brand-tertiary/10 rounded-xl flex items-center justify-center text-brand-tertiary">
            <BatteryCharging className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-brand-on-surface-variant/70 leading-none">Avg. Node Battery</p>
            <p className="text-lg font-black text-brand-primary mt-1.5">{avgBattery}% Capacity</p>
          </div>
        </div>

        <div className="bg-brand-container-lowest p-5 rounded-2xl border border-brand-outline-variant/10 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 bg-brand-error/10 rounded-xl flex items-center justify-center text-brand-error animate-pulse">
            <AlertTriangle className="w-5.5 h-5.5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-brand-on-surface-variant/70 leading-none">Critical Alarms</p>
            <p className="text-lg font-black text-brand-error mt-1.5">{activeAlerts.length} Active</p>
          </div>
        </div>
      </div>

      {/* Content Layout: High density Table Left & Notifications Sliders on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table Column */}
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="p-5 border-b border-brand-outline-variant/10 flex justify-between items-center bg-brand-container-lowest">
              <div>
                <h3 className="text-sm font-black text-brand-primary">IoT Sensor Network</h3>
                <p className="text-[10px] text-brand-on-surface-variant">Active coordinate nodes</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-1 text-[11px] font-black text-brand-primary bg-brand-primary/10 border border-brand-primary/20 hover:bg-brand-primary/25 px-2.5 py-1.5 rounded-lg outline-none cursor-pointer transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Deploy Node</span>
              </button>
            </div>

            {/* High-density grid table */}
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left">
                <thead className="bg-brand-container-low text-brand-on-surface-variant uppercase text-[10px] font-extrabold tracking-wider border-b border-brand-outline-variant/10">
                  <tr>
                    <th className="px-5 py-3">Sensor Node &amp; Loc</th>
                    <th className="px-5 py-3 text-center">Metric stream</th>
                    <th className="px-5 py-3 text-center">Telemetry</th>
                    <th className="px-5 py-3 text-center">Battery</th>
                    <th className="px-5 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-outline-variant/10 text-xs">
                  {filteredSensors.map((sensor) => {
                    // Batter progress styling
                    const isLowBattery = sensor.battery <= 15;
                    const batteryColor = isLowBattery
                      ? "bg-brand-error"
                      : sensor.battery < 50
                      ? "bg-brand-secondary"
                      : "bg-brand-primary";

                    // Status badge mapping
                    let badgeStyles = "bg-brand-tertiary/10 text-brand-tertiary border-brand-tertiary/20";
                    if (sensor.status === "Low") {
                      badgeStyles = "bg-brand-secondary-container text-brand-on-secondary-container border-brand-secondary/20 animate-pulse";
                    } else if (sensor.status === "Offline") {
                      badgeStyles = "bg-brand-container-highest/60 text-brand-on-surface-variant/90 border-brand-outline-variant/25 font-mono";
                    }

                    return (
                      <tr key={sensor.id} className="hover:bg-brand-container/20 group transition-all">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="p-2 bg-brand-container rounded-lg text-brand-primary shrink-0">
                              {sensor.type === "temp" && <Thermometer className="w-4 h-4" />}
                              {sensor.type === "moisture" && <Droplets className="w-4 h-4" />}
                              {sensor.type === "wind" && <Wind className="w-4 h-4" />}
                            </span>
                            <div className="min-w-0">
                              <p className="font-extrabold text-brand-on-surface truncate">{sensor.id}</p>
                              <p className="text-[10px] text-brand-on-surface-variant/70 leading-none mt-0.5 truncate">{sensor.location}</p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-3.5 text-center">
                          <span className="font-extrabold text-brand-primary font-mono text-xs">
                            {sensor.id === "TEMP-N01" && sensor.status !== "Offline" ? `${temp}°C` : sensor.metricValue}
                          </span>
                        </td>

                        <td className="px-5 py-3.5 text-center">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border leading-none ${badgeStyles}`}>
                            {sensor.status === "Offline" ? "Inactive" : sensor.status}
                          </span>
                        </td>

                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-12 h-1.5 bg-brand-container-highest rounded-full overflow-hidden shrink-0">
                              <div className={`h-full ${batteryColor}`} style={{ width: `${sensor.battery}%` }}></div>
                            </div>
                            <span className="text-[10px] text-brand-on-surface-variant/80 font-mono leading-none">
                              {sensor.battery}%
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-3.5 text-center relative">
                          <button
                            onClick={() => setActiveMenuId(activeMenuId === sensor.id ? null : sensor.id)}
                            className="p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors outline-none cursor-pointer"
                          >
                            <MoreVertical className="w-4.5 h-4.5" />
                          </button>

                          {/* Float Context Action menu */}
                          {activeMenuId === sensor.id && (
                            <div className="absolute right-8 top-10 w-44 bg-brand-container-lowest border border-brand-outline-variant/30 rounded-xl shadow-xl p-1 z-50 text-left text-[11px] animate-scaleUp">
                              <button
                                onClick={() => {
                                  onSimulateFault(sensor.id);
                                  setActiveMenuId(null);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-brand-on-secondary-container hover:bg-brand-secondary-container/30 rounded-lg outline-none cursor-pointer text-left font-bold"
                              >
                                <Lock className="w-3.5 h-3.5" />
                                <span>Simulate Fault</span>
                              </button>
                              <button
                                onClick={() => {
                                  onDeleteSensor(sensor.id);
                                  setActiveMenuId(null);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-brand-error hover:bg-brand-error-container/20 rounded-lg outline-none cursor-pointer text-left font-bold"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>De-register Node</span>
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Alarm Rule Threshold Toggles configurations */}
          <section className="space-y-4">
            <h3 className="text-sm font-extrabold text-brand-primary flex items-center gap-1.5">
              <Settings2 className="w-4.5 h-4.5 text-brand-primary" /> Threshold Configurations
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Frost Warning Rule Card */}
              <div
                className={`bg-brand-container-lowest border p-5 rounded-3xl shadow-xs transition-opacity duration-300 ${
                  frostRuleEnabled ? "opacity-100 border-brand-error/25" : "opacity-60 border-brand-outline-variant/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2.5 rounded-xl shrink-0 ${frostRuleEnabled ? "bg-brand-error/10 text-brand-error animate-pulse" : "bg-brand-container text-brand-on-surface-variant"}`}>
                    <span>❄️</span>
                  </div>
                  {/* Switch toggle control */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={frostRuleEnabled}
                      onChange={(e) => onFrostRuleToggle(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-brand-container rounded-full peer peer-checked:after:translate-x-full peer-theme-checked peer-checked:bg-brand-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>

                <h4 className="text-xs font-black text-brand-on-surface uppercase">Frost Warning</h4>
                <p className="text-[11px] text-brand-on-surface-variant/80 mt-1">Triggers severe alert broadcast when telemetry temp registers below threshold limit.</p>
                
                <div className="mt-4 p-3.5 bg-brand-container rounded-2xl flex items-center justify-between">
                  <span className="text-[11px] font-bold text-brand-on-surface-variant">Trigger Limit</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="-5"
                      max="10"
                      step="0.5"
                      value={frostThreshold}
                      onChange={(e) => onFrostThresholdChange(Number(e.target.value))}
                      className="w-20 accent-brand-error cursor-pointer outline-none"
                    />
                    <span className="font-mono font-black text-xs text-brand-error">&le; {frostThreshold}°C</span>
                  </div>
                </div>
              </div>

              {/* Moisture warning Card */}
              <div
                className={`bg-brand-container-lowest border p-5 rounded-3xl shadow-xs transition-opacity duration-300 ${
                  irrigationRuleEnabled ? "opacity-100 border-brand-primary/25" : "opacity-60 border-brand-outline-variant/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2.5 rounded-xl shrink-0 ${irrigationRuleEnabled ? "bg-brand-primary/10 text-brand-primary" : "bg-brand-container text-brand-on-surface-variant"}`}>
                    <span>💧</span>
                  </div>
                  {/* Switch control */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={irrigationRuleEnabled}
                      onChange={(e) => onIrrigationRuleToggle(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-brand-container rounded-full peer peer-checked:after:translate-x-full peer-theme-checked peer-checked:bg-brand-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>

                <h4 className="text-xs font-black text-brand-on-surface uppercase">Irrigation Demand</h4>
                <p className="text-[11px] text-brand-on-surface-variant/80 mt-1">Warns field crew when soil moisture falls below operational levels.</p>

                <div className="mt-4 p-3.5 bg-brand-container rounded-2xl flex items-center justify-between">
                  <span className="text-[11px] font-bold text-brand-on-surface-variant">Trigger Limit</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="10"
                      max="50"
                      value={irrigationThreshold}
                      onChange={(e) => onIrrigationThresholdChange(Number(e.target.value))}
                      className="w-20 accent-brand-primary cursor-pointer outline-none"
                    />
                    <span className="font-mono font-black text-xs text-brand-primary">&le; {irrigationThreshold}% VWC</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right column: alerts feed and mini map */}
        <div className="lg:col-span-4 space-y-6">
          {/* Farm Mini Map Widget */}
          <section className="bg-brand-container-lowest rounded-3xl overflow-hidden shadow-sm h-64 relative border border-brand-outline-variant/10">
            <div className="absolute inset-0 z-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWCRrWXGcUzgcbJAqwjlr1xfDLVBsjldbFVpiWTNeEx-Hi0qLbxqpuz76ZagHOLzkt3mfqR5HfADt8MpHHpAgd6LHnpxZOkRfyjUsjvJmpGbD5nTnnHn2gJjLpDtEj1wG4TAtW47IbFSkKm_SQ7Fhf9O5o2gD5J3C7xJ6_HtUvHcAtmpZG73vDRwHCFI9-40lxtwH81ZuMSmdxH_o_YwZnRqUobuP7oE7msxnYBlaKgGXNyjC1QSflhSjfHbxSPhX8097_80iHJhmK"
                alt="Mini satellite GPS View"
                className="w-full h-full object-cover brightness-[0.85] contrast-[1.1]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 z-10 bg-white/95 backdrop-blur shadow-md p-3.5 rounded-2xl flex justify-between items-center border border-brand-outline-variant/15">
              <div>
                <p className="text-xs font-extrabold text-brand-primary">Live Field Map</p>
                <p className="text-[10px] text-brand-on-surface-variant/70 leading-none mt-1 font-mono">Syncing 24 telemetries...</p>
              </div>
              <button
                onClick={onSwitchToDashboardTab}
                className="bg-brand-primary text-white text-[10px] px-3.5 py-1.5 rounded-xl font-extrabold uppercase tracking-wide hover:opacity-90 active:scale-95 cursor-pointer outline-none transition-transform"
              >
                Open Map
              </button>
            </div>
          </section>

          {/* Recent Alerts Column Feed */}
          <section className="bg-brand-container-lowest rounded-3xl p-5 border border-brand-outline-variant/10 shadow-sm flex flex-col max-h-[350px]">
            <h4 className="text-xs font-black text-brand-secondary uppercase tracking-widest mb-4">Feed Broadcast</h4>
            
            <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pr-1">
              {activeAlerts.map((alert) => (
                <div key={alert.id} className="flex gap-3 text-xs leading-snug border-b border-brand-outline-variant/5 pb-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${alert.type === "critical" ? "bg-brand-error/15 text-brand-error" : "bg-brand-secondary/15 text-brand-secondary"}`}>
                    <AlertCircle className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold text-brand-on-surface text-xs leading-none">{alert.title}</p>
                    <p className="text-[10px] text-brand-on-surface-variant mt-1 leading-snug">{alert.description}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[9px] font-mono text-brand-on-surface-variant/70">{alert.timeAgo}</span>
                      <button
                        onClick={() => onAcknowledgeAlert(alert.id)}
                        className="text-[9px] font-extrabold text-brand-primary uppercase font-mono px-2 py-0.5 bg-brand-primary/10 hover:bg-brand-primary/20 rounded shrink-0 cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {activeAlerts.length === 0 && (
                <p className="text-[10px] font-semibold text-brand-on-surface-variant/70 text-center py-6">Alarms cleared.</p>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Deploy Node Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-brand-on-surface/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/30 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute right-4 top-4 p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors cursor-pointer"
            >
              <span>❌</span>
            </button>

            <h3 className="text-base font-extrabold text-brand-primary flex items-center gap-1.5 mb-4">
              <PlusCircle className="w-5 h-5 text-brand-primary" /> Deploy Telemetry Node
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs font-bold">
              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Sensor ID</label>
                <input
                  type="text"
                  value={newId}
                  onChange={(e) => setNewId(e.target.value)}
                  placeholder="e.g. TEMP-O04"
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Geographic Location</label>
                <input
                  type="text"
                  value={newLoc}
                  onChange={(e) => setNewLoc(e.target.value)}
                  placeholder="e.g. West sector Area C"
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-brand-on-surface-variant mb-1.5">Sensor Class</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none font-semibold text-xs"
                  >
                    <option value="temp">Thermal Sensor</option>
                    <option value="moisture">Moisture Sensor</option>
                    <option value="wind">Wind Speed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-brand-on-surface-variant mb-1.5">Base raw test val</label>
                  <input
                    type="number"
                    value={newRawVal}
                    onChange={(e) => setNewRawVal(Number(e.target.value))}
                    className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-semibold focus:ring-2 focus:ring-brand-primary outline-none"
                    required
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 bg-brand-container hover:bg-brand-container-highest border border-brand-outline-variant/20 rounded-xl font-extrabold text-brand-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl font-extrabold border border-brand-primary"
                >
                  Deploy Node
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
