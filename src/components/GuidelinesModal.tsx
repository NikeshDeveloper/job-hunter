import React from 'react';
import { X, BookOpen, LayoutDashboard, Briefcase, Calendar, Send, BarChart3, FileText, Layers, Cpu, CheckCircle2 } from 'lucide-react';

interface GuidelinesModalProps {
  onClose: () => void;
}

export const GuidelinesModal: React.FC<GuidelinesModalProps> = ({ onClose }) => {
  const sections = [
    {
      icon: LayoutDashboard,
      title: "1. Overview Dashboard",
      color: "text-blue-400",
      guide: "Provides high-level real-time metrics on jobs discovered today, applications sent, and pending approvals. Inspect the AI matching accuracy bar and review upcoming walk-in drives."
    },
    {
      icon: Briefcase,
      title: "2. Job Queue (Discovery Engine)",
      color: "text-indigo-400",
      guide: "Houses all discovered jobs scraped across 8 adapters (Adzuna API, Naukri, LinkedIn Alert, etc.). Filter by status or source. Click any row to inspect the full JD, AI match score breakdown, selected resume, and generated draft email. Click 'Approve & Send' to dispatch via Gmail API."
    },
    {
      icon: Calendar,
      title: "3. Walk-in Drive Calendar",
      color: "text-amber-400",
      guide: "Autonomous NLP parses unstructured walk-in announcements into structured cards with date, venue, and HR contact. Use color-coded badges to spot Today vs Upcoming drives. Use 'Mark as Attended' or 'Mark as Applied' to track your physical drives."
    },
    {
      icon: Send,
      title: "4. Sent Applications Tracker",
      color: "text-green-400",
      guide: "Records every application sent via OAuth Gmail API. Review message IDs and timestamps. Use the dropdown on the right to update recruiter replies, interview stages, or offer acceptances."
    },
    {
      icon: BarChart3,
      title: "5. Analytics & Reports",
      color: "text-purple-400",
      guide: "Aggregate telemetry comparing jobs discovered vs sent across Daily, Weekly, or Monthly timeframes. Inspect the Resume Selection Share pie chart to see which tailored PDF gets picked most often."
    },
    {
      icon: FileText,
      title: "6. Multi-Resume Pool & Override Rules",
      color: "text-cyan-400",
      guide: "Upload specialized PDFs (e.g. java_backend.pdf, fullstack.pdf). Configure keyword override rules (e.g. 'If JD mentions Kafka -> select kafka.pdf') to guarantee ATS alignment."
    },
    {
      icon: Layers,
      title: "7. Integrations Hub",
      color: "text-pink-400",
      guide: "Connect your personal Gmail OAuth 2.0 client to send automated emails directly from your inbox. Configure your Telegram Bot Token and Chat ID to receive inline approval buttons on your mobile device."
    },
    {
      icon: Cpu,
      title: "8. LLM & Scraper Settings",
      color: "text-emerald-400",
      guide: "Tune the AI matching threshold (default 80%), configure background scan intervals (e.g. every 2 hours), customize outreach templates, and toggle active job board scrapers."
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-text overflow-y-auto">
      <div className="bg-[#121214] border border-[#2A2A30] w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-6 border-b border-[#262626] bg-[#161618] flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-lg text-blue-400 border border-blue-600/40">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white uppercase tracking-tight">AI Job Hunter Platform Guidelines</h2>
              <p className="text-xs text-gray-400 font-mono">Autonomous Multi-User SaaS Operation Manual</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="bg-blue-950/40 border border-blue-800/60 p-4 rounded-xl text-xs text-blue-200 leading-relaxed flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">Multi-User SaaS Isolation Principle</span>
              Every user operates inside an isolated workspace. Use the User Switcher in the top navigation bar to test Rahul Sharma (Java), Priya Patel (React), Ankit Verma (DevOps), or register a brand new user via the Onboarding Wizard.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <div key={sec.title} className="bg-[#161618] border border-[#262626] p-4 rounded-xl flex flex-col gap-2 hover:border-[#363636] transition-colors">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${sec.color}`} />
                    <h3 className="text-sm font-bold text-white font-mono">{sec.title}</h3>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-6">{sec.guide}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#262626] bg-[#161618] flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Got It, Let's Hunt! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};
