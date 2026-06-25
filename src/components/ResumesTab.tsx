import React, { useState } from 'react';
import { ResumeFile, OverrideRule } from '../types.js';
import { FileText, CheckCircle, Plus, Sparkles, Sliders, Trash2, ShieldCheck } from 'lucide-react';

interface ResumesTabProps {
  resumes: ResumeFile[];
  overrideRules: OverrideRule[];
  onToggleRule: (id: string) => void;
  onAddRule: (keywordTrigger: string, targetResumeName: string) => void;
  onDeleteRule: (id: string) => void;
}

export const ResumesTab: React.FC<ResumesTabProps> = ({
  resumes,
  overrideRules,
  onToggleRule,
  onAddRule,
  onDeleteRule
}) => {
  const [kwInput, setKwInput] = useState('');
  const [targetPdf, setTargetPdf] = useState(resumes[0]?.fileName || 'main.pdf');

  const handleCreateRule = () => {
    if (!kwInput.trim()) return;
    onAddRule(kwInput.trim(), targetPdf);
    setKwInput('');
  };

  return (
    <div className="flex-1 p-8 flex flex-col gap-8 overflow-y-auto min-h-0 select-text">
      {/* Header */}
      <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold uppercase tracking-tight text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-500" />
            <span>Multi-Resume Selection Pool</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            The AI engine inspects JD keywords and automatically chooses the most tailored PDF.
          </p>
        </div>

        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-2 shrink-0 transition-colors cursor-pointer self-start sm:self-auto shadow-lg shadow-blue-600/20">
          <Plus className="w-4 h-4" />
          <span>UPLOAD NEW RESUME PDF</span>
        </button>
      </div>

      {/* Resume Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resumes.map((res) => (
          <div key={res.id} className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col justify-between hover:border-blue-500/40 transition-all">
            <div>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-950/40 text-red-400 border border-red-800/50 rounded-lg font-mono font-bold text-xs">
                    PDF
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base font-mono">{res.fileName}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Path: {res.path}</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-950/40 text-green-400 border border-green-800 text-[10px] font-bold rounded flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> ACTIVE
                </span>
              </div>

              <div className="mt-5 bg-[#1C1C1E] p-3.5 rounded-lg border border-[#262626]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-3 h-3" /> Target Mapping Focus
                </span>
                <p className="text-xs text-gray-200 font-medium">{res.targetFocus}</p>
              </div>

              <div className="mt-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">
                  Key Competencies Highlighted
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {res.skills.map((s) => (
                    <span key={s} className="px-2 py-1 bg-[#0A0A0B] border border-[#262626] text-gray-300 font-mono text-xs rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#262626] flex items-center justify-between text-xs text-gray-400 font-mono">
              <span>Applications Sent: <strong className="text-white">{res.usageCount}</strong></span>
              <span>Last picked {res.lastUsed}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Keyword Override Rules Engine */}
      <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 space-y-6">
        <div className="border-b border-[#262626] pb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold uppercase tracking-tight text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Deterministic ATS Keyword Override Rules</span>
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Guarantees specific resume selection when high-priority technology strings appear in the JD.
            </p>
          </div>
          <span className="px-2.5 py-1 bg-cyan-950/60 border border-cyan-800 text-cyan-300 rounded text-xs font-mono font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Deterministic Priority
          </span>
        </div>

        {/* Add Rule Form */}
        <div className="bg-[#0A0A0B] p-4 rounded-xl border border-[#262626] flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-mono text-gray-400 block mb-1">If JD contains keyword:</label>
            <input
              type="text"
              placeholder="e.g. Kafka, Kubernetes, Spring Security..."
              value={kwInput}
              onChange={(e) => setKwInput(e.target.value)}
              className="w-full bg-[#161618] border border-[#2A2A30] px-3 py-2 rounded text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-mono text-gray-400 block mb-1">Select target resume:</label>
            <select
              value={targetPdf}
              onChange={(e) => setTargetPdf(e.target.value)}
              className="w-full bg-[#161618] border border-[#2A2A30] px-3 py-2 rounded text-xs text-white font-mono cursor-pointer focus:outline-none focus:border-cyan-500"
            >
              {resumes.map((r) => (
                <option key={r.id} value={r.fileName}>{r.fileName}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleCreateRule}
            className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs rounded-lg transition-colors cursor-pointer shrink-0"
          >
            Create Rule
          </button>
        </div>

        {/* Rule List Table */}
        <div className="space-y-2">
          {overrideRules.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6 font-mono">No deterministic override rules configured.</p>
          ) : (
            overrideRules.map((rule) => (
              <div key={rule.id} className="flex items-center justify-between p-3.5 bg-[#1A1A1C] border border-[#262626] rounded-lg hover:border-cyan-500/30 transition-colors text-xs font-mono">
                <div className="flex items-center gap-3 truncate">
                  <input
                    type="checkbox"
                    checked={rule.isEnabled}
                    onChange={() => onToggleRule(rule.id)}
                    className="accent-cyan-500 cursor-pointer w-4 h-4 shrink-0"
                  />
                  <span className="text-gray-400 shrink-0">Trigger:</span>
                  <span className="px-2 py-0.5 bg-blue-900/40 text-blue-300 font-bold rounded border border-blue-800/50">
                    "{rule.keywordTrigger}"
                  </span>
                  <span className="text-gray-500">➔</span>
                  <span className="text-green-400 font-bold">{rule.targetResumeName}</span>
                </div>

                <button
                  onClick={() => onDeleteRule(rule.id)}
                  title="Delete Rule"
                  className="p-1.5 text-gray-500 hover:text-red-400 transition-colors ml-4 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
