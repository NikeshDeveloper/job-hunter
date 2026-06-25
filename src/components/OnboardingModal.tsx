import React, { useState } from 'react';
import { User, DeveloperProfile, AppConfig } from '../types.js';
import { User as UserIcon, Briefcase, FileText, Mail, Bell, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Plus, X, Upload } from 'lucide-react';

interface OnboardingModalProps {
  onClose: () => void;
  onComplete: (newUser: User, newProfile: DeveloperProfile, newConfig: AppConfig) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose, onComplete }) => {
  const [step, setStep] = useState(1);

  // Step 1: Personal Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [experience, setExperience] = useState('3');
  const [company, setCompany] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('30');
  const [expectedSalary, setExpectedSalary] = useState('₹24,00,000 - ₹32,00,000 PA');

  // Step 2: Skills
  const [skillsList, setSkillsList] = useState<{ name: string; proficiency: 'basic' | 'intermediate' | 'expert' }[]>([
    { name: 'Java / Python / Node.js', proficiency: 'expert' },
    { name: 'Distributed Systems', proficiency: 'expert' },
    { name: 'SQL & NoSQL Databases', proficiency: 'intermediate' }
  ]);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<'basic' | 'intermediate' | 'expert'>('intermediate');

  // Step 3: Preferences
  const [targetRoles, setTargetRoles] = useState(['Senior Backend Engineer', 'Fullstack Architect', 'Software Engineer']);
  const [newRole, setNewRole] = useState('');
  const [preferredLocations, setPreferredLocations] = useState(['Bangalore', 'Remote', 'Hyderabad']);
  const [locInput, setLocInput] = useState('');

  // Step 4: Documents
  const [resumeName, setResumeName] = useState('main_resume.pdf');
  const [portfolioUrl, setPortfolioUrl] = useState('https://github.com/developer');

  // Step 5: Gmail OAuth
  const [gmailAuthorized, setGmailAuthorized] = useState(false);

  // Step 6: Notifications
  const [telegramToken, setTelegramToken] = useState('');
  const [telegramChatId, setTelegramChatId] = useState('');

  const addSkill = () => {
    if (!newSkillName.trim()) return;
    setSkillsList([...skillsList, { name: newSkillName.trim(), proficiency: newSkillLevel }]);
    setNewSkillName('');
  };

  const removeSkill = (idx: number) => {
    setSkillsList(skillsList.filter((_, i) => i !== idx));
  };

  const handleFinish = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please provide at least a Full Name and Email.");
      return;
    }

    const userId = `usr-${Date.now()}`;
    const newUser: User = {
      id: userId,
      email: email.trim(),
      name: name.trim(),
      role: title.trim() || 'Software Engineer',
      createdAt: new Date().toISOString().split('T')[0]
    };

    const newProfile: DeveloperProfile = {
      userId,
      name: name.trim(),
      title: title.trim() || 'Software Engineer',
      currentCompany: company.trim() || 'Independent Developer',
      totalExperienceYears: Number(experience) || 3,
      expectedSalaryRange: expectedSalary,
      structuredSkills: skillsList.map(s => ({ ...s, category: 'technical' })),
      preferredRoles: targetRoles,
      preferredLocations,
      preferredCompanyTypes: ['Product', 'Fast-growth Startups'],
      targetIndustries: ['SaaS', 'Fintech', 'AI'],
      excludedRoles: ['Wordpress', 'Support'],
      blacklistedCompanies: [],
      noticePeriodDays: Number(noticePeriod) || 30,
      portfolioUrl: portfolioUrl || 'https://github.com',
      githubUrl: portfolioUrl || 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      email: email.trim(),
      phone: '+91 98765 00000',
      onboardingCompleted: true
    };

    const newConfig: AppConfig = {
      userId,
      scanIntervalHours: 2,
      minScoreThreshold: 80,
      searchKeywords: targetRoles,
      excludedKeywords: ['PHP', 'Internship'],
      activeSources: {
        'Adzuna API': true,
        'Naukri': true,
        'Indeed': true,
        'LinkedIn Alert': true,
        'Wellfound': true,
        'Instahyre': true,
        'Greenhouse/Lever': true
      },
      gmailConnected: gmailAuthorized,
      gmailEmail: email.trim(),
      telegramBotToken: telegramToken || 'demo_telegram_token',
      telegramChatId: telegramChatId || 'demo_chat_id',
      notifyOnHighMatch: true,
      notifyOnWalkIn: true,
      notifyOnFailure: true,
      dailyMorningSummary: true,
      aiProvider: 'gemini-2.5-flash',
      overrideRules: [],
      emailTemplate: `Dear {recruiter_name},\n\nI am writing to express my strong interest in the {role_title} position at {company}. With ${experience} years of experience, I am excited to contribute to your engineering goals.\n\nBest regards,\n${name}`,
      coverLetterTemplate: `Dear Hiring Team,\n\nI am thrilled to apply for {role_title} at {company}. My skills directly match your requirements.\n\nSincerely,\n${name}`
    };

    onComplete(newUser, newProfile, newConfig);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-text overflow-y-auto">
      <div className="bg-[#121214] border border-[#2A2A30] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-[#262626] bg-[#161618] flex justify-between items-center shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 font-mono font-bold text-[10px] rounded uppercase">
                Phase 1 SaaS Onboarding
              </span>
              <span className="text-xs text-gray-500 font-mono">Step {step} of 6</span>
            </div>
            <h2 className="text-lg font-bold text-white mt-1">SaaS Profile Setup Wizard</h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full h-1 bg-[#262626] flex shrink-0">
          <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${(step / 6) * 100}%` }}></div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-blue-400" /> Personal & Professional Info
              </h3>
              <p className="text-xs text-gray-400">Isolated workspace credentials. Your jobs and resumes are never shared.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-1">Full Name *</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Alex Mercer" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-1">Email Address * (for JWT login)</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g. alex@company.com" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-1">Current Role / Target Title</label>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Senior Backend Engineer" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-1">Total Years Experience</label>
                  <input type="number" value={experience} onChange={e => setExperience(e.target.value)} className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-1">Current Company</label>
                  <input type="text" value={company} onChange={e => setCompany(e.target.value)} placeholder="e.g. Acme Tech" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-1">Notice Period (Days)</label>
                  <input type="number" value={noticePeriod} onChange={e => setNoticePeriod(e.target.value)} className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" /> Technical & Soft Skills Engine
              </h3>
              <p className="text-xs text-gray-400">The AI knowledgebase scorer evaluates JD requirements against these exact proficiencies.</p>

              <div className="flex gap-2">
                <input type="text" value={newSkillName} onChange={e => setNewSkillName(e.target.value)} placeholder="Add skill (e.g. React, Go, Kafka, Team Lead)..." className="flex-1 bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500" />
                <select value={newSkillLevel} onChange={e => setNewSkillLevel(e.target.value as any)} className="bg-[#1C1C1E] border border-[#262626] text-xs text-white rounded px-2 cursor-pointer">
                  <option value="basic">Basic</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
                <button onClick={addSkill} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold text-xs cursor-pointer">Add</button>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto">
                {skillsList.map((sk, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-[#1C1C1E] p-2.5 rounded border border-[#262626]">
                    <span className="text-sm text-white font-mono font-medium">{sk.name}</span>
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${sk.proficiency === 'expert' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>{sk.proficiency}</span>
                      <button onClick={() => removeSkill(idx)} className="text-gray-500 hover:text-red-400"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-400" /> Target Job Preferences
              </h3>
              <p className="text-xs text-gray-400">Configure target locations and role keywords. Openings scored below 80% are rejected.</p>

              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1">Target Roles / Search Queries</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {targetRoles.map(r => (
                    <span key={r} className="px-2 py-1 bg-blue-900/40 text-blue-300 rounded text-xs flex items-center gap-1">
                      {r} <button onClick={() => setTargetRoles(targetRoles.filter(t => t !== r))}><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input type="text" value={newRole} onChange={e => setNewRole(e.target.value)} placeholder="Add preferred role title..." className="flex-1 bg-[#0A0A0B] border border-[#262626] rounded px-3 py-1.5 text-xs text-white" />
                  <button onClick={() => { if(newRole.trim()){ setTargetRoles([...targetRoles, newRole.trim()]); setNewRole(''); }}} className="px-3 py-1 bg-[#262626] text-xs font-bold rounded text-white cursor-pointer">Add</button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1">Preferred Locations (includes Remote)</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {preferredLocations.map(l => (
                    <span key={l} className="px-2 py-1 bg-green-900/40 text-green-300 rounded text-xs flex items-center gap-1">
                      {l} <button onClick={() => setPreferredLocations(preferredLocations.filter(loc => loc !== l))}><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input type="text" value={locInput} onChange={e => setLocInput(e.target.value)} placeholder="Add city (e.g. Pune, London, Remote)..." className="flex-1 bg-[#0A0A0B] border border-[#262626] rounded px-3 py-1.5 text-xs text-white" />
                  <button onClick={() => { if(locInput.trim()){ setPreferredLocations([...preferredLocations, locInput.trim()]); setLocInput(''); }}} className="px-3 py-1 bg-[#262626] text-xs font-bold rounded text-white cursor-pointer">Add</button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-400" /> Multi-Resume PDF Upload Pool
              </h3>
              <p className="text-xs text-gray-400">Upload multiple tailored PDFs (e.g. java_backend.pdf, fullstack.pdf). The AI auto-picks the best match for each JD.</p>

              <div className="border-2 border-dashed border-[#262626] hover:border-blue-500/50 p-6 rounded-xl text-center bg-[#0A0A0B] transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2 animate-bounce" />
                <p className="text-sm font-semibold text-white">Click or Drag & Drop Resume PDF</p>
                <p className="text-xs text-gray-500 mt-1">Supports multi-resume labeling. Parsed into AI vector embedding profile.</p>
                <div className="mt-4 inline-flex items-center gap-2 bg-[#1C1C1E] px-3 py-1.5 rounded border border-[#262626]">
                  <FileText className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-white font-mono">{resumeName}</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1">Portfolio / GitHub Link</label>
                <input type="url" value={portfolioUrl} onChange={e => setPortfolioUrl(e.target.value)} placeholder="https://portfolio.dev" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white" />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4 text-center py-6">
              <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Mail className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-white">Connect Gmail OAuth 2.0 Client</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                The AI Job Hunter sends applications directly from your personal Gmail inbox. We store refresh tokens securely — never plain text passwords.
              </p>

              <div className="pt-4">
                {gmailAuthorized ? (
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-950/60 border border-green-800 text-green-400 font-bold text-sm rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-green-500" /> Gmail OAuth Authorized Successfully!
                  </div>
                ) : (
                  <button onClick={() => setGmailAuthorized(true)} className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-red-600/20 transition-all cursor-pointer">
                    Authorize Google Account with OAuth 2.0
                  </button>
                )}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-400" /> Telegram Bot Approval Channel
              </h3>
              <p className="text-xs text-gray-400">Receive draft cover letters & approval buttons on your phone. One tap to approve & send!</p>

              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1">Telegram Bot Token (Optional)</label>
                <input type="text" value={telegramToken} onChange={e => setTelegramToken(e.target.value)} placeholder="e.g. 123456789:ABC_demo_token" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white font-mono" />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 block mb-1">Telegram Chat ID</label>
                <input type="text" value={telegramChatId} onChange={e => setTelegramChatId(e.target.value)} placeholder="e.g. -100987654321" className="w-full bg-[#0A0A0B] border border-[#262626] rounded px-3 py-2 text-sm text-white font-mono" />
              </div>

              <div className="bg-[#1C1C1E] p-4 rounded-xl border border-[#262626] text-xs text-gray-300 space-y-2">
                <p className="font-bold text-white flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400"/> Isolated Workspace Initialized</p>
                <p>Upon clicking Finish, your AI Agent will commence scanning 8 job board adapters every 2 hours.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-6 border-t border-[#262626] bg-[#161618] flex justify-between items-center shrink-0">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="px-4 py-2 bg-[#262626] hover:bg-[#363636] text-white text-xs font-bold rounded flex items-center gap-2 cursor-pointer transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : <div></div>}

          {step < 6 ? (
            <button onClick={() => setStep(step + 1)} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded flex items-center gap-2 cursor-pointer transition-colors">
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleFinish} className="px-6 py-2.5 bg-green-600 hover:bg-green-500 text-white text-sm font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-lg shadow-green-600/20 transition-all">
              Launch Autonomous Agent <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
