import React, { useState } from 'react';

interface DiagramViewProps {
  isChaosActive: boolean;
  onToggleChaos: () => void;
}

export const DiagramView: React.FC<DiagramViewProps> = ({
  isChaosActive,
  onToggleChaos
}) => {
  const [selectedNode, setSelectedNode] = useState<string | null>('spanner-us-central1');

  return (
    <div id="diagram-view" className="flex flex-col gap-6">
      {/* Controls Bar */}
      <div className="flex items-center justify-between bg-[#1a1c20] p-4 rounded-xl border border-[#3f4852] flex-wrap gap-4">
        <div>
          <h2 className="text-base font-bold text-[#e2e2e8]">GCP Multi-Region Architecture Topology</h2>
          <p className="text-xs text-[#bec7d4] font-mono">
            Shared VPC Host (gcp-net-host) + PCI CDE Service Project (gcp-pci-prod)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#111318] px-3 py-1.5 rounded-lg border border-[#3f4852]">
            <span className="text-xs font-mono text-[#bec7d4]">Simulate Region Outage:</span>
            <button
              id="chaos-failover-toggle"
              onClick={onToggleChaos}
              className={`px-3 py-1 text-xs font-mono font-bold rounded transition-all flex items-center gap-1.5 ${
                isChaosActive
                  ? 'bg-red-500 text-white shadow-lg animate-pulse'
                  : 'bg-[#333539] text-[#98cbff] hover:bg-[#3f4852]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              <span>{isChaosActive ? 'us-central1 OUTAGE ACTIVE' : 'Trigger Chaos Outage'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Diagram Canvas */}
      <div className="bg-[#0c0e12] border border-[#3f4852] rounded-xl p-6 relative overflow-hidden shadow-2xl">
        {/* Region Labels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
          {/* Region 1: us-central1 */}
          <div
            className={`border rounded-xl p-5 transition-all relative ${
              isChaosActive
                ? 'border-red-500/60 bg-red-950/20 opacity-80'
                : 'border-[#00a3ff]/40 bg-[#111318]/90'
            }`}
          >
            {isChaosActive && (
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 text-white text-[10px] font-mono font-bold rounded flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">cancel</span>
                <span>FAILED OVER</span>
              </div>
            )}

            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#3f4852]/40">
              <span className="material-symbols-outlined text-[#00e3fd]">location_on</span>
              <span className="font-mono text-xs font-bold text-[#e2e2e8]">
                Primary Region: us-central1 (Iowa)
              </span>
            </div>

            <div className="space-y-4">
              {/* Cloud Armor & ALB */}
              <div
                onClick={() => setSelectedNode('alb-central')}
                className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedNode === 'alb-central'
                    ? 'border-[#00e3fd] bg-[#00e3fd]/10 text-white'
                    : 'border-[#3f4852] bg-[#1e2024] text-[#bec7d4]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#98cbff]">Cloud Armor + Global External ALB</span>
                  <span className="text-[10px] text-[#00e3fd]">WAF / Anycast IP</span>
                </div>
                <div className="text-[11px] text-[#88919d] mt-1">
                  Routes ingress to GKE pods with geo-fenced WAF rules
                </div>
              </div>

              {/* GKE Node Pool */}
              <div
                onClick={() => setSelectedNode('gke-central')}
                className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedNode === 'gke-central'
                    ? 'border-[#00e3fd] bg-[#00e3fd]/10 text-white'
                    : 'border-[#3f4852] bg-[#1e2024] text-[#bec7d4]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#98cbff]">GKE Standard (pci-cluster-us-central1)</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[#98cbff]/10 text-[#98cbff] rounded">
                    CIS Hardened
                  </span>
                </div>
                <div className="text-[11px] text-[#88919d] mt-1">
                  Shielded Nodes • eBPF Datapath v2 • Workload Identity
                </div>
              </div>

              {/* Cloud Spanner Regional Primary */}
              <div
                onClick={() => setSelectedNode('spanner-us-central1')}
                className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedNode === 'spanner-us-central1'
                    ? 'border-[#d1bcff] bg-[#d1bcff]/10 text-white'
                    : 'border-[#3f4852] bg-[#1e2024] text-[#bec7d4]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#d1bcff]">Cloud Spanner (Primary Regional)</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      isChaosActive
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-[#d1bcff]/20 text-[#d1bcff]'
                    }`}
                  >
                    {isChaosActive ? 'UNREACHABLE' : 'Read/Write Leader'}
                  </span>
                </div>
                <div className="text-[11px] text-[#88919d] mt-1">
                  1000 PUs • CMEK Keyring (us-central1) • Change Stream CDC
                </div>
              </div>
            </div>
          </div>

          {/* Region 2: us-east4 Standby / Failover */}
          <div
            className={`border rounded-xl p-5 transition-all relative ${
              isChaosActive
                ? 'border-emerald-500/60 bg-emerald-950/20 ring-1 ring-emerald-500/30'
                : 'border-[#3f4852] bg-[#111318]/90'
            }`}
          >
            {isChaosActive && (
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-mono font-bold rounded flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">check_circle</span>
                <span>ACTIVE TRAFFIC TARGET</span>
              </div>
            )}

            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#3f4852]/40">
              <span className="material-symbols-outlined text-[#d1bcff]">location_on</span>
              <span className="font-mono text-xs font-bold text-[#e2e2e8]">
                Secondary Region: us-east4 (N. Virginia)
              </span>
            </div>

            <div className="space-y-4">
              {/* Cloud Armor & ALB Standby */}
              <div
                onClick={() => setSelectedNode('alb-east')}
                className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedNode === 'alb-east'
                    ? 'border-[#00e3fd] bg-[#00e3fd]/10 text-white'
                    : 'border-[#3f4852] bg-[#1e2024] text-[#bec7d4]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#98cbff]">Standby ALB Backend Ingress</span>
                  <span className="text-[10px] text-emerald-400">
                    {isChaosActive ? '100% Ingress' : 'Warm Standby'}
                  </span>
                </div>
                <div className="text-[11px] text-[#88919d] mt-1">
                  Private Service Connect to Host VPC
                </div>
              </div>

              {/* GKE Node Pool us-east4 */}
              <div
                onClick={() => setSelectedNode('gke-east')}
                className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedNode === 'gke-east'
                    ? 'border-[#00e3fd] bg-[#00e3fd]/10 text-white'
                    : 'border-[#3f4852] bg-[#1e2024] text-[#bec7d4]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#98cbff]">GKE Standard (pci-cluster-us-east4)</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-emerald-400/20 text-emerald-300 rounded">
                    {isChaosActive ? 'Autoscaled (Spot 80%)' : 'Minimal Footprint'}
                  </span>
                </div>
                <div className="text-[11px] text-[#88919d] mt-1">
                  Karpenter Autoscaler • 20% CUDs + 80% Spot Node Pools
                </div>
              </div>

              {/* Cloud Spanner Standby */}
              <div
                onClick={() => setSelectedNode('spanner-us-east4')}
                className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedNode === 'spanner-us-east4'
                    ? 'border-[#d1bcff] bg-[#d1bcff]/10 text-white'
                    : 'border-[#3f4852] bg-[#1e2024] text-[#bec7d4]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#d1bcff]">Cloud Spanner (Promoted Target)</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-emerald-400/20 text-emerald-300 rounded font-bold">
                    {isChaosActive ? 'PROMOTED LEADER' : 'Async Standby Replica'}
                  </span>
                </div>
                <div className="text-[11px] text-[#88919d] mt-1">
                  Dynamic PU scaling (400 PUs) • RPO: 4.2 mins • CMEK Keyring (us-east4)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Peering & Dataflow CDC Pipe Info */}
        <div className="mt-6 pt-4 border-t border-[#3f4852]/60 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-[#bec7d4] gap-4 bg-[#111318] p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00e3fd] text-sm">sync_alt</span>
            <span>CDC Pipeline: Spanner Change Streams -&gt; Pub/Sub -&gt; Dataflow Replay</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-[#98cbff]">Estimated RPO: {isChaosActive ? '4.2 min' : '0.4 min'}</span>
            <span className="text-emerald-400 font-bold">Budget SLA: -44.2% Cost Slashing</span>
          </div>
        </div>
      </div>
    </div>
  );
};
