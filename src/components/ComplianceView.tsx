import React, { useState } from 'react';
import { COMPLIANCE_DATA } from '../data/phasesData';
import { ComplianceControl } from '../types';

export const ComplianceView: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedControl, setSelectedControl] = useState<ComplianceControl | null>(null);

  const filteredData = COMPLIANCE_DATA.filter(item => {
    if (filter === 'all') return true;
    return item.framework === filter;
  });

  return (
    <div id="compliance-view" className="flex flex-col gap-6">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-[#1a1c20] p-4 rounded-xl border border-[#3f4852] gap-4">
        <div>
          <h2 className="text-base font-bold text-[#e2e2e8]">PCI-DSS 4.0 & Data Residency Compliance Audit</h2>
          <p className="text-xs text-[#bec7d4] font-mono">
            Automated CIS Benchmark & Cryptographic Key Governance Matrix
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#111318] p-1 rounded-lg border border-[#3f4852] text-xs font-mono">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded transition-colors ${
              filter === 'all'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold'
                : 'text-[#bec7d4] hover:text-white'
            }`}
          >
            All Frameworks
          </button>
          <button
            onClick={() => setFilter('PCI-DSS 4.0')}
            className={`px-3 py-1.5 rounded transition-colors ${
              filter === 'PCI-DSS 4.0'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold'
                : 'text-[#bec7d4] hover:text-white'
            }`}
          >
            PCI-DSS 4.0
          </button>
          <button
            onClick={() => setFilter('GDPR/Sovereignty')}
            className={`px-3 py-1.5 rounded transition-colors ${
              filter === 'GDPR/Sovereignty'
                ? 'bg-[#00a3ff] text-[#00375a] font-bold'
                : 'text-[#bec7d4] hover:text-white'
            }`}
          >
            Data Sovereignty
          </button>
        </div>
      </div>

      {/* Compliance Table */}
      <div className="bg-[#1a1c20] border border-[#3f4852] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#1e2024] border-b border-[#3f4852] text-[#88919d] uppercase">
              <tr>
                <th className="p-3.5">ID / Framework</th>
                <th className="p-3.5">Requirement</th>
                <th className="p-3.5">Component</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Audit Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3f4852]/40 text-[#bec7d4]">
              {filteredData.map(item => (
                <tr
                  key={item.id}
                  className="hover:bg-[#1e2024]/70 transition-colors cursor-pointer"
                  onClick={() => setSelectedControl(item)}
                >
                  <td className="p-3.5 font-bold text-[#98cbff]">
                    <div>{item.id}</div>
                    <div className="text-[10px] text-[#88919d]">{item.framework}</div>
                  </td>
                  <td className="p-3.5 max-w-xs font-sans text-xs text-[#e2e2e8]">{item.requirement}</td>
                  <td className="p-3.5 text-[#d1bcff]">{item.component}</td>
                  <td className="p-3.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status === 'Compliant'
                          ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-950/40 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button className="text-[11px] text-[#00a3ff] hover:underline">
                      Inspect Audit Trail →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Control Detail Modal */}
      {selectedControl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedControl(null)}
        >
          <div
            className="bg-[#1a1c20] border border-[#3f4852] rounded-xl w-full max-w-xl p-6 space-y-4 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-[#3f4852] pb-3">
              <div>
                <span className="text-[10px] font-mono text-[#00e3fd] uppercase font-bold">
                  {selectedControl.framework}
                </span>
                <h3 className="text-base font-bold text-[#e2e2e8]">{selectedControl.id}</h3>
              </div>
              <button
                onClick={() => setSelectedControl(null)}
                className="text-[#88919d] hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="text-[#88919d] font-mono uppercase text-[10px]">Requirement:</div>
                <p className="text-[#e2e2e8] mt-0.5">{selectedControl.requirement}</p>
              </div>

              <div>
                <div className="text-[#88919d] font-mono uppercase text-[10px]">Architectural Control:</div>
                <p className="text-[#bec7d4] mt-0.5">{selectedControl.details}</p>
              </div>

              <div>
                <div className="text-[#88919d] font-mono uppercase text-[10px]">Audit CLI Evidence Command:</div>
                <pre className="bg-[#0c0e12] p-3 rounded text-[11px] font-mono text-[#98cbff] border border-[#3f4852]/60 overflow-x-auto mt-1">
                  <code>{selectedControl.evidence}</code>
                </pre>
              </div>
            </div>

            <div className="pt-3 border-t border-[#3f4852] flex justify-end">
              <button
                onClick={() => setSelectedControl(null)}
                className="px-4 py-1.5 bg-[#00a3ff] text-[#00375a] text-xs font-bold rounded"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
