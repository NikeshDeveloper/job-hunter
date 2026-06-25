import React, { useState } from 'react';
import { Job } from '../types.js';
import { Search, Filter, ExternalLink, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface JobQueueTabProps {
  jobs: Job[];
  onReviewJob: (job: Job) => void;
  onQuickSend: (id: string) => void;
  onReject: (id: string) => void;
}

export const JobQueueTab: React.FC<JobQueueTabProps> = ({
  jobs,
  onReviewJob,
  onQuickSend,
  onReject
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSource = sourceFilter === 'all' || job.source === sourceFilter;
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;

    return matchesSearch && matchesSource && matchesStatus;
  });

  const sources = ['all', 'Naukri', 'Indeed', 'LinkedIn Alert', 'Wellfound', 'Instahyre', 'Adzuna'];
  const statuses = ['all', 'pending_approval', 'approved_sent', 'rejected'];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved_sent':
        return <span className="px-2 py-0.5 bg-green-950/50 text-green-400 border border-green-800 text-[10px] font-bold rounded flex items-center gap-1"><CheckCircle className="w-3 h-3"/> GMAIL SENT</span>;
      case 'rejected':
        return <span className="px-2 py-0.5 bg-red-950/50 text-red-400 border border-red-800 text-[10px] font-bold rounded flex items-center gap-1"><XCircle className="w-3 h-3"/> SKIPPED</span>;
      case 'pending_approval':
      default:
        return <span className="px-2 py-0.5 bg-amber-950/50 text-amber-400 border border-amber-800 text-[10px] font-bold rounded flex items-center gap-1"><AlertCircle className="w-3 h-3"/> APPROVAL GATE</span>;
    }
  };

  return (
    <div className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto min-h-0">
      {/* Search & Filter Header */}
      <div className="bg-[#161618] border border-[#262626] p-4 rounded-lg flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search company, Java role, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#0A0A0B] border border-[#262626] rounded-md text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#0A0A0B] border border-[#262626] rounded-md px-3 py-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-400">Source:</span>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="bg-transparent text-gray-200 focus:outline-none font-medium cursor-pointer"
            >
              {sources.map((s) => (
                <option key={s} value={s} className="bg-[#161618] text-gray-200">{s}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-[#0A0A0B] border border-[#262626] rounded-md px-3 py-1.5 text-xs">
            <span className="text-gray-400">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-gray-200 focus:outline-none font-medium cursor-pointer"
            >
              {statuses.map((s) => (
                <option key={s} value={s} className="bg-[#161618] text-gray-200 uppercase">{s.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Jobs Table List */}
      <div className="bg-[#161618] border border-[#262626] rounded-lg overflow-hidden divide-y divide-[#262626]">
        {filteredJobs.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No matching Java job records found. Try clearing filters or clicking Manual Scan.
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div key={job.id} className="p-5 hover:bg-[#1C1C1E] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 
                    onClick={() => onReviewJob(job)}
                    className="text-base font-bold text-white hover:text-blue-400 cursor-pointer transition-colors truncate"
                  >
                    {job.title}
                  </h3>
                  {job.isWalkIn && (
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[9px] font-bold rounded uppercase">
                      Walk-in
                    </span>
                  )}
                  {getStatusBadge(job.status)}
                </div>

                <p className="text-sm text-gray-400 mt-1">
                  {job.company} • {job.location} • <span className="text-gray-300 font-mono text-xs">{job.experience}</span> • {job.salary || 'Salary N/A'}
                </p>

                <p className="text-xs text-gray-400 line-clamp-2 mt-2 leading-relaxed">
                  {job.description}
                </p>

                <div className="mt-3 flex items-center gap-3 text-xs font-mono text-gray-500">
                  <span>Source: <strong className="text-gray-300">{job.source}</strong></span>
                  <span>•</span>
                  <span>Resume: <strong className="text-blue-400">{job.selectedResume}</strong></span>
                  <span>•</span>
                  <span>Recruiter: <strong className="text-gray-300">{job.recruiterEmail || 'Email N/A'}</strong></span>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-end justify-between md:justify-center gap-3 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-[#262626]">
                <div className="text-left md:text-right font-mono">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded border ${
                    job.matchScore >= 90 ? 'bg-green-900/40 text-green-400 border-green-800' : 'bg-blue-900/40 text-blue-400 border-blue-800'
                  }`}>
                    {job.matchScore}% SCORE
                  </span>
                  <span className="block text-[10px] text-gray-500 mt-1">Detected {job.detectedAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  {job.status === 'pending_approval' && (
                    <>
                      <button
                        onClick={() => onReject(job.id)}
                        className="px-2.5 py-1.5 bg-[#262626] hover:bg-red-950/30 text-gray-400 hover:text-red-400 text-xs font-bold rounded border border-[#363636] transition-colors cursor-pointer"
                      >
                        SKIP
                      </button>
                      <button
                        onClick={() => onQuickSend(job.id)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded transition-colors cursor-pointer"
                      >
                        SEND GMAIL
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => onReviewJob(job)}
                    className="px-3 py-1.5 bg-[#262626] hover:bg-[#363636] text-gray-200 text-xs font-bold rounded border border-[#363636] transition-colors cursor-pointer"
                  >
                    INSPECT
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
