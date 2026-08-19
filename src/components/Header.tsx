import React, { useState } from 'react';
import { TabType, NotificationItem } from '../types';
import { HOTLINKED_IMAGES } from '../data/initialData';

interface HeaderProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onClearNotifications: () => void;
  onOpenSettings: () => void;
  avatarUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
  notifications,
  onMarkNotificationRead,
  onClearNotifications,
  onOpenSettings,
  avatarUrl = HOTLINKED_IMAGES.logo,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      {/* Desktop Header */}
      <header
        id="desktop-header"
        className="w-full sticky top-0 z-50 bg-[#F9F8F6]/95 backdrop-blur-md hidden md:flex items-center justify-between px-8 py-5 border-b border-[#1A1A1A]/10 text-[#1A1A1A]"
      >
        <div
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => onTabChange('home')}
        >
          <img
            alt="SafeCircle Logo"
            className="w-9 h-9 object-contain rounded-full border border-[#1A1A1A]/20"
            src={HOTLINKED_IMAGES.logo}
          />
          <div className="flex flex-col">
            <span className="text-2xl font-light italic tracking-tight font-editorial-serif text-[#1A1A1A]">
              SafeCircle
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-semibold text-[#1A1A1A]/50 -mt-1">
              Safety Network
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-sans">
          <button
            id="nav-tab-home"
            onClick={() => onTabChange('home')}
            className={`cursor-pointer transition-all pb-1 ${
              currentTab === 'home'
                ? 'border-b border-[#1A1A1A] font-bold text-[#1A1A1A]'
                : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
            }`}
          >
            Home
          </button>

          <button
            id="nav-tab-safety"
            onClick={() => onTabChange('safety')}
            className={`cursor-pointer transition-all pb-1 ${
              currentTab === 'safety'
                ? 'border-b border-[#1A1A1A] font-bold text-[#1A1A1A]'
                : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
            }`}
          >
            Intelligence
          </button>

          <button
            id="nav-tab-community"
            onClick={() => onTabChange('community')}
            className={`cursor-pointer transition-all pb-1 ${
              currentTab === 'community'
                ? 'border-b border-[#1A1A1A] font-bold text-[#1A1A1A]'
                : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
            }`}
          >
            Safety Map
          </button>

          <button
            id="nav-tab-history"
            onClick={() => onTabChange('history')}
            className={`cursor-pointer transition-all pb-1 ${
              currentTab === 'history'
                ? 'border-b border-[#1A1A1A] font-bold text-[#1A1A1A]'
                : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
            }`}
          >
            Campus Admin
          </button>

          <button
            id="nav-tab-settings"
            onClick={() => onTabChange('settings')}
            className={`cursor-pointer transition-all pb-1 ${
              currentTab === 'settings'
                ? 'border-b border-[#1A1A1A] font-bold text-[#1A1A1A]'
                : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
            }`}
          >
            Accessibility
          </button>
        </nav>

        <div className="flex items-center gap-3 relative">
          <button
            id="btn-notifications-desktop"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-full border border-[#1A1A1A]/20 flex items-center justify-center text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-[19px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#8C2220] text-[#F9F8F6] text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            id="btn-avatar-desktop"
            onClick={onOpenSettings}
            className="w-9 h-9 rounded-full overflow-hidden border border-[#1A1A1A]/20 hover:border-[#1A1A1A] transition-colors focus:outline-none"
            title="User Profile & Settings"
          >
            <img
              src={avatarUrl}
              alt="User profile"
              className="w-full h-full object-cover"
            />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              id="notifications-panel-desktop"
              className="absolute right-0 top-12 w-80 bg-[#F9F8F6] border border-[#1A1A1A]/15 rounded-lg shadow-xl p-4 z-50 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-2">
                <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-[#1A1A1A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#1A1A1A]">notifications</span>
                  Alerts & Updates
                </span>
                {unreadCount > 0 && (
                  <button
                    onClick={onClearNotifications}
                    className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 hover:text-[#1A1A1A] underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto flex flex-col gap-2 pr-1">
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-xs font-sans text-[#1A1A1A]/50">No notifications yet</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => onMarkNotificationRead(n.id)}
                      className={`p-3 rounded border text-xs cursor-pointer transition-colors font-sans ${
                        n.read
                          ? 'bg-[#F2F0ED]/60 border-[#1A1A1A]/5 text-[#525252]'
                          : 'bg-[#FFFFFF] border-[#1A1A1A]/20 text-[#1A1A1A] shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold mb-1">
                        <span className="flex items-center gap-1.5">
                          {n.type === 'alert' && <span className="w-1.5 h-1.5 rounded-full bg-[#8C2220]"></span>}
                          {n.type === 'safe' && <span className="w-1.5 h-1.5 rounded-full bg-[#2D5A43]"></span>}
                          {n.type === 'info' && <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]"></span>}
                          {n.title}
                        </span>
                        <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/40">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-[#525252] leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Header (Minimal) */}
      <header
        id="mobile-header"
        className="md:hidden w-full sticky top-0 z-50 bg-[#F9F8F6]/95 backdrop-blur-md flex items-center justify-between px-4 py-3.5 border-b border-[#1A1A1A]/10 text-[#1A1A1A]"
      >
        <div
          className="flex items-center gap-2.5 cursor-pointer select-none"
          onClick={() => onTabChange('home')}
        >
          <img
            alt="SafeCircle Logo"
            className="w-7 h-7 object-contain rounded-full border border-[#1A1A1A]/20"
            src={HOTLINKED_IMAGES.logo}
          />
          <span className="text-xl font-light italic font-editorial-serif text-[#1A1A1A]">SafeCircle</span>
        </div>

        <div className="flex items-center gap-2.5 relative">
          <button
            id="btn-notifications-mobile"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
            className="relative w-8 h-8 rounded-full border border-[#1A1A1A]/20 flex items-center justify-center text-[#1A1A1A] active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#8C2220] text-[#F9F8F6] text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            id="btn-avatar-mobile"
            onClick={onOpenSettings}
            className="w-8 h-8 rounded-full overflow-hidden border border-[#1A1A1A]/20"
          >
            <img
              src={avatarUrl}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </button>

          {/* Mobile Notifications Popup */}
          {showNotifications && (
            <div
              id="notifications-panel-mobile"
              className="fixed inset-x-4 top-16 bg-[#F9F8F6] border border-[#1A1A1A]/15 rounded-lg shadow-2xl p-4 z-50 flex flex-col gap-3 max-h-80 overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-2">
                <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-[#1A1A1A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#1A1A1A]">notifications</span>
                  Alerts & Updates
                </span>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/60"
                >
                  Close
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => onMarkNotificationRead(n.id)}
                    className="p-2.5 rounded bg-[#FFFFFF] border border-[#1A1A1A]/10 text-xs font-sans"
                  >
                    <div className="flex items-center justify-between font-semibold mb-1">
                      <span>{n.title}</span>
                      <span className="text-[9px] uppercase tracking-wider text-[#1A1A1A]/40">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-[#525252]">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
