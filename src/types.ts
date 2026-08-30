export type NavigationTab = 'diagrams' | 'compliance' | 'critique' | 'defense' | 'performance';

export type CritiquePhaseId = 'phase1' | 'phase2' | 'phase3';

export interface AnalysisCardItem {
  id: string;
  icon: string;
  title: string;
  tag: 'STRENGTH' | 'EVALUATE' | 'REFINED' | 'PROPOSED';
  tagColor: 'secondary' | 'primary' | 'tertiary' | 'error';
  topBorderGradient: string;
  description: string;
  resourceKey: string;
  resourceLabel: string;
  details: {
    gcpProduct: string;
    architecturalImpact: string;
    tradeoffs: string[];
    recommendedPatterns: string[];
    sampleConfig?: string;
  };
}

export interface DesignRiskItem {
  id: string;
  riskNumber: number;
  title: string;
  icon: string;
  accentColor: string;
  description: string;
  mitigationStrategy: string;
  gcpServices: string[];
}

export interface ChaosScenario {
  active: boolean;
  regionOutage: string;
  failoverRegion: string;
  budgetCutPercent: number;
  rpoTargetMinutes: number;
  currentEstimatedRpoMinutes: number;
  spannerReplicationLagSeconds: number;
  descriptionParagraph1: string;
  descriptionParagraph2: string;
}

export interface CritiquePhaseData {
  id: CritiquePhaseId;
  title: string;
  phaseBadge: string;
  phaseBadgeColor: string;
  analysisCards: AnalysisCardItem[];
  designRisks: DesignRiskItem[];
  chaosEvent?: ChaosScenario;
  terminalScript: string;
  terminalCommand: string;
  question: string;
  promptStatus: string;
  suggestedAnswers: {
    title: string;
    grade: 'Exceeds Staff L6' | 'Meets L5' | 'Needs Improvement';
    summary: string;
    fullDefense: string;
    keyPoints: string[];
  }[];
}

export interface TerminalLog {
  type: 'command' | 'output' | 'error' | 'success' | 'system';
  text: string;
  timestamp?: string;
}

export interface ComplianceControl {
  id: string;
  framework: 'PCI-DSS 4.0' | 'GDPR/Sovereignty' | 'CIS GCP Benchmark';
  requirement: string;
  component: string;
  status: 'Compliant' | 'At Risk' | 'Non-Compliant' | 'Pending Refinement';
  details: string;
  evidence: string;
}

export interface PhaseProgressState {
  completed: boolean;
  selectedPresetIndex: number;
  customDefense: string;
  submittedDefense: string | null;
  submittedAt: string | null;
  evaluationGrade: string | null;
  evaluationSummary: string | null;
  terminalLogs?: TerminalLog[];
}

export interface AppProgressState {
  currentTab: NavigationTab;
  currentPhase: CritiquePhaseId;
  isChaosActive: boolean;
  phaseProgress: Record<CritiquePhaseId, PhaseProgressState>;
  inspectedCardIds: string[];
  lastSavedTimestamp: number;
}

