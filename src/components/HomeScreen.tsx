import React from 'react';
import { AccessibilitySettings } from '../types';

interface HomeScreenProps {
  onStartSessionClick: () => void;
  onHowItWorksClick: () => void;
  onConfigureSOSClick: () => void;
  onManageCircleClick: () => void;
  onTriggerEmergency: () => void;
  accessibility: AccessibilitySettings;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartSessionClick,
  onHowItWorksClick,
  onConfigureSOSClick,
  onManageCircleClick,
  onTriggerEmergency,
  accessibility,
}) => {
  return (
    <div id="home-screen-container" className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-14 flex flex-col gap-10 md:gap-14 text-[#1A1A1A]">
      {/* Hero Section */}
      <section
        id="hero-section"
        className="flex flex-col items-center text-center py-6 md:py-12 relative border-b border-[#1A1A1A]/10 pb-12"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] font-sans font-bold text-[#1A1A1A]/50 block mb-4">
          Personal Safety Network • Edition 04
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-light italic font-editorial-serif text-[#1A1A1A] max-w-3xl mb-5 leading-[1.1] tracking-tight">
          Stay connected. Stay aware. <br />
          <span className="font-normal not-italic text-3xl sm:text-4xl md:text-5xl block mt-2 text-[#1A1A1A]/90">
            Get help when it matters.
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-[#525252] max-w-2xl mb-8 md:mb-10 leading-relaxed font-sans font-light">
          A human-centered safety architecture engineered for immediate comprehension, ambient awareness, and quiet peace of mind in every environment.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto font-sans">
          <button
            id="btn-start-safety-session-hero"
            onClick={onStartSessionClick}
            className="bg-[#1A1A1A] hover:bg-[#333333] text-[#F9F8F6] font-semibold text-xs uppercase tracking-[0.2em] rounded-none h-[52px] px-8 flex items-center justify-center gap-2.5 transition-all w-full sm:w-auto shadow-sm active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">play_arrow</span>
            Start Safety Session
          </button>

          <button
            id="btn-how-it-works-hero"
            onClick={onHowItWorksClick}
            className="bg-transparent hover:bg-[#1A1A1A] hover:text-[#F9F8F6] text-[#1A1A1A] font-semibold text-xs uppercase tracking-[0.2em] rounded-none h-[52px] px-8 flex items-center justify-center gap-2.5 transition-all border border-[#1A1A1A]/30 w-full sm:w-auto active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">info</span>
            How It Works
          </button>
        </div>
      </section>

      {/* Emergency Action & Safety Bento Grid */}
      <section id="bento-grid-section" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Safety Sessions */}
        <div
          id="card-safety-sessions"
          className="bg-[#F2F0ED] border border-[#1A1A1A]/12 rounded-none p-7 flex flex-col justify-between hover:border-[#1A1A1A]/40 transition-all duration-300 group cursor-pointer shadow-sm relative overflow-hidden"
          onClick={onStartSessionClick}
        >
          <div>
            <div className="flex justify-between items-baseline mb-6 border-b border-[#1A1A1A]/10 pb-4">
              <span className="text-3xl font-light italic font-editorial-serif text-[#1A1A1A]/60">01</span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-[#1A1A1A]/50">
                Telemetry
              </span>
            </div>

            <h3 className="text-2xl font-light italic font-editorial-serif text-[#1A1A1A] mb-2">Safety Sessions</h3>
            <p className="text-xs sm:text-sm font-sans text-[#525252] leading-relaxed">
              Share real-time route coordinates with trusted circles for a calibrated duration. Engineered for late evening walks and transit checkpoints.
            </p>
          </div>

          <div className="mt-8 flex items-center text-[#1A1A1A] font-sans font-semibold text-[11px] uppercase tracking-[0.2em] gap-2 group-hover:translate-x-1 transition-transform border-t border-[#1A1A1A]/10 pt-4">
            <span>Initiate Session</span>
            <span className="text-sm">→</span>
          </div>
        </div>

        {/* Card 2: Emergency Response (Highlighted) */}
        <div
          id="card-emergency-response"
          className="bg-[#FBF0EE] border border-[#8C2220]/30 rounded-none p-7 flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div>
            <div className="flex justify-between items-baseline mb-6 border-b border-[#8C2220]/20 pb-4">
              <span className="text-3xl font-light italic font-editorial-serif text-[#8C2220]">02</span>
              <span className="bg-[#8C2220] text-[#FBF0EE] px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] font-sans font-bold">
                Critical Action
              </span>
            </div>

            <h3 className="text-2xl font-light italic font-editorial-serif text-[#8C2220] mb-2">Emergency Protocol</h3>
            <p className="text-xs sm:text-sm font-sans text-[#525252] leading-relaxed">
              Instantly notify your inner circle and priority 112 emergency services. Bypasses device silent states with location telemetry.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-2.5 font-sans border-t border-[#8C2220]/20 pt-4">
            <button
              id="btn-configure-sos"
              onClick={(e) => {
                e.stopPropagation();
                onConfigureSOSClick();
              }}
              className="w-full h-[46px] rounded-none bg-[#8C2220] text-[#FBF0EE] font-semibold text-xs uppercase tracking-[0.15em] hover:bg-[#6D1B19] transition-colors flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">warning</span>
              Configure SOS
            </button>

            <button
              id="btn-quick-sos-trigger"
              onClick={onTriggerEmergency}
              className="w-full py-1.5 text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#8C2220] hover:underline transition-colors text-center cursor-pointer"
            >
              Test Emergency Mode
            </button>
          </div>
        </div>

        {/* Card 3: Trusted Contacts */}
        <div
          id="card-trusted-contacts"
          className="bg-[#F2F0ED] border border-[#1A1A1A]/12 rounded-none p-7 flex flex-col justify-between hover:border-[#1A1A1A]/40 transition-all duration-300 group cursor-pointer shadow-sm relative overflow-hidden"
          onClick={onManageCircleClick}
        >
          <div>
            <div className="flex justify-between items-baseline mb-6 border-b border-[#1A1A1A]/10 pb-4">
              <span className="text-3xl font-light italic font-editorial-serif text-[#1A1A1A]/60">03</span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-[#1A1A1A]/50">
                Network
              </span>
            </div>

            <h3 className="text-2xl font-light italic font-editorial-serif text-[#1A1A1A] mb-2">Trusted Circle</h3>
            <p className="text-xs sm:text-sm font-sans text-[#525252] leading-relaxed">
              Curate your primary safety circle. Define distinct permissions for who observes journey statuses and when alerts dispatch.
            </p>
          </div>

          <div className="mt-8 flex items-center text-[#1A1A1A] font-sans font-semibold text-[11px] uppercase tracking-[0.2em] gap-2 group-hover:translate-x-1 transition-transform border-t border-[#1A1A1A]/10 pt-4">
            <span>Manage Circle</span>
            <span className="text-sm">→</span>
          </div>
        </div>
      </section>

      {/* Privacy First MVP Banner */}
      {!accessibility.simplifiedInterface && (
        <section id="privacy-banner-section" className="mt-2 border-t border-[#1A1A1A]/10 pt-8">
          <div className="bg-[#FAF9F7] rounded-none p-6 flex items-start gap-4 border border-[#1A1A1A]/10 shadow-sm">
            <span className="material-symbols-outlined text-[#1A1A1A] mt-0.5 text-2xl">
              lock
            </span>
            <div className="flex-1 font-sans">
              <div className="flex items-baseline gap-3 mb-1">
                <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-[#1A1A1A]">Privacy-First Architecture</h4>
                <span className="text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest">Local Sandbox</span>
              </div>
              <p className="text-xs text-[#525252] leading-relaxed">
                All personal safety telemetry and emergency dispatch configs reside strictly within local secure client storage. No location trails are collected or commercialized.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
