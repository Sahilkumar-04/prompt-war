import React, { useState } from 'react';
import { TrustedContact } from '../types';

interface StartSessionScreenProps {
  onBack: () => void;
  onStartSession: (data: {
    userName: string;
    destination: string;
    durationMinutes: number;
    selectedContacts: TrustedContact[];
  }) => void;
  contacts: TrustedContact[];
  onOpenAddContact: () => void;
}

export const StartSessionScreen: React.FC<StartSessionScreenProps> = ({
  onBack,
  onStartSession,
  contacts,
  onOpenAddContact,
}) => {
  const [userName, setUserName] = useState('Alex Johnson');
  const [destination, setDestination] = useState('');
  const [selectedMinutes, setSelectedMinutes] = useState<number>(10);
  const [customTime, setCustomTime] = useState('');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>(() =>
    contacts.filter((c) => c.selected || c.isEmergencyPrimary).map((c) => c.id)
  );

  const timeOptions = [5, 10, 15, 30, 60];

  const destinationPresets = [
    'University Hostel',
    'Downtown Library',
    'North Campus Gym',
    'Central Metro Station',
    'Home',
  ];

  const handleToggleContact = (id: string) => {
    setSelectedContactIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCustomTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomTime(e.target.value);
    if (e.target.value) {
      const [hours, minutes] = e.target.value.split(':').map(Number);
      const now = new Date();
      const target = new Date();
      target.setHours(hours, minutes, 0, 0);
      if (target.getTime() < now.getTime()) {
        target.setDate(target.getDate() + 1);
      }
      const diffMins = Math.max(5, Math.round((target.getTime() - now.getTime()) / (60 * 1000)));
      setSelectedMinutes(diffMins);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalDest = destination.trim() || 'University Hostel';
    const chosenContacts = contacts.filter((c) => selectedContactIds.includes(c.id));

    onStartSession({
      userName: userName.trim() || 'Alex Johnson',
      destination: finalDest,
      durationMinutes: selectedMinutes,
      selectedContacts: chosenContacts.length > 0 ? chosenContacts : contacts.slice(0, 1),
    });
  };

  return (
    <div id="start-session-view" className="w-full max-w-[800px] mx-auto px-4 md:px-8 py-6 pb-36 flex flex-col gap-6 text-[#1A1A1A]">
      {/* Header Bar */}
      <header className="w-full py-3 flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
        <button
          id="btn-back-start-session"
          onClick={onBack}
          aria-label="Go back"
          className="flex items-center text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors h-9 px-3 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] active:scale-95 text-xs font-sans uppercase tracking-wider font-semibold gap-1"
        >
          <span>←</span> Back
        </button>
        <div className="text-center">
          <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-[#1A1A1A]/50 block">Session Setup</span>
          <h1 className="text-2xl font-light italic font-editorial-serif text-[#1A1A1A]">Initiate Journey</h1>
        </div>
        <div className="w-16"></div>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Form Card */}
        <section className="bg-[#F2F0ED] border border-[#1A1A1A]/12 rounded-none p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
          {/* Your Name */}
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-wider font-sans font-bold text-[#1A1A1A]" htmlFor="userName">
              Your Identifier / Name
            </label>
            <div className="relative">
              <input
                id="userName"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className="w-full h-[48px] rounded-none px-4 text-sm font-sans bg-[#FFFFFF] text-[#1A1A1A] placeholder-[#8c909f] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Destination */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-wider font-sans font-bold text-[#1A1A1A]" htmlFor="destination">
                Target Destination
              </label>
              <span className="text-[10px] text-[#1A1A1A]/50 uppercase tracking-wider font-sans">Synced with circle</span>
            </div>
            <div className="relative">
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where are you going? (e.g. University Hostel)"
                className="w-full h-[48px] rounded-none px-4 text-sm font-sans bg-[#FFFFFF] text-[#1A1A1A] placeholder-[#8c909f] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] focus:outline-none transition-colors"
              />
            </div>

            {/* Quick destination presets */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {destinationPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDestination(preset)}
                  className={`text-xs px-3 py-1 font-sans border transition-colors ${
                    destination === preset
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#F9F8F6] font-semibold'
                      : 'bg-[#FFFFFF] border-[#1A1A1A]/15 text-[#1A1A1A]/80 hover:border-[#1A1A1A]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Expected Arrival In */}
          <div className="flex flex-col gap-2 mt-2 border-t border-[#1A1A1A]/10 pt-5">
            <label className="text-xs uppercase tracking-wider font-sans font-bold text-[#1A1A1A]">
              Estimated Duration Window
            </label>
            <div className="flex flex-wrap gap-2" id="timeChips">
              {timeOptions.map((mins) => {
                const isActive = selectedMinutes === mins && !customTime;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => {
                      setSelectedMinutes(mins);
                      setCustomTime('');
                    }}
                    className={`h-[38px] px-4 text-xs uppercase tracking-wider font-sans font-semibold flex items-center justify-center transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#1A1A1A] text-[#F9F8F6] border-[#1A1A1A]'
                        : 'bg-[#FFFFFF] text-[#1A1A1A]/80 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
                    }`}
                  >
                    {mins} MIN
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5 mt-3">
              <label htmlFor="customTime" className="text-[11px] text-[#1A1A1A]/60 font-sans">
                Or designate a precise arrival clock time
              </label>
              <input
                id="customTime"
                type="time"
                value={customTime}
                onChange={handleCustomTimeChange}
                aria-label="Expected arrival time"
                className="w-full sm:w-48 h-[42px] rounded-none px-3 text-sm font-sans bg-[#FFFFFF] text-[#1A1A1A] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Notify Contacts Section */}
        <section className="bg-[#F2F0ED] border border-[#1A1A1A]/12 rounded-none p-6 sm:p-8 flex flex-col gap-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
            <div>
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-[#1A1A1A]/50 block">Notification Stream</span>
              <h2 className="text-xl font-light italic font-editorial-serif text-[#1A1A1A]">
                Designated Safety Contacts
              </h2>
            </div>
            <span className="text-xs font-sans text-[#1A1A1A]/60 uppercase tracking-wider">
              {selectedContactIds.length} Selected
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {contacts.map((contact) => {
              const isChecked = selectedContactIds.includes(contact.id);
              return (
                <label
                  key={contact.id}
                  className={`flex items-center p-3.5 rounded-none transition-all cursor-pointer border ${
                    isChecked
                      ? 'bg-[#FFFFFF] border-[#1A1A1A] shadow-sm'
                      : 'bg-[#FAF9F7] border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold mr-3.5 shrink-0 text-xs font-sans ${
                      isChecked
                        ? 'bg-[#1A1A1A] text-[#F9F8F6]'
                        : 'bg-[#E5E2DC] text-[#1A1A1A]/70'
                    }`}
                  >
                    {contact.initials}
                  </div>

                  <div className="flex-1 min-w-0 pr-2">
                    <p className="text-sm font-semibold text-[#1A1A1A] truncate">{contact.name}</p>
                    <p className="text-xs text-[#525252] truncate flex items-center gap-2 font-sans">
                      <span>{contact.relationship}</span>
                      {contact.isEmergencyPrimary && (
                        <span className="bg-[#8C2220]/10 text-[#8C2220] px-1.5 py-0.2 rounded text-[9px] uppercase tracking-wider font-bold">
                          Primary Dispatch
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="relative flex items-center justify-center w-5 h-5 shrink-0">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleContact(contact.id)}
                      className="sr-only peer"
                    />
                    <div
                      className={`w-5 h-5 rounded-none border flex items-center justify-center transition-colors ${
                        isChecked
                          ? 'border-[#1A1A1A] bg-[#1A1A1A]'
                          : 'border-[#1A1A1A]/30 bg-white'
                      }`}
                    >
                      {isChecked && (
                        <span className="text-xs text-[#F9F8F6] font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenAddContact}
            className="w-full h-[44px] rounded-none border border-dashed border-[#1A1A1A]/30 text-[#1A1A1A] font-sans font-semibold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 hover:bg-[#FFFFFF] transition-colors mt-2 active:scale-[0.99] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Add Trusted Contact
          </button>
        </section>

        {/* Fixed / Bottom CTA button */}
        <div className="fixed bottom-0 left-0 right-0 bg-[#F9F8F6]/95 backdrop-blur-xl border-t border-[#1A1A1A]/10 p-4 pb-6 md:pb-5 z-40 flex justify-center shadow-lg">
          <button
            id="btn-confirm-start-session"
            type="submit"
            className="w-full max-w-[800px] h-[52px] bg-[#1A1A1A] text-[#F9F8F6] font-bold text-xs uppercase tracking-[0.25em] font-sans rounded-none flex items-center justify-center gap-2.5 hover:bg-[#333333] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">
              shield
            </span>
            Initiate Safety Session
          </button>
        </div>
      </form>
    </div>
  );
};
