import React, { useState } from 'react';
import { NavigationTab, CritiquePhaseId, PhaseProgressState } from '../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  currentPhase: CritiquePhaseId;
  onPhaseChange: (phase: CritiquePhaseId) => void;
  phaseProgress: Record<CritiquePhaseId, PhaseProgressState>;
  onResetProgress: () => void;
  isChaosActive: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabChange,
  currentPhase,
  onPhaseChange,
  phaseProgress,
  onResetProgress,
  isChaosActive
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const completedCount = Object.values(phaseProgress).filter(
    (p: PhaseProgressState) => p.completed
  ).length;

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
        <div className="px-3 pb-2 text-[10px] font-mono font-bold tracking-widest text-[#88919d] uppercase flex justify-between items-center">
          <span>Evaluation Workspace</span>
          <span className="text-emerald-400 font-normal">● Saved</span>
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
          <div className="flex items-center justify-between flex-1">
            <span>Defend</span>
            {completedCount > 0 && (
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                currentTab === 'defense' ? 'bg-[#00363d] text-[#00e3fd]' : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
              }`}>
                {completedCount}/3
              </span>
            )}
          </div>
        </button>

        {/* Analytics & Progression */}
        <button
          id="nav-link-performance"
          onClick={() => onTabChange('performance')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            currentTab === 'performance'
              ? 'bg-[#00e3fd] text-[#00363d] font-bold shadow-sm'
              : 'text-[#bec7d4] hover:text-[#e2e2e8] hover:bg-[#333539]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">monitoring</span>
          <div className="flex items-center justify-between flex-1">
            <span>Analytics</span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 bg-[#00a3ff]/20 text-[#98cbff] border border-[#00a3ff]/30 rounded">
              Recharts
            </span>
          </div>
        </button>

        {/* Interview Phase Selector in Sidebar */}
        <div className="pt-5 pb-2 px-3">
          <div className="text-[10px] font-mono font-bold tracking-widest text-[#88919d] uppercase mb-2 flex justify-between items-center">
            <span>Critique Phases</span>
            <span className="text-[10px] text-[#bec7d4] font-normal">{completedCount}/3 Defended</span>
          </div>

          <div className="space-y-1.5">
            {/* Phase 1 */}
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
              <div className="flex items-center gap-1.5">
                {phaseProgress.phase1.completed ? (
                  <span className="material-symbols-outlined text-emerald-400 text-[14px]">check_circle</span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#88919d]" />
                )}
                <span>Phase 1: Baseline</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-[#333539] text-[#bec7d4] rounded">
                {phaseProgress.phase1.completed ? 'PASSED' : 'v1'}
              </span>
            </button>

            {/* Phase 2 */}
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
              <div className="flex items-center gap-1.5">
                {phaseProgress.phase2.completed ? (
                  <span className="material-symbols-outlined text-emerald-400 text-[14px]">check_circle</span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#88919d]" />
                )}
                <span>Phase 2: Refined</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-[#333539] text-[#bec7d4] rounded">
                {phaseProgress.phase2.completed ? 'PASSED' : 'v2'}
              </span>
            </button>

            {/* Phase 3 */}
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
                {phaseProgress.phase3.completed ? (
                  <span className="material-symbols-outlined text-emerald-400 text-[14px]">check_circle</span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                )}
                <span>Phase 3: Chaos Event</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-red-900/50 text-[#ffb4ab] rounded font-bold">
                {phaseProgress.phase3.completed ? 'PASSED' : 'HOT'}
              </span>
            </button>
          </div>
        </div>

        {/* Reset Progress Section */}
        <div className="pt-2 px-3">
          {showResetConfirm ? (
            <div className="p-2.5 bg-[#0c0e12] border border-amber-500/30 rounded-lg text-xs space-y-2">
              <p className="text-[#bec7d4] text-[11px]">Clear all saved progress &amp; strategies from localStorage?</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onResetProgress();
                    setShowResetConfirm(false);
                  }}
                  className="flex-1 py-1 bg-red-500/80 hover:bg-red-500 text-white font-mono text-[10px] rounded"
                >
                  Yes, Reset
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-1 bg-[#333539] text-[#bec7d4] hover:text-white font-mono text-[10px] rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              id="sidebar-reset-progress-btn"
              onClick={() => setShowResetConfirm(true)}
              className="w-full text-left px-3 py-1.5 text-[11px] font-mono text-[#88919d] hover:text-[#bec7d4] hover:bg-[#1e2024] rounded transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[14px]">restart_alt</span>
              <span>Reset Assessment</span>
            </button>
          )}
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
          <span>STORAGE SYNC:</span>
          <span className="text-emerald-400 font-bold">LOCALSTORAGE ✓</span>
        </div>
      </div>
    </nav>
  );
};
