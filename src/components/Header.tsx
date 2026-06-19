/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Search, Bell, AlertTriangle, ShieldCheck, RefreshCw } from "lucide-react";
import { Alert } from "../types";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeAlerts: Alert[];
  onAcknowledgeAlert: (id: string) => void;
  role: "Arthur" | "Marcus";
  onChangeRole: (newRole: "Arthur" | "Marcus") => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  activeAlerts,
  onAcknowledgeAlert,
  role,
  onChangeRole,
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadAlerts = activeAlerts.filter((a) => !a.acknowledged);

  return (
    <header className="sticky top-0 z-40 bg-brand-surface/40 backdrop-blur-xl border-b border-brand-outline-variant/15 flex items-center justify-between w-full px-10 py-4 h-20">
      {/* Search Bar Input */}
      <div className="flex items-center gap-4 flex-grow max-w-xl">
        <div className="relative w-full">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-brand-container-highest/40 hover:bg-brand-container-highest/50 border-0 focus:border border-brand-primary/20 rounded-full py-2.5 pl-11 pr-4 text-sm font-semibold tracking-wide placeholder-brand-on-surface-variant/60 focus:ring-2 focus:ring-brand-primary outline-none transition-all"
            placeholder="Search plots, variety or sensors..."
          />
        </div>
      </div>

      {/* Control Actions & User profile */}
      <div className="flex items-center gap-6">
        {/* Toggle Notification Panel */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 text-brand-on-surface-variant hover:text-brand-primary hover:bg-brand-container-highest/60 rounded-full transition-all cursor-pointer outline-none"
            aria-label="Notification center"
          >
            <Bell className="w-5.5 h-5.5" />
            {unreadAlerts.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-brand-error text-white text-[10px] font-bold flex items-center justify-center rounded-full border-1.5 border-brand-surface animate-bounce shadow">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {/* Draggable Dropdown for Notifications Feed */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 glass-dropdown rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.5)] p-4 z-50 text-sm max-h-96 overflow-y-auto custom-scrollbar animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-brand-outline-variant/20 mb-3">
                <span className="font-bold text-brand-primary flex items-center gap-2">
                  <Bell className="w-4 h-4 text-brand-primary" /> Active Alerts
                </span>
                <span className="text-xs bg-brand-error-container text-brand-on-error-container px-2 py-0.5 rounded-full font-bold">
                  {unreadAlerts.length} Active
                </span>
              </div>

              {unreadAlerts.length === 0 ? (
                <div className="py-8 text-center text-brand-on-surface-variant/70">
                  <ShieldCheck className="w-8 h-8 text-brand-secondary mx-auto mb-2 opacity-60" />
                  <p className="font-semibold text-xs">All systems operational</p>
                  <p className="text-[11px]">No unread alert telemetry.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {unreadAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 rounded-xl border transition-colors ${
                        alert.type === "critical"
                          ? "bg-brand-error-container/25 border-brand-error/20"
                          : "bg-brand-secondary-container/25 border-brand-secondary/20"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle
                          className={`w-4 h-4 mt-0.5 ${alert.type === "critical" ? "text-brand-error" : "text-brand-secondary"}`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-xs text-brand-on-surface leading-tight">{alert.title}</p>
                          <p className="text-[11px] text-brand-on-surface-variant mt-0.5 leading-snug">{alert.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-[9px] text-brand-on-surface-variant/80 font-mono">{alert.timeAgo}</span>
                            <button
                              onClick={() => {
                                onAcknowledgeAlert(alert.id);
                              }}
                              className="text-[10px] font-bold text-brand-primary bg-brand-primary/10 hover:bg-brand-primary/20 px-2 py-0.5 rounded transition-transform font-mono"
                            >
                              ACK
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Dynamic User Profile Block */}
        <div className="flex items-center gap-3.5 pl-6 border-l border-brand-outline-variant/30">
          <div className="text-right">
            <div className="flex items-center gap-1.5 justify-end">
              <p className="text-sm font-bold text-brand-primary leading-tight">
                Gharzouli Salah
              </p>
              <button
                onClick={() => onChangeRole(role === "Arthur" ? "Marcus" : "Arthur")}
                title="Switch Steward Persona"
                className="p-1 hover:bg-brand-container-highest rounded-full transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-brand-on-surface-variant hover:rotate-180 transition-transform duration-300" />
              </button>
            </div>
            <p className="text-[10px] font-bold tracking-wider text-brand-on-surface-variant uppercase">
              {role === "Arthur" ? "Head Steward" : "Field Manager"}
            </p>
          </div>

          {/* User Photo with toggleable status badge */}
          <div className="w-10 h-10 rounded-full bg-brand-primary/10 border border-brand-primary/20 overflow-hidden flex items-center justify-center relative">
            <img
              src={
                role === "Arthur"
                  ? "https://lh3.googleusercontent.com/aida-public/AB6AXuA1eF3B9MToK_jh0EaZpGgdnBlhV3LcmHFMuY1te05rHYxsoJlS-yRt6oj6VxnVU4bHQAxL0Z_2uPQfaF68GLLap1nw3jIgIMdpTr2xM6Ap5TWbPVwId40VSAEzylMbshukEnsL7PJW0xlx56aS45ZGpCnAmP6mBiTfkO8vWsOQMb-rmXerK9NJvQ_tsEzA1oGEvEDIU-_dr5itU8nHqyAOu60fmjVqrCkImD53MPknVr892kqJGGc9ZqL61XeVyNaw5wt7ZxENMSGp"
                  : "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Ce0l-bE55NDsdvP2otG8ox2oAqeBJGvCx5HEICE43ewJB9-Zwth13qUTOwCMeOFUAWhbQ53ujeV42JT2gDO-3gP_CPEVA2BtnCIXWVKpYrg9npW6BzX-moPxG4ZrvKw9phaoLAVLFwqmLgmAL7VWke17xuAHAUpX_8Lw3UFNAIRKUEr0nPcIBrvptPPikQCSuAj_wENbIf4253iFcNqzPKFgoDOJEAVf8Lg2HW-zHXu1fz0tx38D_3_bK8F3BFtJs1zPlKne3fuG"
              }
              alt="Manager Avatar"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-brand-primary rounded-full border-1.5 border-brand-surface"></span>
          </div>
        </div>
      </div>
    </header>
  );
}
