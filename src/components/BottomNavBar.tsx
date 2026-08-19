import React from 'react';
import { TabType } from '../types';

interface BottomNavBarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentTab, onTabChange }) => {
  return (
    <nav
      id="bottom-nav-bar"
      className="md:hidden fixed bottom-0 w-full z-50 bg-[#F9F8F6]/95 backdrop-blur-xl border-t border-[#1A1A1A]/10 shadow-[0px_-2px_16px_rgba(26,26,26,0.06)] flex justify-around items-center h-16 px-2 pb-2 pt-1.5 text-[#1A1A1A]"
    >
      {/* Home */}
      <button
        id="bottom-tab-home"
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-3 py-1 ${
          currentTab === 'home'
            ? 'text-[#1A1A1A] font-bold border-t-2 border-[#1A1A1A] -mt-[2px]'
            : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentTab === 'home' ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="text-[9px] uppercase tracking-wider font-sans mt-0.5 leading-none">Home</span>
      </button>

      {/* Safety */}
      <button
        id="bottom-tab-safety"
        onClick={() => onTabChange('safety')}
        className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-3 py-1 ${
          currentTab === 'safety'
            ? 'text-[#1A1A1A] font-bold border-t-2 border-[#1A1A1A] -mt-[2px]'
            : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentTab === 'safety' ? "'FILL' 1" : "'FILL' 0" }}
        >
          shield
        </span>
        <span className="text-[9px] uppercase tracking-wider font-sans mt-0.5 leading-none">Intel</span>
      </button>

      {/* Community */}
      <button
        id="bottom-tab-community"
        onClick={() => onTabChange('community')}
        className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-3 py-1 ${
          currentTab === 'community'
            ? 'text-[#1A1A1A] font-bold border-t-2 border-[#1A1A1A] -mt-[2px]'
            : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentTab === 'community' ? "'FILL' 1" : "'FILL' 0" }}
        >
          map
        </span>
        <span className="text-[9px] uppercase tracking-wider font-sans mt-0.5 leading-none">Map</span>
      </button>

      {/* History */}
      <button
        id="bottom-tab-history"
        onClick={() => onTabChange('history')}
        className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-3 py-1 ${
          currentTab === 'history'
            ? 'text-[#1A1A1A] font-bold border-t-2 border-[#1A1A1A] -mt-[2px]'
            : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentTab === 'history' ? "'FILL' 1" : "'FILL' 0" }}
        >
          history
        </span>
        <span className="text-[9px] uppercase tracking-wider font-sans mt-0.5 leading-none">Admin</span>
      </button>

      {/* Settings */}
      <button
        id="bottom-tab-settings"
        onClick={() => onTabChange('settings')}
        className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-3 py-1 ${
          currentTab === 'settings'
            ? 'text-[#1A1A1A] font-bold border-t-2 border-[#1A1A1A] -mt-[2px]'
            : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentTab === 'settings' ? "'FILL' 1" : "'FILL' 0" }}
        >
          tune
        </span>
        <span className="text-[9px] uppercase tracking-wider font-sans mt-0.5 leading-none">Settings</span>
      </button>
    </nav>
  );
};
