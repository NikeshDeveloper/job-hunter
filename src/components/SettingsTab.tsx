import React, { useState } from 'react';
import { AppConfig, DeveloperProfile } from '../types.js';
import { Sliders, Cpu, Sparkles, MapPin, Tag, Plus, X } from 'lucide-react';

interface SettingsTabProps {
  config: AppConfig;
  profile: DeveloperProfile;
  onUpdateConfig: (newCfg: Partial<AppConfig>) => void;
  onUpdateProfile: (newProf: Partial<DeveloperProfile>) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  config,
  profile,
  onUpdateConfig,
  onUpdateProfile
}) => {
  const [newKeyword, setNewKeyword] = useState('');
  const [newExclude, setNewExclude] = useState('');

  const addKeyword = () => {
    if (!newKeyword.trim() || config.searchKeywords.includes(newKeyword.trim())) return;
    onUpdateConfig({ searchKeywords: [...config.searchKeywords, newKeyword.trim()] });
    setNewKeyword('');
  };

  const removeKeyword = (kw: string) => {
    onUpdateConfig({ searchKeywords: config.searchKeywords.filter(k => k !== kw) });
  };

  const addExclude = () => {
    if (!newExclude.trim() || config.excludedKeywords.includes(newExclude.trim())) return;
    onUpdateConfig({ excludedKeywords: [...config.excludedKeywords, newExclude.trim()] });
    setNewExclude('');
  };

  const removeExclude = (ex: string) => {
    onUpdateConfig({ excludedKeywords: config.excludedKeywords.filter(e => e !== ex) });
  };

  return (
    <div className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto min-h-0">
      {/* Scoring Engine & Thresholds */}
      <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 space-y-6">
        <div className="border-b border-[#262626] pb-4 flex items-center justify-between">
          <h2 className="text-base font-bold uppercase tracking-tight text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-blue-500" />
            <span>AI Matching Engine & Threshold Gate</span>
          </h2>
          <span className="text-xs font-mono text-gray-500">Auto-Rejection Rule</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <label className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              <span>Minimum Match Acceptance Score</span>
              <span className="text-blue-400 font-mono text-base">{config.minScoreThreshold}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="95"
              step="5"
              value={config.minScoreThreshold}
              onChange={(e) => onUpdateConfig({ minScoreThreshold: Number(e.target.value) })}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
              Openings scored below this percentage by Gemini / GPT-4o are immediately marked as rejected and excluded from human approval notifications.
            </p>
          </div>

          <div className="bg-[#1C1C1E] p-4 rounded-lg border border-[#262626] flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-white block uppercase tracking-wider">LLM Engine Provider</span>
              <p className="text-[11px] text-gray-400 mt-1">Responsible for JD parsing & cover letter drafting</p>
            </div>
            <div className="flex bg-[#0A0A0B] p-1 rounded-lg border border-[#262626]">
              <button
                onClick={() => onUpdateConfig({ aiProvider: 'gemini-2.5-flash' })}
                className={`px-3 py-1 text-xs font-bold rounded transition-all cursor-pointer font-mono ${
                  config.aiProvider === 'gemini-2.5-flash' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Gemini 2.5
              </button>
              <button
                onClick={() => onUpdateConfig({ aiProvider: 'gpt-4o' })}
                className={`px-3 py-1 text-xs font-bold rounded transition-all cursor-pointer font-mono ${
                  config.aiProvider === 'gpt-4o' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                GPT-4o
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Target Keywords & Exclusions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Included */}
        <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-400 flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-green-500" />
              <span>Mandatory Search Signals</span>
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {config.searchKeywords.map((kw) => (
                <span key={kw} className="px-2.5 py-1 bg-green-950/40 text-green-300 border border-green-800/60 rounded text-xs font-mono flex items-center gap-1.5">
                  <span>{kw}</span>
                  <button onClick={() => removeKeyword(kw)} className="hover:text-white"><X className="w-3 h-3"/></button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-4 pt-3 border-t border-[#262626]">
            <input
              type="text"
              placeholder="Add keyword (e.g., Redis, Hibernate)..."
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
              className="flex-1 bg-[#0A0A0B] border border-[#262626] px-3 py-1.5 text-xs text-gray-200 rounded focus:outline-none focus:border-green-500"
            />
            <button onClick={addKeyword} className="px-3 py-1.5 bg-green-700 hover:bg-green-600 text-white rounded text-xs font-bold cursor-pointer">
              ADD
            </button>
          </div>
        </div>

        {/* Excluded */}
        <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-red-400 flex items-center gap-2 mb-3">
              <X className="w-4 h-4 text-red-500" />
              <span>Hard Exclusions (Negative Filters)</span>
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {config.excludedKeywords.map((ex) => (
                <span key={ex} className="px-2.5 py-1 bg-red-950/40 text-red-300 border border-red-800/60 rounded text-xs font-mono flex items-center gap-1.5">
                  <span>{ex}</span>
                  <button onClick={() => removeExclude(ex)} className="hover:text-white"><X className="w-3 h-3"/></button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-4 pt-3 border-t border-[#262626]">
            <input
              type="text"
              placeholder="Add exclusion (e.g., Lead Engineer, PHP)..."
              value={newExclude}
              onChange={(e) => setNewExclude(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addExclude()}
              className="flex-1 bg-[#0A0A0B] border border-[#262626] px-3 py-1.5 text-xs text-gray-200 rounded focus:outline-none focus:border-red-500"
            />
            <button onClick={addExclude} className="px-3 py-1.5 bg-red-700 hover:bg-red-600 text-white rounded text-xs font-bold cursor-pointer">
              ADD
            </button>
          </div>
        </div>
      </div>

      {/* Developer Profile Parameters */}
      <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span>Developer Target Locations & Notice Period</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#0A0A0B] p-3 rounded border border-[#262626]">
            <span className="text-gray-500 block mb-1">Preferred Hubs</span>
            <span className="text-white">{profile.preferredLocations.join(', ')}</span>
          </div>
          <div className="bg-[#0A0A0B] p-3 rounded border border-[#262626]">
            <span className="text-gray-500 block mb-1">Notice Period</span>
            <span className="text-blue-400 font-bold">{profile.noticePeriodDays} Days (Negotiable)</span>
          </div>
          <div className="bg-[#0A0A0B] p-3 rounded border border-[#262626]">
            <span className="text-gray-500 block mb-1">Portfolio Verified</span>
            <a href={profile.portfolioUrl} target="_blank" rel="noreferrer" className="text-blue-400 underline truncate block">{profile.portfolioUrl}</a>
          </div>
        </div>
      </div>
    </div>
  );
};
