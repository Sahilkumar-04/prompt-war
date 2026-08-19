import React, { useState } from 'react';
import { TrustedContact } from '../types';

interface EmergencyModeScreenProps {
  primaryContact: TrustedContact;
  destination: string;
  onCancelEmergency: () => void;
  onInitiateCall: (contactName: string, phoneNumber: string) => void;
  onSendEmergencySMS: () => void;
  onShareLocation: () => void;
  onCallEmergencyServices: () => void;
}

export const EmergencyModeScreen: React.FC<EmergencyModeScreenProps> = ({
  primaryContact,
  destination,
  onCancelEmergency,
  onInitiateCall,
  onSendEmergencySMS,
  onShareLocation,
  onCallEmergencyServices,
}) => {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareClick = () => {
    onShareLocation();
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div
      id="emergency-mode-view"
      className="min-h-screen bg-[#690005] text-[#ffdad6] flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-body-md"
    >
      {/* Red Pulse Ambient Animation */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-25 pointer-events-none">
        <div className="w-[140vw] h-[140vw] md:w-[800px] md:h-[800px] bg-[#ffb4ab] rounded-full blur-[120px] pulse-red"></div>
      </div>

      {/* Main Card Container */}
      <main className="w-full max-w-[500px] z-10 flex flex-col gap-6 my-auto">
        {/* Header Section */}
        <header className="text-center flex flex-col items-center gap-2.5">
          <div className="bg-[#ffb4ab] text-[#690005] rounded-full p-4 mb-1 animate-bounce shadow-xl">
            <span className="material-symbols-outlined text-[44px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              warning
            </span>
          </div>

          <div className="text-3xl sm:text-4xl font-extrabold text-[#ffb4ab] tracking-tight flex items-center justify-center gap-2">
            <span>🚨</span> EMERGENCY MODE
          </div>

          <p className="text-base sm:text-lg font-medium text-[#ffdad6] opacity-95">
            Stay Calm. Your emergency actions are ready.
          </p>
        </header>

        {/* Details Card */}
        <div className="bg-[#181e36]/70 backdrop-blur-xl border border-[#ffb4ab]/30 rounded-[24px] p-5 flex flex-col gap-3 shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#ffb4ab] text-[22px]">person</span>
            <span className="text-xs font-semibold text-[#ffdad6]/70 uppercase tracking-wider">Contact:</span>
            <span className="text-base font-bold text-white ml-auto">{primaryContact.name}</span>
          </div>

          <div className="w-full h-px bg-white/10"></div>

          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#ffb4ab] text-[22px]">location_on</span>
            <span className="text-xs font-semibold text-[#ffdad6]/70 uppercase tracking-wider">Location:</span>
            <span className="text-sm font-semibold text-[#4edea3] ml-auto flex items-center gap-1">
              <span>📍 Live GPS Active</span>
            </span>
          </div>

          <div className="w-full h-px bg-white/10"></div>

          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#ffb4ab] text-[22px]">flag</span>
            <span className="text-xs font-semibold text-[#ffdad6]/70 uppercase tracking-wider">Destination:</span>
            <span className="text-sm font-semibold text-white ml-auto truncate max-w-[200px]">
              {destination || 'University Hostel'}
            </span>
          </div>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Call Trusted Contact */}
          <button
            id="btn-call-trusted-contact"
            onClick={() => onInitiateCall(primaryContact.name, primaryContact.phone)}
            className="bg-[#222941] hover:bg-[#2d344c] transition-all border border-white/15 rounded-[22px] p-5 min-h-[90px] flex flex-col items-center justify-center gap-2 active:scale-95 group cursor-pointer shadow-lg"
          >
            <span className="material-symbols-outlined text-[30px] text-[#adc6ff] group-hover:scale-110 transition-transform">
              call
            </span>
            <span className="text-xs sm:text-sm font-bold text-center text-[#dce1ff] tracking-wide">
              CALL TRUSTED CONTACT
            </span>
          </button>

          {/* Send SMS */}
          <button
            id="btn-send-emergency-sms"
            onClick={onSendEmergencySMS}
            className="bg-[#222941] hover:bg-[#2d344c] transition-all border border-white/15 rounded-[22px] p-5 min-h-[90px] flex flex-col items-center justify-center gap-2 active:scale-95 group cursor-pointer shadow-lg"
          >
            <span className="material-symbols-outlined text-[30px] text-[#ffb95f] group-hover:scale-110 transition-transform">
              sms
            </span>
            <span className="text-xs sm:text-sm font-bold text-center text-[#dce1ff] tracking-wide">
              SEND EMERGENCY SMS
            </span>
          </button>

          {/* Share Location */}
          <button
            id="btn-share-location-emergency"
            onClick={handleShareClick}
            className="bg-[#222941] hover:bg-[#2d344c] transition-all border border-white/15 rounded-[22px] p-5 min-h-[90px] flex flex-col items-center justify-center gap-2 active:scale-95 group cursor-pointer shadow-lg"
          >
            <span className="material-symbols-outlined text-[30px] text-[#4edea3] group-hover:scale-110 transition-transform">
              share_location
            </span>
            <span className="text-xs sm:text-sm font-bold text-center text-[#dce1ff] tracking-wide">
              {copiedLink ? '✓ LINK COPIED!' : 'SHARE LOCATION'}
            </span>
          </button>

          {/* Call 112 / Emergency Services */}
          <button
            id="btn-call-112"
            onClick={onCallEmergencyServices}
            className="bg-[#ffb4ab] text-[#690005] hover:bg-white transition-all border border-transparent rounded-[22px] p-5 min-h-[90px] flex flex-col items-center justify-center gap-2 active:scale-95 pulse-red group cursor-pointer shadow-2xl"
          >
            <span
              className="material-symbols-outlined text-[32px] group-hover:scale-110 transition-transform"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              emergency
            </span>
            <span className="text-sm font-black text-center tracking-wider">CALL 112</span>
          </button>
        </div>

        {/* Cancel Emergency (False Alarm) */}
        <button
          id="btn-cancel-emergency-false-alarm"
          onClick={() => setShowCancelModal(true)}
          className="mt-2 text-xs md:text-sm text-[#ffdad6]/70 hover:text-white underline underline-offset-4 self-center active:scale-95 transition-all cursor-pointer py-2"
        >
          Cancel Emergency (False Alarm)
        </button>
      </main>

      {/* Safety Confirmation Modal for False Alarm */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#181e36] border border-white/10 rounded-2xl p-6 max-w-sm w-full text-center flex flex-col gap-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-[#00a572]/20 text-[#4edea3] flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl">check_circle</span>
            </div>
            <h3 className="text-lg font-bold text-[#dce1ff]">Confirm Safety</h3>
            <p className="text-xs text-[#c2c6d6] leading-relaxed">
              Are you safe? Cancelling emergency mode will notify your circle that this was a false alarm.
            </p>
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#222941] text-[#c2c6d6] font-semibold text-xs hover:bg-[#2d344c]"
              >
                Keep Active
              </button>
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  onCancelEmergency();
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#4edea3] text-[#003824] font-bold text-xs hover:bg-[#6ffbbe]"
              >
                Yes, I'm Safe
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
