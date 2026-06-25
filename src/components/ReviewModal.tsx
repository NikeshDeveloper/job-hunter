import React from 'react';
import { X, Send, FileText, CheckCircle, ExternalLink, ShieldAlert } from 'lucide-react';
import { Job } from '../types.js';

interface ReviewModalProps {
  job: Job | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ job, onClose, onApprove, onReject }) => {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#161618] border border-[#262626] rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#262626] flex items-center justify-between bg-[#1A1A1C]">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-blue-900/40 text-blue-400 text-[10px] font-bold rounded border border-blue-800 font-mono">
                {job.matchScore}% PROFILE MATCH
              </span>
              <span className="text-xs text-gray-400 font-mono">ID: {job.id}</span>
            </div>
            <h2 className="text-base font-bold text-white mt-1.5">{job.title}</h2>
            <p className="text-xs text-gray-400">{job.company} • {job.location} • {job.salary || 'Salary N/A'}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-[#262626] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-gray-300">
          {/* AI Explanation Breakdown */}
          <div className="bg-[#1C1C1E] p-4 rounded-lg border border-[#262626]">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>AI Scoring Rationale</span>
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">{job.aiExplanation}</p>
            
            <div className="grid grid-cols-5 gap-2 mt-4 pt-3 border-t border-[#262626]">
              <div className="text-center">
                <span className="text-[10px] text-gray-500 block">Skills</span>
                <span className="font-mono text-xs font-bold text-green-400">{job.aiScoreBreakdown.skillsMatch}%</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-gray-500 block">Exp (4y)</span>
                <span className="font-mono text-xs font-bold text-green-400">{job.aiScoreBreakdown.experienceMatch}%</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-gray-500 block">Location</span>
                <span className="font-mono text-xs font-bold text-green-400">{job.aiScoreBreakdown.locationMatch}%</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-gray-500 block">Stack</span>
                <span className="font-mono text-xs font-bold text-green-400">{job.aiScoreBreakdown.techMatch}%</span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-gray-500 block">Salary</span>
                <span className="font-mono text-xs font-bold text-blue-400">{job.aiScoreBreakdown.salaryMatch}%</span>
              </div>
            </div>
          </div>

          {/* Recruiter & Resume Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1A1A1C] p-3.5 rounded border border-[#262626]">
              <span className="text-[10px] uppercase font-bold text-gray-500 block">Recipient Contact</span>
              <p className="text-xs font-medium text-white mt-1 truncate">
                {job.recruiterName || 'HR Team'} ({job.recruiterEmail || 'hr@company.com'})
              </p>
            </div>
            <div className="bg-[#1A1A1C] p-3.5 rounded border border-[#262626] flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Attachment Selected</span>
                <p className="text-xs font-mono font-medium text-blue-400 mt-1">{job.selectedResume}</p>
              </div>
              <FileText className="w-4 h-4 text-gray-500" />
            </div>
          </div>

          {/* Draft Email Content */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Gmail OAuth Draft</span>
              <a 
                href={job.url} 
                target="_blank" 
                rel="noreferrer" 
                className="text-[11px] text-blue-400 hover:underline flex items-center gap-1"
              >
                <span>Original Posting</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <div className="bg-[#0A0A0B] p-4 rounded-lg border border-[#262626] font-mono text-xs space-y-3">
              <div className="border-b border-[#262626] pb-2">
                <span className="text-gray-500">Subject: </span>
                <span className="text-gray-200">{job.draftSubject}</span>
              </div>
              <div className="whitespace-pre-wrap text-gray-300 leading-relaxed max-h-60 overflow-y-auto pr-2">
                {job.draftBody}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#262626] bg-[#121214] flex items-center justify-between">
          <button
            onClick={() => {
              onReject(job.id);
              onClose();
            }}
            className="px-4 py-2 bg-[#262626] text-gray-400 hover:text-red-400 hover:bg-red-950/30 text-xs font-bold rounded border border-[#363636] transition-colors cursor-pointer"
          >
            SKIP / REJECT
          </button>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-transparent text-gray-400 hover:text-white text-xs font-bold rounded transition-colors cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={() => {
                onApprove(job.id);
                onClose();
              }}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>APPROVE & SEND GMAIL</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
