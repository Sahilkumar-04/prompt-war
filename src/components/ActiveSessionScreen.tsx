import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { SafetySession } from '../types';

interface ActiveSessionScreenProps {
  session: SafetySession;
  onSafeArrival: () => void;
  onTriggerEmergency: () => void;
  onEndSession: () => void;
  onExtendSession: (additionalSeconds: number) => void;
  onAddCheckIn: (message: string) => void;
}

export const ActiveSessionScreen: React.FC<ActiveSessionScreenProps> = ({
  session,
  onSafeArrival,
  onTriggerEmergency,
  onEndSession,
  onExtendSession,
  onAddCheckIn,
}) => {
  const [remaining, setRemaining] = useState<number>(session.remainingSeconds);
  const [showCheckInInput, setShowCheckInInput] = useState(false);
  const [checkInText, setCheckInText] = useState('');
  const [justCheckedIn, setJustCheckedIn] = useState(false);

  // Countdown timer effect
  useEffect(() => {
    setRemaining(session.remainingSeconds);
    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [session.remainingSeconds]);

  // Format MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSafeClick = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4edea3', '#adc6ff', '#ffffff'],
    });
    onSafeArrival();
  };

  const handleSendCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkInText.trim()) return;
    onAddCheckIn(checkInText.trim());
    setCheckInText('');
    setShowCheckInInput(false);
    setJustCheckedIn(true);
    setTimeout(() => setJustCheckedIn(false), 3000);
  };

  // Compute progress fraction for circle
  const progressFraction = Math.max(0, Math.min(1, remaining / (session.totalSeconds || 600)));
  const strokeDashoffset = 565.48 * (1 - progressFraction); // 2 * pi * 90 ≈ 565.48

  const primaryContactName = session.contacts[0]?.name || 'Rahul';

  return (
    <div id="active-session-view" className="w-full max-w-[480px] mx-auto px-4 py-6 md:py-8 flex flex-col items-center min-h-[90vh] justify-between relative">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#222941]/40 via-[#0b1229] to-[#0b1229]"></div>

      {/* Status Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="w-3 h-3 rounded-full bg-[#4edea3] animate-pulse shadow-[0_0_12px_rgba(78,222,163,0.8)]"></span>
        <span className="text-lg font-semibold text-[#4edea3] tracking-wide">
          Safety Session Active
        </span>
      </div>

      {/* Central Countdown Clock */}
      <div className="relative my-4 flex items-center justify-center">
        {/* SVG Circular Progress Ring */}
        <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full glass-panel flex flex-col items-center justify-center relative shadow-[0_10px_35px_rgba(0,0,0,0.6)] border border-white/15">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
            {/* Background Track */}
            <circle
              cx="100"
              cy="100"
              r="90"
              className="stroke-[#222941]"
              strokeWidth="5"
              fill="transparent"
            />
            {/* Animated Active Track */}
            <circle
              cx="100"
              cy="100"
              r="90"
              className="stroke-[#4d8eff] transition-all duration-1000 ease-linear"
              strokeWidth="5"
              strokeDasharray="565.48"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <span className="text-xs font-semibold uppercase tracking-wider text-[#8c909f] mb-1.5 z-10">
            Expected Arrival
          </span>
          <span className="text-5xl sm:text-6xl font-extrabold text-[#adc6ff] tracking-tight font-mono z-10">
            {formatTime(remaining)}
          </span>

          {remaining <= 120 && remaining > 0 && (
            <span className="mt-2 text-xs text-[#ffb95f] font-medium animate-pulse z-10">
              Arrival time approaching
            </span>
          )}
        </div>
      </div>

      {/* Quick Time Extender Buttons */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => onExtendSession(300)}
          className="px-3.5 py-1.5 rounded-full bg-[#222941] hover:bg-[#2d344c] text-xs font-semibold text-[#adc6ff] border border-white/10 active:scale-95 transition-all"
        >
          +5m Extend
        </button>
        <button
          onClick={() => onExtendSession(600)}
          className="px-3.5 py-1.5 rounded-full bg-[#222941] hover:bg-[#2d344c] text-xs font-semibold text-[#adc6ff] border border-white/10 active:scale-95 transition-all"
        >
          +10m Extend
        </button>
        <button
          onClick={() => setShowCheckInInput(!showCheckInInput)}
          className="px-3.5 py-1.5 rounded-full bg-[#00a572]/20 hover:bg-[#00a572]/30 text-xs font-semibold text-[#4edea3] border border-[#00a572]/40 active:scale-95 transition-all flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-xs">add_comment</span>
          Ping Check-in
        </button>
      </div>

      {/* Check In Inline Form */}
      {showCheckInInput && (
        <form onSubmit={handleSendCheckIn} className="w-full mb-4 bg-[#181e36] p-3 rounded-xl border border-white/10 flex gap-2">
          <input
            type="text"
            value={checkInText}
            onChange={(e) => setCheckInText(e.target.value)}
            placeholder="e.g. Passed library, feeling safe"
            className="flex-1 bg-[#222941] rounded-lg px-3 py-1.5 text-xs text-[#dce1ff] focus:outline-none focus:ring-1 focus:ring-[#4d8eff]"
            autoFocus
          />
          <button
            type="submit"
            className="bg-[#4d8eff] text-[#00285d] px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#adc6ff]"
          >
            Send
          </button>
        </form>
      )}

      {justCheckedIn && (
        <div className="w-full mb-3 p-2 bg-[#00a572]/20 border border-[#4edea3]/40 rounded-lg text-center text-xs text-[#4edea3]">
          ✓ Check-in dispatched to your circle!
        </div>
      )}

      {/* Details Card (Exact styling from image 3) */}
      <div className="w-full glass-panel rounded-[24px] p-5 mb-5 flex flex-col gap-3.5 border border-white/10">
        <div className="flex items-center gap-3.5">
          <div className="bg-[#2d344c] p-2 rounded-xl text-[#adc6ff] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              location_on
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-[#8c909f]">Destination</span>
            <span className="block text-base font-semibold text-[#dce1ff] truncate">
              {session.destination || 'University Hostel'}
            </span>
          </div>
        </div>

        <div className="w-full h-px bg-white/10"></div>

        <div className="flex items-center gap-3.5">
          <div className="bg-[#2d344c] p-2 rounded-xl text-[#adc6ff] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              person
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-[#8c909f]">Trusted Contact</span>
            <span className="block text-base font-semibold text-[#dce1ff] truncate">
              {primaryContactName}
              {session.contacts.length > 1 && ` (+${session.contacts.length - 1} more)`}
            </span>
          </div>
        </div>

        <div className="w-full h-px bg-white/10"></div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-[#c2c6d6]">
            <span className="material-symbols-outlined text-[#8c909f] text-[20px]">share_location</span>
            <span>Live Location</span>
          </div>
          <div className="bg-[#00a572]/20 text-[#4edea3] border border-[#00a572]/30 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
            Sharing
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full flex flex-col gap-3 mt-auto">
        {/* I'm Safe Button */}
        <button
          id="btn-im-safe"
          onClick={handleSafeClick}
          className="w-full h-14 bg-[#4d8eff] hover:bg-[#6ba2ff] text-[#00285d] font-bold text-lg rounded-full flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_4px_18px_rgba(77,142,255,0.45)] cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
          I'M SAFE
        </button>

        {/* Emergency Button */}
        <button
          id="btn-emergency-active-session"
          onClick={onTriggerEmergency}
          className="w-full h-14 bg-[#93000a] hover:bg-[#b00010] text-[#ffdad6] border-2 border-[#ffb4ab] font-bold text-lg rounded-full flex items-center justify-center gap-2 pulse-ring active:scale-95 transition-transform cursor-pointer shadow-lg shadow-[#93000a]/30"
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            emergency
          </span>
          EMERGENCY
        </button>

        {/* End Session */}
        <button
          id="btn-end-session"
          onClick={onEndSession}
          className="w-full py-2.5 text-[#8c909f] hover:text-[#dce1ff] transition-colors text-sm font-medium mt-1 cursor-pointer text-center"
        >
          End Safety Session
        </button>
      </div>
    </div>
  );
};
