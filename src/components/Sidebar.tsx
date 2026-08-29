import React from 'react';
import { NavigationTab, CritiquePhaseId } from '../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  currentPhase: CritiquePhaseId;
  onPhaseChange: (phase: CritiquePhaseId) => void;
  isChaosActive: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabChange,
  currentPhase,
  onPhaseChange,
  isChaosActive
}) => {
  const profileImgUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCFz62kU4DzQdM_rrsAD_7FqNpDofzqi3HYiWVAW00OfS6mhSqR31cjEqul128K-j5PMVoK_rJQLGb78Ze-kDSUewbmpxHUl8GN78IrtYFdxa2QJYpxCT6dIdJZzFBq6Xg6jQT1B9mnbR1T1of9pse-IBeBDx8z7jY6Qlyy0aOAxTpbPnMRT0W9xGN_IFqX78ML7je5vHg3rq4TjRahOgH7aiK4ebRw8PlHMgk1hZVOxYp2Qr8tXzybgg';

  return (
    <nav
      id="desktop-navigation-drawer"
      className="hidden md:flex bg-[#1a1c20] text-[#98cbff] fixed left-0 top-0 h-full w-[280px] border-r border-[#3f4852] flex-col py-4 z-40 select-none overflow-y-auto"
    >
      {/* Header: Profile / Brand */}
      <div className="px-6 pb-6 mb-4 border-b border-[#3f4852]/40 flex items-center gap-3">
        <div className="w-11 h-11 rounded-full overflow-hidden border border-[#3f4852] flex-shrink-0 relative">
          <img
            alt="Lead Architect Profile"
            className="w-full h-full object-cover"
            src={profileImgUrl}
          />
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#1a1c20] rounded-full" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-semibold text-sm text-[#e2e2e8] truncate">Lead Architect</span>
          <span className="font-mono text-[11px] text-[#bec7d4] truncate">Global Infrastructure</span>
          <div className="mt-1 inline-flex items-center gap-1 bg-[#d1bcff]/10 px-2 py-0.5 rounded border border-[#d1bcff]/20 w-fit">
            <span className="material-symbols-outlined text-[10px] text-[#d1bcff]">shield</span>
            <span className="font-mono text-[10px] font-bold text-[#d1bcff] uppercase tracking-wider">
              Level 4 Security
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-3 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-mono font-bold tracking-widest text-[#88919d] uppercase">
          Evaluation Workspace
        </div>

        {/* Architecture */}
        <button
          id="nav-link-diagrams"
          onClick={() => onTabChange('diagrams')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            currentTab === 'diagrams'
              ? 'bg-[#00e3fd] text-[#00363d] font-bold shadow-sm'
              : 'text-[#bec7d4] hover:text-[#e2e2e8] hover:bg-[#333539]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">grid_view</span>
          <span>Architecture</span>
        </button>

        {/* Compliance */}
        <button
          id="nav-link-compliance"
          onClick={() => onTabChange('compliance')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            currentTab === 'compliance'
              ? 'bg-[#00e3fd] text-[#00363d] font-bold shadow-sm'
              : 'text-[#bec7d4] hover:text-[#e2e2e8] hover:bg-[#333539]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">verified_user</span>
          <span>Compliance</span>
        </button>

        {/* Critiques */}
        <button
          id="nav-link-critique"
          onClick={() => onTabChange('critique')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            currentTab === 'critique'
              ? 'bg-[#00e3fd] text-[#00363d] font-bold shadow-sm'
              : 'text-[#bec7d4] hover:text-[#e2e2e8] hover:bg-[#333539]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">rate_review</span>
          <span>Critiques</span>
        </button>

        {/* Defend */}
        <button
          id="nav-link-defense"
          onClick={() => onTabChange('defense')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            currentTab === 'defense'
              ? 'bg-[#00e3fd] text-[#00363d] font-bold shadow-sm'
              : 'text-[#bec7d4] hover:text-[#e2e2e8] hover:bg-[#333539]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">forum</span>
          <span>Defend</span>
        </button>

        {/* Interview Phase Selector in Sidebar */}
        <div className="pt-6 pb-2 px-3">
          <div className="text-[10px] font-mono font-bold tracking-widest text-[#88919d] uppercase mb-2">
            Critique Phase Mode
          </div>
          <div className="space-y-1.5">
            <button
              id="sidebar-phase-1-btn"
              onClick={() => {
                onTabChange('critique');
                onPhaseChange('phase1');
              }}
              className={`w-full text-left px-3 py-2 rounded text-xs font-mono transition-all flex items-center justify-between ${
                currentPhase === 'phase1' && currentTab === 'critique'
                  ? 'bg-[#00a3ff]/20 text-[#98cbff] border border-[#00a3ff]/40'
                  : 'bg-[#111318] text-[#88919d] hover:text-[#e2e2e8] border border-transparent'
              }`}
            >
              <span>Phase 1: Baseline</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-[#333539] text-[#bec7d4] rounded">v1</span>
            </button>

            <button
              id="sidebar-phase-2-btn"
              onClick={() => {
                onTabChange('critique');
                onPhaseChange('phase2');
              }}
              className={`w-full text-left px-3 py-2 rounded text-xs font-mono transition-all flex items-center justify-between ${
                currentPhase === 'phase2' && currentTab === 'critique'
                  ? 'bg-[#00a3ff]/20 text-[#98cbff] border border-[#00a3ff]/40'
                  : 'bg-[#111318] text-[#88919d] hover:text-[#e2e2e8] border border-transparent'
              }`}
            >
              <span>Phase 2: Refined</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-[#333539] text-[#bec7d4] rounded">v2</span>
            </button>

            <button
              id="sidebar-phase-3-btn"
              onClick={() => {
                onTabChange('critique');
                onPhaseChange('phase3');
              }}
              className={`w-full text-left px-3 py-2 rounded text-xs font-mono transition-all flex items-center justify-between ${
                currentPhase === 'phase3' && currentTab === 'critique'
                  ? 'bg-red-950/40 text-[#ffb4ab] border border-red-500/40'
                  : 'bg-[#111318] text-[#88919d] hover:text-[#e2e2e8] border border-transparent'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                <span>Phase 3: Chaos Event</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-red-900/50 text-[#ffb4ab] rounded">HOT</span>
            </button>
          </div>
        </div>
      </div>

      {/* System Status Footer */}
      <div className="px-6 pt-4 mt-auto border-t border-[#3f4852]/40">
        <div className="flex items-center justify-between text-[#bec7d4]">
          <span className="font-mono text-[11px] uppercase tracking-wider">Sys Health</span>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isChaosActive ? 'bg-[#ffb4ab] animate-ping' : 'bg-[#00e3fd] animate-pulse'
              }`}
            />
            <span
              className={`font-mono text-[11px] font-semibold ${
                isChaosActive ? 'text-[#ffb4ab]' : 'text-[#00e3fd]'
              }`}
            >
              {isChaosActive ? 'Chaos Active' : 'Optimal'}
            </span>
          </div>
        </div>
        <div className="mt-2 text-[10px] font-mono text-[#88919d] flex justify-between">
          <span>GCP REGION:</span>
          <span className="text-[#98cbff]">{isChaosActive ? 'us-east4 (Failover)' : 'us-central1'}</span>
        </div>
      </div>
    </nav>
  );
};
