import { AppProgressState, CritiquePhaseId, NavigationTab, PhaseProgressState } from '../types';
import { PHASES_DATA } from '../data/phasesData';

const STORAGE_KEY = 'gcp_architect_sim_progress_v2';

export const getDefaultPhaseProgress = (phaseId: CritiquePhaseId): PhaseProgressState => {
  const phaseData = PHASES_DATA[phaseId];
  const initialDefense = phaseData?.suggestedAnswers[0]?.fullDefense || '';
  return {
    completed: false,
    selectedPresetIndex: 0,
    customDefense: initialDefense,
    submittedDefense: null,
    submittedAt: null,
    evaluationGrade: null,
    evaluationSummary: null,
    terminalLogs: [
      {
        type: 'system',
        text: `Loaded evaluation environment: GCP Enterprise Architecture Interrogation Suite`
      },
      {
        type: 'command',
        text: phaseData?.terminalCommand || 'root@gcp-eval:~# audit-cluster --deep'
      }
    ]
  };
};

export const getDefaultAppState = (): AppProgressState => {
  return {
    currentTab: 'critique' as NavigationTab,
    currentPhase: 'phase3' as CritiquePhaseId,
    isChaosActive: true,
    phaseProgress: {
      phase1: getDefaultPhaseProgress('phase1'),
      phase2: getDefaultPhaseProgress('phase2'),
      phase3: getDefaultPhaseProgress('phase3')
    },
    inspectedCardIds: [],
    lastSavedTimestamp: Date.now()
  };
};

/**
 * Loads progress from localStorage with fallbacks
 */
export const loadProgressState = (): AppProgressState => {
  if (typeof window === 'undefined') {
    return getDefaultAppState();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultAppState();
    }

    const parsed = JSON.parse(raw);
    const defaults = getDefaultAppState();

    // Deep merge with defaults to guard against missing fields
    const validPhases: CritiquePhaseId[] = ['phase1', 'phase2', 'phase3'];
    const mergedPhaseProgress: Record<CritiquePhaseId, PhaseProgressState> = {
      phase1: { ...defaults.phaseProgress.phase1, ...(parsed.phaseProgress?.phase1 || {}) },
      phase2: { ...defaults.phaseProgress.phase2, ...(parsed.phaseProgress?.phase2 || {}) },
      phase3: { ...defaults.phaseProgress.phase3, ...(parsed.phaseProgress?.phase3 || {}) }
    };

    const validTabs: NavigationTab[] = ['diagrams', 'compliance', 'critique', 'defense', 'performance'];
    const currentTab = validTabs.includes(parsed.currentTab) ? parsed.currentTab : defaults.currentTab;
    const currentPhase = validPhases.includes(parsed.currentPhase) ? parsed.currentPhase : defaults.currentPhase;

    return {
      currentTab,
      currentPhase,
      isChaosActive: typeof parsed.isChaosActive === 'boolean' ? parsed.isChaosActive : defaults.isChaosActive,
      phaseProgress: mergedPhaseProgress,
      inspectedCardIds: Array.isArray(parsed.inspectedCardIds) ? parsed.inspectedCardIds : defaults.inspectedCardIds,
      lastSavedTimestamp: parsed.lastSavedTimestamp || Date.now()
    };
  } catch (err) {
    console.warn('Failed to load progress from localStorage, using default:', err);
    return getDefaultAppState();
  }
};

/**
 * Saves current app state to localStorage
 */
export const saveProgressState = (state: AppProgressState): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    const updatedState: AppProgressState = {
      ...state,
      lastSavedTimestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedState));
    return true;
  } catch (err) {
    console.error('Failed to save progress to localStorage:', err);
    return false;
  }
};

/**
 * Clears saved state in localStorage and returns default state
 */
export const resetProgressState = (): AppProgressState => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn('Failed to remove item from localStorage:', err);
    }
  }
  return getDefaultAppState();
};
