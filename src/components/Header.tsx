import React from 'react';
import { CritiquePhaseId, NavigationTab, PhaseProgressState } from '../types';

interface HeaderProps {
  currentTab: NavigationTab;
  currentPhase: CritiquePhaseId;
  onPhaseChange: (phase: CritiquePhaseId) => void;
  onToggleDiagram: () => void;
  phaseProgress?: Record<CritiquePhaseId, PhaseProgressState>;
  isChaosActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  currentPhase,
  onPhaseChange,
  onToggleDiagram,
  phaseProgress,
  isChaosActive
}) => {
  // Determine title based on active tab and phase
  const getHeaderTitle = () => {
    if (currentTab === 'diagrams') return 'Infrastructure Topology & Data Flow';
    if (currentTab === 'compliance') return 'PCI-DSS 4.0 & Sovereignty Matrix';
    if (currentTab === 'defense') return 'Architectural Defense Studio';
    if (currentTab === 'performance') return 'Assessment Analytics & Performance Progression';

    // Critique tab:
    if (currentPhase === 'phase3') return 'Phase 3: Chaos Event (Variable Injection)';
    if (currentPhase === 'phase2') return 'Refined Architecture Review';
    return 'Architectural Critique';
  };

  const getBadgeText = () => {
    if (currentTab === 'diagrams') return 'Topology Inspector';
    if (currentTab === 'compliance') return 'Audit Level 4';
    if (currentTab === 'defense') return 'Defense Protocol v3';
    if (currentTab === 'performance') return 'Recharts Engine v2';
    if (currentPhase === 'phase3') return 'Chaos Event Phase 3';
    return 'Interview Phase 2';
  };

  return (
    <header
      id="top-app-bar"
      className="bg-[#111318]/95 backdrop-blur-sm text-[#98cbff] sticky top-0 border-b border-[#3f4852] flex items-center justify-between px-4 md:px-6 h-16 w-full z-30"
    >
      <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
        <span className="material-symbols-outlined text-[#98cbff] text-[26px] md:text-[28px] flex-shrink-0">
          cloud_done
        </span>
        <h1
          id="header-title"
          className="font-bold text-base md:text-[22px] lg:text-[24px] tracking-tight text-[#e2e2e8] m-0 leading-none truncate"
        >
          {getHeaderTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
        {/* Phase Selector pills for fast switching in Critique mode */}
        {currentTab === 'critique' && (
          <div className="hidden lg:flex items-center bg-[#1e2024] p-1 rounded-lg border border-[#3f4852] text-xs font-mono">
            <button
              id="top-phase1-pill"
              onClick={() => onPhaseChange('phase1')}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${
                currentPhase === 'phase1'
                  ? 'bg-[#00a3ff] text-[#00375a] font-bold'
                  : 'text-[#bec7d4] hover:text-[#e2e2e8]'
              }`}
            >
              <span>Phase 1</span>
              {phaseProgress?.phase1.completed && <span className="text-emerald-400 font-bold">✓</span>}
            </button>
            <button
              id="top-phase2-pill"
              onClick={() => onPhaseChange('phase2')}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${
                currentPhase === 'phase2'
                  ? 'bg-[#00a3ff] text-[#00375a] font-bold'
                  : 'text-[#bec7d4] hover:text-[#e2e2e8]'
              }`}
            >
              <span>Phase 2</span>
              {phaseProgress?.phase2.completed && <span className="text-emerald-400 font-bold">✓</span>}
            </button>
            <button
              id="top-phase3-pill"
              onClick={() => onPhaseChange('phase3')}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${
                currentPhase === 'phase3'
                  ? 'bg-red-500 text-white font-bold'
                  : 'text-red-300 hover:text-red-200'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              <span>Phase 3 (Chaos)</span>
              {phaseProgress?.phase3.completed && <span className="text-emerald-300 font-bold">✓</span>}
            </button>
          </div>
        )}

        {/* Status Badge */}
        <div
          id="phase-badge"
          className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#1e2024] border border-[#3f4852] rounded-full"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              currentPhase === 'phase3' && currentTab === 'critique'
                ? 'bg-[#ffb4ab] animate-ping'
                : isChaosActive
                ? 'bg-amber-400'
                : 'bg-[#ffb4ab]'
            }`}
          />
          <span className="font-mono text-[11px] text-[#bec7d4] tracking-wide">
            {getBadgeText()}
          </span>
        </div>

        {/* Topology / Architecture Quick Action */}
        <button
          id="toggle-topology-btn"
          onClick={onToggleDiagram}
          title="Toggle Topology & Data Flow"
          className="w-10 h-10 flex items-center justify-center rounded-lg text-[#bec7d4] hover:text-[#98cbff] hover:bg-[#333539] border border-transparent hover:border-[#3f4852] transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">account_tree</span>
        </button>
      </div>
    </header>
  );
};
