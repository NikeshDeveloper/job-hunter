import React, { useState } from 'react';
import { Application } from '../types.js';
import { Send, CheckCircle2, Eye, MessageSquare, Calendar, Award, XCircle, Search, Filter } from 'lucide-react';

interface ApplicationsTabProps {
  applications: Application[];
  onUpdateStatus: (id: string, newStatus: Application['status']) => void;
}

export const ApplicationsTab: React.FC<ApplicationsTabProps> = ({ applications, onUpdateStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = applications.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(searchTerm.toLowerCase()) || app.roleTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Application['status']) => {
    switch (status) {
      case 'delivered':
        return <span className="px-2 py-0.5 bg-blue-950/50 text-blue-400 border border-blue-800 text-[10px] font-bold rounded flex items-center gap-1"><Send className="w-3 h-3"/> DELIVERED</span>;
      case 'opened':
        return <span className="px-2 py-0.5 bg-cyan-950/50 text-cyan-400 border border-cyan-800 text-[10px] font-bold rounded flex items-center gap-1"><Eye className="w-3 h-3"/> OPENED BY HR</span>;
      case 'replied':
        return <span className="px-2 py-0.5 bg-amber-950/50 text-amber-400 border border-amber-800 text-[10px] font-bold rounded flex items-center gap-1"><MessageSquare className="w-3 h-3"/> REPLIED</span>;
      case 'interview_scheduled':
        return <span className="px-2 py-0.5 bg-purple-950/50 text-purple-400 border border-purple-800 text-[10px] font-bold rounded flex items-center gap-1"><Calendar className="w-3 h-3"/> INTERVIEW SCHEDULED</span>;
      case 'offer_received':
        return <span className="px-2 py-0.5 bg-green-950/50 text-green-400 border border-green-800 text-[10px] font-bold rounded flex items-center gap-1"><Award className="w-3 h-3"/> OFFER RECEIVED</span>;
      case 'rejected':
      default:
        return <span className="px-2 py-0.5 bg-red-950/50 text-red-400 border border-red-800 text-[10px] font-bold rounded flex items-center gap-1"><XCircle className="w-3 h-3"/> REJECTED</span>;
    }
  };

  return (
    <div className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto min-h-0 select-text">
      {/* Header */}
      <div className="bg-[#161618] border border-[#262626] p-6 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold uppercase tracking-tight text-white flex items-center gap-2">
            <Send className="w-5 h-5 text-green-500" />
            <span>Sent Applications Tracker</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Track email delivery via Gmail API. Update recruiter replies and interview stages below.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs bg-[#0A0A0B] px-3 py-1.5 rounded border border-[#262626]">
          <span className="text-gray-500">Total Dispatched:</span>
          <span className="text-green-400 font-bold">{applications.length}</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#161618] border border-[#262626] p-4 rounded-lg flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search company or role title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#0A0A0B] border border-[#262626] rounded-md text-sm text-gray-200 focus:outline-none focus:border-green-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-400">Stage:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0A0A0B] border border-[#262626] text-gray-200 rounded px-3 py-1.5 font-medium focus:outline-none cursor-pointer"
          >
            <option value="all">All Stages</option>
            <option value="delivered">Delivered</option>
            <option value="opened">Opened</option>
            <option value="replied">Replied</option>
            <option value="interview_scheduled">Interview Scheduled</option>
            <option value="offer_received">Offer Received</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#161618] border border-[#262626] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#262626] bg-[#1A1A1C] text-xs font-mono font-bold text-gray-400 uppercase">
                <th className="p-4">Company & Role</th>
                <th className="p-4">Dispatched At</th>
                <th className="p-4">Resume Attachment</th>
                <th className="p-4">Delivery Stage</th>
                <th className="p-4 text-right">Update Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-500 text-sm">
                    No sent application records found matching filters.
                  </td>
                </tr>
              ) : (
                filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-[#1C1C1E] transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white">{app.company}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{app.roleTitle}</div>
                      <div className="text-[11px] font-mono text-gray-500 mt-1">{app.recipientEmail}</div>
                    </td>
                    <td className="p-4 text-xs font-mono text-gray-300">
                      {app.sentAt}
                      {app.gmailMessageId && <div className="text-[9px] text-gray-600 mt-0.5">ID: {app.gmailMessageId}</div>}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-[#0A0A0B] border border-[#262626] rounded text-xs font-mono text-blue-400">
                        {app.resumeUsed}
                      </span>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="p-4 text-right">
                      <select
                        value={app.status}
                        onChange={(e) => onUpdateStatus(app.id, e.target.value as any)}
                        className="bg-[#262626] border border-[#363636] text-xs font-bold text-gray-200 rounded px-2.5 py-1.5 focus:outline-none cursor-pointer hover:border-green-500 transition-colors"
                      >
                        <option value="delivered">Delivered</option>
                        <option value="opened">Opened by HR</option>
                        <option value="replied">Mark Replied</option>
                        <option value="interview_scheduled">Interview Scheduled</option>
                        <option value="offer_received">Offer Received 🏆</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
