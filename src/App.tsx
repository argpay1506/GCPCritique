import React, { useState } from 'react';
import { NavigationTab, CritiquePhaseId } from './types';
import { PHASES_DATA } from './data/phasesData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CritiqueView } from './components/CritiqueView';
import { DiagramView } from './components/DiagramView';
import { ComplianceView } from './components/ComplianceView';
import { DefenseView } from './components/DefenseView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('critique');
  const [currentPhase, setCurrentPhase] = useState<CritiquePhaseId>('phase3');
  const [isChaosActive, setIsChaosActive] = useState<boolean>(true);

  const phaseData = PHASES_DATA[currentPhase] || PHASES_DATA.phase3;

  const handlePhaseChange = (newPhase: CritiquePhaseId) => {
    setCurrentPhase(newPhase);
    if (newPhase === 'phase3') {
      setIsChaosActive(true);
    } else {
      setIsChaosActive(false);
    }
  };

  const handleToggleChaos = () => {
    setIsChaosActive(prev => !prev);
  };

  const handleApplyStrategy = (strategyText: string) => {
    // Switch to critique tab to see terminal output if desired
    setCurrentTab('critique');
  };

  return (
    <div className="bg-[#111318] text-[#e2e2e8] min-h-screen flex flex-col md:flex-row overflow-x-hidden font-sans">
      {/* Desktop Left Drawer Navigation */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        currentPhase={currentPhase}
        onPhaseChange={handlePhaseChange}
        isChaosActive={isChaosActive}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-[280px] min-h-screen relative grid-bg">
        {/* Sticky Top App Bar */}
        <Header
          currentTab={currentTab}
          currentPhase={currentPhase}
          onPhaseChange={handlePhaseChange}
          onToggleDiagram={() => setCurrentTab(currentTab === 'diagrams' ? 'critique' : 'diagrams')}
          isChaosActive={isChaosActive}
        />

        {/* Main Content Canvas */}
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 pb-32 md:pb-8 flex flex-col gap-6 relative">
          {currentTab === 'critique' && (
            <CritiqueView
              phaseData={phaseData}
              onOpenDefense={() => setCurrentTab('defense')}
              onPhaseChange={handlePhaseChange}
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
              onApplyStrategy={handleApplyStrategy}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
}
