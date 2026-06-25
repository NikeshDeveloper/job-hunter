import React from 'react';
import { AppConfig } from '../types.js';
import { Mail, ShieldCheck, Layers, Bot, Send } from 'lucide-react';

interface IntegrationsTabProps {
  config: AppConfig;
  onUpdateConfig: (newCfg: Partial<AppConfig>) => void;
}

export const IntegrationsTab: React.FC<IntegrationsTabProps> = ({ config, onUpdateConfig }) => {
  const toggleSource = (src: string) => {
    const updated = {
      ...config.activeSources,
      [src]: !config.activeSources[src]
    };
    onUpdateConfig({ activeSources: updated });
  };

  return (
    <div className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto min-h-0">
      {/* Gmail OAuth Card */}
      <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-l-green-500">
        <div className="flex items-start gap-4">
          <div className="p-3.5 bg-green-950/40 text-green-400 border border-green-800 rounded-xl">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white uppercase tracking-tight">Gmail API (OAuth 2.0)</h2>
              <span className="px-2 py-0.5 bg-green-900/40 text-green-400 border border-green-800 text-[10px] font-bold rounded">
                CONNECTED
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Monitored Inbox & Outgoing Sender: <strong className="text-gray-200 font-mono">rahul.backend.dev@gmail.com</strong>
            </p>
            <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
              <span>Strict OAuth 2.0 Token Refresh Active. No plain-text SMTP passwords stored.</span>
            </p>
          </div>
        </div>

        <button 
          onClick={() => onUpdateConfig({ gmailConnected: !config.gmailConnected })}
          className="px-4 py-2 bg-[#262626] hover:bg-[#363636] text-gray-200 text-xs font-bold rounded border border-[#363636] transition-colors cursor-pointer shrink-0"
        >
          REAUTHORIZE OAUTH CLIENT
        </button>
      </div>

      {/* Telegram Alert Channel */}
      <div className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-l-blue-500">
        <div className="flex items-start gap-4">
          <div className="p-3.5 bg-blue-950/40 text-blue-400 border border-blue-800 rounded-xl">
            <Send className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white uppercase tracking-tight">Telegram Bot Alerts Channel</h2>
              <span className="px-2 py-0.5 bg-blue-900/40 text-blue-400 border border-blue-800 text-[10px] font-bold rounded">
                ACTIVE
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1 font-mono">
              Bot Token: {config.telegramBotToken || 'N/A'} • Chat ID: {config.telegramChatId || 'N/A'}
            </p>
            <p className="text-[11px] text-gray-500 mt-1">
              Sends approval buttons for high match jobs (&ge;{config.minScoreThreshold}%) & daily morning walk-in digests.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={config.notifyOnHighMatch} 
              onChange={(e) => onUpdateConfig({ notifyOnHighMatch: e.target.checked })}
              className="accent-blue-600 rounded" 
            />
            <span>Instant Approval Push</span>
          </label>
        </div>
      </div>

      {/* Toggleable Job Source Adapters */}
      <section className="bg-[#161618] border border-[#262626] rounded-xl p-6 flex flex-col gap-6">
        <div className="border-b border-[#262626] pb-4 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-500" />
              <span>Independent Job Source Adapters</span>
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Toggle sources to plug or unplug boards without touching core matching logic</p>
          </div>
          <span className="text-xs text-gray-500 font-mono">
            {Object.values(config.activeSources).filter(Boolean).length} / {Object.keys(config.activeSources).length} Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(config.activeSources).map(([sourceName, isEnabled]) => (
            <div 
              key={sourceName}
              onClick={() => toggleSource(sourceName)}
              className={`p-4 rounded-lg border transition-all cursor-pointer select-none flex items-center justify-between ${
                isEnabled 
                  ? 'bg-blue-600/10 border-blue-500/50 text-white shadow-md shadow-blue-500/5' 
                  : 'bg-[#0A0A0B] border-[#262626] text-gray-500 hover:border-[#363636]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${isEnabled ? 'bg-blue-500 shadow-sm shadow-blue-500' : 'bg-gray-700'}`}></div>
                <div>
                  <h4 className={`font-bold text-sm ${isEnabled ? 'text-white' : 'text-gray-400'}`}>{sourceName}</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">
                    {sourceName.includes('LinkedIn') ? 'Forwarded Alert Email NLP' : sourceName.includes('API') ? 'Structured JSON REST' : 'DOM/API Scraper'}
                  </p>
                </div>
              </div>

              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${
                isEnabled ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40' : 'bg-[#1C1C1E] text-gray-500'
              }`}>
                {isEnabled ? 'ENABLED' : 'DISABLED'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
