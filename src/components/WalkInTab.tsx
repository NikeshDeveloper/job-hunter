import React, { useState } from 'react';
import { Job } from '../types.js';
import { Calendar, MapPin, Clock, User, Send, CheckCircle } from 'lucide-react';

interface WalkInTabProps {
  jobs: Job[];
  onReviewJob: (job: Job) => void;
  onTriggerMorningAlert: () => void;
}

export const WalkInTab: React.FC<WalkInTabProps> = ({
  jobs,
  onReviewJob,
  onTriggerMorningAlert
}) => {
  const walkins = jobs.filter(j => j.isWalkIn);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  // Generate calendar grid for current month
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  
  const getWalkinsForDay = (dayNum: number) => {
    // Demo logic matching day numbers 13, 14, 17, 21
    if (dayNum === 14) return walkins.filter(w => w.id === 'walkin-wipro');
    if (dayNum === 17) return walkins.filter(w => w.id === 'walkin-tcs');
    if (dayNum === 21) return walkins.filter(w => w.id === 'walkin-infosys');
    return [];
  };

  const activeWalkinList = selectedDay 
    ? getWalkinsForDay(Number(selectedDay))
    : walkins;

  return (
    <div className="flex-1 p-8 grid grid-cols-12 gap-6 overflow-y-auto min-h-0">
      {/* Left Column: Full Interactive Monthly Walk-in Calendar */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
        <section className="bg-[#161618] border border-[#262626] rounded-xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-[#262626] bg-[#1A1A1C] flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold uppercase tracking-widest text-amber-500 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500" />
                <span>Walk-in Drive Calendar</span>
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">Click any highlighted date to inspect venue and requirements</p>
            </div>
            
            <button
              onClick={onTriggerMorningAlert}
              className="px-3 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30 text-xs font-bold rounded flex items-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>DISPATCH TELEGRAM ALERT</span>
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-7 gap-2 text-center text-xs text-gray-400 font-bold mb-3 font-mono">
              <div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div><div>SUN</div>
            </div>

            <div className="grid grid-cols-7 gap-2 font-mono select-none">
              {/* Padding for month start */}
              <div className="p-3 opacity-20 text-center text-xs">28</div>
              <div className="p-3 opacity-20 text-center text-xs">29</div>
              <div className="p-3 opacity-20 text-center text-xs">30</div>
              <div className="p-3 opacity-20 text-center text-xs">31</div>

              {days.map((d) => {
                const dayWalkins = getWalkinsForDay(d);
                const hasDrive = dayWalkins.length > 0;
                const isToday = d === 14;
                const isSelected = selectedDay === String(d);

                return (
                  <div
                    key={d}
                    onClick={() => hasDrive ? setSelectedDay(String(d)) : setSelectedDay(null)}
                    className={`p-3 rounded-lg border transition-all min-h-[70px] flex flex-col justify-between ${
                      isSelected
                        ? 'border-blue-500 bg-blue-600/20 shadow-lg shadow-blue-500/10'
                        : isToday
                        ? 'border-amber-500 bg-amber-500/15 cursor-pointer hover:bg-amber-500/25'
                        : hasDrive
                        ? 'border-blue-500/40 bg-[#1C1C1E] cursor-pointer hover:border-blue-500'
                        : 'border-[#262626] bg-[#0A0A0B] opacity-60'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className={`text-xs font-bold ${isToday ? 'text-amber-400 font-sans' : 'text-gray-300'}`}>
                        {d} {isToday && '(TODAY)'}
                      </span>
                      {hasDrive && (
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                      )}
                    </div>

                    {hasDrive && (
                      <div className="mt-1">
                        <span className="text-[10px] font-bold text-white bg-[#262626] px-1.5 py-0.5 rounded block truncate">
                          {dayWalkins[0].company}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Extracted Walk-in Drive Details List */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
        <section className="bg-[#161618] border border-[#262626] rounded-xl flex flex-col flex-1 overflow-hidden">
          <div className="p-5 border-b border-[#262626] bg-[#1A1A1C]">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              {selectedDay ? `Schedule for Day ${selectedDay}` : 'All Detected Walk-in Drives'}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Extracted via NLP keyword signals from job boards</p>
          </div>

          <div className="p-5 overflow-y-auto space-y-4 flex-1">
            {activeWalkinList.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-sm">
                No walk-in drives scheduled for this specific date. Click Day 14 (Today), 17, or 21.
              </div>
            ) : (
              activeWalkinList.map((wj) => (
                <div key={wj.id} className="bg-[#1C1C1E] border border-[#262626] rounded-lg p-4 space-y-3 hover:border-blue-500/50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] font-bold rounded uppercase tracking-wider">
                        {wj.walkInDetails?.userStatus || 'Upcoming'}
                      </span>
                      <h4 className="text-base font-bold text-white mt-1.5">{wj.title}</h4>
                      <p className="text-xs text-gray-400">{wj.company} • {wj.experience}</p>
                    </div>
                    <span className="px-2 py-1 bg-blue-900/40 text-blue-400 border border-blue-800 font-mono text-xs font-bold rounded">
                      {wj.matchScore}% MATCH
                    </span>
                  </div>

                  <div className="bg-[#0A0A0B] p-3 rounded border border-[#262626] space-y-2 text-xs text-gray-300 font-mono">
                    <div className="flex items-center gap-2 text-amber-400 font-bold">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{wj.walkInDetails?.date === new Date().toISOString().split('T')[0] ? 'Today' : wj.walkInDetails?.date} @ {wj.walkInDetails?.time}</span>
                    </div>
                    <div className="flex items-start gap-2 text-gray-300">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-gray-500 mt-0.5" />
                      <span>{wj.walkInDetails?.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <User className="w-3.5 h-3.5 shrink-0 text-gray-500" />
                      <span>Contact: {wj.walkInDetails?.contactPerson || 'HR Desk'}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed">
                    <strong>Eligibility: </strong>{wj.walkInDetails?.requirements}
                  </p>

                  <div className="pt-2 flex justify-end gap-2 border-t border-[#262626]">
                    <button
                      onClick={() => onReviewJob(wj)}
                      className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded transition-colors cursor-pointer"
                    >
                      DRAFT APPLICATION / ATTEND
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
