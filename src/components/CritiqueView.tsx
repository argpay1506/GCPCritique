import React, { useState } from 'react';
import { CritiquePhaseData, AnalysisCardItem, CritiquePhaseId, PhaseProgressState, TerminalLog } from '../types';
import { InteractiveTerminal } from './InteractiveTerminal';
import { ResourceModal } from './ResourceModal';

interface CritiqueViewProps {
  phaseData: CritiquePhaseData;
  phaseProgress: Record<CritiquePhaseId, PhaseProgressState>;
  inspectedCardIds: string[];
  onOpenDefense: () => void;
  onPhaseChange: (phaseId: CritiquePhaseId) => void;
  onCardInspected: (cardId: string) => void;
  onTerminalLogsChange: (phaseId: CritiquePhaseId, logs: TerminalLog[]) => void;
  onApplyStrategyDirectly: (strategyText: string) => void;
  isChaosActive: boolean;
}

export const CritiqueView: React.FC<CritiqueViewProps> = ({
  phaseData,
  phaseProgress,
  inspectedCardIds,
  onOpenDefense,
  onPhaseChange,
  onCardInspected,
  onTerminalLogsChange,
  onApplyStrategyDirectly,
  isChaosActive
}) => {
  const [selectedCard, setSelectedCard] = useState<AnalysisCardItem | null>(null);

  const handleCardClick = (card: AnalysisCardItem) => {
    setSelectedCard(card);
    onCardInspected(card.id);
  };

  const getTagBadgeStyle = (tag: string, tagColor: string) => {
    if (tagColor === 'secondary') {
      return 'bg-[#9cf0ff]/10 text-[#9cf0ff] border-[#9cf0ff]/20';
    }
    if (tagColor === 'primary') {
      return 'bg-[#98cbff]/10 text-[#98cbff] border-[#98cbff]/20';
    }
    if (tagColor === 'tertiary') {
      return 'bg-[#d1bcff]/10 text-[#d1bcff] border-[#d1bcff]/20';
    }
    return 'bg-[#ffb4ab]/10 text-[#ffb4ab] border-[#ffb4ab]/20';
  };

  return (
    <div id="critique-main-view" className="flex flex-col gap-6 md:gap-8">
      {/* Quick Phase Tabs Bar with Completion Badges */}
      <div className="flex items-center justify-between bg-[#1a1c20] p-2 rounded-xl border border-[#3f4852] flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#00e3fd] text-sm ml-2">tune</span>
          <span className="text-xs font-mono text-[#88919d] uppercase font-bold tracking-wider">
            Critique Phase Stage:
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            id="phase-tab-1"
            onClick={() => onPhaseChange('phase1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
              phaseData.id === 'phase1'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'text-[#bec7d4] hover:bg-[#333539]'
            }`}
          >
            <span>Phase 1: Baseline</span>
            {phaseProgress.phase1.completed && (
              <span className="w-4 h-4 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </button>
          <button
            id="phase-tab-2"
            onClick={() => onPhaseChange('phase2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
              phaseData.id === 'phase2'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'text-[#bec7d4] hover:bg-[#333539]'
            }`}
          >
            <span>Phase 2: Refined</span>
            {phaseProgress.phase2.completed && (
              <span className="w-4 h-4 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </button>
          <button
            id="phase-tab-3"
            onClick={() => onPhaseChange('phase3')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
              phaseData.id === 'phase3'
                ? 'bg-red-500 text-white font-bold shadow'
                : 'text-red-400 hover:bg-red-950/40'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            <span>Phase 3: Chaos Event</span>
            {phaseProgress.phase3.completed && (
              <span className="w-4 h-4 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Section 1: Analysis of Proposal */}
      <section id="section-analysis-proposal" className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#3f4852]/50 pb-2">
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-[#bdf4ff]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              analytics
            </span>
            <h2 className="text-lg font-semibold text-[#e2e2e8] tracking-wide">
              Analysis of Proposal
            </h2>
          </div>
          <span className="text-[11px] font-mono text-[#88919d]">
            Inspected: {inspectedCardIds.filter(id => phaseData.analysisCards.some(c => c.id === id)).length} / {phaseData.analysisCards.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {phaseData.analysisCards.map(card => {
            const isInspected = inspectedCardIds.includes(card.id);
            return (
              <div
                key={card.id}
                id={`card-${card.id}`}
                onClick={() => handleCardClick(card)}
                className={`bg-[#1a1c20] border rounded-lg p-4 flex flex-col gap-3 relative overflow-hidden group hover:border-[#bdf4ff] transition-all cursor-pointer shadow-sm hover:shadow-md ${
                  isInspected ? 'border-[#3f4852] ring-1 ring-emerald-500/20' : 'border-[#3f4852]'
                }`}
              >
                {/* Top Accent Gradient Line */}
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${card.topBorderGradient}`}
                />

                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span
                      className={`material-symbols-outlined ${
                        card.tagColor === 'secondary'
                          ? 'text-[#bdf4ff]'
                          : card.tagColor === 'primary'
                          ? 'text-[#98cbff]'
                          : 'text-[#d1bcff]'
                      }`}
                    >
                      {card.icon}
                    </span>
                    <h3 className="text-sm font-semibold text-[#e2e2e8]">{card.title}</h3>
                  </div>
                  <div className="flex items-center gap-1">
                    {isInspected && (
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-1 rounded">
                        READ
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 border rounded ${getTagBadgeStyle(
                        card.tag,
                        card.tagColor
                      )}`}
                    >
                      {card.tag}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#bec7d4] leading-relaxed">{card.description}</p>

                <div className="mt-auto pt-3 border-t border-[#3f4852]/30 flex justify-between items-center text-[10px] font-mono text-[#88919d] group-hover:text-[#98cbff] transition-colors">
                  <span>{card.resourceLabel}</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
                    chevron_right
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Design Risks & Chaos Event (or Direct Question) */}
      <section id="section-design-risks" className="flex flex-col lg:flex-row gap-6">
        {/* Left Column: Risks */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-3 border-b border-[#3f4852]/50 pb-2">
            <span
              className="material-symbols-outlined text-[#ffb4ab]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              warning
            </span>
            <h2 className="text-lg font-semibold text-[#e2e2e8] tracking-wide">
              Design Risks (Interrogation)
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {/* Risk 1 */}
            <div className="bg-[#1e2024] border border-[#ffb4ab]/30 rounded-lg p-4 flex gap-4 items-start relative overflow-hidden pulse-border">
              <div className="absolute left-0 top-0 h-full w-1 bg-[#ffb4ab]" />
              <div className="mt-1 flex-shrink-0">
                <span className="material-symbols-outlined text-[#ffb4ab] text-[20px]">
                  speed
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-[#ffb4ab]">
                  {phaseData.designRisks[0].title}
                </h3>
                <p className="text-xs text-[#bec7d4] leading-relaxed">
                  {phaseData.designRisks[0].description}
                </p>
              </div>
            </div>

            {/* Risk 2 */}
            <div className="bg-[#1e2024] border border-[#3f4852] rounded-lg p-4 flex gap-4 items-start relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-1 bg-[#d1bcff]" />
              <div className="mt-1 flex-shrink-0">
                <span className="material-symbols-outlined text-[#d1bcff] text-[20px]">
                  key
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-[#e2e2e8]">
                  {phaseData.designRisks[1].title}
                </h3>
                <p className="text-xs text-[#bec7d4] leading-relaxed">
                  {phaseData.designRisks[1].description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: In Phase 3, this is the CHAOS EVENT box; In Phase 1 & 2, this is The Direct Question terminal */}
        {phaseData.id === 'phase3' ? (
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-3 border-b border-[#ffb4ab]/50 pb-2">
              <span
                className="material-symbols-outlined text-[#ffb4ab]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                emergency_home
              </span>
              <h2 className="text-lg font-semibold text-[#ffb4ab] tracking-wide uppercase font-mono">
                CHAOS EVENT
              </h2>
            </div>
            <div className="bg-[#93000a]/20 border border-[#ffb4ab]/30 rounded-lg p-4 md:p-5 flex flex-col gap-4 relative overflow-hidden pulse-border h-full justify-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#ffb4ab]" />
              <p className="text-sm text-[#e2e2e8] leading-relaxed font-medium">
                {phaseData.chaosEvent?.descriptionParagraph1}
              </p>
              <p className="text-sm text-[#e2e2e8] leading-relaxed font-medium">
                {phaseData.chaosEvent?.descriptionParagraph2}
              </p>
              <div className="mt-2 pt-3 border-t border-[#ffb4ab]/20 flex items-center justify-between text-xs font-mono">
                <span className="text-[#ffb4ab]">IMPACT: us-central1 DOWN</span>
                <span className="text-amber-300">BUDGET: -40% MANDATE</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-3 border-b border-[#3f4852]/50 pb-2">
              <span
                className="material-symbols-outlined text-[#00a3ff]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                terminal
              </span>
              <h2 className="text-lg font-semibold text-[#e2e2e8] tracking-wide">
                The Direct Question
              </h2>
            </div>
            <InteractiveTerminal
              phaseData={phaseData}
              onOpenDefense={onOpenDefense}
              isChaosActive={isChaosActive}
              persistedLogs={phaseProgress[phaseData.id]?.terminalLogs}
              onLogsChange={logs => onTerminalLogsChange(phaseData.id, logs)}
              onApplyStrategyDirectly={onApplyStrategyDirectly}
            />
          </div>
        )}
      </section>

      {/* Section 3: If Phase 3 is active, The Interrogation Terminal goes full-width below the Chaos card */}
      {phaseData.id === 'phase3' && (
        <section id="section-the-interrogation" className="flex flex-col gap-4">
          <div className="flex items-center gap-3 border-b border-[#3f4852]/50 pb-2">
            <span
              className="material-symbols-outlined text-[#00a3ff]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              terminal
            </span>
            <h2 className="text-lg font-semibold text-[#e2e2e8] tracking-wide">
              The Interrogation
            </h2>
          </div>
          <InteractiveTerminal
            phaseData={phaseData}
            onOpenDefense={onOpenDefense}
            isChaosActive={isChaosActive}
            persistedLogs={phaseProgress.phase3?.terminalLogs}
            onLogsChange={logs => onTerminalLogsChange('phase3', logs)}
            onApplyStrategyDirectly={onApplyStrategyDirectly}
          />
        </section>
      )}

      {/* Selected Resource Detail Modal */}
      <ResourceModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </div>
  );
};
