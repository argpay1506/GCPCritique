import React from 'react';
import { AppProgressState, CritiquePhaseId } from '../types';
import { ScoreProgressionChart } from './ScoreProgressionChart';
import { calculateAssessmentMetrics } from '../utils/scoreCalculator';

interface PerformanceAnalyticsViewProps {
  appState: AppProgressState;
  onSelectPhase: (phaseId: CritiquePhaseId) => void;
  onNavigateTab: (tab: any) => void;
}

export const PerformanceAnalyticsView: React.FC<PerformanceAnalyticsViewProps> = ({
  appState,
  onSelectPhase,
  onNavigateTab
}) => {
  const metrics = calculateAssessmentMetrics(appState);
  const { summaryStats, phaseScores, radarData } = metrics;

  return (
    <div id="performance-analytics-view" className="flex flex-col gap-6">
      {/* Top Banner */}
      <div className="bg-[#1a1c20] p-6 rounded-xl border border-[#3f4852] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00e3fd]">query_stats</span>
            <h2 className="text-lg font-bold text-[#e2e2e8]">
              Candidate Performance &amp; Architectural Scoring Engine
            </h2>
          </div>
          <p className="text-xs text-[#bec7d4] mt-1 font-mono">
            Evaluates your architectural trade-offs, disaster recovery latency, and cost containment across all 3 critique phases.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-[#00a3ff]/10 text-[#98cbff] border border-[#00a3ff]/30 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Grade: {summaryStats.grade}</span>
          </div>
        </div>
      </div>

      {/* Primary Recharts Visualization Component */}
      <ScoreProgressionChart
        appState={appState}
        onSelectPhase={phaseId => {
          onSelectPhase(phaseId);
          onNavigateTab('defense');
        }}
      />

      {/* Deep-Dive Rubric Evaluation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Architectural Competency Breakdown */}
        <div className="bg-[#1a1c20] border border-[#3f4852] rounded-xl p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-[#3f4852]/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#d1bcff]">military_tech</span>
              <h3 className="text-sm font-bold text-[#e2e2e8]">5 Core Pillar Mastery Scores</h3>
            </div>
            <span className="text-xs font-mono text-[#88919d]">GCP Staff Benchmark</span>
          </div>

          <div className="space-y-3">
            {radarData.map((item, idx) => (
              <div key={idx} className="bg-[#111318] p-3 rounded-lg border border-[#3f4852]/40">
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-bold text-[#e2e2e8]">{item.pillar}</span>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-[#00e3fd] font-bold">{item.userScore} pts</span>
                    <span className="text-[#88919d] text-[10px]">/ Target: {item.staffBenchmark}</span>
                  </div>
                </div>

                {/* Progress bar with target indicator */}
                <div className="w-full bg-[#333539] h-2 rounded-full overflow-hidden relative">
                  <div
                    className="bg-gradient-to-r from-[#00a3ff] to-[#00e3fd] h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(item.userScore, 100)}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#d1bcff]"
                    style={{ left: `${item.staffBenchmark}%` }}
                    title={`Staff Target: ${item.staffBenchmark}%`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-3 border-t border-[#3f4852]/30 flex justify-between text-xs font-mono text-[#bec7d4]">
            <span>Strongest Competency:</span>
            <span className="text-emerald-400 font-bold">{summaryStats.strongestPillar}</span>
          </div>
        </div>

        {/* Phase-by-Phase Technical Artifacts & Proofs */}
        <div className="bg-[#1a1c20] border border-[#3f4852] rounded-xl p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-[#3f4852]/50 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#34d399]">fact_check</span>
              <h3 className="text-sm font-bold text-[#e2e2e8]">Evaluated Architectural Decisions</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400">Live Feedback</span>
          </div>

          <div className="space-y-3">
            {phaseScores.map((ps, idx) => (
              <div
                key={idx}
                className="bg-[#111318] p-3.5 rounded-lg border border-[#3f4852]/50 flex flex-col gap-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-[#98cbff]">{ps.name}</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                      ps.completed
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
                        : 'bg-[#333539] text-[#88919d]'
                    }`}
                  >
                    {ps.completed ? ps.grade : 'PENDING EVALUATION'}
                  </span>
                </div>

                <p className="text-[11px] text-[#bec7d4] font-mono leading-relaxed">
                  {ps.id === 'phase1' &&
                    'Multi-project VPC host isolation with Datapath v2 Cilium eBPF network policies preventing cardholder data exfiltration.'}
                  {ps.id === 'phase2' &&
                    'GKE CIS Hardening, Cloud Spanner CDC replication with Pub/Sub transaction replay stream buffer across regions.'}
                  {ps.id === 'phase3' &&
                    'Full automated failover to us-east4 with 4.2m RPO and 44.2% cost reduction via Spanner PU downscaling and Karpenter Spot VMs.'}
                </p>

                <div className="flex items-center justify-between text-[10px] font-mono text-[#88919d] pt-1">
                  <span>Score: {ps.score}/100</span>
                  <button
                    onClick={() => {
                      onSelectPhase(ps.id);
                      onNavigateTab('defense');
                    }}
                    className="text-[#00e3fd] hover:underline flex items-center gap-1"
                  >
                    <span>{ps.completed ? 'Re-examine Defense' : 'Start Defense'}</span>
                    <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
