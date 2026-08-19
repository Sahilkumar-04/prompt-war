import React, { useState } from 'react';
import { SafetySession } from '../types';
import { HOTLINKED_IMAGES } from '../data/initialData';

interface CampusAdminScreenProps {
  history: SafetySession[];
  onOpenReportDetails: () => void;
}

export const CampusAdminScreen: React.FC<CampusAdminScreenProps> = ({
  history,
  onOpenReportDetails,
}) => {
  const [viewMode, setViewMode] = useState<'admin' | 'history'>('admin');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const trendData = [
    { day: 'Mon', count: 4, heightPercent: 30, isPeak: false },
    { day: 'Tue', count: 6, heightPercent: 45, isPeak: false },
    { day: 'Wed', count: 12, heightPercent: 80, isPeak: true },
    { day: 'Thu', count: 2, heightPercent: 20, isPeak: false },
    { day: 'Fri', count: 5, heightPercent: 38, isPeak: false },
    { day: 'Sat', count: 8, heightPercent: 55, isPeak: false },
    { day: 'Sun', count: 3, heightPercent: 25, isPeak: false },
  ];

  return (
    <div id="campus-admin-view" className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6 pb-28 md:pb-10 flex flex-col gap-6">
      {/* Top Banner & View Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="text-xs uppercase tracking-widest text-[#8c909f] font-bold">Campus Security</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#93000a] text-[#ffdad6] text-[11px] font-extrabold tracking-wider animate-pulse">
              DEMO ADMIN VIEW
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#dce1ff]">
            Campus Safety Intelligence
          </h1>
        </div>

        {/* View Toggle */}
        <div className="bg-[#181e36] p-1 rounded-xl border border-white/10 flex items-center gap-1 self-stretch sm:self-auto">
          <button
            onClick={() => setViewMode('admin')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'admin'
                ? 'bg-[#4d8eff] text-[#00285d] shadow-md'
                : 'text-[#c2c6d6] hover:text-white'
            }`}
          >
            Campus Admin View
          </button>
          <button
            onClick={() => setViewMode('history')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'history'
                ? 'bg-[#4d8eff] text-[#00285d] shadow-md'
                : 'text-[#c2c6d6] hover:text-white'
            }`}
          >
            My Safety History
          </button>
        </div>
      </div>

      {viewMode === 'admin' ? (
        <>
          {/* Metrics Bento Grid (Exact match with Image 6) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Metric 1: Active Sessions */}
            <div className="glass-panel rounded-[24px] p-6 flex flex-col gap-4 relative overflow-hidden group border border-white/10 hover:border-[#adc6ff]/40 transition-all">
              <div className="absolute inset-0 bg-[#4d8eff]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <div className="flex justify-between items-start z-10">
                <div className="w-12 h-12 rounded-full bg-[#4d8eff]/20 flex items-center justify-center border border-[#4d8eff]/30 text-[#adc6ff]">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    monitoring
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#00a572]/20 text-[#4edea3] border border-[#00a572]/30 text-xs font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
                  Live
                </span>
              </div>
              <div className="z-10">
                <p className="text-sm font-semibold text-[#8c909f] mb-1">Active Sessions</p>
                <p className="text-4xl md:text-5xl font-extrabold text-[#dce1ff] tracking-tight">12</p>
              </div>
            </div>

            {/* Metric 2: Community Reports */}
            <div className="glass-panel rounded-[24px] p-6 flex flex-col gap-4 relative overflow-hidden group border border-white/10 hover:border-[#ffb95f]/40 transition-all">
              <div className="absolute inset-0 bg-[#ffb95f]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <div className="flex justify-between items-start z-10">
                <div className="w-12 h-12 rounded-full bg-[#ca8100]/20 flex items-center justify-center border border-[#ffb95f]/30 text-[#ffb95f]">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    report
                  </span>
                </div>
                <span className="text-xs text-[#c2c6d6] flex items-center gap-1 bg-[#222941] px-2.5 py-1 rounded-full border border-white/5">
                  <span className="material-symbols-outlined text-xs text-[#4edea3]">arrow_upward</span>
                  4% this week
                </span>
              </div>
              <div className="z-10">
                <p className="text-sm font-semibold text-[#8c909f] mb-1">Community Reports</p>
                <p className="text-4xl md:text-5xl font-extrabold text-[#dce1ff] tracking-tight">24</p>
              </div>
            </div>

            {/* Metric 3: Emerging Risks */}
            <div className="glass-panel rounded-[24px] p-6 flex flex-col gap-4 relative overflow-hidden group border border-[#ffb4ab]/30 hover:border-[#ffb4ab]/60 transition-all bg-gradient-to-b from-[#181e36] to-[#201015]">
              <div className="absolute inset-0 bg-[#93000a]/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <div className="flex justify-between items-start z-10">
                <div className="w-12 h-12 rounded-full bg-[#93000a]/30 flex items-center justify-center border border-[#ffb4ab]/30 text-[#ffb4ab]">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    warning
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#93000a]/40 text-[#ffb4ab] text-xs font-bold border border-[#ffb4ab]/30">
                  Needs Attention
                </span>
              </div>
              <div className="z-10">
                <p className="text-sm font-semibold text-[#8c909f] mb-1">Emerging Risks</p>
                <p className="text-4xl md:text-5xl font-extrabold text-[#ffb4ab] tracking-tight">3</p>
              </div>
            </div>
          </section>

          {/* Complex Layout Area: Live Safety Map + Trends Chart (Exact match with Image 6) */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 min-h-[460px]">
            {/* Map Area (2 columns on desktop) */}
            <div className="glass-panel rounded-[24px] lg:col-span-2 overflow-hidden flex flex-col relative min-h-[380px] border border-white/10">
              <div className="p-5 pb-0 z-10 bg-gradient-to-b from-[#0b1229]/90 to-transparent absolute top-0 w-full">
                <h2 className="text-lg font-bold text-[#dce1ff] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#adc6ff]">map</span>
                  Live Safety Map
                </h2>
              </div>

              {/* Campus Map Background */}
              <div
                className="flex-1 w-full relative bg-cover bg-center min-h-[340px]"
                style={{ backgroundImage: `url('${HOTLINKED_IMAGES.campusMap}')` }}
              >
                <div className="absolute inset-0 bg-[#0b1229]/30 pointer-events-none"></div>

                {/* Risk Pin Overlay */}
                <div className="absolute top-[38%] left-[28%] flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#93000a]/40 flex items-center justify-center animate-pulse">
                    <div className="w-4 h-4 rounded-full bg-[#ffb4ab] shadow-[0_0_16px_rgba(255,180,171,0.9)]"></div>
                  </div>
                  <div className="mt-2 px-3 py-1 bg-[#181e36]/90 rounded-full border border-white/15 text-xs text-[#dce1ff] whitespace-nowrap shadow-xl font-medium">
                    Library Walk - Lighting Issue
                  </div>
                </div>

                {/* Security Patrol Safe Zone Circle */}
                <div className="absolute top-[55%] right-[22%] flex flex-col items-center">
                  <div className="w-28 h-28 rounded-full bg-[#00a572]/15 border border-[#4edea3]/40 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#00a572]/25 flex items-center justify-center animate-[spin_12s_linear_infinite] border-dashed border-2 border-[#4edea3]/60"></div>
                  </div>
                  <div className="mt-2 px-3 py-1 bg-[#181e36]/90 rounded-full border border-white/15 text-xs text-[#4edea3] whitespace-nowrap shadow-xl flex items-center gap-1.5 font-medium">
                    <span className="material-symbols-outlined text-[14px]">shield_person</span>
                    Security Patrol Active
                  </div>
                </div>
              </div>
            </div>

            {/* Report Trend Chart Area */}
            <div className="glass-panel rounded-[24px] p-6 flex flex-col justify-between border border-white/10 bg-[#181e36]/80">
              <div>
                <h2 className="text-lg font-bold text-[#dce1ff] flex items-center gap-2 mb-0.5">
                  <span className="material-symbols-outlined text-[#adc6ff]">trending_up</span>
                  Report Trends
                </h2>
                <p className="text-xs text-[#8c909f]">Last 7 Days (Peak: Wednesday Incident)</p>
              </div>

              {/* Bar Chart Canvas */}
              <div className="flex-1 flex items-end gap-2.5 my-6 relative min-h-[160px]">
                {/* Horizontal guide lines */}
                <div className="absolute inset-0 flex flex-col justify-between border-l border-b border-white/10 pb-6 pl-1 pointer-events-none">
                  <div className="w-full border-t border-white/5 h-0"></div>
                  <div className="w-full border-t border-white/5 h-0"></div>
                  <div className="w-full border-t border-white/5 h-0"></div>
                  <div className="w-full border-t border-white/5 h-0"></div>
                </div>

                {/* Bars */}
                {trendData.slice(0, 5).map((item) => (
                  <div
                    key={item.day}
                    onMouseEnter={() => setHoveredDay(item.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="flex-1 flex flex-col justify-end items-center gap-2 group z-10 h-full"
                  >
                    <div
                      style={{ height: `${item.heightPercent}%` }}
                      className={`w-full rounded-t-lg transition-all duration-300 relative cursor-pointer ${
                        item.isPeak
                          ? 'bg-[#ffb4ab] hover:brightness-110 shadow-[0_0_14px_rgba(255,180,171,0.5)]'
                          : 'bg-[#4d8eff]/40 hover:bg-[#4d8eff]/70'
                      }`}
                    >
                      <span
                        className={`absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold transition-opacity ${
                          item.isPeak || hoveredDay === item.day
                            ? 'opacity-100 text-[#ffb4ab]'
                            : 'opacity-0 group-hover:opacity-100 text-[#adc6ff]'
                        }`}
                      >
                        {item.count}
                      </span>
                    </div>

                    <span
                      className={`text-xs ${
                        item.isPeak ? 'text-[#ffb4ab] font-bold' : 'text-[#8c909f]'
                      }`}
                    >
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>

              <button
                id="btn-view-full-report"
                onClick={onOpenReportDetails}
                className="w-full h-[48px] rounded-xl bg-[#222941] hover:bg-[#2d344c] border border-white/10 hover:border-[#adc6ff] transition-all flex items-center justify-center gap-2 text-xs font-bold text-[#dce1ff] active:scale-[0.98] cursor-pointer"
              >
                View Full Report
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </section>
        </>
      ) : (
        /* Personal History Timeline */
        <section className="glass-panel rounded-2xl p-6 flex flex-col gap-4 border border-white/10">
          <h2 className="text-lg font-bold text-[#dce1ff] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#adc6ff]">history</span>
            Past Safety Sessions
          </h2>

          <div className="flex flex-col gap-3">
            {history.map((sess) => (
              <div
                key={sess.id}
                className="p-4 rounded-xl bg-[#141a32] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00a572]/20 text-[#4edea3] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#dce1ff]">{sess.destination}</h3>
                    <p className="text-xs text-[#8c909f]">
                      {sess.startTime} • Duration: {Math.round(sess.totalSeconds / 60)} mins
                    </p>
                    <p className="text-xs text-[#c2c6d6] mt-1">
                      Contacts: {sess.contacts.map((c) => c.name).join(', ')}
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-[#00a572]/20 text-[#4edea3] text-xs font-semibold self-start sm:self-center">
                  Safe Arrival Confirmed
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
