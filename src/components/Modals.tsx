import React, { useState } from 'react';
import { TrustedContact, SafetyReport } from '../types';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartSession: () => void;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({
  isOpen,
  onClose,
  onStartSession,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181e36] border border-white/10 rounded-2xl max-w-lg w-full p-6 flex flex-col gap-5 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[#4d8eff] text-2xl">verified_user</span>
            <h2 className="text-xl font-bold text-[#dce1ff]">How SafeCircle Works</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#222941] text-[#c2c6d6] hover:text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-4 text-xs md:text-sm text-[#c2c6d6]">
          <div className="flex items-start gap-3 bg-[#141a32] p-3.5 rounded-xl border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-[#4d8eff]/20 text-[#adc6ff] flex items-center justify-center shrink-0 font-bold">
              1
            </div>
            <div>
              <h4 className="font-bold text-[#dce1ff] mb-0.5">Start a Safety Session</h4>
              <p>Enter your destination and arrival window (e.g. 15m). Your trusted circle is automatically synced.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-[#141a32] p-3.5 rounded-xl border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-[#00a572]/20 text-[#4edea3] flex items-center justify-center shrink-0 font-bold">
              2
            </div>
            <div>
              <h4 className="font-bold text-[#dce1ff] mb-0.5">Live Location & Telemetry</h4>
              <p>SafeCircle continuously checks in while respecting battery and privacy. No tracking data is sold.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-[#141a32] p-3.5 rounded-xl border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-[#ca8100]/20 text-[#ffb95f] flex items-center justify-center shrink-0 font-bold">
              3
            </div>
            <div>
              <h4 className="font-bold text-[#dce1ff] mb-0.5">Predictive AI Hazard Detection</h4>
              <p>Our safety intelligence identifies risks on your route (poor lighting, active reports) and guides safe detours.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-[#141a32] p-3.5 rounded-xl border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-[#93000a]/30 text-[#ffb4ab] flex items-center justify-center shrink-0 font-bold">
              4
            </div>
            <div>
              <h4 className="font-bold text-[#dce1ff] mb-0.5">Instant SOS Escalation</h4>
              <p>If you don't check in or if you press EMERGENCY, contacts and 112 are alerted with exact live coordinates.</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-[#222941] text-[#c2c6d6] font-semibold text-xs hover:bg-[#2d344c]"
          >
            Got It
          </button>
          <button
            onClick={() => {
              onClose();
              onStartSession();
            }}
            className="flex-1 py-3 rounded-xl bg-[#adc6ff] text-[#002e6a] font-bold text-xs hover:bg-[#d8e2ff]"
          >
            Start Safety Session
          </button>
        </div>
      </div>
    </div>
  );
};

interface AddContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddContact: (contact: Omit<TrustedContact, 'id' | 'initials'>) => void;
}

export const AddContactModal: React.FC<AddContactModalProps> = ({
  isOpen,
  onClose,
  onAddContact,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Friend');
  const [isPrimary, setIsPrimary] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    onAddContact({
      name: name.trim(),
      phone: phone.trim(),
      relationship: relationship.trim() || 'Friend',
      isEmergencyPrimary: isPrimary,
      selected: true,
    });

    setName('');
    setPhone('');
    setIsPrimary(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181e36] border border-white/10 rounded-2xl max-w-md w-full p-6 flex flex-col gap-4 shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="text-lg font-bold text-[#dce1ff] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#adc6ff]">person_add</span>
            Add Trusted Contact
          </h2>
          <button onClick={onClose} className="text-[#8c909f] hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#dce1ff]">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Maya Lin"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="glass-input h-11 px-3 rounded-xl text-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#dce1ff]">Phone Number</label>
            <input
              type="tel"
              required
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="glass-input h-11 px-3 rounded-xl text-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[#dce1ff]">Relationship</label>
            <select
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="glass-input h-11 px-3 rounded-xl text-sm"
            >
              <option value="Friend">Friend</option>
              <option value="Family Member">Family Member</option>
              <option value="Roommate">Roommate</option>
              <option value="Partner">Partner</option>
              <option value="Campus Escort">Campus Escort</option>
            </select>
          </div>

          <label className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-[#222941]">
            <input
              type="checkbox"
              checked={isPrimary}
              onChange={(e) => setIsPrimary(e.target.checked)}
              className="w-4 h-4 rounded text-[#4d8eff]"
            />
            <span className="text-xs text-[#dce1ff]">Set as Primary Emergency Contact</span>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-[#222941] text-[#c2c6d6] font-semibold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-[#4d8eff] text-[#00285d] font-bold text-xs hover:bg-[#6ba2ff]"
            >
              Save Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface AddReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReport: (report: Omit<SafetyReport, 'id' | 'timeAgo' | 'timestamp' | 'upvotes'>) => void;
}

export const AddReportModal: React.FC<AddReportModalProps> = ({
  isOpen,
  onClose,
  onAddReport,
}) => {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<SafetyReport['category']>('lighting');
  const [severity, setSeverity] = useState<SafetyReport['severity']>('moderate');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;

    onAddReport({
      title: title.trim(),
      location: location.trim(),
      category,
      severity,
      description: description.trim() || 'Hazard flagged by community member.',
      coordinates: { x: 45 + Math.random() * 20, y: 40 + Math.random() * 20 },
    });

    setTitle('');
    setLocation('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181e36] border border-white/10 rounded-2xl max-w-md w-full p-6 flex flex-col gap-4 shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="text-lg font-bold text-[#dce1ff] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ffb95f]">add_location</span>
            Submit Safety Report
          </h2>
          <button onClick={onClose} className="text-[#8c909f] hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[#dce1ff]">Report Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Broken streetlight, Ice patch"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="glass-input h-10 px-3 rounded-xl text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[#dce1ff]">Location / Landmark</label>
            <input
              type="text"
              required
              placeholder="e.g. North Hall Pathway"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="glass-input h-10 px-3 rounded-xl text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#dce1ff]">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SafetyReport['category'])}
                className="glass-input h-10 px-3 rounded-xl text-xs"
              >
                <option value="lighting">Lighting Issue</option>
                <option value="crossing">Unsafe Crossing</option>
                <option value="hazard">Physical Hazard</option>
                <option value="suspicious">Suspicious Activity</option>
                <option value="patrol">Security Presence</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#dce1ff]">Severity</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as SafetyReport['severity'])}
                className="glass-input h-10 px-3 rounded-xl text-xs"
              >
                <option value="general">General Notice</option>
                <option value="moderate">Moderate Concern</option>
                <option value="high">High Risk Hazard</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[#dce1ff]">Details</label>
            <textarea
              rows={2}
              placeholder="Brief description to alert other travelers..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="glass-input p-2.5 rounded-xl text-xs"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-[#222941] text-[#c2c6d6] font-semibold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-[#ffb95f] text-[#472a00] font-bold text-xs hover:brightness-110"
            >
              Publish Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface CallSimulatorModalProps {
  isOpen: boolean;
  contactName: string;
  phoneNumber: string;
  isEmergencyLine?: boolean;
  onEndCall: () => void;
}

export const CallSimulatorModal: React.FC<CallSimulatorModalProps> = ({
  isOpen,
  contactName,
  phoneNumber,
  isEmergencyLine,
  onEndCall,
}) => {
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);

  React.useEffect(() => {
    if (!isOpen) {
      setCallDuration(0);
      return;
    }
    const timer = setInterval(() => setCallDuration((d) => d + 1), 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatDuration = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#060d24]/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="max-w-sm w-full flex flex-col items-center justify-between h-[520px] p-6 text-center text-white">
        <div className="flex flex-col items-center gap-3 mt-6">
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold shadow-2xl ${
              isEmergencyLine ? 'bg-[#ffb4ab] text-[#690005] animate-pulse' : 'bg-[#4d8eff] text-[#00285d]'
            }`}
          >
            {isEmergencyLine ? '🚨' : contactName.slice(0, 2).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-[#dce1ff]">{contactName}</h2>
          <p className="text-xs text-[#8c909f]">{phoneNumber}</p>
          <span className="text-sm text-[#4edea3] font-mono mt-1">
            {callDuration === 0 ? 'Connecting...' : formatDuration(callDuration)}
          </span>
        </div>

        {/* Call Controls */}
        <div className="grid grid-cols-3 gap-6 w-full max-w-xs mb-8">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto transition-colors ${
              isMuted ? 'bg-[#ffb4ab] text-[#690005]' : 'bg-[#222941] text-white hover:bg-[#2d344c]'
            }`}
          >
            <span className="material-symbols-outlined">{isMuted ? 'mic_off' : 'mic'}</span>
          </button>

          <button
            onClick={() => setIsSpeaker(!isSpeaker)}
            className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto transition-colors ${
              isSpeaker ? 'bg-[#adc6ff] text-[#002e6a]' : 'bg-[#222941] text-white hover:bg-[#2d344c]'
            }`}
          >
            <span className="material-symbols-outlined">{isSpeaker ? 'volume_up' : 'volume_off'}</span>
          </button>

          <button
            onClick={onEndCall}
            className="w-14 h-14 rounded-full bg-[#93000a] text-white hover:bg-[#b00010] flex items-center justify-center mx-auto shadow-lg col-span-3 mt-4"
          >
            <span className="material-symbols-outlined text-2xl">call_end</span>
          </button>
        </div>
      </div>
    </div>
  );
};
