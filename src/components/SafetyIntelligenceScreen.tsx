import React, { useState } from 'react';
import { RiskLevel, TrustedContact } from '../types';

interface SafetyIntelligenceScreenProps {
  primaryContact: TrustedContact;
  onCheckIn: () => void;
  hasCheckedIn: boolean;
}

export const SafetyIntelligenceScreen: React.FC<SafetyIntelligenceScreenProps> = ({
  primaryContact,
  onCheckIn,
  hasCheckedIn,
}) => {
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('moderate');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<string>(
    '"Arrival time approaching + community reports nearby."'
  );
  const [recommendedAction, setRecommendedAction] = useState<string>(
    `Check in with ${primaryContact.name} and stay on a busier route.`
  );

  const handleSimulateRecalculation = (newLevel: RiskLevel) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setRiskLevel(newLevel);
      if (newLevel === 'low') {
        setAiAdvice('"Active campus security patrol nearby. Well-lit perimeter path detected."');
        setRecommendedAction(`Normal safety conditions. Standard check-in with ${primaryContact.name} on arrival.`);
      } else if (newLevel === 'moderate') {
        setAiAdvice('"Arrival time approaching + community reports nearby."');
        setRecommendedAction(`Check in with ${primaryContact.name} and stay on a busier route.`);
      } else if (newLevel === 'elevated') {
        setAiAdvice('"Multiple reports of poor lighting and broken sidewalk near Oak & 5th Ave."');
        setRecommendedAction(`Reroute to Science Plaza avenue and share live location with ${primaryContact.name}.`);
      } else {
        setAiAdvice('"High hazard intersection flagged at Main St Bridge + nighttime traffic."');
        setRecommendedAction('Request campus safety escort or wait in illuminated student center.');
      }
      setIsAnalyzing(false);
    }, 600);
  };

  const getRiskColor = () => {
    switch (riskLevel) {
      case 'low':
        return {
          text: 'text-[#4edea3]',
          bg: 'bg-[#00a572]/20',
          border: 'border-[#4edea3]/40',
          emoji: '🟢',
          label: 'LOW RISK',
          pulse: 'shadow-[0_0_20px_rgba(78,222,163,0.4)]',
        };
      case 'moderate':
        return {
          text: 'text-[#ffd97d]',
          bg: 'bg-[#ffd97d]/15',
          border: 'border-[#ffd97d]/40',
          emoji: '🟡',
          label: 'MODERATE',
          pulse: 'pulse-warning',
        };
      case 'elevated':
        return {
          text: 'text-[#ffb95f]',
          bg: 'bg-[#ca8100]/20',
          border: 'border-[#ffb95f]/40',
          emoji: '🟠',
          label: 'ELEVATED',
          pulse: 'shadow-[0_0_20px_rgba(255,185,95,0.4)]',
        };
      case 'high':
        return {
          text: 'text-[#ffb4ab]',
          bg: 'bg-[#93000a]/30',
          border: 'border-[#ffb4ab]/50',
          emoji: '🔴',
          label: 'HIGH RISK',
          pulse: 'pulse-red',
        };
    }
  };

  const currentTheme = getRiskColor();

  return (
    <div id="safety-intelligence-view" className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6 pb-28 md:pb-10 flex flex-col gap-6">
      {/* Page Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#ffb95f]/20 flex items-center justify-center text-[#ffb95f]">
          <span className="material-symbols-outlined text-[28px]">psychology</span>
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#dce1ff]">Safety Intelligence</h1>
          <p className="text-xs text-[#8c909f]">Real-time predictive telemetry & environmental awareness</p>
        </div>
      </div>

      {/* Bento Grid Layout (Exact Match with Image 5) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Risk Meter Card */}
        <div className="glass-panel rounded-2xl p-6 md:col-span-5 flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden border border-white/10">
          <div className="absolute inset-0 bg-[#ffd97d]/5 pointer-events-none"></div>

          <h2 className="text-base font-semibold text-[#c2c6d6] z-10">Current Risk Meter</h2>

          <div
            className={`w-32 h-32 rounded-full border-4 ${currentTheme.border} ${currentTheme.bg} flex items-center justify-center ${currentTheme.pulse} z-10 relative transition-all duration-500`}
          >
            <span className="text-4xl">{currentTheme.emoji}</span>
          </div>

          <div className="z-10 flex flex-col items-center">
            <p className={`text-2xl font-bold tracking-wider ${currentTheme.text} transition-colors`}>
              {currentTheme.label}
            </p>
            <span className="text-xs text-[#8c909f] mt-1">Based on route, time, and crowd reports</span>
          </div>

          {/* Quick Scenario Selector for Demo */}
          <div className="z-10 flex items-center gap-1.5 pt-2 border-t border-white/5 w-full justify-center">
            <span className="text-[11px] text-[#8c909f] mr-1">Simulate:</span>
            {(['low', 'moderate', 'elevated', 'high'] as RiskLevel[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => handleSimulateRecalculation(lvl)}
                className={`px-2 py-1 rounded text-[10px] font-semibold uppercase transition-all ${
                  riskLevel === lvl
                    ? 'bg-[#adc6ff] text-[#002e6a]'
                    : 'bg-[#222941] text-[#c2c6d6] hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* AI Explanation & Action Card Area */}
        <div className="flex flex-col gap-5 md:col-span-7">
          {/* AI Explanation Card */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-3.5 border-l-4 border-l-[#ffb95f] border-t border-r border-b border-white/10">
            <div className="flex items-center justify-between text-[#ffb95f]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                <span className="text-xs font-bold uppercase tracking-wider">AI ANALYSIS</span>
              </div>
              {isAnalyzing && (
                <span className="text-[11px] text-[#adc6ff] animate-pulse">Evaluating route telemetry...</span>
              )}
            </div>

            <p className="text-lg md:text-xl font-medium text-[#dce1ff] leading-relaxed">
              {aiAdvice}
            </p>

            <div className="flex items-center gap-4 text-xs text-[#8c909f] pt-1">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4edea3]"></span>
                GPS Calibrated
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffb95f]"></span>
                2 Community Hazards Nearby
              </span>
            </div>
          </div>

          {/* Recommended Action Card */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-5 bg-[#222941]/50 border border-white/10">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#4d8eff]/20 rounded-xl text-[#adc6ff] shrink-0">
                <span className="material-symbols-outlined text-[28px]">directions_walk</span>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-[#dce1ff] mb-1">Recommended Action</h3>
                <p className="text-sm md:text-base text-[#c2c6d6] leading-relaxed">
                  {recommendedAction}
                </p>
              </div>
            </div>

            <button
              id="btn-check-in-action"
              onClick={onCheckIn}
              className={`h-[54px] w-full rounded-xl font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-md ${
                hasCheckedIn
                  ? 'bg-[#00a572] text-white'
                  : 'bg-[#adc6ff] hover:bg-[#d8e2ff] text-[#002e6a]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {hasCheckedIn ? 'done_all' : 'check'}
              </span>
              {hasCheckedIn ? '✓ Check In Confirmed (Circle Notified)' : 'Check In'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
