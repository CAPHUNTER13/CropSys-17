/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardView from "./components/DashboardView";
import PlotMonitoringView from "./components/PlotMonitoringView";
import AlertsSensorsView from "./components/AlertsSensorsView";
import HarvestReportsView from "./components/HarvestReportsView";
import LayoutLibraryView from "./components/LayoutLibraryView";

import {
  initialPlots,
  initialSensors,
  initialAlerts,
  initialInterventionLogs,
  initialHarvestLogs,
  initialUpcomingTasks,
  initialFieldImages
} from "./mockData";
import { Plot, Sensor, Alert, InterventionLog, HarvestLog, UpcomingTask, FieldImage } from "./types";
import { X, CheckCircle, AlertTriangle, ShieldCheck, HelpCircle, Settings, Sprout, Leaf } from "lucide-react";

export default function App() {
  // Navigation tabs
  const [currentTab, setCurrentTab] = useState<string>("dashboard");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Principal State vectors synced with LocalStorage where available
  const [plots, setPlots] = useState<Plot[]>(() => {
    const saved = localStorage.getItem("orchard_plots");
    return saved ? JSON.parse(saved) : initialPlots;
  });

  const [activePlotId, setActivePlotId] = useState<string>("plot-1");

  const [sensors, setSensors] = useState<Sensor[]>(() => {
    const saved = localStorage.getItem("orchard_sensors");
    return saved ? JSON.parse(saved) : initialSensors;
  });

  const [activeAlerts, setActiveAlerts] = useState<Alert[]>(() => {
    const saved = localStorage.getItem("orchard_alerts");
    return saved ? JSON.parse(saved) : initialAlerts;
  });

  const [interventionLogs, setInterventionLogs] = useState<InterventionLog[]>(() => {
    const saved = localStorage.getItem("orchard_logs");
    return saved ? JSON.parse(saved) : initialInterventionLogs;
  });

  const [fieldImages, setFieldImages] = useState<FieldImage[]>(() => {
    const saved = localStorage.getItem("orchard_images");
    return saved ? JSON.parse(saved) : initialFieldImages;
  });

  const [upcomingTasks, setUpcomingTasks] = useState<UpcomingTask[]>(() => {
    const saved = localStorage.getItem("orchard_tasks");
    return saved ? JSON.parse(saved) : initialUpcomingTasks;
  });

  // Microclimatic test simulations parameters
  const [temp, setTemp] = useState<number>(24);
  const [moisture, setMoisture] = useState<number>(42);

  // Threshold Warning limit registers
  const [frostThreshold, setFrostThreshold] = useState<number>(2.0);
  const [irrigationThreshold, setIrrigationThreshold] = useState<number>(25);

  const [frostRuleEnabled, setFrostRuleEnabled] = useState<boolean>(true);
  const [irrigationRuleEnabled, setIrrigationRuleEnabled] = useState<boolean>(true);

  // Administrative manager persona
  const [stewardRole, setStewardRole] = useState<"Arthur" | "Marcus">("Marcus");

  // Floating notifications states
  const [toaster, setToaster] = useState<{ id: string; type: "success" | "error" | "info"; msg: string } | null>(null);

  // Modals controllers
  const [showQuickLogModal, setShowQuickLogModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);

  // Quick Log Form fields
  const [logPlotId, setLogPlotId] = useState("plot-1");
  const [logTitle, setLogTitle] = useState("");
  const [logDesc, setLogDesc] = useState("");
  const [logType, setLogType] = useState<"manual" | "automated" | "inspection">("manual");

  // Save states to LocalStorage dynamically
  useEffect(() => {
    localStorage.setItem("orchard_plots", JSON.stringify(plots));
    localStorage.setItem("orchard_sensors", JSON.stringify(sensors));
    localStorage.setItem("orchard_alerts", JSON.stringify(activeAlerts));
    localStorage.setItem("orchard_logs", JSON.stringify(interventionLogs));
    localStorage.setItem("orchard_images", JSON.stringify(fieldImages));
    localStorage.setItem("orchard_tasks", JSON.stringify(upcomingTasks));
  }, [plots, sensors, activeAlerts, interventionLogs, fieldImages, upcomingTasks]);

  // Toast notifier trigger helper
  const triggerToast = (msg: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToaster({ id, type, msg });
    setTimeout(() => {
      setToaster((curr) => (curr?.id === id ? null : curr));
    }, 4500);
  };

  // Real-time microclimatic alarm triggering simulation logic
  useEffect(() => {
    const updatedAlerts = [...activeAlerts];
    let stateChanged = false;

    // ❄️ Frost warning threshold rule check
    if (frostRuleEnabled && temp <= frostThreshold) {
      const exists = updatedAlerts.find((a) => a.sensorId === "FROST-ALRM");
      if (!exists) {
        updatedAlerts.unshift({
          id: `frost-alrm-${Date.now()}`,
          type: "critical",
          title: "Critical Frost Warning",
          description: `Sensor TEMP-N01 triggered ambient freeze danger at ${temp}°C (Threshold ${frostThreshold}°C).`,
          timeAgo: "Just now",
          timestamp: new Date().toISOString(),
          acknowledged: false,
          sensorId: "FROST-ALRM"
        });
        stateChanged = true;
        triggerToast("❄️ Extreme Cold Warn: Frost warning rule triggered!", "error");
      }
    } else {
      const idx = updatedAlerts.findIndex((a) => a.sensorId === "FROST-ALRM");
      if (idx !== -1) {
        updatedAlerts.splice(idx, 1);
        stateChanged = true;
        triggerToast("☀️ Frost alarm resolved. Temperatures stabilized.", "success");
      }
    }

    // 💧 Soil dry warning check
    if (irrigationRuleEnabled && moisture <= irrigationThreshold) {
      const exists = updatedAlerts.find((a) => a.sensorId === "MOIST-ALRM");
      if (!exists) {
        updatedAlerts.unshift({
          id: `moist-alrm-${Date.now()}`,
          type: "warning",
          title: "Low Soil Moisture Alert",
          description: `Sensor HYDR-E12 registered parched roots at ${moisture}% VWC (Limit ${irrigationThreshold}%).`,
          timeAgo: "Just now",
          timestamp: new Date().toISOString(),
          acknowledged: false,
          sensorId: "MOIST-ALRM"
        });
        stateChanged = true;
        triggerToast("💧 Moisture Alert: Target soil block dried below threshold!", "info");
      }
    } else {
      const idx = updatedAlerts.findIndex((a) => a.sensorId === "MOIST-ALRM");
      if (idx !== -1) {
        updatedAlerts.splice(idx, 1);
        stateChanged = true;
        triggerToast("🚿 Moisture levels recovered. Hydration is completed.", "success");
      }
    }

    if (stateChanged) {
      setActiveAlerts(updatedAlerts);
    }
  }, [temp, moisture, frostThreshold, irrigationThreshold, frostRuleEnabled, irrigationRuleEnabled]);

  // Resolve an alert channel
  const handleAcknowledgeAlert = (id: string) => {
    setActiveAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
    triggerToast("Alert acknowledged. Logging security clearance ledger.", "success");
  };

  // Simulate a hardware fault trigger
  const handleSimulateFault = (sensorId: string) => {
    setSensors((prev) =>
      prev.map((s) => {
        if (s.id === sensorId) {
          return {
            ...s,
            status: "Low",
            battery: 4,
            metricValue: s.type === "moisture" ? "8% VWC" : s.type === "temp" ? "-2.1°C" : "1 km/h",
            rawValue: s.type === "moisture" ? 8 : s.type === "temp" ? -2.1 : 1,
          };
        }
        return s;
      })
    );

    // Trigger corresponding fault alert
    setActiveAlerts((prev) => {
      const exists = prev.find((a) => a.sensorId === sensorId);
      if (exists) return prev;
      return [
        {
          id: `fault-${Date.now()}`,
          type: "critical",
          title: `Hardware Fault: ${sensorId}`,
          description: `Node telemetry dropped to critical. Battery failure or link block at ${sensorId}.`,
          timeAgo: "Just now",
          timestamp: new Date().toISOString(),
          acknowledged: false,
          sensorId: sensorId
        },
        ...prev,
      ];
    });

    triggerToast(`⚡ Simulated battery/link coordinate breakdown on ${sensorId}!`, "error");
  };

  // Deploy/register a new sensor node
  const handleAddSensor = (newSensor: Omit<Sensor, "status">) => {
    const created: Sensor = {
      ...newSensor,
      status: "Live",
    };
    setSensors((prev) => [created, ...prev]);
    triggerToast(`✅ Telemetry node ${created.id} deployed in ${created.location}!`, "success");
  };

  // Delete/deregister a sensor node
  const handleDeleteSensor = (id: string) => {
    setSensors((prev) => prev.filter((s) => s.id !== id));
    setActiveAlerts((prev) => prev.filter((a) => a.sensorId !== id));
    triggerToast(`Sensor node ${id} removed from network mapping registry.`, "info");
  };

  // Quick logging submission pipeline
  const handleQuickLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTitle || !logDesc) return;

    const plotMatch = plots.find((p) => p.id === logPlotId);
    const plotCodeLabel = plotMatch ? plotMatch.codeName : "Global";

    const newLog: InterventionLog = {
      id: `log-${Date.now()}`,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      title: logTitle,
      description: logDesc,
      tags: [logType.toUpperCase(), plotCodeLabel],
      type: logType,
    };

    setInterventionLogs((prev) => [newLog, ...prev]);
    setShowQuickLogModal(false);
    setLogTitle("");
    setLogDesc("");
    triggerToast(`📝 Timed intervention logged successfully for coordinate ${plotCodeLabel}!`);
  };

  // Upload/Inserts a field photo to the gallery
  const handleAddImage = (newImg: Omit<FieldImage, "id">) => {
    const img: FieldImage = {
      ...newImg,
      id: `img-${Date.now()}`,
    };
    setFieldImages((prev) => [img, ...prev]);
    triggerToast("📷 Crop assessment photos injected inside image grid database!", "success");
  };

  // Reschedule upcoming maintenance calendars
  const handleRescheduleTask = (taskId: string, newDate: string) => {
    setUpcomingTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, scheduledTime: newDate } : t))
    );
    triggerToast("📅 Maintenance calendar date adjusted.", "info");
  };

  // Manage plots details metadata from monitoring screen
  const handleUpdatePlotMetadata = (plotId: string, updatedFields: Partial<Plot>) => {
    setPlots((prev) =>
      prev.map((p) => (p.id === plotId ? { ...p, ...updatedFields } : p))
    );
    triggerToast(`Coordinates metadata successfully edited for telemetry.`, "success");
  };

  // Switch tabs programmatically
  const handleSelectPlot = (selectedPlot: Plot) => {
    setActivePlotId(selectedPlot.id);
    setCurrentTab("monitoring");
  };

  const handleResetAppDefaults = () => {
    if (window.confirm("Verify: Re-seed default datasets and discard custom changes?")) {
      localStorage.clear();
      setPlots(initialPlots);
      setActivePlotId("plot-1");
      setSensors(initialSensors);
      setActiveAlerts(initialAlerts);
      setInterventionLogs(initialInterventionLogs);
      setFieldImages(initialFieldImages);
      setUpcomingTasks(initialUpcomingTasks);
      setTemp(24);
      setMoisture(42);
      triggerToast("Mock telemetry datasets successfully re-seeded.", "info");
      setShowSettingsModal(false);
    }
  };

  const activePlot = plots.find((p) => p.id === activePlotId) || plots[0];

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface select-none overflow-x-hidden pb-12">
      {/* Dynamic Toaster Notifications Banner */}
      {toaster && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 bg-brand-on-surface text-white rounded-2xl shadow-2xl border border-brand-primary/10 max-w-sm animate-fadeIn">
          {toaster.type === "success" && <CheckCircle className="w-5 h-5 text-brand-on-primary-container shrink-0" />}
          {toaster.type === "error" && <AlertTriangle className="w-5 h-5 text-brand-error shrink-0 animate-bounce" />}
          {toaster.type === "info" && <ShieldCheck className="w-5 h-5 text-brand-on-primary-container shrink-0" />}
          <p className="text-xs font-bold leading-relaxed">{toaster.msg}</p>
          <button onClick={() => setToaster(null)} className="ml-auto text-white/50 hover:text-white p-1">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Buttons for quick support overview */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2.5 z-50">
        <button
          onClick={() => setShowSupportModal(true)}
          title="Interactive User Guide"
          className="w-12 h-12 bg-white hover:bg-brand-container border border-brand-outline-variant/35 text-brand-primary rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all outline-none"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowSettingsModal(true)}
          title="Telemetry Sandbox Settings"
          className="w-12 h-12 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-full shadow-xl flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all outline-none"
        >
          <Settings className="w-5 h-5 animate-spin" style={{ animationDuration: "15s" }} />
        </button>
      </div>

      {/* Left Navigation anchoring shell */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          setSearchQuery(""); // Clear search filter on tab shift
        }}
        onTriggerQuickLog={() => setShowQuickLogModal(true)}
        onTriggerSettings={() => setShowSettingsModal(true)}
        onTriggerSupport={() => setShowSupportModal(true)}
      />

      {/* Main Container Area right representing standard PL-72 padding */}
      <div className="pl-72 flex flex-col min-h-screen">
        {/* Dynamic header */}
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeAlerts={activeAlerts}
          onAcknowledgeAlert={handleAcknowledgeAlert}
          role={stewardRole}
          onChangeRole={setStewardRole}
        />

        {/* Content canvas rendering viewport */}
        <main className="px-10 py-8 min-h-[calc(100vh-80px)]">
          {currentTab === "dashboard" && (
            <DashboardView
              plots={plots}
              activeAlerts={activeAlerts}
              onAcknowledgeAlert={handleAcknowledgeAlert}
              onSelectPlot={handleSelectPlot}
              temp={temp}
              onTempChange={setTemp}
              moisture={moisture}
              onMoistureChange={setMoisture}
            />
          )}

          {currentTab === "monitoring" && (
            <PlotMonitoringView
              plots={plots}
              activePlot={activePlot}
              interventionLogs={interventionLogs}
              fieldImages={fieldImages}
              upcomingTasks={upcomingTasks}
              temp={temp}
              moisture={moisture}
              onAddLog={(log) => {
                const created: InterventionLog = {
                  ...log,
                  id: `log-${Date.now()}`,
                };
                setInterventionLogs((prev) => [created, ...prev]);
                triggerToast(`📝 Timed intervention log inserted inside current timeline!`);
              }}
              onAddImage={handleAddImage}
              onRescheduleTask={handleRescheduleTask}
              onUpdatePlotMetadata={handleUpdatePlotMetadata}
              onSwitchToDashboardTab={() => {
                setCurrentTab("dashboard");
                setSearchQuery("");
              }}
            />
          )}

          {currentTab === "sensors" && (
            <AlertsSensorsView
              sensors={sensors}
              activeAlerts={activeAlerts}
              searchQuery={searchQuery}
              onAcknowledgeAlert={handleAcknowledgeAlert}
              onSimulateFault={handleSimulateFault}
              onAddSensor={handleAddSensor}
              onDeleteSensor={handleDeleteSensor}
              onSwitchToDashboardTab={() => {
                setCurrentTab("dashboard");
                setSearchQuery("");
              }}
              frostThreshold={frostThreshold}
              onFrostThresholdChange={setFrostThreshold}
              irrigationThreshold={irrigationThreshold}
              onIrrigationThresholdChange={setIrrigationThreshold}
              frostRuleEnabled={frostRuleEnabled}
              onFrostRuleToggle={setFrostRuleEnabled}
              irrigationRuleEnabled={irrigationRuleEnabled}
              onIrrigationRuleToggle={setIrrigationRuleEnabled}
              temp={temp}
              moisture={moisture}
            />
          )}

          {currentTab === "reports" && (
            <HarvestReportsView
              harvestLogs={initialHarvestLogs}
              searchQuery={searchQuery}
            />
          )}

          {currentTab === "templates" && (
            <LayoutLibraryView />
          )}
        </main>
      </div>

      {/* --- QUICK INTERACTIVE MODALS INJECTS --- */}

      {/* Quick Logging modal layout */}
      {showQuickLogModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/35 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowQuickLogModal(false)}
              className="absolute right-4 top-4 p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors outline-none cursor-pointer"
            >
              <X className="w-5 h-5 text-brand-on-surface-variant" />
            </button>

            <h3 className="text-base font-extrabold text-brand-primary flex items-center gap-1.5 mb-4">
              <Leaf className="w-5 h-5 text-brand-primary text-shadow-xs" /> Deploy Intervention Log
            </h3>

            <form onSubmit={handleQuickLogSubmit} className="space-y-4 text-xs font-bold text-brand-on-surface">
              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Target Coordinate Segment</label>
                <select
                  value={logPlotId}
                  onChange={(e) => setLogPlotId(e.target.value)}
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-brand-primary block"
                >
                  {plots.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.codeName} - {p.variety}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Log title/Subject</label>
                <input
                  type="text"
                  value={logTitle}
                  onChange={(e) => setLogTitle(e.target.value)}
                  placeholder="e.g. Row 4 pruning, Nitrogen dosing"
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Procedure Description</label>
                <textarea
                  value={logDesc}
                  onChange={(e) => setLogDesc(e.target.value)}
                  placeholder="Describe step procedures executed in detail..."
                  rows={3}
                  className="w-full bg-brand-container border border-brand-outline-variant/30 p-2.5 rounded-xl font-medium focus:ring-2 focus:ring-brand-primary outline-none resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-brand-on-surface-variant mb-1.5">Intervention Category</label>
                <div className="grid grid-cols-3 gap-2 text-[10px] font-black uppercase text-center leading-none">
                  {(["manual", "automated", "inspection"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setLogType(cat)}
                      className={`py-2 px-1.5 rounded-lg border transition-all cursor-pointer outline-none ${
                        logType === cat
                          ? "bg-brand-primary text-white border-brand-primary"
                          : "bg-brand-container border-brand-outline-variant/20 text-brand-on-surface-variant hover:bg-brand-container-highest"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowQuickLogModal(false)}
                  className="flex-1 py-3 bg-brand-container hover:bg-brand-container-highest border border-brand-outline-variant/20 rounded-xl font-extrabold text-brand-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl font-extrabold border border-brand-primary"
                >
                  Confirm Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin settings Sandbox modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/35 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative animate-scaleUp">
            <button
              onClick={() => setShowSettingsModal(false)}
              className="absolute right-4 top-4 p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors outline-none cursor-pointer"
            >
              <X className="w-5 h-5 text-brand-on-surface-variant" />
            </button>

            <h3 className="text-base font-extrabold text-brand-primary flex items-center gap-1.5 mb-2">
              <Settings className="w-5 h-5 text-brand-primary" /> Telemetry Sandbox
            </h3>
            <p className="text-[10px] text-brand-on-surface-variant font-medium mb-4 leading-normal">
              Admin controls to sandbox metric loops, simulate sensor dropouts, or erase local states storage cache.
            </p>

            <div className="space-y-4 text-xs font-bold text-brand-on-surface">
              <div className="space-y-1 bg-brand-container/30 px-3 py-2 border border-brand-outline-variant/10 rounded-xl">
                <span className="block text-[9px] uppercase tracking-wider text-brand-on-surface-variant/70">Database Cache</span>
                <p className="text-[11px] font-medium leading-normal mt-0.5">Clearing localstorage resets coordinates, uploaded photos, and logs back to seed baselines.</p>
                <button
                  onClick={handleResetAppDefaults}
                  className="mt-2 w-full py-2 bg-brand-secondary/10 hover:bg-brand-secondary/15 border border-brand-secondary/20 text-brand-secondary rounded-lg font-black"
                >
                  Reset baselines defaults
                </button>
              </div>

              <div className="space-y-1 bg-brand-container/30 px-3 py-2 border border-brand-outline-variant/10 rounded-xl">
                <span className="block text-[9px] uppercase tracking-wider text-brand-on-surface-variant/70">Dials Presets</span>
                <div className="flex gap-2.5 mt-2">
                  <button
                    onClick={() => {
                      setTemp(1.2);
                      setMoisture(42);
                      triggerToast("Simulation dials set: Freeze risk. (Check Alert trigger!)", "info");
                    }}
                    className="flex-1 py-1 px-2 text-[10px] bg-brand-primary hover:bg-brand-primary-container text-white rounded-lg cursor-pointer"
                  >
                    Cold Temp Pres.
                  </button>
                  <button
                    onClick={() => {
                      setTemp(32);
                      setMoisture(12);
                      triggerToast("Simulation dials set: Drought risk. (Check Alert trigger!)", "info");
                    }}
                    className="flex-1 py-1 px-2 text-[10px] bg-brand-primary hover:bg-brand-primary-container text-white rounded-lg cursor-pointer"
                  >
                    Dry Soil Pres.
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="w-full py-3 bg-brand-container hover:bg-brand-container-highest border border-brand-outline-variant/20 rounded-xl font-extrabold text-brand-on-surface"
              >
                Close Sandbox
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Guide Help Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/35 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative animate-scaleUp text-xs">
            <button
              onClick={() => setShowSupportModal(false)}
              className="absolute right-4 top-4 p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors outline-none cursor-pointer"
            >
              <X className="w-5 h-5 text-brand-on-surface-variant" />
            </button>

            <h3 className="text-base font-extrabold text-brand-primary flex items-center gap-1.5 mb-3">
              <CheckCircle className="w-5 h-5 text-brand-primary" /> steward User Guide
            </h3>
            
            <div className="space-y-4 overflow-y-auto max-h-80 custom-scrollbar pr-1">
              <div className="space-y-1 text-[11px] font-medium leading-relaxed text-brand-on-surface-variant">
                <p className="font-extrabold text-brand-on-surface text-xs text-brand-primary mb-1">Interactive Sandbox Controls:</p>
                <p>1. **Microclimate dials**: On the **Dashboard**, drag the Temp or Soil Moisture sliders. Slide temperatures under 2.0°C or moisture under 25% to see alarms trigger live.</p>
                <p>2. **Hardware Faults**: On **Alerts &amp; Sensors**, inspect the sensor network. Trigger a mock fault from coordinate menus to force battery loss and notify security feeds.</p>
                <p>3. **Manage Coordinates**: In the **Plot Monitoring** screen, inspect variety metrics and click "Manage Plot" to update planting years, coordinate titles, or nutritional status.</p>
                <p>4. **Photos Uploader**: Upload field images on the plot monitoring asset screen to test high-contrast crop catalogs.</p>
                <p>5. **PDF Export**: On **Harvest Reports**, analyze multiy-year timelines and prompt "Generate PDF" dockets to view full invoice audit sheets.</p>
              </div>

              <div className="p-3 bg-brand-primary/5 border border-brand-outline-variant/15 rounded-xl font-semibold text-center text-[10px] text-brand-primary">
                Agro-Precision Narrative: built with tactile Inter interfaces and Sand surfaces.
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSupportModal(false)}
              className="w-full mt-4 py-3 bg-brand-container hover:bg-brand-container-highest border border-brand-outline-variant/20 rounded-xl font-extrabold text-brand-on-surface"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
