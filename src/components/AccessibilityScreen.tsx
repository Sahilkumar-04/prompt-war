import React, { useState } from 'react';
import { AccessibilitySettings, EmergencyConfig, TrustedContact } from '../types';

interface AccessibilityScreenProps {
  accessibility: AccessibilitySettings;
  onUpdateAccessibility: (key: keyof AccessibilitySettings, value: boolean) => void;
  emergencyConfig: EmergencyConfig;
  onUpdateEmergencyConfig: (updates: Partial<EmergencyConfig>) => void;
  contacts: TrustedContact[];
  onOpenAddContact: () => void;
  onDeleteContact: (id: string) => void;
}

export const AccessibilityScreen: React.FC<AccessibilityScreenProps> = ({
  accessibility,
  onUpdateAccessibility,
  emergencyConfig,
  onUpdateEmergencyConfig,
  contacts,
  onOpenAddContact,
  onDeleteContact,
}) => {
  const [activeSection, setActiveSection] = useState<'accessibility' | 'contacts' | 'emergency'>('accessibility');
  const [sirenPlaying, setSirenPlaying] = useState(false);

  const handleTestSiren = () => {
    setSirenPlaying(true);
    setTimeout(() => setSirenPlaying(false), 3000);
  };

  return (
    <div id="accessibility-view" className="w-full max-w-3xl mx-auto px-4 md:px-6 py-6 pb-28 md:pb-12 flex flex-col gap-6">
      {/* Sub Navigation for Settings */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveSection('accessibility')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSection === 'accessibility'
              ? 'bg-[#4d8eff] text-[#00285d] shadow-md'
              : 'bg-[#181e36] text-[#c2c6d6] hover:text-white'
          }`}
        >
          Accessibility Controls
        </button>
        <button
          onClick={() => setActiveSection('contacts')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSection === 'contacts'
              ? 'bg-[#4d8eff] text-[#00285d] shadow-md'
              : 'bg-[#181e36] text-[#c2c6d6] hover:text-white'
          }`}
        >
          Trusted Circle ({contacts.length})
        </button>
        <button
          onClick={() => setActiveSection('emergency')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSection === 'emergency'
              ? 'bg-[#4d8eff] text-[#00285d] shadow-md'
              : 'bg-[#181e36] text-[#c2c6d6] hover:text-white'
          }`}
        >
          Emergency Protocol
        </button>
      </div>

      {activeSection === 'accessibility' && (
        <div className="flex flex-col gap-6">
          {/* Header Section (Exact match with Image 7) */}
          <div className="text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-[#dce1ff] mb-2 tracking-tight">
              Accessibility
            </h1>
            <p className="text-base md:text-lg text-[#c2c6d6] leading-relaxed max-w-2xl">
              Universal design for high-stress situations. These controls ensure the interface remains instantly comprehensible, reducing cognitive load when it matters most.
            </p>
          </div>

          {/* Toggles Container (Exact match with Image 7) */}
          <div className="flex flex-col gap-3.5">
            {/* Toggle 1: Large Text */}
            <label
              id="toggle-large-text"
              className="group cursor-pointer flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#141a32] border border-white/5 hover:bg-[#181e36] transition-all min-h-[72px] relative overflow-hidden focus-within:ring-2 focus-within:ring-[#adc6ff]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#4d8eff]/0 to-[#4d8eff]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div className="flex flex-col pr-4 z-10 max-w-[80%]">
                <span className="text-base sm:text-lg font-semibold text-[#dce1ff]">Large Text</span>
                <span className="text-xs sm:text-sm text-[#c2c6d6] mt-0.5 leading-normal">
                  Increases typography scale across the entire application for improved legibility.
                </span>
              </div>

              <div className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full z-10">
                <input
                  type="checkbox"
                  checked={accessibility.largeText}
                  onChange={(e) => onUpdateAccessibility('largeText', e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-8 w-14 rounded-full bg-[#2d344c] peer-checked:bg-[#adc6ff] transition-colors duration-200"></div>
                <div className="absolute left-1 h-6 w-6 rounded-full bg-[#8c909f] peer-checked:bg-[#002e6a] transition-transform duration-200 peer-checked:translate-x-6 shadow-sm"></div>
              </div>
            </label>

            {/* Toggle 2: High Contrast */}
            <label
              id="toggle-high-contrast"
              className="group cursor-pointer flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#141a32] border border-white/5 hover:bg-[#181e36] transition-all min-h-[72px] relative overflow-hidden focus-within:ring-2 focus-within:ring-[#adc6ff]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#4d8eff]/0 to-[#4d8eff]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div className="flex flex-col pr-4 z-10 max-w-[80%]">
                <span className="text-base sm:text-lg font-semibold text-[#dce1ff]">High Contrast</span>
                <span className="text-xs sm:text-sm text-[#c2c6d6] mt-0.5 leading-normal">
                  Maximizes visual distinction between active elements, text, and deep backgrounds.
                </span>
              </div>

              <div className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full z-10">
                <input
                  type="checkbox"
                  checked={accessibility.highContrast}
                  onChange={(e) => onUpdateAccessibility('highContrast', e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-8 w-14 rounded-full bg-[#2d344c] peer-checked:bg-[#adc6ff] transition-colors duration-200"></div>
                <div className="absolute left-1 h-6 w-6 rounded-full bg-[#8c909f] peer-checked:bg-[#002e6a] transition-transform duration-200 peer-checked:translate-x-6 shadow-sm"></div>
              </div>
            </label>

            {/* Toggle 3: Reduce Motion */}
            <label
              id="toggle-reduce-motion"
              className="group cursor-pointer flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#141a32] border border-white/5 hover:bg-[#181e36] transition-all min-h-[72px] relative overflow-hidden focus-within:ring-2 focus-within:ring-[#adc6ff]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#4d8eff]/0 to-[#4d8eff]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div className="flex flex-col pr-4 z-10 max-w-[80%]">
                <span className="text-base sm:text-lg font-semibold text-[#dce1ff]">Reduce Motion</span>
                <span className="text-xs sm:text-sm text-[#c2c6d6] mt-0.5 leading-normal">
                  Disables non-essential animations, parallax effects, and decorative transitions.
                </span>
              </div>

              <div className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full z-10">
                <input
                  type="checkbox"
                  checked={accessibility.reduceMotion}
                  onChange={(e) => onUpdateAccessibility('reduceMotion', e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-8 w-14 rounded-full bg-[#2d344c] peer-checked:bg-[#adc6ff] transition-colors duration-200"></div>
                <div className="absolute left-1 h-6 w-6 rounded-full bg-[#8c909f] peer-checked:bg-[#002e6a] transition-transform duration-200 peer-checked:translate-x-6 shadow-sm"></div>
              </div>
            </label>

            {/* Toggle 4: Simplified Interface */}
            <label
              id="toggle-simplified-interface"
              className="group cursor-pointer flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#141a32] border border-white/5 hover:bg-[#181e36] transition-all min-h-[72px] relative overflow-hidden focus-within:ring-2 focus-within:ring-[#adc6ff]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#4d8eff]/0 to-[#4d8eff]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div className="flex flex-col pr-4 z-10 max-w-[80%]">
                <span className="text-base sm:text-lg font-semibold text-[#dce1ff]">Simplified Interface</span>
                <span className="text-xs sm:text-sm text-[#c2c6d6] mt-0.5 leading-normal">
                  Hides secondary features and prioritizes core emergency actions on the dashboard.
                </span>
              </div>

              <div className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full z-10">
                <input
                  type="checkbox"
                  checked={accessibility.simplifiedInterface}
                  onChange={(e) => onUpdateAccessibility('simplifiedInterface', e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-8 w-14 rounded-full bg-[#2d344c] peer-checked:bg-[#adc6ff] transition-colors duration-200"></div>
                <div className="absolute left-1 h-6 w-6 rounded-full bg-[#8c909f] peer-checked:bg-[#002e6a] transition-transform duration-200 peer-checked:translate-x-6 shadow-sm"></div>
              </div>
            </label>
          </div>
        </div>
      )}

      {activeSection === 'contacts' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#dce1ff]">Trusted Circle</h2>
              <p className="text-xs text-[#c2c6d6]">People who receive your route pings and alerts</p>
            </div>
            <button
              onClick={onOpenAddContact}
              className="bg-[#adc6ff] text-[#002e6a] font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md"
            >
              <span className="material-symbols-outlined text-sm">person_add</span>
              Add Contact
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {contacts.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-xl bg-[#181e36] border border-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#4d8eff] text-[#00285d] font-bold flex items-center justify-center text-sm">
                    {c.initials}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#dce1ff] flex items-center gap-2">
                      {c.name}
                      {c.isEmergencyPrimary && (
                        <span className="bg-[#ffb95f]/20 text-[#ffb95f] text-[10px] px-2 py-0.5 rounded font-bold">
                          Primary SOS Contact
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-[#8c909f]">{c.relationship} • {c.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onDeleteContact(c.id)}
                    className="text-xs text-[#ffb4ab] hover:text-white p-2 rounded-lg hover:bg-[#93000a]/20"
                    title="Remove Contact"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'emergency' && (
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#dce1ff]">Emergency Protocol</h2>
            <p className="text-xs text-[#c2c6d6]">Customized trigger parameters and alarm preferences</p>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#dce1ff]">Direct Emergency Dispatch Number</label>
              <input
                type="text"
                value={emergencyConfig.emergencyNumber}
                onChange={(e) => onUpdateEmergencyConfig({ emergencyNumber: e.target.value })}
                className="glass-input h-11 px-3 rounded-lg text-sm"
                placeholder="112 or 911"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#dce1ff]">Automated SOS SMS Message</label>
              <textarea
                rows={2}
                value={emergencyConfig.customMessage}
                onChange={(e) => onUpdateEmergencyConfig({ customMessage: e.target.value })}
                className="glass-input p-3 rounded-lg text-xs"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <div>
                <span className="text-sm font-semibold text-[#dce1ff] block">Emergency Siren Sound Test</span>
                <span className="text-xs text-[#8c909f]">Plays audio siren when SOS is held for 3s</span>
              </div>
              <button
                onClick={handleTestSiren}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  sirenPlaying
                    ? 'bg-[#ffb4ab] text-[#690005] animate-pulse'
                    : 'bg-[#222941] text-[#adc6ff] hover:bg-[#2d344c]'
                }`}
              >
                {sirenPlaying ? '🔊 Siren Active...' : 'Test Siren Audio'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
