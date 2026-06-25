import React from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Calendar, 
  Send,
  BarChart3,
  FileText, 
  Layers, 
  Cpu, 
  Bot 
} from 'lucide-react';
import { DeveloperProfile } from '../types.js';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: DeveloperProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, profile }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, category: 'Dashboard' },
    { id: 'queue', label: 'Job Queue', icon: Briefcase, category: 'Dashboard' },
    { id: 'applications', label: 'Applications', icon: Send, category: 'Dashboard' },
    { id: 'walkins', label: 'Walk-in Drive', icon: Calendar, category: 'Dashboard' },
    { id: 'reports', label: 'AI Reports', icon: BarChart3, category: 'Dashboard' },
    { id: 'resumes', label: 'Resumes & Rules', icon: FileText, category: 'Config' },
    { id: 'integrations', label: 'Integrations', icon: Layers, category: 'Config' },
    { id: 'settings', label: 'LLM Settings', icon: Cpu, category: 'Config' },
  ];

  return (
    <aside className="w-64 border-r border-[#262626] bg-[#0E0E10] flex flex-col shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#262626]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-600/20">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-semibold tracking-tight uppercase text-white">Hunter Agent</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Dashboard
        </div>
        {navItems.filter(i => i.category === 'Dashboard').map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-all text-left ${
                isActive 
                  ? 'bg-blue-600/15 text-blue-400 font-medium border border-blue-600/30' 
                  : 'text-gray-400 hover:bg-[#1A1A1C] hover:text-gray-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="px-3 py-2 mt-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Config
        </div>
        {navItems.filter(i => i.category === 'Config').map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-all text-left ${
                isActive 
                  ? 'bg-blue-600/15 text-blue-400 font-medium border border-blue-600/30' 
                  : 'text-gray-400 hover:bg-[#1A1A1C] hover:text-gray-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Profile Footer */}
      <div className="p-4 border-t border-[#262626] bg-[#121214]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center font-bold text-xs text-blue-400">
            {profile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-gray-200 truncate">{profile.name}</p>
            <p className="text-xs text-gray-500 truncate">{profile.title} ({profile.totalExperienceYears}y exp)</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
