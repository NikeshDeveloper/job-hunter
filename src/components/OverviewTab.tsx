import React from 'react';
import { Job, AgentStatus } from '../types.js';
import { ExternalLink, Check } from 'lucide-react';

interface OverviewTabProps {
  status: AgentStatus;
  jobs: Job[];
  onReviewJob: (job: Job) => void;
  onQuickSend: (id: string) => void;
  onSendWalkInAlert: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  status,
  jobs,
  onReviewJob,
  onQuickSend,
  onSendWalkInAlert
}) => {
  const pendingJobs = jobs.filter(j => j.status === 'pending_approval');
  const walkinJobs = jobs.filter(j => j.isWalkIn);

  return (
    <div className="flex-1 p-8 grid grid-cols-12 gap-6 overflow-y-auto min-h-0">
      {/* Left Column: Metrics and Approval Queue */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#161618] border border-[#262626] p-4 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Jobs Found</p>
            <p className="text-2xl font-bold mt-1">{status.jobsDiscoveredToday}</p>
          </div>
          <div className="bg-[#161618] border border-[#262626] p-4 rounded-lg">
            <p className="text-xs text-blue-500 uppercase tracking-widest font-semibold">High Match</p>
            <p className="text-2xl font-bold mt-1">{status.highMatchesToday}</p>
          </div>
          <div className="bg-[#161618] border border-[#262626] p-4 rounded-lg border-l-4 border-l-green-600">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Applications</p>
            <p className="text-2xl font-bold mt-1">{status.applicationsSentToday}</p>
          </div>
          <div className="bg-[#161618] border border-[#262626] p-4 rounded-lg border-l-4 border-l-amber-500">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Pending</p>
            <p className="text-2xl font-bold mt-1 text-amber-500">
              {String(status.pendingApprovalsCount).padStart(2, '0')}
            </p>
          </div>
        </div>

        {/* Approval Queue */}
        <section className="flex-1 bg-[#161618] border border-[#262626] rounded-lg flex flex-col overflow-hidden min-h-[400px]">
          <div className="p-4 border-b border-[#262626] flex justify-between items-center bg-[#1A1A1C]">
            <h2 className="text-sm font-bold uppercase tracking-widest text-white">Pending Approvals Queue</h2>
            <span className="text-[10px] font-mono text-gray-500">GPT-4o Scoring Engine v2.1</span>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-[#262626]">
            {pendingJobs.length === 0 ? (
              <div className="p-12 text-center text-gray-500 text-sm flex flex-col items-center justify-center h-full">
                <Check className="w-8 h-8 text-green-500 mb-2" />
                <p className="font-semibold text-gray-300">All pending applications reviewed!</p>
                <p className="text-xs mt-1">Autonomous worker will scan job adapters again shortly.</p>
              </div>
            ) : (
              pendingJobs.map((job) => (
                <div key={job.id} className="p-4 hover:bg-[#1C1C1E] transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="pr-4">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-blue-400 hover:underline cursor-pointer" onClick={() => onReviewJob(job)}>
                          {job.title}
                        </h3>
                        {job.isWalkIn && (
                          <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[9px] font-bold rounded uppercase tracking-wider">
                            WALK-IN DRIVE
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 mt-0.5">
                        {job.company} • {job.location} • {job.experience}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`px-2 py-1 text-[10px] font-bold rounded border font-mono ${
                        job.matchScore >= 90 
                          ? 'bg-green-900/40 text-green-400 border-green-800'
                          : 'bg-blue-900/40 text-blue-400 border-blue-800'
                      }`}>
                        {job.matchScore}% MATCH
                      </span>
                      <p className="text-[10px] text-gray-500 mt-1">Detected {job.detectedAt}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="px-2 py-0.5 bg-[#262626] text-gray-400 text-[10px] rounded font-mono">
                      Spring Boot
                    </span>
                    <span className="px-2 py-0.5 bg-[#262626] text-gray-400 text-[10px] rounded font-mono">
                      Microservices
                    </span>
                    <span className="px-2 py-0.5 bg-[#262626] text-gray-400 text-[10px] rounded font-mono">
                      Kafka
                    </span>
                    <span className="px-2 py-0.5 bg-[#222224] text-gray-500 text-[10px] rounded font-mono">
                      Source: {job.source}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-2">
                    <p className="text-xs text-gray-500 italic truncate max-w-xs sm:max-w-md">
                      Selected Resume:{' '}
                      <span className="text-gray-300 underline font-mono text-[11px]">{job.selectedResume}</span>
                    </p>
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => onReviewJob(job)}
                        className="px-3 py-1 bg-[#262626] text-xs font-bold rounded border border-[#363636] hover:bg-[#363636] text-gray-300 transition-colors cursor-pointer"
                      >
                        REVIEW
                      </button>
                      <button
                        onClick={() => onQuickSend(job.id)}
                        className="px-3 py-1 bg-blue-600 text-xs font-bold rounded hover:bg-blue-700 text-white transition-colors cursor-pointer"
                      >
                        SEND NOW
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Right Column: Walk-in Calendar & Quick Summary */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        {/* Walk-in Calendar Widget */}
        <section className="bg-[#161618] border border-[#262626] rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[#262626] bg-[#1A1A1C] flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-amber-500">Walk-in Drive Calendar</h2>
              <p className="text-[10px] text-gray-500">Current Month</p>
            </div>
            <button
              onClick={onSendWalkInAlert}
              className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-1 rounded hover:bg-amber-500/30 transition-colors font-bold cursor-pointer"
            >
              SEND TELEGRAM SUMMARY
            </button>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-gray-500 mb-2 font-bold">
              <div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div><div>S</div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center select-none font-mono">
              <div className="p-1 text-xs text-gray-700">11</div>
              <div className="p-1 text-xs text-gray-700">12</div>
              <div className="p-1 text-xs text-gray-200 border border-[#262626] rounded relative">
                13
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </div>
              <div className="p-1 text-xs text-gray-200 font-bold bg-amber-500/20 text-amber-500 border border-amber-500/50 rounded">
                14
              </div>
              <div className="p-1 text-xs text-gray-200">15</div>
              <div className="p-1 text-xs text-gray-200">16</div>
              <div className="p-1 text-xs text-gray-200 relative">
                17
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </div>
              <div className="p-1 text-xs text-gray-200">18</div>
              <div className="p-1 text-xs text-gray-200">19</div>
              <div className="p-1 text-xs text-gray-200">20</div>
              <div className="p-1 text-xs text-gray-200 border border-green-500/30 bg-green-500/5 text-green-500 rounded">
                21
              </div>
              <div className="p-1 text-xs text-gray-200">22</div>
              <div className="p-1 text-xs text-gray-200">23</div>
              <div className="p-1 text-xs text-gray-200">24</div>
            </div>

            <div className="mt-6 space-y-3">
              {walkinJobs.slice(0, 3).map((wj) => (
                <div 
                  key={wj.id} 
                  onClick={() => onReviewJob(wj)}
                  className="p-2.5 bg-[#1A1A1C] border-l-2 border-amber-500 rounded-r hover:bg-[#222224] transition-colors cursor-pointer"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-bold text-amber-500 uppercase font-mono">
                      {wj.walkInDetails?.date === new Date().toISOString().split('T')[0] ? 'Today' : wj.walkInDetails?.date} • {wj.walkInDetails?.time}
                    </p>
                    <span className="text-[9px] text-gray-400 font-mono">{wj.matchScore}%</span>
                  </div>
                  <p className="text-xs font-bold text-white mt-1 truncate">{wj.company} Walk-in Drive</p>
                  <p className="text-[10px] text-gray-400 truncate mt-0.5">{wj.walkInDetails?.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skill Analysis Radar / Accuracy Engine Widget */}
        <section className="flex-1 bg-[#161618] border border-[#262626] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              Matching Engine Accuracy
            </h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[10px] text-gray-400 mb-1 font-mono">
                  <span>Spring Boot Expert</span>
                  <span className="text-blue-400">98%</span>
                </div>
                <div className="w-full h-1.5 bg-[#262626] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: '98%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-gray-400 mb-1 font-mono">
                  <span>Distributed Messaging</span>
                  <span className="text-blue-400">85%</span>
                </div>
                <div className="w-full h-1.5 bg-[#262626] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-gray-400 mb-1 font-mono">
                  <span>System Architecture</span>
                  <span className="text-blue-400">72%</span>
                </div>
                <div className="w-full h-1.5 bg-[#262626] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: '72%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#262626] flex items-center justify-between font-mono">
            <div>
              <p className="text-[10px] text-gray-500">Email Success Rate</p>
              <p className="text-lg font-bold text-white">96.8% <span className="text-xs font-normal text-green-500">+2.4%</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-500">Avg. Profile Match</p>
              <p className="text-lg font-bold text-blue-400">88.4%</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
