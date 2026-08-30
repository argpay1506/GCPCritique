import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { AppProgressState, CritiquePhaseId } from '../types';
import { calculateAssessmentMetrics } from '../utils/scoreCalculator';

interface ScoreProgressionChartProps {
  appState: AppProgressState;
  onSelectPhase?: (phaseId: CritiquePhaseId) => void;
  compact?: boolean;
}

type ChartMode = 'progression' | 'phases' | 'radar' | 'rpoCost';

// Custom Dark Mode Tooltip for Recharts
const CustomRechartsTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0c0e12]/95 border border-[#3f4852] p-3 rounded-lg shadow-2xl backdrop-blur-md text-xs font-mono text-[#e2e2e8] min-w-[200px]">
        <div className="font-bold text-[#00e3fd] border-b border-[#3f4852]/60 pb-1 mb-2">
          {label}
        </div>
        <div className="space-y-1.5">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex justify-between items-center gap-4">
              <span className="flex items-center gap-1.5 text-[#bec7d4]">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: entry.color || entry.stroke || entry.fill }}
                />
                {entry.name}:
              </span>
              <span className="font-bold text-[#98cbff]">
                {typeof entry.value === 'number' ? entry.value : entry.value}
                {entry.unit ? ` ${entry.unit}` : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const ScoreProgressionChart: React.FC<ScoreProgressionChartProps> = ({
  appState,
  onSelectPhase,
  compact = false
}) => {
  const [activeChartMode, setActiveChartMode] = useState<ChartMode>('progression');
  const metrics = calculateAssessmentMetrics(appState);
  const { phaseScores, radarData, timelineData, summaryStats } = metrics;

  return (
    <div
      id="score-progression-analytics-card"
      className="bg-[#1a1c20] border border-[#3f4852] rounded-xl p-5 md:p-6 flex flex-col gap-6"
    >
      {/* Header & Chart Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3f4852]/50 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00e3fd]">monitoring</span>
            <h3 className="text-base font-bold text-[#e2e2e8]">
              Architectural Assessment &amp; Progression Analytics
            </h3>
          </div>
          <p className="text-xs text-[#bec7d4] font-mono mt-1">
            Tracking performance evolution against Google Cloud Principal &amp; Staff L6 Rubric
          </p>
        </div>

        {/* View Mode Buttons */}
        <div className="flex items-center bg-[#111318] p-1 rounded-lg border border-[#3f4852] text-xs font-mono flex-wrap gap-1">
          <button
            id="chart-mode-progression-btn"
            onClick={() => setActiveChartMode('progression')}
            className={`px-3 py-1.5 rounded transition-all flex items-center gap-1.5 ${
              activeChartMode === 'progression'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'text-[#bec7d4] hover:text-[#e2e2e8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">show_chart</span>
            <span>Progression</span>
          </button>

          <button
            id="chart-mode-phases-btn"
            onClick={() => setActiveChartMode('phases')}
            className={`px-3 py-1.5 rounded transition-all flex items-center gap-1.5 ${
              activeChartMode === 'phases'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'text-[#bec7d4] hover:text-[#e2e2e8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">bar_chart</span>
            <span>Phase Scores</span>
          </button>

          <button
            id="chart-mode-radar-btn"
            onClick={() => setActiveChartMode('radar')}
            className={`px-3 py-1.5 rounded transition-all flex items-center gap-1.5 ${
              activeChartMode === 'radar'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'text-[#bec7d4] hover:text-[#e2e2e8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">radar</span>
            <span>Competency Radar</span>
          </button>

          <button
            id="chart-mode-rpo-cost-btn"
            onClick={() => setActiveChartMode('rpoCost')}
            className={`px-3 py-1.5 rounded transition-all flex items-center gap-1.5 ${
              activeChartMode === 'rpoCost'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold shadow'
                : 'text-[#bec7d4] hover:text-[#e2e2e8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">price_change</span>
            <span>RPO &amp; Cost Curve</span>
          </button>
        </div>
      </div>

      {/* KPI Highlight Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Overall Score */}
        <div className="bg-[#111318] border border-[#3f4852]/60 rounded-lg p-3 flex flex-col">
          <span className="text-[10px] font-mono text-[#88919d] uppercase">Overall Staff Score</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-mono text-[#00e3fd]">
              {summaryStats.overallScore}
            </span>
            <span className="text-xs font-mono text-[#88919d]">/ 100</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 mt-1 font-semibold">
            {summaryStats.grade}
          </span>
        </div>

        {/* Phase Completion */}
        <div className="bg-[#111318] border border-[#3f4852]/60 rounded-lg p-3 flex flex-col">
          <span className="text-[10px] font-mono text-[#88919d] uppercase">Phases Defended</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-mono text-[#98cbff]">
              {summaryStats.completedPhasesCount}
            </span>
            <span className="text-xs font-mono text-[#88919d]">/ 3 Phases</span>
          </div>
          <span className="text-[10px] font-mono text-[#bec7d4] mt-1">
            {summaryStats.completedPhasesCount === 3 ? '✓ Full Audit Passed' : 'In Progress'}
          </span>
        </div>

        {/* Verified RPO Target */}
        <div className="bg-[#111318] border border-[#3f4852]/60 rounded-lg p-3 flex flex-col">
          <span className="text-[10px] font-mono text-[#88919d] uppercase">Failover RPO SLA</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-mono text-emerald-400">
              {summaryStats.verifiedRpoMinutes}m
            </span>
            <span className="text-xs font-mono text-[#88919d]">(Target: &lt;15m)</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 mt-1 font-semibold">
            ✓ 100% Passing SLA
          </span>
        </div>

        {/* Cost Slashing */}
        <div className="bg-[#111318] border border-[#3f4852]/60 rounded-lg p-3 flex flex-col">
          <span className="text-[10px] font-mono text-[#88919d] uppercase">Cost Reduction</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-mono text-emerald-400">
              {summaryStats.costSlashingAchieved}%
            </span>
            <span className="text-xs font-mono text-[#88919d]">(Target: 40%)</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 mt-1 font-semibold">
            {summaryStats.costTargetPassed ? '✓ Budget Target Exceeded' : 'Pending Phase 3'}
          </span>
        </div>
      </div>

      {/* Main Chart Canvas */}
      <div className="w-full h-[320px] md:h-[380px] bg-[#0c0e12]/60 p-4 rounded-xl border border-[#3f4852]/40 relative">
        {/* Mode 1: Progression Timeline Area Chart */}
        {activeChartMode === 'progression' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <defs>
                <linearGradient id="colorCandidate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00e3fd" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#00e3fd" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#3f4852" opacity={0.4} />
              <XAxis
                dataKey="step"
                stroke="#88919d"
                tick={{ fill: '#bec7d4', fontSize: 11, fontFamily: 'monospace' }}
                dy={10}
              />
              <YAxis
                domain={[0, 100]}
                stroke="#88919d"
                tick={{ fill: '#bec7d4', fontSize: 11, fontFamily: 'monospace' }}
                unit=" pts"
              />
              <Tooltip content={<CustomRechartsTooltip />} />
              <Legend
                wrapperStyle={{
                  paddingTop: 16,
                  fontFamily: 'monospace',
                  fontSize: 11,
                  color: '#bec7d4'
                }}
              />
              <ReferenceLine
                y={90}
                label={{
                  value: 'Staff L6 Benchmark (90)',
                  fill: '#d1bcff',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  position: 'insideTopRight'
                }}
                stroke="#d1bcff"
                strokeDasharray="4 4"
              />
              <Area
                type="monotone"
                dataKey="candidateScore"
                name="Candidate Architectural Score"
                stroke="#00e3fd"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCandidate)"
              />
              <Line
                type="monotone"
                dataKey="costEfficiency"
                name="Cost Optimization Score"
                stroke="#34d399"
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={{ r: 4, fill: '#34d399' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {/* Mode 2: Phase Breakdown Bar Chart */}
        {activeChartMode === 'phases' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={phaseScores} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3f4852" opacity={0.4} />
              <XAxis
                dataKey="shortName"
                stroke="#88919d"
                tick={{ fill: '#bec7d4', fontSize: 11, fontFamily: 'monospace' }}
                dy={10}
              />
              <YAxis
                domain={[0, 100]}
                stroke="#88919d"
                tick={{ fill: '#bec7d4', fontSize: 11, fontFamily: 'monospace' }}
                unit=" pts"
              />
              <Tooltip content={<CustomRechartsTooltip />} />
              <Legend
                wrapperStyle={{
                  paddingTop: 16,
                  fontFamily: 'monospace',
                  fontSize: 11,
                  color: '#bec7d4'
                }}
              />
              <ReferenceLine
                y={90}
                stroke="#d1bcff"
                strokeDasharray="4 4"
                label={{
                  value: 'Staff Target (90)',
                  fill: '#d1bcff',
                  fontSize: 10,
                  fontFamily: 'monospace'
                }}
              />
              <Bar
                dataKey="score"
                name="Candidate Score"
                fill="#00e3fd"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="benchmark"
                name="Staff Benchmark"
                fill="#98cbff"
                radius={[4, 4, 0, 0]}
                opacity={0.6}
              />
              <Bar
                dataKey="baseline"
                name="Initial Unmitigated"
                fill="#ffb4ab"
                radius={[4, 4, 0, 0]}
                opacity={0.5}
              />
            </BarChart>
          </ResponsiveContainer>
        )}

        {/* Mode 3: Radar Chart for 5 Architectural Pillars */}
        {activeChartMode === 'radar' && (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="75%">
              <PolarGrid stroke="#3f4852" opacity={0.5} />
              <PolarAngleAxis
                dataKey="shortName"
                tick={{ fill: '#bec7d4', fontSize: 11, fontFamily: 'monospace' }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                stroke="#88919d"
                tick={{ fill: '#88919d', fontSize: 9, fontFamily: 'monospace' }}
              />
              <Radar
                name="Candidate Score"
                dataKey="userScore"
                stroke="#00e3fd"
                fill="#00e3fd"
                fillOpacity={0.4}
                strokeWidth={2}
              />
              <Radar
                name="Staff L6 Benchmark"
                dataKey="staffBenchmark"
                stroke="#d1bcff"
                fill="#d1bcff"
                fillOpacity={0.2}
                strokeWidth={1.5}
              />
              <Radar
                name="Baseline Risk"
                dataKey="baseline"
                stroke="#ffb4ab"
                fill="#ffb4ab"
                fillOpacity={0.15}
                strokeWidth={1}
              />
              <Tooltip content={<CustomRechartsTooltip />} />
              <Legend
                wrapperStyle={{
                  paddingTop: 10,
                  fontFamily: 'monospace',
                  fontSize: 11,
                  color: '#bec7d4'
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        )}

        {/* Mode 4: RPO Latency vs Cost Slashing Dual Metric Line Chart */}
        {activeChartMode === 'rpoCost' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={phaseScores} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3f4852" opacity={0.4} />
              <XAxis
                dataKey="shortName"
                stroke="#88919d"
                tick={{ fill: '#bec7d4', fontSize: 11, fontFamily: 'monospace' }}
                dy={10}
              />
              <YAxis
                yAxisId="left"
                domain={[0, 40]}
                stroke="#ffb4ab"
                tick={{ fill: '#ffb4ab', fontSize: 11, fontFamily: 'monospace' }}
                unit=" min"
                label={{
                  value: 'RPO (Minutes - Lower is Better)',
                  angle: -90,
                  position: 'insideLeft',
                  fill: '#ffb4ab',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  dy: 80
                }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 60]}
                stroke="#34d399"
                tick={{ fill: '#34d399', fontSize: 11, fontFamily: 'monospace' }}
                unit="%"
                label={{
                  value: 'Cost Slashing (Higher is Better)',
                  angle: 90,
                  position: 'insideRight',
                  fill: '#34d399',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  dy: -80
                }}
              />
              <Tooltip content={<CustomRechartsTooltip />} />
              <Legend
                wrapperStyle={{
                  paddingTop: 16,
                  fontFamily: 'monospace',
                  fontSize: 11,
                  color: '#bec7d4'
                }}
              />
              <ReferenceLine
                yAxisId="left"
                y={15}
                stroke="#ffb4ab"
                strokeDasharray="4 4"
                label={{
                  value: 'Target SLA RPO <= 15m',
                  fill: '#ffb4ab',
                  fontSize: 10,
                  fontFamily: 'monospace'
                }}
              />
              <ReferenceLine
                yAxisId="right"
                y={40}
                stroke="#34d399"
                strokeDasharray="4 4"
                label={{
                  value: 'Mandate Cost Cut >= 40%',
                  fill: '#34d399',
                  fontSize: 10,
                  fontFamily: 'monospace'
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="rpoMinutes"
                name="Failover RPO Latency (min)"
                stroke="#ffb4ab"
                strokeWidth={3}
                dot={{ r: 5, fill: '#ffb4ab' }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="costSlashingPercent"
                name="Achieved Cost Slashing (%)"
                stroke="#34d399"
                strokeWidth={3}
                dot={{ r: 5, fill: '#34d399' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Phase Progression Drilldown Cards */}
      {!compact && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {phaseScores.map(ps => (
            <div
              key={ps.id}
              onClick={() => onSelectPhase?.(ps.id)}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                ps.completed
                  ? 'bg-[#111318] border-emerald-500/40 hover:border-emerald-400'
                  : 'bg-[#111318] border-[#3f4852] hover:border-[#88919d]'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-xs text-[#e2e2e8]">{ps.name}</span>
                {ps.completed ? (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 font-bold">
                    {ps.grade}
                  </span>
                ) : (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#333539] text-[#bec7d4]">
                    Pending
                  </span>
                )}
              </div>

              <div className="space-y-1 text-xs font-mono text-[#bec7d4]">
                <div className="flex justify-between">
                  <span>Score:</span>
                  <span className="text-[#00e3fd] font-bold">{ps.score} / 100</span>
                </div>
                <div className="flex justify-between">
                  <span>RPO:</span>
                  <span className="text-emerald-400">{ps.rpoMinutes} min</span>
                </div>
                <div className="flex justify-between">
                  <span>Slashing:</span>
                  <span className="text-emerald-400">{ps.costSlashingPercent}%</span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#3f4852]/30 flex justify-between items-center text-[10px] font-mono text-[#88919d]">
                <span>{ps.completed ? 'Click to review defense' : 'Click to formulate'}</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
