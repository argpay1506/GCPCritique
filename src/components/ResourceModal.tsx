import React from 'react';
import { AnalysisCardItem } from '../types';

interface ResourceModalProps {
  card: AnalysisCardItem | null;
  onClose: () => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({ card, onClose }) => {
  if (!card) return null;

  return (
    <div
      id="resource-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-[#1a1c20] border border-[#3f4852] rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#3f4852] flex items-center justify-between bg-[#1e2024]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00a3ff]/10 border border-[#00a3ff]/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#98cbff] text-2xl">
                {card.icon}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-[#e2e2e8]">{card.title}</h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#98cbff]/10 text-[#98cbff] border border-[#98cbff]/20">
                  {card.tag}
                </span>
              </div>
              <p className="text-xs font-mono text-[#88919d]">{card.resourceLabel}</p>
            </div>
          </div>
          <button
            id="close-resource-modal-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#88919d] hover:text-[#e2e2e8] hover:bg-[#333539] transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* GCP Product Title */}
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#00e3fd] mb-1">
              GCP Service Architecture
            </div>
            <div className="text-base font-semibold text-[#e2e2e8]">{card.details.gcpProduct}</div>
            <p className="mt-1 text-[#bec7d4] text-xs leading-relaxed">
              {card.details.architecturalImpact}
            </p>
          </div>

          {/* Tradeoffs */}
          <div className="bg-[#111318] p-4 rounded-lg border border-[#3f4852]/60">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#d1bcff] mb-2">
              Staff Architect Tradeoff Analysis
            </div>
            <ul className="space-y-2 text-xs text-[#bec7d4]">
              {card.details.tradeoffs.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#00e3fd] font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Patterns */}
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#98cbff] mb-2">
              Hardened Best-Practice Patterns
            </div>
            <div className="space-y-2">
              {card.details.recommendedPatterns.map((pat, i) => (
                <div
                  key={i}
                  className="p-3 bg-[#1e2024] rounded border border-[#3f4852]/50 text-xs text-[#e2e2e8] flex items-start gap-2"
                >
                  <span className="material-symbols-outlined text-[#00e3fd] text-sm mt-0.5">
                    verified
                  </span>
                  <span>{pat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Config Code Block if available */}
          {card.details.sampleConfig && (
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#88919d] mb-1">
                Reference Infrastructure as Code (IaC)
              </div>
              <pre className="bg-[#0c0e12] p-3 rounded-lg text-xs font-mono text-[#98cbff] border border-[#3f4852]/60 overflow-x-auto">
                <code>{card.details.sampleConfig}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#3f4852] bg-[#1e2024] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#00a3ff] hover:bg-[#00a3ff]/80 text-[#00375a] text-xs font-bold rounded transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
