/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  FileDown,
  Calendar,
  Sparkles,
  Search,
  CheckCircle,
  AlertTriangle,
  Info,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  FileSpreadsheet,
  Award,
  Trash2,
  BookmarkCheck,
  Building,
  Printer
} from "lucide-react";
import { HarvestLog } from "../types";

interface HarvestReportsViewProps {
  harvestLogs: HarvestLog[];
  searchQuery: string;
}

export default function HarvestReportsView({ harvestLogs, searchQuery }: HarvestReportsViewProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [timePeriod, setTimePeriod] = useState<"5y" | "ytd" | "all">("5y");
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [sortField, setSortField] = useState<"date" | "yield">("date");

  // Filtering based on search queries
  const filteredHarvests = harvestLogs.filter((h) => {
    const query = searchQuery.toLowerCase();
    return (
      h.zone.toLowerCase().includes(query) ||
      h.variety.toLowerCase().includes(query) ||
      h.date.toLowerCase().includes(query)
    );
  });

  // Sorting
  const sortedHarvests = [...filteredHarvests].sort((a, b) => {
    if (sortField === "yield") {
      return b.yieldTons - a.yieldTons;
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Pagination parameters
  const itemsPerPage = 4;
  const totalPages = Math.ceil(sortedHarvests.length / itemsPerPage);
  const paginatedLogs = sortedHarvests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Yield double bar mock heights
  const comparisonBars = [
    { year: "2019", gala: 65, hc: 45, tonG: "162t", tonH: "112t" },
    { year: "2020", gala: 80, hc: 55, tonG: "198t", tonH: "135t" },
    { year: "2021", gala: 52, hc: 90, tonG: "128t", tonH: "220t" },
    { year: "2022", gala: 70, hc: 62, tonG: "172t", tonH: "152t" },
    { year: "2023", gala: 95, hc: 85, tonG: "235t", tonH: "210t", active: true },
  ];

  return (
    <div className="space-y-8 animate-fadeIn" id="harvest-reports-view">
      {/* Tab bar header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-primary tracking-tight">Harvest Performance Analysis</h2>
          <p className="text-xs text-brand-on-surface-variant font-medium mt-1">Cross-zone historical yields, quality distributions, and commercial grade reports.</p>
        </div>

        <div className="flex gap-2.5 text-xs font-bold font-mono">
          <select
            value={timePeriod}
            onChange={(e) => setTimePeriod(e.target.value as any)}
            className="px-4 py-2.5 bg-brand-container-highest/60 border border-brand-outline-variant/20 rounded-xl leading-none cursor-pointer outline-none font-sans font-bold"
          >
            <option value="5y">Last 5 Years</option>
            <option value="ytd">Year to Date (YTD)</option>
            <option value="all">Lifetime Records</option>
          </select>
          <button
            onClick={() => setShowInvoiceModal(true)}
            className="bg-brand-primary hover:bg-brand-primary/95 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer border border-brand-primary shadow-xs font-sans font-bold"
          >
            <FileDown className="w-4.5 h-4.5 text-white shrink-0" />
            <span>Generate PDF</span>
          </button>
        </div>
      </div>

      {/* Analytics Bento Grid double row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Multiy-year Yield chart comparisons */}
        <section className="lg:col-span-8 bg-brand-container-lowest rounded-3xl p-6 border border-brand-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-black text-brand-secondary">Historical Yield Comparison</h3>
              <p className="text-[10px] text-brand-on-surface-variant font-medium mt-0.5">Dual-metric tonnage track per agricultural quarter</p>
            </div>
            <div className="flex items-center gap-3.5 text-[11px] font-extrabold text-brand-on-surface-variant/95">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-brand-primary rounded-sm shrink-0"></span> Gala App</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-brand-on-primary-container rounded-sm shrink-0"></span> Honeycrisp</span>
            </div>
          </div>

          {/* SVG Custom Double-bar visual chart */}
          <div className="h-64 relative flex items-end justify-between gap-4 px-6 border-b border-brand-outline-variant/15 pb-2">
            {/* Y axis metrics labels */}
            <div className="absolute left-0 -translate-x-full pr-4 h-full flex flex-col justify-between text-[10px] font-bold font-mono text-brand-on-surface-variant/80 pb-3 mt-1.5">
              <span>400t</span>
              <span>300t</span>
              <span>200t</span>
              <span>100t</span>
              <span>0</span>
            </div>

            {comparisonBars.map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center group relative cursor-pointer z-10 h-full justify-end">
                {/* Popover Hover tooltip */}
                <div className="absolute bottom-[102%] opacity-0 group-hover:opacity-100 transition-opacity bg-brand-on-surface text-white p-2.5 rounded-lg text-[10px] w-32 text-center pointer-events-none z-50 shadow-md">
                  <p className="font-extrabold text-brand-on-primary-container">{bar.year} Season</p>
                  <p className="mt-1 leading-snug">Gala: <strong className="font-mono text-white">{bar.tonG}</strong></p>
                  <p className="leading-snug">Honeycrisp: <strong className="font-mono text-white">{bar.tonH}</strong></p>
                </div>

                {/* Double bars container */}
                <div className="flex items-end gap-1 w-full justify-center">
                  <div
                    className="w-5 bg-brand-primary rounded-t-xs hover:brightness-105 transition-all duration-300"
                    style={{ height: `${bar.gala}%` }}
                  />
                  <div
                    className="w-5 bg-brand-on-primary-container rounded-t-xs hover:brightness-105 transition-all duration-300"
                    style={{ height: `${bar.hc}%` }}
                  />
                </div>

                <span className={`text-[11px] font-extrabold mt-3 font-mono leading-none ${bar.active ? "text-brand-primary" : "text-brand-on-surface-variant/70"}`}>
                  {bar.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Grade Distribution details (Circular / metrics percentages) */}
        <section className="lg:col-span-4 bg-brand-container-lowest rounded-3xl p-6 border border-brand-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-black text-brand-secondary">Quality Grade (Current Run)</h3>
            <p className="text-[10px] text-brand-on-surface-variant mt-0.5">Physical caliber and blemish inspection audit</p>
          </div>

          <div className="space-y-4 my-4 text-xs font-bold">
            {/* Grade A */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-brand-on-surface-variant">
                <span className="flex items-center gap-1"><Award className="w-4 h-4 text-brand-primary text-shadow-sm" /> Grade A (Premium Class)</span>
                <span className="font-mono font-black text-brand-primary">68%</span>
              </div>
              <div className="w-full h-3 bg-brand-container rounded-full overflow-hidden shrink-0">
                <div className="h-full bg-brand-primary rounded-full" style={{ width: "68%" }}></div>
              </div>
            </div>

            {/* Grade B */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-brand-on-surface-variant">
                <span className="flex items-center gap-1">🍎 Grade B (Standard Utility)</span>
                <span className="font-mono font-black text-brand-primary">24%</span>
              </div>
              <div className="w-full h-3 bg-brand-container rounded-full overflow-hidden shrink-0">
                <div className="h-full bg-brand-on-primary-container rounded-full" style={{ width: "24%" }}></div>
              </div>
            </div>

            {/* Grade C */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-brand-on-surface-variant">
                <span className="flex items-center gap-1">🥫 Grade C (Industrial Processing)</span>
                <span className="font-mono font-black text-brand-primary">8%</span>
              </div>
              <div className="w-full h-3 bg-brand-container rounded-full overflow-hidden shrink-0">
                <div className="h-full bg-brand-secondary rounded-full" style={{ width: "8%" }}></div>
              </div>
            </div>
          </div>

          {/* info box */}
          <div className="p-3.5 bg-brand-tertiary/10 rounded-2xl border border-brand-tertiary/15 flex gap-2.5 items-start">
            <Info className="w-4.5 h-4.5 text-brand-tertiary shrink-0 mt-0.5" />
            <p className="text-[10.5px] leading-snug text-brand-on-surface-variant font-medium">
              Quality indexes are up <strong className="text-brand-tertiary font-bold">12.4%</strong> vs the 2022 season due to precision irrigation maps applied in <span className="underline">Zone A4</span>.
            </p>
          </div>
        </section>
      </div>

      {/* General summary Cards metric row */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-brand-container rounded-2xl p-4 border border-brand-outline-variant/10 shadow-xs flex items-center gap-3">
          <span className="p-2.5 bg-brand-container-lowest rounded-xl text-brand-primary shadow-xs">🍏</span>
          <div>
            <p className="text-[9px] font-bold text-brand-on-surface-variant/80 uppercase">Top Crop Class</p>
            <p className="text-sm font-black text-brand-primary">Gala</p>
          </div>
        </div>

        <div className="bg-brand-container rounded-2xl p-4 border border-brand-outline-variant/10 shadow-xs flex items-center gap-3">
          <span className="p-2.5 bg-brand-container-lowest rounded-xl text-brand-primary shadow-xs">⚖️</span>
          <div>
            <p className="text-[9px] font-bold text-brand-on-surface-variant/80 uppercase">Average Weight</p>
            <p className="text-sm font-black text-brand-primary">182g</p>
          </div>
        </div>

        <div className="bg-brand-container rounded-2xl p-4 border border-brand-outline-variant/10 shadow-xs flex items-center gap-3">
          <span className="p-2.5 bg-brand-container-lowest rounded-xl text-brand-primary shadow-xs">📦</span>
          <div>
            <p className="text-[9px] font-bold text-brand-on-surface-variant/80 uppercase">Shipped Bins</p>
            <p className="text-sm font-black text-brand-primary">4,812 Bins</p>
          </div>
        </div>

        <div className="bg-brand-container rounded-2xl p-4 border border-brand-outline-variant/10 shadow-xs flex items-center gap-3">
          <span className="p-2.5 bg-brand-container-lowest rounded-xl text-brand-primary shadow-xs">⚠️</span>
          <div>
            <p className="text-[9px] font-bold text-brand-on-surface-variant/80 uppercase">Loss Rate</p>
            <p className="text-sm font-black text-brand-error">2.4% (Low)</p>
          </div>
        </div>
      </section>

      {/* High-density harvest records tables with paginations */}
      <section className="bg-brand-container-lowest rounded-3xl border border-brand-outline-variant/10 shadow-sm overflow-hidden flex flex-col justify-between">
        <div className="p-5 border-b border-brand-outline-variant/10 flex justify-between items-center bg-brand-container-lowest">
          <div>
            <h3 className="text-sm font-black text-brand-primary">Recent Harvest Logs</h3>
            <p className="text-[10px] text-brand-on-surface-variant">Permanent ledger of seasonal collections</p>
          </div>

          <div className="flex gap-2 text-xs font-bold">
            <button
              onClick={() => setSortField(sortField === "date" ? "yield" : "date")}
              className="p-2 bg-brand-container hover:bg-brand-container-highest transition-colors rounded-xl flex items-center gap-1 cursor-pointer outline-none font-sans"
            >
              <span>Sort: {sortField === "date" ? "Date Ledger" : "Highest Yield"}</span>
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-brand-container-low text-brand-on-surface-variant uppercase text-[10px] font-extrabold tracking-wider border-b border-brand-outline-variant/10">
              <tr>
                <th className="px-5 py-3">Date Collection</th>
                <th className="px-5 py-3">Zone Coordinates</th>
                <th className="px-5 py-3">Variety Class</th>
                <th className="px-5 py-3 text-center">Net Yield (Tons)</th>
                <th className="px-5 py-3 text-center">Premium ratio</th>
                <th className="px-5 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-outline-variant/10 text-xs font-medium text-brand-on-surface-variant">
              {paginatedLogs.map((log) => (
                <tr key={log.id} className="hover:bg-brand-container/20 transition-all">
                  <td className="px-5 py-3.5 font-mono text-brand-on-surface-variant/80 font-bold">{log.date}</td>
                  <td className="px-5 py-3.5 font-bold text-brand-on-surface">{log.zone}</td>
                  <td className="px-5 py-3.5 font-semibold text-brand-primary">{log.variety}</td>
                  <td className="px-5 py-3.5 text-center font-bold font-mono text-brand-on-surface">{log.yieldTons} t</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-bold text-brand-primary font-mono">{log.gradeAPercent}%</span>
                      <div className="w-12 h-1 bg-brand-container rounded-full overflow-hidden shrink-0">
                        <div className="h-full bg-brand-primary rounded-full" style={{ width: `${log.gradeAPercent}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border leading-none ${
                        log.status === "Completed"
                          ? "bg-brand-primary/10 text-brand-primary border-brand-primary/15"
                          : "bg-brand-secondary-container text-brand-on-secondary-container border-brand-secondary/15 animate-bounce"
                      }`}
                    >
                      {log.status === "Completed" ? (
                        <CheckCircle className="w-3 h-3 text-brand-primary" />
                      ) : (
                        <span className="w-1.5 h-1.5 bg-brand-secondary rounded-full"></span>
                      )}
                      <span>{log.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
              {paginatedLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-brand-on-surface-variant font-medium text-xs">
                    No results match your search parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar controller */}
        {totalPages > 1 && (
          <div className="p-4 bg-brand-container-lowest border-t border-brand-outline-variant/10 flex items-center justify-between text-xs font-bold">
            <span className="text-brand-on-surface-variant/70">
              Showing page <strong className="font-mono text-brand-primary">{currentPage}</strong> of <span className="font-mono">{totalPages}</span> (Total {filteredHarvests.length} yields matched)
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="p-1 px-3 bg-brand-container hover:bg-brand-container-highest disabled:opacity-50 border border-brand-outline-variant/15 text-brand-primary text-xs rounded-lg flex items-center gap-1 transition-all cursor-pointer outline-none"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
                <span>Prev</span>
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="p-1 px-3 bg-brand-container hover:bg-brand-container-highest disabled:opacity-50 border border-brand-outline-variant/15 text-brand-primary text-xs rounded-lg flex items-center gap-1 transition-all cursor-pointer outline-none font-bold"
              >
                <span>Next</span>
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* INVOICE REPORT SHEET MODAL */}
      {showInvoiceModal && (
        <div className="fixed inset-0 bg-brand-on-surface/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-brand-container-lowest border border-brand-outline-variant/35 rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative animate-scaleUp text-xs">
            <button
              onClick={() => setShowInvoiceModal(false)}
              className="absolute right-5 top-5 p-1.5 hover:bg-brand-container rounded-full text-brand-on-surface-variant transition-colors cursor-pointer"
            >
              <span>❌</span>
            </button>

            {/* Document report template */}
            <div className="space-y-6" id="invoice-bill-pdf">
              <div className="flex justify-between items-start border-b border-brand-outline-variant/30 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-brand-primary" />
                    <h2 className="text-base font-black tracking-tight text-brand-primary">Crop Sys 13 Intelligence</h2>
                  </div>
                  <p className="text-[10px] text-brand-on-surface-variant mt-1">Napa Valley Precision Growers League</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black uppercase text-brand-secondary">PDF Inspection Docket</p>
                  <p className="font-mono text-[9px] text-brand-on-surface-variant mt-0.5">DOC-2026-N99</p>
                </div>
              </div>

              {/* info layout */}
              <div className="grid grid-cols-2 gap-4 border-b border-brand-outline-variant/20 pb-4">
                <div>
                  <p className="text-[10px] text-brand-on-surface-variant uppercase font-bold">Generated For</p>
                  <p className="font-extrabold text-brand-on-surface text-xs mt-1">Arthur Miller (Head Steward)</p>
                  <p className="text-brand-on-surface-variant mt-0.5">Agriculture Pro Lic. #907-A</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-brand-on-surface-variant/80 uppercase font-bold">Ledger Index Interval</p>
                  <p className="font-extrabold text-brand-on-surface mt-1">Harvest Run Q4 - 2023</p>
                  <p className="text-brand-on-surface-variant mt-0.5">Executed: {new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Summary item listing */}
              <div className="space-y-3">
                <p className="text-[11px] font-black text-brand-primary">Crop Audit yields breakdown</p>
                <div className="border border-brand-outline-variant/20 rounded-xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-brand-container text-brand-on-surface-variant uppercase text-[9px] font-bold">
                      <tr>
                        <th className="p-2 pl-3">Zone coordinates</th>
                        <th className="p-2">Apple variety</th>
                        <th className="p-2 text-center">Net Weight (Tons)</th>
                        <th className="p-2 text-right pr-3">Premium class (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-outline-variant/10 text-[10px] font-medium text-brand-on-surface">
                      {harvestLogs.slice(0, 4).map((log) => (
                        <tr key={log.id}>
                          <td className="p-2 pl-3 font-bold">{log.zone}</td>
                          <td className="p-2 font-mono text-brand-primary">{log.variety}</td>
                          <td className="p-2 text-center font-bold">{log.yieldTons} t</td>
                          <td className="p-2 text-right pr-3 font-mono font-bold text-brand-primary">{log.gradeAPercent}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Total index block */}
                <div className="flex justify-end pt-2 text-right">
                  <div className="w-48 space-y-1 bg-brand-container-low p-3.5 rounded-xl border border-brand-outline-variant/15 text-[11px]">
                    <div className="flex justify-between text-brand-on-surface-variant">
                      <span>Gross tonnage:</span>
                      <strong className="text-brand-on-surface font-extrabold">132.1 Tons</strong>
                    </div>
                    <div className="flex justify-between text-brand-on-surface-variant border-t border-brand-outline-variant/20 pt-1 mt-1 font-bold text-brand-primary">
                      <span>Inspection:</span>
                      <span>Passed Grade A</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* print button action dockets */}
              <div className="pt-6 border-t border-brand-outline-variant/30 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className="flex-1 py-3 bg-brand-container hover:bg-brand-container-highest border border-brand-outline-variant/20 rounded-xl font-extrabold text-brand-on-surface text-center transition-colors"
                >
                  Close Document
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.print();
                  }}
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl font-extrabold border border-brand-primary flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4 text-white" />
                  <span>Print Document</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
