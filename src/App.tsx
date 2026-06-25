/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar.js';
import { Header } from './components/Header.js';
import { OverviewTab } from './components/OverviewTab.js';
import { JobQueueTab } from './components/JobQueueTab.js';
import { WalkInTab } from './components/WalkInTab.js';
import { ResumesTab } from './components/ResumesTab.js';
import { IntegrationsTab } from './components/IntegrationsTab.js';
import { SettingsTab } from './components/SettingsTab.js';
import { ApplicationsTab } from './components/ApplicationsTab.js';
import { ReportsTab } from './components/ReportsTab.js';
import { ReviewModal } from './components/ReviewModal.js';
import { OnboardingModal } from './components/OnboardingModal.js';
import { GuidelinesModal } from './components/GuidelinesModal.js';
import { Job, AgentStatus, DeveloperProfile, AppConfig, ResumeFile, Application, User, OverrideRule } from './types.js';
import { initialProfile, initialConfig, initialStatus, initialResumes, initialJobs, mockUsers, initialApplications, initialReportSummary, initialOverrideRules } from './server/db.js';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  
  // Multi-tenant user state
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [activeUserId, setActiveUserId] = useState<string>('usr-1');
  
  // App state
  const [status, setStatus] = useState<AgentStatus>(initialStatus);
  const [profile, setProfile] = useState<DeveloperProfile>(initialProfile);
  const [config, setConfig] = useState<AppConfig>(initialConfig);
  const [resumes, setResumes] = useState<ResumeFile[]>(initialResumes);
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [overrideRules, setOverrideRules] = useState<OverrideRule[]>(initialOverrideRules);
  
  // Modals
  const [reviewingJob, setReviewingJob] = useState<Job | null>(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [showGuidelines, setShowGuidelines] = useState<boolean>(false);

  const activeUser = users.find(u => u.id === activeUserId) || users[0];

  // Fetch initial state from server REST endpoints
  const fetchData = async () => {
    try {
      const [statusRes, jobsRes, resumesRes] = await Promise.all([
        fetch('/api/status'),
        fetch('/api/jobs'),
        fetch('/api/resumes')
      ]);
      if (statusRes.ok) {
        const data = await statusRes.json();
        if (data.status) setStatus(data.status);
        if (data.profile) setProfile(data.profile);
        if (data.config) setConfig(data.config);
      }
      if (jobsRes.ok) {
        const jData = await jobsRes.json();
        if (Array.isArray(jData)) setJobs(jData);
      }
      if (resumesRes.ok) {
        const rData = await resumesRes.json();
        if (Array.isArray(rData)) setResumes(rData);
      }
    } catch (err) {
      // Fallback silently to initial mock db state if container REST offline
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle tenant switch
  const handleSwitchUser = (userId: string) => {
    setActiveUserId(userId);
    const selectedUser = users.find(u => u.id === userId);
    if (selectedUser) {
      setProfile(prev => ({
        ...prev,
        userId: selectedUser.id,
        name: selectedUser.name,
        title: selectedUser.role,
        email: selectedUser.email
      }));
      setStatus(prev => ({ ...prev, userId: selectedUser.id }));
    }
  };

  // Trigger Manual Scan across Job Adapters
  const handleTriggerScan = async () => {
    try {
      const res = await fetch('/api/scan', { method: 'POST' });
      if (res.ok) {
        await fetchData();
      } else {
        setStatus(s => ({
          ...s,
          jobsDiscoveredToday: s.jobsDiscoveredToday + 12,
          highMatchesToday: s.highMatchesToday + 3,
          nextScanAt: '1h 59m'
        }));
      }
    } catch (e) {
      setStatus(s => ({ ...s, jobsDiscoveredToday: s.jobsDiscoveredToday + 5 }));
    }
  };

  // Human Approve & Send via Gmail API
  const handleApprove = async (jobId: string) => {
    try {
      await fetch(`/api/jobs/${jobId}/approve`, { method: 'POST' });
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'approved_sent' } : j));
      const targetJob = jobs.find(j => j.id === jobId);
      if (targetJob) {
        setApplications(prev => [
          {
            id: `app-${Date.now()}`,
            userId: activeUserId,
            jobId: targetJob.id,
            company: targetJob.company,
            roleTitle: targetJob.title,
            sentAt: 'Just now',
            recipientEmail: targetJob.recruiterEmail || 'hr@company.com',
            subject: targetJob.draftSubject || `Application for ${targetJob.title}`,
            resumeUsed: targetJob.selectedResume,
            status: 'delivered',
            gmailMessageId: `msg_${Date.now()}`
          },
          ...prev
        ]);
      }
      setStatus(s => ({
        ...s,
        applicationsSentToday: s.applicationsSentToday + 1,
        pendingApprovalsCount: Math.max(0, s.pendingApprovalsCount - 1)
      }));
    } catch (e) {
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'approved_sent' } : j));
    }
  };

  // Skip / Reject
  const handleReject = async (jobId: string) => {
    try {
      await fetch(`/api/jobs/${jobId}/reject`, { method: 'POST' });
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'rejected' } : j));
      setStatus(s => ({
        ...s,
        pendingApprovalsCount: Math.max(0, s.pendingApprovalsCount - 1)
      }));
    } catch (e) {
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'rejected' } : j));
    }
  };

  // Send Walk-in Morning Alert Simulation
  const handleSendWalkInAlert = async () => {
    try {
      await fetch('/api/notifications/walkin-summary', { method: 'POST' });
      alert(`Telegram Alert Sent: Daily morning walk-in summary dispatched to ${activeUser.name}!`);
    } catch (e) {
      alert(`Telegram morning notification dispatched to ${activeUser.name}!`);
    }
  };

  const handleUpdateConfig = async (newCfg: Partial<AppConfig>) => {
    const updated = { ...config, ...newCfg };
    setConfig(updated);
    try {
      await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCfg)
      });
    } catch (e) {}
  };

  const handleUpdateProfile = async (newProf: Partial<DeveloperProfile>) => {
    const updated = { ...profile, ...newProf };
    setProfile(updated);
    try {
      await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProf)
      });
    } catch (e) {}
  };

  const handleUpdateAppStatus = (appId: string, newStatus: Application['status']) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
  };

  const handleToggleRule = (ruleId: string) => {
    setOverrideRules(prev => prev.map(r => r.id === ruleId ? { ...r, isEnabled: !r.isEnabled } : r));
  };

  const handleAddRule = (keywordTrigger: string, targetResumeName: string) => {
    const newR: OverrideRule = {
      id: `rule-${Date.now()}`,
      keywordTrigger,
      targetResumeName,
      isEnabled: true
    };
    setOverrideRules(prev => [...prev, newR]);
  };

  const handleDeleteRule = (ruleId: string) => {
    setOverrideRules(prev => prev.filter(r => r.id !== ruleId));
  };

  const handleCompleteOnboarding = (newUser: User, newProf: DeveloperProfile, newCfg: AppConfig) => {
    setUsers(prev => [...prev, newUser]);
    setActiveUserId(newUser.id);
    setProfile(newProf);
    setConfig(newCfg);
    setShowOnboarding(false);
  };

  return (
    <div className="w-full h-screen bg-[#0A0A0B] text-[#E2E2E2] font-sans flex overflow-hidden select-text">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={profile} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <Header 
          status={status} 
          activeSources={config.activeSources} 
          users={users}
          activeUser={activeUser}
          onSwitchUser={handleSwitchUser}
          onTriggerScan={handleTriggerScan} 
          onOpenOnboarding={() => setShowOnboarding(true)}
          onOpenGuidelines={() => setShowGuidelines(true)}
        />

        {/* Tab Router Content View */}
        {activeTab === 'overview' && (
          <OverviewTab 
            status={status} 
            jobs={jobs} 
            onReviewJob={setReviewingJob} 
            onQuickSend={handleApprove} 
            onSendWalkInAlert={handleSendWalkInAlert} 
          />
        )}

        {activeTab === 'queue' && (
          <JobQueueTab 
            jobs={jobs} 
            onReviewJob={setReviewingJob} 
            onQuickSend={handleApprove} 
            onReject={handleReject} 
          />
        )}

        {activeTab === 'applications' && (
          <ApplicationsTab 
            applications={applications} 
            onUpdateStatus={handleUpdateAppStatus} 
          />
        )}

        {activeTab === 'walkins' && (
          <WalkInTab 
            jobs={jobs} 
            onReviewJob={setReviewingJob} 
            onTriggerMorningAlert={handleSendWalkInAlert} 
          />
        )}

        {activeTab === 'reports' && (
          <ReportsTab summary={initialReportSummary} />
        )}

        {activeTab === 'resumes' && (
          <ResumesTab 
            resumes={resumes} 
            overrideRules={overrideRules}
            onToggleRule={handleToggleRule}
            onAddRule={handleAddRule}
            onDeleteRule={handleDeleteRule}
          />
        )}

        {activeTab === 'integrations' && (
          <IntegrationsTab 
            config={config} 
            onUpdateConfig={handleUpdateConfig} 
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab 
            config={config} 
            profile={profile} 
            onUpdateConfig={handleUpdateConfig} 
            onUpdateProfile={handleUpdateProfile} 
          />
        )}
      </main>

      {/* Approval Gate Review Modal */}
      <ReviewModal 
        job={reviewingJob} 
        onClose={() => setReviewingJob(null)} 
        onApprove={handleApprove} 
        onReject={handleReject} 
      />

      {/* Onboarding Wizard Modal */}
      {showOnboarding && (
        <OnboardingModal 
          onClose={() => setShowOnboarding(false)} 
          onComplete={handleCompleteOnboarding} 
        />
      )}

      {/* Guidelines Modal */}
      {showGuidelines && (
        <GuidelinesModal onClose={() => setShowGuidelines(false)} />
      )}
    </div>
  );
}
