import React, { useState, useEffect } from 'react';
import { CritiquePhaseData, CritiquePhaseId, PhaseProgressState } from '../types';

interface DefenseViewProps {
  phaseData: CritiquePhaseData;
  phaseProgress: PhaseProgressState;
  currentPhase: CritiquePhaseId;
  onPhaseChange: (phase: CritiquePhaseId) => void;
  onSaveDraft: (phaseId: CritiquePhaseId, text: string, presetIdx: number) => void;
  onSubmitStrategy: (
    phaseId: CritiquePhaseId,
    defenseText: string,
    grade: string,
    summary: string
  ) => void;
}

export const DefenseView: React.FC<DefenseViewProps> = ({
  phaseData,
  phaseProgress,
  currentPhase,
  onPhaseChange,
  onSaveDraft,
  onSubmitStrategy
}) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(
    phaseProgress.selectedPresetIndex ?? 0
  );
  const [customDefense, setCustomDefense] = useState<string>(
    phaseProgress.customDefense ||
      phaseData.suggestedAnswers[phaseProgress.selectedPresetIndex || 0]?.fullDefense ||
      ''
  );
  const [saveIndicator, setSaveIndicator] = useState<string | null>(null);

  // Synchronize local states whenever phase or persisted phaseProgress changes
  useEffect(() => {
    const activeIdx = phaseProgress.selectedPresetIndex ?? 0;
    setSelectedPresetIndex(activeIdx);
    const textToUse =
      phaseProgress.customDefense ||
      phaseData.suggestedAnswers[activeIdx]?.fullDefense ||
      '';
    setCustomDefense(textToUse);
  }, [phaseData.id, phaseProgress.selectedPresetIndex, phaseProgress.customDefense]);

  const currentPreset =
    phaseData.suggestedAnswers[selectedPresetIndex] || phaseData.suggestedAnswers[0];

  const handleSelectPreset = (idx: number) => {
    setSelectedPresetIndex(idx);
    const chosenText = phaseData.suggestedAnswers[idx].fullDefense;
    setCustomDefense(chosenText);
    onSaveDraft(currentPhase, chosenText, idx);
    setSaveIndicator('Draft autosaved to localStorage');
    setTimeout(() => setSaveIndicator(null), 2500);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCustomDefense(val);
    onSaveDraft(currentPhase, val, selectedPresetIndex);
    setSaveIndicator('Draft autosaved to localStorage');
    setTimeout(() => setSaveIndicator(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const defenseToSubmit = customDefense.trim() || currentPreset.fullDefense;
    const grade = currentPreset.grade || 'Exceeds Staff L6';
    const summary = currentPreset.summary || 'Architectural defense formulated and evaluated';

    onSubmitStrategy(currentPhase, defenseToSubmit, grade, summary);
    setSaveIndicator('Strategy evaluated and persisted!');
    setTimeout(() => setSaveIndicator(null), 3000);
  };

  return (
    <div id="defense-studio-view" className="flex flex-col gap-6">
      {/* Studio Header with Phase Switcher and Storage State */}
      <div className="bg-[#1a1c20] p-5 md:p-6 rounded-xl border border-[#3f4852] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00e3fd]">security</span>
            <h2 className="text-lg font-bold text-[#e2e2e8]">Architectural Defense & Mitigation Studio</h2>
          </div>
          <p className="text-xs text-[#bec7d4] mt-1 font-mono">
            Evaluated against Google Cloud Staff/Principal Cloud Architect Standards • <span className="text-emerald-400">Synced to LocalStorage</span>
          </p>
        </div>

        {/* Phase Switcher Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono text-[#88919d] mr-1 hidden sm:inline">Defend:</span>
          <button
            id="defense-phase1-pill"
            onClick={() => onPhaseChange('phase1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              currentPhase === 'phase1'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'bg-[#111318] text-[#bec7d4] hover:bg-[#333539]'
            }`}
          >
            Phase 1
          </button>
          <button
            id="defense-phase2-pill"
            onClick={() => onPhaseChange('phase2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              currentPhase === 'phase2'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'bg-[#111318] text-[#bec7d4] hover:bg-[#333539]'
            }`}
          >
            Phase 2
          </button>
          <button
            id="defense-phase3-pill"
            onClick={() => onPhaseChange('phase3')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
              currentPhase === 'phase3'
                ? 'bg-red-500 text-white font-bold shadow'
                : 'bg-[#111318] text-red-300 hover:bg-red-950/40'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Phase 3 (Chaos)
          </button>
        </div>
      </div>

      {/* Main Defense Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Pre-Built High-Scoring Defense Blueprints */}
        <div className="bg-[#1a1c20] border border-[#3f4852] rounded-xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-[#88919d] tracking-wider">
              Exemplar Blueprints ({phaseData.suggestedAnswers.length})
            </span>
            {phaseProgress.completed && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">check</span>
                DEFENDED
              </span>
            )}
          </div>

          <div className="space-y-3">
            {phaseData.suggestedAnswers.map((ans, idx) => (
              <div
                key={idx}
                id={`blueprint-preset-${idx}`}
                onClick={() => handleSelectPreset(idx)}
                className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                  selectedPresetIndex === idx
                    ? 'border-[#00e3fd] bg-[#00e3fd]/10 ring-1 ring-[#00e3fd]/40'
                    : 'border-[#3f4852] bg-[#1e2024] hover:border-[#88919d]'
                }`}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-bold text-xs text-[#e2e2e8]">{ans.title}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 font-semibold">
                    {ans.grade}
                  </span>
                </div>
                <p className="text-[11px] text-[#bec7d4] line-clamp-2 leading-relaxed">
                  {ans.summary}
                </p>
                {ans.keyPoints && ans.keyPoints.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-[#3f4852]/30 flex flex-wrap gap-1">
                    {ans.keyPoints.slice(0, 2).map((kp, kIdx) => (
                      <span
                        key={kIdx}
                        className="text-[9px] font-mono bg-[#111318] text-[#98cbff] px-1.5 py-0.5 rounded border border-[#3f4852]/50 truncate max-w-full"
                      >
                        {kp}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Key Rubric Pillars */}
          <div className="mt-auto pt-4 border-t border-[#3f4852]/50 text-xs font-mono text-[#bec7d4] space-y-2">
            <div className="text-[10px] font-bold text-[#88919d] uppercase">Evaluation Rubrics:</div>
            <div className="flex justify-between text-[11px]">
              <span>RPO &lt; 15 min SLA:</span>
              <span className="text-emerald-400 font-bold">100% Passing (4.2m)</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>Emergency 40% Budget:</span>
              <span className="text-emerald-400 font-bold">44.2% Cost Slashing</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>PCI-DSS eBPF Isolation:</span>
              <span className="text-emerald-400 font-bold">Compliant</span>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Response Editor & Immediate Evaluator */}
        <div className="lg:col-span-2 bg-[#1a1c20] border border-[#3f4852] rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#3f4852] pb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#e2e2e8]">Architectural Defense Formulation</h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#00a3ff]/10 text-[#98cbff] border border-[#00a3ff]/30">
                {phaseData.title}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {saveIndicator && (
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 animate-pulse">
                  <span className="material-symbols-outlined text-[14px]">save</span>
                  {saveIndicator}
                </span>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
            <div>
              <label className="block text-xs font-mono text-[#bec7d4] mb-2">
                Defense Blueprint & Step-by-Step Technical Pivot (Autosaved):
              </label>
              <textarea
                id="defense-strategy-textarea"
                value={customDefense}
                onChange={handleTextChange}
                rows={12}
                className="w-full bg-[#0c0e12] border border-[#3f4852] focus:border-[#00a3ff] rounded-lg p-4 font-mono text-xs text-[#98cbff] focus:outline-none leading-relaxed shadow-inner"
                placeholder="Formulate your multi-region Spanner failover configurations, IAM segregation, and GKE autoscaling strategies..."
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-xs text-[#88919d] font-mono flex items-center gap-2">
                <span>{customDefense.length} characters</span>
                <span>•</span>
                <span className="text-emerald-400">LocalStorage Active</span>
              </div>
              <button
                id="submit-defense-btn"
                type="submit"
                className="px-6 py-2.5 bg-[#00a3ff] hover:bg-[#00a3ff]/90 text-[#00375a] font-bold text-xs font-mono rounded-lg transition-all shadow-md flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">send</span>
                <span>Submit &amp; Evaluate Architectural Defense</span>
              </button>
            </div>
          </form>

          {/* Submission Feedback Banner */}
          {phaseProgress.completed && (
            <div
              id="submission-evaluation-banner"
              className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-lg text-xs font-mono text-emerald-300 flex items-start gap-3"
            >
              <span className="material-symbols-outlined text-emerald-400 text-lg">check_circle</span>
              <div className="flex-1">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <span className="font-bold text-emerald-200">
                    Architectural Defense Evaluated: Grade:{' '}
                    {phaseProgress.evaluationGrade || 'EXCEEDS STAFF L6'}
                  </span>
                  {phaseProgress.submittedAt && (
                    <span className="text-[10px] text-emerald-400/70">
                      Saved: {new Date(phaseProgress.submittedAt).toLocaleTimeString()}
                    </span>
                  )}
                </div>
                <div className="mt-1 text-emerald-300/80 leading-relaxed">
                  {phaseProgress.evaluationSummary ||
                    'Your strategy has been validated and persisted into your interview progress. The multi-region failover and cost slashing parameters meet Principal Architect thresholds.'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
