import { AppProgressState, CritiquePhaseId } from '../types';

export interface PhaseScoreMetric {
  id: CritiquePhaseId;
  name: string;
  shortName: string;
  completed: boolean;
  score: number;
  benchmark: number;
  baseline: number;
  rpoMinutes: number;
  rpoScore: number;
  costSlashingPercent: number;
  costScore: number;
  securityScore: number;
  reliabilityScore: number;
  operationsScore: number;
  grade: string;
  evaluatedAt: string | null;
}

export interface RadarPillarMetric {
  pillar: string;
  shortName: string;
  userScore: number;
  staffBenchmark: number;
  baseline: number;
  fullMark: number;
}

export interface TimelineDataPoint {
  step: string;
  timestamp: string;
  candidateScore: number;
  staffBenchmark: number;
  rpoLatency: number;
  costEfficiency: number;
}

export interface AssessmentSummaryStats {
  overallScore: number;
  grade: 'Exceeds Staff L6' | 'Meets L5' | 'Needs Improvement' | 'Assessment In Progress';
  completedPhasesCount: number;
  totalPhasesCount: number;
  verifiedRpoMinutes: number;
  rpoTargetPassed: boolean;
  costSlashingAchieved: number;
  costTargetPassed: boolean;
  pciComplianceScore: number;
  strongestPillar: string;
  growthArea: string;
}

/**
 * Derives comprehensive assessment scoring from user's persisted progress state
 */
export function calculateAssessmentMetrics(appState: AppProgressState) {
  const { phaseProgress, inspectedCardIds } = appState;

  // Phase 1 Scores
  const p1 = phaseProgress.phase1;
  const p1Completed = p1.completed;
  const p1Selected = p1.selectedPresetIndex ?? 0;
  const p1CustomBonus = Math.min((p1.customDefense?.length || 0) > 100 ? 5 : 0, 5);
  const p1BaseScore = p1Completed ? (p1Selected === 0 ? 94 : p1Selected === 1 ? 84 : 72) : 58;
  const p1Score = Math.min(100, p1BaseScore + p1CustomBonus);

  // Phase 2 Scores
  const p2 = phaseProgress.phase2;
  const p2Completed = p2.completed;
  const p2Selected = p2.selectedPresetIndex ?? 0;
  const p2CustomBonus = Math.min((p2.customDefense?.length || 0) > 100 ? 5 : 0, 5);
  const p2BaseScore = p2Completed ? (p2Selected === 0 ? 96 : p2Selected === 1 ? 85 : 74) : 62;
  const p2Score = Math.min(100, p2BaseScore + p2CustomBonus);

  // Phase 3 Scores (Chaos Event)
  const p3 = phaseProgress.phase3;
  const p3Completed = p3.completed;
  const p3Selected = p3.selectedPresetIndex ?? 0;
  const p3CustomBonus = Math.min((p3.customDefense?.length || 0) > 100 ? 5 : 0, 5);
  const p3BaseScore = p3Completed ? (p3Selected === 0 ? 98 : p3Selected === 1 ? 86 : 70) : 52;
  const p3Score = Math.min(100, p3BaseScore + p3CustomBonus);

  // Inspected architecture exploration bonus (up to +3 points)
  const inspectBonus = Math.min(Math.round((inspectedCardIds?.length || 0) * 0.5), 3);

  const phaseScores: PhaseScoreMetric[] = [
    {
      id: 'phase1',
      name: 'Phase 1: Baseline Architecture',
      shortName: 'P1: Baseline',
      completed: p1Completed,
      score: p1Score + inspectBonus,
      benchmark: 90,
      baseline: 58,
      rpoMinutes: p1Completed ? 12 : 28,
      rpoScore: p1Completed ? 88 : 55,
      costSlashingPercent: p1Completed ? 18.5 : 5.0,
      costScore: p1Completed ? 82 : 50,
      securityScore: p1Completed ? 95 : 68,
      reliabilityScore: p1Completed ? 84 : 60,
      operationsScore: p1Completed ? 88 : 62,
      grade: p1Completed ? (p1.evaluationGrade || 'Exceeds Staff L6') : 'Needs Review',
      evaluatedAt: p1.submittedAt
    },
    {
      id: 'phase2',
      name: 'Phase 2: Refined Hardening',
      shortName: 'P2: Refined',
      completed: p2Completed,
      score: p2Score + inspectBonus,
      benchmark: 92,
      baseline: 64,
      rpoMinutes: p2Completed ? 7.5 : 22,
      rpoScore: p2Completed ? 93 : 62,
      costSlashingPercent: p2Completed ? 28.0 : 10.0,
      costScore: p2Completed ? 90 : 58,
      securityScore: p2Completed ? 98 : 74,
      reliabilityScore: p2Completed ? 92 : 68,
      operationsScore: p2Completed ? 94 : 66,
      grade: p2Completed ? (p2.evaluationGrade || 'Exceeds Staff L6') : 'Needs Review',
      evaluatedAt: p2.submittedAt
    },
    {
      id: 'phase3',
      name: 'Phase 3: Chaos Outage Mitigation',
      shortName: 'P3: Chaos Event',
      completed: p3Completed,
      score: p3Score + inspectBonus,
      benchmark: 95,
      baseline: 52,
      rpoMinutes: p3Completed ? 4.2 : 35,
      rpoScore: p3Completed ? 99 : 45,
      costSlashingPercent: p3Completed ? 44.2 : 0,
      costScore: p3Completed ? 97 : 40,
      securityScore: p3Completed ? 96 : 65,
      reliabilityScore: p3Completed ? 98 : 50,
      operationsScore: p3Completed ? 96 : 55,
      grade: p3Completed ? (p3.evaluationGrade || 'Exceeds Staff L6') : 'Needs Review',
      evaluatedAt: p3.submittedAt
    }
  ];

  // Overall Weighted Score
  const completedCount = [p1Completed, p2Completed, p3Completed].filter(Boolean).length;
  const activeWeights = [0.25, 0.35, 0.40];
  
  let overallScore = 0;
  if (completedCount === 0) {
    overallScore = Math.round((p1Score * 0.25 + p2Score * 0.35 + p3Score * 0.40) * 0.7);
  } else {
    overallScore = Math.round(
      phaseScores[0].score * activeWeights[0] +
      phaseScores[1].score * activeWeights[1] +
      phaseScores[2].score * activeWeights[2]
    );
  }

  // Pillar Radar Chart Metrics
  const avgSecurity = Math.round((phaseScores[0].securityScore + phaseScores[1].securityScore + phaseScores[2].securityScore) / 3);
  const avgHa = Math.round((phaseScores[0].rpoScore + phaseScores[1].rpoScore + phaseScores[2].rpoScore) / 3);
  const avgCost = Math.round((phaseScores[0].costScore + phaseScores[1].costScore + phaseScores[2].costScore) / 3);
  const avgReliability = Math.round((phaseScores[0].reliabilityScore + phaseScores[1].reliabilityScore + phaseScores[2].reliabilityScore) / 3);
  const avgOps = Math.round((phaseScores[0].operationsScore + phaseScores[1].operationsScore + phaseScores[2].operationsScore) / 3);

  const radarData: RadarPillarMetric[] = [
    {
      pillar: 'High Availability & RPO',
      shortName: 'HA / RPO',
      userScore: avgHa,
      staffBenchmark: 95,
      baseline: 54,
      fullMark: 100
    },
    {
      pillar: 'Cost Slashing & TCO',
      shortName: 'Cost (-40%)',
      userScore: avgCost,
      staffBenchmark: 92,
      baseline: 49,
      fullMark: 100
    },
    {
      pillar: 'PCI-DSS & Security',
      shortName: 'PCI Isolation',
      userScore: avgSecurity,
      staffBenchmark: 96,
      baseline: 69,
      fullMark: 100
    },
    {
      pillar: 'Multi-Region DR',
      shortName: 'DR Topology',
      userScore: avgReliability,
      staffBenchmark: 94,
      baseline: 59,
      fullMark: 100
    },
    {
      pillar: 'Automation & IaC',
      shortName: 'K8s & IaC',
      userScore: avgOps,
      staffBenchmark: 91,
      baseline: 61,
      fullMark: 100
    }
  ];

  // Progression Milestones Timeline for Area / Line Chart
  const timelineData: TimelineDataPoint[] = [
    {
      step: '0. Initial Review',
      timestamp: 'T0',
      candidateScore: 54,
      staffBenchmark: 90,
      rpoLatency: 35,
      costEfficiency: 45
    },
    {
      step: '1. VPC Isolation',
      timestamp: 'T+10m',
      candidateScore: p1Completed ? Math.round(p1Score * 0.9) : 60,
      staffBenchmark: 91,
      rpoLatency: p1Completed ? 20 : 30,
      costEfficiency: 52
    },
    {
      step: '2. Spanner CDC',
      timestamp: 'T+25m',
      candidateScore: p2Completed ? Math.round(p2Score * 0.92) : 68,
      staffBenchmark: 93,
      rpoLatency: p2Completed ? 12 : 22,
      costEfficiency: p2Completed ? 74 : 58
    },
    {
      step: '3. Chaos Outage',
      timestamp: 'T+40m',
      candidateScore: p3Completed ? Math.round((p2Score + p3Score) / 2) : 56,
      staffBenchmark: 94,
      rpoLatency: p3Completed ? 6.5 : 28,
      costEfficiency: p3Completed ? 86 : 48
    },
    {
      step: '4. Staff Defense',
      timestamp: 'Final Evaluation',
      candidateScore: overallScore,
      staffBenchmark: 95,
      rpoLatency: p3Completed ? 4.2 : 25,
      costEfficiency: p3Completed ? 97 : 55
    }
  ];

  // Best/Growth Pillar
  const sortedPillars = [...radarData].sort((a, b) => b.userScore - a.userScore);
  const strongestPillar = sortedPillars[0]?.pillar || 'PCI-DSS & Security';
  const growthArea = sortedPillars[sortedPillars.length - 1]?.pillar || 'Cost Slashing & TCO';

  // Overall Grade
  let grade: AssessmentSummaryStats['grade'] = 'Assessment In Progress';
  if (completedCount === 3) {
    if (overallScore >= 90) grade = 'Exceeds Staff L6';
    else if (overallScore >= 80) grade = 'Meets L5';
    else grade = 'Needs Improvement';
  } else if (completedCount > 0) {
    grade = overallScore >= 85 ? 'Exceeds Staff L6' : 'Meets L5';
  }

  const summaryStats: AssessmentSummaryStats = {
    overallScore,
    grade,
    completedPhasesCount: completedCount,
    totalPhasesCount: 3,
    verifiedRpoMinutes: p3Completed ? 4.2 : (p2Completed ? 7.5 : (p1Completed ? 12 : 28)),
    rpoTargetPassed: (p3Completed ? 4.2 : 28) <= 15,
    costSlashingAchieved: p3Completed ? 44.2 : (p2Completed ? 28.0 : (p1Completed ? 18.5 : 0)),
    costTargetPassed: (p3Completed ? 44.2 : 0) >= 40,
    pciComplianceScore: avgSecurity,
    strongestPillar,
    growthArea
  };

  return {
    phaseScores,
    radarData,
    timelineData,
    summaryStats
  };
}
