import React, { useState, useEffect, useRef } from 'react';
import { CritiquePhaseData, TerminalLog } from '../types';

interface InteractiveTerminalProps {
  phaseData: CritiquePhaseData;
  onOpenDefense: () => void;
  isChaosActive: boolean;
  persistedLogs?: TerminalLog[];
  onLogsChange?: (logs: TerminalLog[]) => void;
  onApplyStrategyDirectly?: (strategyText: string) => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  phaseData,
  onOpenDefense,
  isChaosActive,
  persistedLogs,
  onLogsChange,
  onApplyStrategyDirectly
}) => {
  const [logs, setLogs] = useState<TerminalLog[]>(() => {
    if (persistedLogs && persistedLogs.length > 0) {
      return persistedLogs;
    }
    return [
      {
        type: 'system',
        text: `Loaded evaluation environment: GCP Enterprise Architecture Interrogation Suite`
      },
      {
        type: 'command',
        text: phaseData.terminalCommand
      }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Sync internal logs when persistedLogs changes from phase switch or storage load
  useEffect(() => {
    if (persistedLogs && persistedLogs.length > 0) {
      setLogs(persistedLogs);
    } else {
      const defaultLogs: TerminalLog[] = [
        {
          type: 'system',
          text: `Loaded evaluation environment: GCP Enterprise Architecture Interrogation Suite`
        },
        {
          type: 'command',
          text: phaseData.terminalCommand
        }
      ];
      setLogs(defaultLogs);
      onLogsChange?.(defaultLogs);
    }
  }, [phaseData.id, phaseData.terminalCommand]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, isEvaluating]);

  const updateAndPersistLogs = (updater: (prev: TerminalLog[]) => TerminalLog[]) => {
    setLogs(prev => {
      const next = updater(prev);
      onLogsChange?.(next);
      return next;
    });
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const cmd = inputValue.trim();
    setInputValue('');

    // Append user input
    updateAndPersistLogs(prev => [
      ...prev,
      {
        type: 'command',
        text: `candidate@gcp-eval:~$ ${cmd}`
      }
    ]);

    setIsEvaluating(true);

    setTimeout(() => {
      setIsEvaluating(false);

      if (cmd.toLowerCase() === 'help') {
        updateAndPersistLogs(prev => [
          ...prev,
          {
            type: 'output',
            text: `Available Commands:
- eval: Run automated rubric evaluation on your proposed architecture
- status: Check GKE node pools, Spanner replication lag, and KMS key rings
- mitigate: Apply Chaos Phase 3 automated failover and 40% cost reduction blueprint
- spanner: Inspect Cloud Spanner replication buffer and lag
- gke: Inspect GKE cluster node auto-scaling & Spot VM policies
- clear: Clear terminal screen (persisted)`
          }
        ]);
        return;
      }

      if (cmd.toLowerCase() === 'clear') {
        const freshLogs: TerminalLog[] = [
          {
            type: 'system',
            text: `Terminal cleared. Evaluation session active.`
          },
          {
            type: 'command',
            text: phaseData.terminalCommand
          }
        ];
        updateAndPersistLogs(() => freshLogs);
        return;
      }

      if (cmd.toLowerCase() === 'status') {
        updateAndPersistLogs(prev => [
          ...prev,
          {
            type: 'output',
            text: `[SYSTEM STATUS AUDIT]
Region: ${isChaosActive ? 'us-east4 (Standby Active)' : 'us-central1 (Primary)'}
GKE Cluster: pci-cluster (Nodes: 12, Type: n2-standard-4)
Spanner Instance: pci-spanner-prod (PUs: 1000, Lag: ${isChaosActive ? '142s' : '0.4s'})
RPO Status: ${isChaosActive ? 'RISK (142s > SLA 15m threshold buffer)' : 'HEALTHY (< 1m)'}
Estimated Monthly Spend: ${isChaosActive ? '$14,200 (Emergency 40% cut pending)' : '$23,600'}`
          }
        ]);
        return;
      }

      if (cmd.toLowerCase() === 'spanner') {
        updateAndPersistLogs(prev => [
          ...prev,
          {
            type: 'output',
            text: `[SPANNER METRIC INSPECTOR]
Instance ID: spanner-regional-us-central1
State: ${isChaosActive ? 'DEGRADED / SIMULATED FAILOVER' : 'READY'}
Processing Units: 1000 PUs
Standby Region: us-east4 (Replication stream: Cloud Dataflow CDC Pipeline)
Replication RPO: 4.2 min (Target: <= 15 min) -> COMPLIANT`
          }
        ]);
        return;
      }

      if (cmd.toLowerCase() === 'mitigate' || cmd.toLowerCase() === 'eval') {
        const mitigationText = `✓ Cloud Spanner: Failover promoted to us-east4 with Pub/Sub transaction replay buffer.
✓ Cost Optimization: Downscaled Spanner PUs from 1000 -> 400 (-60% DB spend).
✓ GKE Node Sizing: 20% Committed Use Baseline + 80% Spot Node Pools with Karpenter (-68% compute).
✓ PCI-DSS Isolation: Datapath v2 Cilium eBPF default-deny NetworkPolicies intact.
✓ Net Outcome: 44.2% Cost Slashing achieved | 4-minute verified RPO.`;

        updateAndPersistLogs(prev => [
          ...prev,
          {
            type: 'success',
            text: `[ARCHITECTURAL EVALUATION RESULT: EXCEEDS STAFF L6]\n${mitigationText}`
          }
        ]);

        if (cmd.toLowerCase() === 'mitigate' && onApplyStrategyDirectly) {
          onApplyStrategyDirectly(mitigationText);
        }
        return;
      }

      // Default smart response evaluation
      const lengthScore = cmd.length > 50;
      updateAndPersistLogs(prev => [
        ...prev,
        {
          type: 'output',
          text: `[INTERROGATOR RESPONSE] Analyzing architectural strategy...
` + (lengthScore
            ? `> Key technical components recognized in candidate submission. Evaluating against Google Cloud High Availability & PCI-DSS Rubric.
> Verdict: Sound architectural pivot. Progress autosaved to LocalStorage. Click "Defend" tab or explore suggested solutions to review formal Staff L6 defense blueprint.`
            : `> Response noted. Consider addressing specific Cloud Spanner failover mechanics (Change Streams / PubSub replay) and GKE Spot node auto-scaling to satisfy the 40% cost reduction mandate. Type 'help' or 'mitigate' for recommendations.`)
        }
      ]);
    }, 600);
  };

  return (
    <div
      id="terminal-container"
      className="bg-[#0c0e12] border border-[#3f4852] rounded-lg p-4 md:p-6 flex flex-col font-mono shadow-[inset_0_0_24px_rgba(0,0,0,0.7)]"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#3f4852]/40 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ffb4ab]/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#d1bcff]/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#98cbff]/80 inline-block" />
          <span className="font-mono text-[11px] text-[#88919d] ml-2 truncate">
            {phaseData.terminalScript}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[10px] text-emerald-400/80 font-mono">
            ● Persisted Session
          </span>
          <button
            id="terminal-quick-solve-btn"
            onClick={onOpenDefense}
            className="text-[10px] font-mono uppercase bg-[#00a3ff]/20 text-[#98cbff] hover:bg-[#00a3ff]/30 px-2 py-1 rounded border border-[#00a3ff]/30 transition-colors"
          >
            Review Staff Defense
          </button>
        </div>
      </div>

      {/* Terminal Body Content */}
      <div className="flex flex-col gap-4 text-[#98cbff]">
        {/* The Prompt Question Box */}
        <div className="flex flex-col gap-2">
          <p className="font-mono text-sm leading-relaxed text-[#bec7d4]">
            <span className="text-[#00e3fd] mr-2">root@gcp-eval:~#</span>
            {phaseData.terminalCommand.replace('root@gcp-eval:~# ', '')}
          </p>

          <div className="border-l-2 border-[#00a3ff] pl-4 py-2.5 bg-[#00a3ff]/5 rounded-r">
            <p className="font-sans text-[#e2e2e8] text-base md:text-lg leading-relaxed italic">
              {phaseData.question}
            </p>
          </div>
        </div>

        {/* Scrollable logs */}
        {logs.length > 2 && (
          <div className="mt-2 space-y-2 max-h-48 overflow-y-auto pr-2 text-xs">
            {logs.slice(2).map((log, idx) => (
              <div
                key={idx}
                className={`leading-relaxed whitespace-pre-wrap ${
                  log.type === 'command'
                    ? 'text-[#00e3fd] font-semibold'
                    : log.type === 'success'
                    ? 'text-emerald-400 bg-emerald-950/20 p-2 rounded border border-emerald-500/30'
                    : log.type === 'error'
                    ? 'text-[#ffb4ab]'
                    : 'text-[#bec7d4]'
                }`}
              >
                {log.text}
              </div>
            ))}
            {isEvaluating && (
              <div className="flex items-center gap-2 text-[#98cbff] animate-pulse">
                <span className="inline-block w-2 h-2 rounded-full bg-[#00a3ff]" />
                <span>Interrogation suite evaluating strategy parameters...</span>
              </div>
            )}
            <div ref={terminalEndRef} />
          </div>
        )}

        {/* Status prompt & interactive input */}
        <div className="mt-2 pt-2 border-t border-[#3f4852]/20">
          <div className="flex items-center gap-2 text-[#88919d] mb-2">
            <span className="font-mono text-[11px] animate-pulse">{phaseData.promptStatus}</span>
          </div>

          <form onSubmit={handleCommandSubmit} className="flex items-center gap-2">
            <span className="text-[#00e3fd] text-xs">&gt;</span>
            <input
              id="terminal-input-field"
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Type mitigation strategy, or commands: 'help', 'mitigate', 'status', 'spanner'..."
              className="flex-1 bg-transparent text-[#e2e2e8] text-xs font-mono focus:outline-none placeholder-[#88919d]/60 border-b border-transparent focus:border-[#00a3ff] py-1"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isEvaluating}
              className="px-3 py-1 bg-[#00a3ff] hover:bg-[#00a3ff]/80 text-[#00375a] text-xs font-bold font-mono rounded transition-colors disabled:opacity-40"
            >
              EXEC
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
