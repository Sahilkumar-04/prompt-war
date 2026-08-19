import React, { useState } from 'react';
import { SafetyReport } from '../types';
import { HOTLINKED_IMAGES } from '../data/initialData';

interface CommunityMapScreenProps {
  reports: SafetyReport[];
  onOpenReportModal: () => void;
  onUpvoteReport: (id: string) => void;
}

export const CommunityMapScreen: React.FC<CommunityMapScreenProps> = ({
  reports,
  onOpenReportModal,
  onUpvoteReport,
}) => {
  const [selectedReport, setSelectedReport] = useState<SafetyReport | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'high' | 'moderate' | 'general'>('all');

  const filteredReports = reports.filter((r) => {
    if (activeFilter === 'all') return true;
    return r.severity === activeFilter;
  });

  return (
    <div id="community-map-view" className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6 pb-28 md:pb-10 flex flex-col gap-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#dce1ff] flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[#4d8eff] text-3xl">map</span>
            Community Safety Map
          </h1>
          <p className="text-xs md:text-sm text-[#c2c6d6]">
            Crowdsourced real-time hazard detection & neighborhood alerts
          </p>
        </div>

        <button
          id="btn-report-hazard"
          onClick={onOpenReportModal}
          className="bg-[#4d8eff] hover:bg-[#6ba2ff] text-[#00285d] font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-[#4d8eff]/20 active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add_location_alt</span>
          Report Hazard
        </button>
      </div>

      {/* Map Canvas Area (Exact match with Image 5) */}
      <section className="relative w-full h-[460px] md:h-[540px] rounded-[24px] overflow-hidden border border-white/10 shadow-[0px_10px_35px_rgba(0,0,0,0.6)] flex-shrink-0 bg-[#141a32]">
        {/* Stylized Dark Map Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all"
          style={{ backgroundImage: `url('${HOTLINKED_IMAGES.cityMap}')` }}
        ></div>

        {/* Map Overlay Gradient */}
        <div className="absolute inset-0 map-gradient pointer-events-none"></div>

        {/* Interactive Hazard Pins */}
        {/* High Risk Pin (Top Left) */}
        <button
          onClick={() => {
            const r = reports.find((item) => item.severity === 'high') || reports[1];
            setSelectedReport(r);
          }}
          className="absolute top-1/4 left-1/3 flex flex-col items-center gap-1 group active:scale-95 transition-transform cursor-pointer"
          style={{ transform: 'translate(-50%, -50%)' }}
          title="High Risk Alert"
        >
          <div className="w-12 h-12 rounded-full bg-[#93000a]/40 border-2 border-[#ffb4ab] flex items-center justify-center shadow-[0_0_18px_rgba(255,180,171,0.6)] animate-pulse hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[#ffb4ab] font-bold text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              warning
            </span>
          </div>
          <span className="bg-[#181e36]/90 border border-white/10 text-[10px] text-[#ffdad6] px-2 py-0.5 rounded-full font-bold shadow-md">
            Unsafe Crossing
          </span>
        </button>

        {/* Moderate Risk Pin (Right Center) */}
        <button
          onClick={() => {
            const r = reports.find((item) => item.severity === 'moderate') || reports[0];
            setSelectedReport(r);
          }}
          className="absolute top-1/2 right-1/4 flex flex-col items-center gap-1 group active:scale-95 transition-transform cursor-pointer"
          style={{ transform: 'translate(-50%, -50%)' }}
          title="Moderate Risk Alert"
        >
          <div className="w-10 h-10 rounded-full bg-[#ca8100]/40 border-2 border-[#ffb95f] flex items-center justify-center shadow-[0_0_12px_rgba(255,185,95,0.5)] hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[#ffb95f] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              lightbulb
            </span>
          </div>
          <span className="bg-[#181e36]/90 border border-white/10 text-[10px] text-[#ffb95f] px-2 py-0.5 rounded-full font-bold shadow-md">
            Poor Lighting
          </span>
        </button>

        {/* General Concern Pin (Bottom Center) */}
        <button
          onClick={() => {
            const r = reports.find((item) => item.severity === 'general') || reports[2];
            setSelectedReport(r);
          }}
          className="absolute bottom-1/3 left-1/2 flex flex-col items-center gap-1 group active:scale-95 transition-transform cursor-pointer"
          style={{ transform: 'translate(-50%, -50%)' }}
          title="General Notice"
        >
          <div className="w-9 h-9 rounded-full bg-[#00a572]/30 border-2 border-[#4edea3] flex items-center justify-center shadow-[0_0_10px_rgba(78,222,163,0.4)] hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[#4edea3] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              info
            </span>
          </div>
          <span className="bg-[#181e36]/90 border border-white/10 text-[10px] text-[#4edea3] px-2 py-0.5 rounded-full font-semibold shadow-md">
            Walkway Debris
          </span>
        </button>

        {/* User's Own Live Position Pin */}
        <div
          className="absolute top-[68%] left-[38%] flex flex-col items-center pointer-events-none"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="w-6 h-6 rounded-full bg-[#4d8eff] border-2 border-white flex items-center justify-center shadow-[0_0_14px_#4d8eff] animate-pulse">
            <div className="w-2 h-2 rounded-full bg-white"></div>
          </div>
          <span className="bg-[#4d8eff] text-[#00285d] text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 shadow-md">
            You
          </span>
        </div>

        {/* Map Legend Overlay (Top Right) */}
        <div className="absolute top-4 right-4 bg-[#181e36]/90 backdrop-blur-md border border-white/10 rounded-xl p-3 shadow-xl max-w-[180px]">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setActiveFilter(activeFilter === 'high' ? 'all' : 'high')}
              className={`flex items-center gap-2 text-left cursor-pointer transition-opacity ${
                activeFilter !== 'all' && activeFilter !== 'high' ? 'opacity-40' : 'opacity-100'
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-[#ffb4ab] border border-[#ffb4ab]"></div>
              <span className="text-xs font-semibold text-[#dce1ff]">High Risk</span>
            </button>

            <button
              onClick={() => setActiveFilter(activeFilter === 'moderate' ? 'all' : 'moderate')}
              className={`flex items-center gap-2 text-left cursor-pointer transition-opacity ${
                activeFilter !== 'all' && activeFilter !== 'moderate' ? 'opacity-40' : 'opacity-100'
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-[#ffb95f] border border-[#ffb95f]"></div>
              <span className="text-xs font-semibold text-[#dce1ff]">Moderate</span>
            </button>

            <button
              onClick={() => setActiveFilter(activeFilter === 'general' ? 'all' : 'general')}
              className={`flex items-center gap-2 text-left cursor-pointer transition-opacity ${
                activeFilter !== 'all' && activeFilter !== 'general' ? 'opacity-40' : 'opacity-100'
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-[#4edea3] border border-[#4edea3]"></div>
              <span className="text-xs font-semibold text-[#dce1ff]">General</span>
            </button>
          </div>
        </div>

        {/* Disclaimer Overlay (Bottom) */}
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 bg-[#2d344c]/90 backdrop-blur-md border border-white/10 rounded-xl p-3 shadow-lg flex items-center gap-2.5 max-w-md">
          <span className="material-symbols-outlined text-[#8c909f] text-[18px]">info</span>
          <p className="text-xs text-[#c2c6d6] leading-tight">
            Community reports indicate concerns, not confirmed danger.
          </p>
        </div>
      </section>

      {/* Selected Pin Details Modal / Card */}
      {selectedReport && (
        <div className="glass-panel rounded-2xl p-5 border border-[#adc6ff]/40 bg-[#181e36] flex flex-col gap-3 shadow-2xl animate-fade-in">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span
                className={`p-2 rounded-xl text-lg ${
                  selectedReport.severity === 'high'
                    ? 'bg-[#93000a]/30 text-[#ffb4ab]'
                    : selectedReport.severity === 'moderate'
                    ? 'bg-[#ca8100]/30 text-[#ffb95f]'
                    : 'bg-[#00a572]/30 text-[#4edea3]'
                }`}
              >
                {selectedReport.severity === 'high' ? '⚠️' : selectedReport.severity === 'moderate' ? '💡' : 'ℹ️'}
              </span>
              <div>
                <h3 className="text-base font-bold text-[#dce1ff]">{selectedReport.title}</h3>
                <p className="text-xs text-[#8c909f]">{selectedReport.location}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedReport(null)}
              className="text-[#8c909f] hover:text-[#dce1ff] text-xs px-2 py-1"
            >
              ✕ Close
            </button>
          </div>

          <p className="text-xs md:text-sm text-[#c2c6d6] leading-relaxed">
            {selectedReport.description || 'Report submitted by community member.'}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
            <span className="text-[#8c909f]">Reported {selectedReport.timeAgo}</span>
            <button
              onClick={() => onUpvoteReport(selectedReport.id)}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors font-semibold ${
                selectedReport.userVoted
                  ? 'bg-[#4d8eff] text-[#00285d]'
                  : 'bg-[#222941] text-[#adc6ff] hover:bg-[#2d344c]'
              }`}
            >
              <span>👍 Helpful</span>
              <span>({selectedReport.upvotes})</span>
            </button>
          </div>
        </div>
      )}

      {/* Recent Reports List (Exact match with Image 5) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#dce1ff]">Recent Reports</h2>
          {activeFilter !== 'all' && (
            <button
              onClick={() => setActiveFilter('all')}
              className="text-xs text-[#adc6ff] hover:underline"
            >
              Reset filter ({activeFilter})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report)}
              className="bg-[#181e36] border border-white/10 rounded-[20px] p-4 flex flex-col gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-[#222941] transition-all cursor-pointer active:scale-[0.98]"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      report.severity === 'high'
                        ? 'bg-[#93000a]/20 text-[#ffb4ab]'
                        : report.severity === 'moderate'
                        ? 'bg-[#ca8100]/20 text-[#ffb95f]'
                        : 'bg-[#00a572]/20 text-[#4edea3]'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {report.category === 'lighting'
                        ? 'lightbulb'
                        : report.category === 'crossing'
                        ? 'directions_walk'
                        : report.category === 'patrol'
                        ? 'shield_person'
                        : 'warning'}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm text-[#dce1ff]">{report.title}</h3>
                    <p className="text-xs text-[#c2c6d6]">{report.location}</p>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-full bg-[#2d344c] text-[#c2c6d6] text-[10px] uppercase font-bold tracking-wider">
                  {report.timeAgo}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#8c909f] pt-1">
                <span>{report.description}</span>
                <span className="text-[#adc6ff] font-semibold flex items-center gap-1 shrink-0 ml-2">
                  👍 {report.upvotes}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
