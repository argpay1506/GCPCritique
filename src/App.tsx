import React, { useState, useEffect, useCallback } from 'react';
import { NavigationTab, CritiquePhaseId, AppProgressState, TerminalLog } from './types';
import { PHASES_DATA } from './data/phasesData';
import { loadProgressState, saveProgressState, resetProgressState } from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CritiqueView } from './components/CritiqueView';
import { DiagramView } from './components/DiagramView';
import { ComplianceView } from './components/ComplianceView';
import { DefenseView } from './components/DefenseView';
import { PerformanceAnalyticsView } from './components/PerformanceAnalyticsView';

export default function App() {
  // Load saved state from localStorage on startup
  const [appState, setAppState] = useState<AppProgressState>(() => loadProgressState());

  const currentTab = appState.currentTab;
  const currentPhase = appState.currentPhase;
  const isChaosActive = appState.isChaosActive;
  const phaseProgress = appState.phaseProgress;
  const inspectedCardIds = appState.inspectedCardIds;

  const phaseData = PHASES_DATA[currentPhase] || PHASES_DATA.phase3;

  // Auto-save whenever state changes
  useEffect(() => {
    saveProgressState(appState);
  }, [appState]);

  const handleTabChange = useCallback((newTab: NavigationTab) => {
    setAppState(prev => ({
      ...prev,
      currentTab: newTab
    }));
  }, []);

  const handlePhaseChange = useCallback((newPhase: CritiquePhaseId) => {
    setAppState(prev => ({
      ...prev,
      currentPhase: newPhase,
      isChaosActive: newPhase === 'phase3' ? true : false
    }));
  }, []);

  const handleToggleChaos = useCallback(() => {
    setAppState(prev => ({
      ...prev,
      isChaosActive: !prev.isChaosActive
    }));
  }, []);

  const handleCardInspected = useCallback((cardId: string) => {
    setAppState(prev => {
      if (prev.inspectedCardIds.includes(cardId)) return prev;
      return {
        ...prev,
        inspectedCardIds: [...prev.inspectedCardIds, cardId]
      };
    });
  }, []);

  const handleSaveDraftDefense = useCallback(
    (phaseId: CritiquePhaseId, text: string, presetIdx: number) => {
      setAppState(prev => ({
        ...prev,
        phaseProgress: {
          ...prev.phaseProgress,
          [phaseId]: {
            ...prev.phaseProgress[phaseId],
            customDefense: text,
            selectedPresetIndex: presetIdx
          }
        }
      }));
    },
    []
  );

  const handleSubmitStrategy = useCallback(
    (
      phaseId: CritiquePhaseId,
      defenseText: string,
      grade: string,
      summary: string
    ) => {
      setAppState(prev => {
        const currentLogs = prev.phaseProgress[phaseId]?.terminalLogs || [];
        const successLog: TerminalLog = {
          type: 'success',
          text: `[ARCHITECTURAL EVALUATION RESULT: ${grade.toUpperCase()}]\n${defenseText.slice(0, 300)}...`
        };

        return {
          ...prev,
          phaseProgress: {
            ...prev.phaseProgress,
            [phaseId]: {
              ...prev.phaseProgress[phaseId],
              completed: true,
              submittedDefense: defenseText,
              customDefense: defenseText,
              evaluationGrade: grade,
              evaluationSummary: summary,
              submittedAt: new Date().toISOString(),
              terminalLogs: [...currentLogs, successLog]
            }
          }
        };
      });
    },
    []
  );

  const handleTerminalLogsChange = useCallback(
    (phaseId: CritiquePhaseId, logs: TerminalLog[]) => {
      setAppState(prev => ({
        ...prev,
        phaseProgress: {
          ...prev.phaseProgress,
          [phaseId]: {
            ...prev.phaseProgress[phaseId],
            terminalLogs: logs
          }
        }
      }));
    },
    []
  );

  const handleApplyStrategyDirectly = useCallback((strategyText: string) => {
    handleSubmitStrategy(
      'phase3',
      strategyText,
      'Exceeds Staff L6',
      'Automated mitigation applied and validated. Cost reduction target met.'
    );
  }, [handleSubmitStrategy]);

  const handleResetProgress = useCallback(() => {
    const fresh = resetProgressState();
    setAppState(fresh);
  }, []);

  return (
    <div className="bg-[#111318] text-[#e2e2e8] min-h-screen flex flex-col md:flex-row overflow-x-hidden font-sans">
      {/* Desktop Left Drawer Navigation */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={handleTabChange}
        currentPhase={currentPhase}
        onPhaseChange={handlePhaseChange}
        phaseProgress={phaseProgress}
        onResetProgress={handleResetProgress}
        isChaosActive={isChaosActive}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-[280px] min-h-screen relative grid-bg">
        {/* Sticky Top App Bar */}
        <Header
          currentTab={currentTab}
          currentPhase={currentPhase}
          onPhaseChange={handlePhaseChange}
          onToggleDiagram={() =>
            handleTabChange(currentTab === 'diagrams' ? 'critique' : 'diagrams')
          }
          phaseProgress={phaseProgress}
          isChaosActive={isChaosActive}
        />

        {/* Main Content Canvas */}
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 pb-32 md:pb-8 flex flex-col gap-6 relative">
          {currentTab === 'critique' && (
            <CritiqueView
              phaseData={phaseData}
              phaseProgress={phaseProgress}
              inspectedCardIds={inspectedCardIds}
              onOpenDefense={() => handleTabChange('defense')}
              onPhaseChange={handlePhaseChange}
              onCardInspected={handleCardInspected}
              onTerminalLogsChange={handleTerminalLogsChange}
              onApplyStrategyDirectly={handleApplyStrategyDirectly}
              isChaosActive={isChaosActive}
            />
          )}

          {currentTab === 'diagrams' && (
            <DiagramView
              isChaosActive={isChaosActive}
              onToggleChaos={handleToggleChaos}
            />
          )}

          {currentTab === 'compliance' && <ComplianceView />}

          {currentTab === 'defense' && (
            <DefenseView
              phaseData={phaseData}
              phaseProgress={phaseProgress[currentPhase] || phaseProgress.phase3}
              currentPhase={currentPhase}
              onPhaseChange={handlePhaseChange}
              onSaveDraft={handleSaveDraftDefense}
              onSubmitStrategy={handleSubmitStrategy}
            />
          )}

          {currentTab === 'performance' && (
            <PerformanceAnalyticsView
              appState={appState}
              onSelectPhase={handlePhaseChange}
              onNavigateTab={handleTabChange}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav currentTab={currentTab} onTabChange={handleTabChange} />
    </div>
  );
}
