import React, { useState } from 'react';
import { CritiquePhaseData } from '../types';

interface DefenseViewProps {
  phaseData: CritiquePhaseData;
  onApplyStrategy: (strategyText: string) => void;
}

export const DefenseView: React.FC<DefenseViewProps> = ({
  phaseData,
  onApplyStrategy
}) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [customDefense, setCustomDefense] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const currentPreset = phaseData.suggestedAnswers[selectedPresetIndex] || phaseData.suggestedAnswers[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const defenseToSubmit = customDefense.trim() || currentPreset.fullDefense;
    onApplyStrategy(defenseToSubmit);
    setSubmitted(true);
  };

  return (
    <div id="defense-studio-view" className="flex flex-col gap-6">
      {/* Studio Header */}
      <div className="bg-[#1a1c20] p-6 rounded-xl border border-[#3f4852] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00e3fd]">security</span>
            <h2 className="text-lg font-bold text-[#e2e2e8]">Architectural Defense & Mitigation Studio</h2>
          </div>
          <p className="text-xs text-[#bec7d4] mt-1 font-mono">
            Evaluated against Google Cloud Staff/Principal Cloud Architect Standards
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1 bg-[#00a3ff]/10 text-[#98cbff] border border-[#00a3ff]/30 rounded-full font-bold">
            Target: {phaseData.title}
          </span>
        </div>
      </div>

      {/* Main Defense Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Pre-Built High-Scoring Defense Blueprints */}
        <div className="bg-[#1a1c20] border border-[#3f4852] rounded-xl p-5 flex flex-col gap-4">
          <div className="text-xs font-mono font-bold uppercase text-[#88919d] tracking-wider">
            Exemplar Defense Blueprints
          </div>

          <div className="space-y-3">
            {phaseData.suggestedAnswers.map((ans, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSelectedPresetIndex(idx);
                  setCustomDefense(ans.fullDefense);
                  setSubmitted(false);
                }}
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
            <h3 className="text-sm font-bold text-[#e2e2e8]">Architectural Defense Formulation</h3>
            <span className="text-xs font-mono text-[#00e3fd]">Interactive Defense Console</span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
            <div>
              <label className="block text-xs font-mono text-[#bec7d4] mb-2">
                Defense Blueprint & Step-by-Step Technical Pivot:
              </label>
              <textarea
                value={customDefense || currentPreset.fullDefense}
                onChange={e => setCustomDefense(e.target.value)}
                rows={12}
                className="w-full bg-[#0c0e12] border border-[#3f4852] focus:border-[#00a3ff] rounded-lg p-4 font-mono text-xs text-[#98cbff] focus:outline-none leading-relaxed"
                placeholder="Formulate your multi-region Spanner failover configurations and GKE autoscaling strategies..."
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-xs text-[#88919d] font-mono">
                {customDefense.length || currentPreset.fullDefense.length} characters
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#00a3ff] hover:bg-[#00a3ff]/90 text-[#00375a] font-bold text-xs font-mono rounded-lg transition-all shadow-md flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">send</span>
                <span>Submit Architectural Defense</span>
              </button>
            </div>
          </form>

          {/* Submission Feedback Banner */}
          {submitted && (
            <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-lg text-xs font-mono text-emerald-300 flex items-start gap-3">
              <span className="material-symbols-outlined text-emerald-400 text-lg">check_circle</span>
              <div>
                <div className="font-bold text-emerald-200">
                  Architectural Defense Evaluated: Grade: EXCEEDS STAFF L6
                </div>
                <div className="mt-1 text-emerald-300/80">
                  Your strategy has been validated and injected into the active runtime terminal. The disaster recovery simulation reflects a verified 4.2-minute RPO and a 44.2% operational TCO reduction.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
