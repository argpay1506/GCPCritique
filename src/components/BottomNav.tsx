import React from 'react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  return (
    <nav
      id="mobile-bottom-nav"
      className="md:hidden bg-[#333539] text-[#98cbff] fixed bottom-0 left-0 w-full z-50 rounded-t-xl border-t border-[#98cbff]/20 shadow-2xl flex justify-around items-center h-16 px-4 pb-safe select-none"
    >
      {/* Diagrams */}
      <button
        id="mobile-nav-diagrams"
        onClick={() => onTabChange('diagrams')}
        className={`flex flex-col items-center justify-center transition-all gap-1 w-16 ${
          currentTab === 'diagrams'
            ? 'bg-[#00a3ff] text-[#00375a] rounded-full px-3 py-1 scale-100 font-bold'
            : 'text-[#bec7d4] hover:text-[#98cbff] scale-95'
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">schema</span>
        <span className="text-[10px]">Diagrams</span>
      </button>

      {/* Compliance */}
      <button
        id="mobile-nav-compliance"
        onClick={() => onTabChange('compliance')}
        className={`flex flex-col items-center justify-center transition-all gap-1 w-16 ${
          currentTab === 'compliance'
            ? 'bg-[#00a3ff] text-[#00375a] rounded-full px-3 py-1 scale-100 font-bold'
            : 'text-[#bec7d4] hover:text-[#98cbff] scale-95'
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">gpp_maybe</span>
        <span className="text-[10px]">Compliance</span>
      </button>

      {/* Critique (Active Pill in image) */}
      <button
        id="mobile-nav-critique"
        onClick={() => onTabChange('critique')}
        className={`flex flex-col items-center justify-center transition-all gap-1 ${
          currentTab === 'critique'
            ? 'bg-[#00a3ff] text-[#00375a] rounded-full px-4 py-1 scale-100 min-w-[72px]'
            : 'text-[#bec7d4] hover:text-[#98cbff] scale-95 w-16'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          analytics
        </span>
        <span className="text-[10px] font-bold">Critique</span>
      </button>

      {/* Defense */}
      <button
        id="mobile-nav-defense"
        onClick={() => onTabChange('defense')}
        className={`flex flex-col items-center justify-center transition-all gap-1 w-14 ${
          currentTab === 'defense'
            ? 'bg-[#00a3ff] text-[#00375a] rounded-full px-2 py-1 scale-100 font-bold'
            : 'text-[#bec7d4] hover:text-[#98cbff] scale-95'
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">security</span>
        <span className="text-[10px]">Defense</span>
      </button>

      {/* Analytics */}
      <button
        id="mobile-nav-performance"
        onClick={() => onTabChange('performance')}
        className={`flex flex-col items-center justify-center transition-all gap-1 w-14 ${
          currentTab === 'performance'
            ? 'bg-[#00a3ff] text-[#00375a] rounded-full px-2 py-1 scale-100 font-bold'
            : 'text-[#bec7d4] hover:text-[#98cbff] scale-95'
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">monitoring</span>
        <span className="text-[10px]">Analytics</span>
      </button>
    </nav>
  );
};
