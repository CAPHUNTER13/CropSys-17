/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LayoutDashboard, Leaf, Activity, BarChart3, Plus, Settings, HelpCircle, User, LayoutGrid } from "lucide-react";

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onTriggerQuickLog: () => void;
  onTriggerSettings: () => void;
  onTriggerSupport: () => void;
}

export default function Sidebar({
  currentTab,
  onTabChange,
  onTriggerQuickLog,
  onTriggerSettings,
  onTriggerSupport,
}: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "monitoring", label: "Plot Monitoring", icon: Leaf },
    { id: "sensors", label: "Alerts & Sensors", icon: Activity },
    { id: "reports", label: "Harvest Reports", icon: BarChart3 },
    { id: "templates", label: "Layout Library", icon: LayoutGrid },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen z-50 bg-brand-container/65 backdrop-blur-xl border-r border-brand-outline-variant/25 w-72 flex flex-col justify-between shadow-[4px_0_24px_rgba(0,0,0,0.3)]">
      {/* Brand Header */}
      <div>
        <div id="sidebar-brand-wrapper" className="p-6 pb-2">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-brand-primary text-white rounded-xl">
              <Leaf className="w-6 h-6 animate-pulse" />
            </span>
            <div>
              <h1 id="sidebar-brand-title" className="text-xl font-bold tracking-tight text-brand-primary">Crop Sys 13</h1>
              <p className="text-[10px] font-bold uppercase tracking-wider text-brand-on-surface-variant/85">Integrated Farm Management</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-8 px-4 space-y-1.5">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 outline-none ${
                  isActive
                    ? "bg-brand-primary-container text-brand-on-primary-container shadow-sm border border-brand-primary/10 scale-[0.98]"
                    : "text-brand-on-surface-variant hover:bg-brand-container-highest/60 hover:text-brand-on-surface"
                }`}
              >
                <IconComponent className={`w-5 h-5 ${isActive ? "text-brand-on-primary-container" : "text-brand-on-surface-variant"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Primary Action Button & Footer Tools */}
      <div className="p-4 space-y-4">
        {/* Quick Log CTA */}
        <button
          onClick={onTriggerQuickLog}
          className="w-full bg-brand-primary text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm border border-brand-primary hover:bg-brand-primary/95 hover:shadow-md active:scale-95 transition-all outline-none cursor-pointer"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Quick Log</span>
        </button>

        {/* Secondary Admin Actions */}
        <div className="border-t border-brand-outline-variant/30 pt-4 space-y-1">
          <button
            onClick={onTriggerSettings}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-brand-on-surface-variant hover:bg-brand-container-highest/50 hover:text-brand-on-surface transition-colors cursor-pointer text-left"
          >
            <Settings className="w-4.5 h-4.5 text-brand-on-surface-variant" />
            <span>Settings</span>
          </button>
          <button
            onClick={onTriggerSupport}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-brand-on-surface-variant hover:bg-brand-container-highest/50 hover:text-brand-on-surface transition-colors cursor-pointer text-left"
          >
            <HelpCircle className="w-4.5 h-4.5 text-brand-on-surface-variant" />
            <span>Support &amp; Guide</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
