import React, { useState } from 'react';
import { ReportSummary } from '../types.js';
import { BarChart3, TrendingUp, CheckCircle, Mail, Briefcase, Award, PieChart as PieChartIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ReportsTabProps {
  summary: ReportSummary;
}

export const ReportsTab: React.FC<ReportsTabProps> = ({ summary }) => {
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];

  const chartData = [
    { name: 'Mon', jobs: 42, sent: 8 },
    { name: 'Tue', jobs: 58, sent: 12 },
    { name: 'Wed', jobs: 64, sent: 15 },
    { name: 'Thu', jobs: 48, sent: 10 },
    { name: 'Fri', jobs: 72, sent: 18 },
    { name: 'Sat', jobs: 30, sent: 5 },
    { name: 'Sun', jobs: 25, sent: 4 }
  ];

  return (
    <div className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto min-h-0 select-text">
      {/* Header */}
      <div className="bg-[#161618] border border-[#262626] p-6 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold uppercase tracking-tight text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            <span>Autonomous Intelligence Analytics & Reports</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Aggregate telemetry on AI job discovery, Gmail deliverability, and ATS keyword match performance.
          </p>
        </div>

        <div className="flex items-center bg-[#0A0A0B] p-1 rounded-lg border border-[#262626] text-xs font-bold font-mono">
          <button
            onClick={() => setTimeframe('daily')}
            className={`px-3 py-1 rounded transition-colors cursor-pointer ${timeframe === 'daily' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            DAILY
          </button>
          <button
            onClick={() => setTimeframe('weekly')}
            className={`px-3 py-1 rounded transition-colors cursor-pointer ${timeframe === 'weekly' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            WEEKLY
          </button>
          <button
            onClick={() => setTimeframe('monthly')}
            className={`px-3 py-1 rounded transition-colors cursor-pointer ${timeframe === 'monthly' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            MONTHLY
          </button>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#161618] border border-[#262626] p-5 rounded-xl">
          <div className="flex justify-between items-center text-gray-500 text-xs font-mono uppercase font-bold">
            <span>Total Discovered</span>
            <Briefcase className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-white mt-2">{summary.totalJobsFound}</p>
          <p className="text-[10px] text-green-400 font-mono mt-1">+148 this week</p>
        </div>

        <div className="bg-[#161618] border border-[#262626] p-5 rounded-xl">
          <div className="flex justify-between items-center text-gray-500 text-xs font-mono uppercase font-bold">
            <span>Approval Rate</span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-white mt-2">{summary.approvalRate}%</p>
          <p className="text-[10px] text-gray-400 font-mono mt-1">{summary.totalApplicationsSent} applications sent</p>
        </div>

        <div className="bg-[#161618] border border-[#262626] p-5 rounded-xl">
          <div className="flex justify-between items-center text-gray-500 text-xs font-mono uppercase font-bold">
            <span>Gmail Deliverability</span>
            <Mail className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-3xl font-bold text-white mt-2">{summary.emailDeliverySuccessRate}%</p>
          <p className="text-[10px] text-green-400 font-mono mt-1">0 bounces recorded</p>
        </div>

        <div className="bg-[#161618] border border-[#262626] p-5 rounded-xl">
          <div className="flex justify-between items-center text-gray-500 text-xs font-mono uppercase font-bold">
            <span>Avg Match Score</span>
            <TrendingUp className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-bold text-blue-400 mt-2">{summary.avgMatchScore}%</p>
          <p className="text-[10px] text-gray-400 font-mono mt-1">Min threshold: 80%</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Activity Bar Chart */}
        <div className="lg:col-span-8 bg-[#161618] border border-[#262626] p-6 rounded-xl flex flex-col min-h-[340px]">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-500" /> Discovered vs Sent Applications ({timeframe.toUpperCase()})
          </h3>
          <div className="flex-1 w-full min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#525252" fontSize={11} />
                <YAxis stroke="#525252" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1C1C1E', borderColor: '#262626', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="jobs" fill="#1E3A8A" name="Jobs Found" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sent" fill="#3B82F6" name="Applications Sent" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resume Share Pie Chart */}
        <div className="lg:col-span-4 bg-[#161618] border border-[#262626] p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-green-500" /> Resume Selection Share
            </h3>
            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={summary.resumePerformance}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="selectionShare"
                  >
                    {summary.resumePerformance.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1C1C1E', borderColor: '#262626', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-[#262626] text-xs font-mono">
            {summary.resumePerformance.map((res, idx) => (
              <div key={res.fileName} className="flex justify-between items-center text-gray-300">
                <span className="flex items-center gap-2 truncate max-w-[160px]">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                  {res.fileName}
                </span>
                <span className="text-gray-400">{res.selectionShare}% ({res.avgScore}% avg)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Companies Applied & Walk-ins */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#161618] border border-[#262626] p-6 rounded-xl">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" /> Top Companies Applied To
          </h3>
          <div className="space-y-3">
            {summary.topCompaniesApplied.map((comp, idx) => (
              <div key={comp.name} className="flex justify-between items-center p-3 bg-[#1A1A1C] rounded border border-[#262626]">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded bg-[#262626] font-mono font-bold text-xs flex items-center justify-center text-gray-400">
                    #{idx + 1}
                  </span>
                  <span className="font-bold text-white text-sm">{comp.name}</span>
                </div>
                <span className="px-2.5 py-1 bg-blue-950/60 border border-blue-800 text-blue-400 rounded text-xs font-mono font-bold">
                  {comp.count} Applications Sent
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#161618] border border-[#262626] p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-4">
              Mega Walk-in Drive Telemetry
            </h3>
            <div className="bg-[#1A1A1C] p-5 rounded-xl border border-[#262626] flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Walk-in Drives Attended</p>
                <p className="text-3xl font-bold text-amber-500 mt-1 font-mono">{summary.walkInsAttended}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Spot Offers / Next Rounds</p>
                <p className="text-2xl font-bold text-green-400 mt-1 font-mono">2</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-4 leading-relaxed">
              Autonomous NLP crawler successfully identifies date, time, venue, and contact person from unstructured job postings.
            </p>
          </div>

          <div className="mt-6 p-3 bg-blue-950/30 border border-blue-800/40 rounded-lg text-xs text-blue-300 font-mono text-center">
            ✔ Next AI knowledgebase sync scheduled in 1h 45m
          </div>
        </div>
      </div>
    </div>
  );
};
