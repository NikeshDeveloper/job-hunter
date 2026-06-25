import React, { useState } from 'react';
import { RefreshCw, UserCheck, PlusCircle, BookOpen, ChevronDown } from 'lucide-react';
import { AgentStatus, User } from '../types.js';

interface HeaderProps {
  status: AgentStatus;
  activeSources: Record<string, boolean>;
  users: User[];
  activeUser: User;
  onSwitchUser: (userId: string) => void;
  onTriggerScan: () => Promise<void>;
  onOpenOnboarding: () => void;
  onOpenGuidelines: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  status,
  activeSources,
  users,
  activeUser,
  onSwitchUser,
  onTriggerScan,
  onOpenOnboarding,
  onOpenGuidelines
}) => {
  const [scanning, setScanning] = useState(false);

  const handleScan = async () => {
    setScanning(true);
    try {
      await onTriggerScan();
    } finally {
      setScanning(false);
    }
  };

  const enabledSourcesList = Object.entries(activeSources || {})
    .filter(([_, v]) => v)
    .map(([k]) => k)
    .slice(0, 3)
    .join(', ');

  return (
    <header className="h-16 border-b border-[#262626] flex items-center justify-between px-6 bg-[#0A0A0B] shrink-0 select-none">
      <div className="flex items-center gap-4">
        {/* User Switcher Dropdown */}
        <div className="relative flex items-center gap-2 bg-[#161618] px-3 py-1.5 rounded-lg border border-[#2A2A30]">
          <UserCheck className="w-4 h-4 text-blue-400 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-mono font-bold text-gray-500 leading-none">Active Tenant</span>
            <select
              value={activeUser.id}
              onChange={(e) => onSwitchUser(e.target.value)}
              className="bg-transparent text-xs font-bold text-white pr-4 focus:outline-none cursor-pointer appearance-none"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id} className="bg-[#1C1C1E] text-white py-1">
                  {u.name} ({u.role.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
          <ChevronDown className="w-3 h-3 text-gray-400 absolute right-2 pointer-events-none" />
        </div>

        {/* Add User Button */}
        <button
          onClick={onOpenOnboarding}
          title="Register New User Workspace"
          className="p-1.5 bg-[#1C1C1E] hover:bg-[#262626] text-blue-400 rounded-lg border border-[#2A2A30] transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold"
        >
          <PlusCircle className="w-4 h-4" />
          <span className="hidden md:inline">New Profile</span>
        </button>

        <div className="h-5 w-px bg-[#262626] hidden lg:block"></div>

        {/* Agent Status */}
        <div className="hidden lg:flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-medium text-gray-400">
            Next scan in <span className="text-gray-200 font-mono font-bold">{status.nextScanAt}</span>
          </span>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-3">
        {/* Quick Guidelines */}
        <button
          onClick={onOpenGuidelines}
          className="px-3 py-1.5 bg-[#1C1C1E] hover:bg-[#262626] text-gray-300 text-xs font-bold rounded-lg border border-[#2A2A30] transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Guidelines</span>
        </button>

        {/* Manual Scan */}
        <button
          onClick={handleScan}
          disabled={scanning}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
          <span>{scanning ? 'SCANNING...' : 'SCAN SOURCES NOW'}</span>
        </button>
      </div>
    </header>
  );
};
