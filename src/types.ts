export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: string;
  createdAt: string;
}

export interface SkillItem {
  name: string;
  proficiency: 'basic' | 'intermediate' | 'expert';
  category: 'technical' | 'soft' | 'framework';
}

export interface OverrideRule {
  id: string;
  keywordTrigger: string; // e.g. "Kafka"
  targetResumeName: string; // e.g. "java_backend_kafka.pdf"
  isEnabled: boolean;
}

export interface ATSOptimization {
  topJdKeywords: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  atsCompatibilityScore: number;
}

export interface Job {
  id: string;
  userId: string;
  title: string;
  company: string;
  location: string;
  experience: string;
  salary?: string;
  source: 'Naukri' | 'Indeed' | 'LinkedIn Alert' | 'Wellfound' | 'Instahyre' | 'Adzuna API' | 'Google Jobs' | 'Greenhouse/Lever';
  url: string;
  description: string;
  postedDate: string;
  detectedAt: string;
  matchScore: number;
  status: 'pending_approval' | 'approved_sent' | 'rejected' | 'duplicate' | 'error' | 'email_not_found' | 'expired';
  isWalkIn: boolean;
  recruiterEmail?: string;
  recruiterName?: string;
  selectedResume: string;
  aiScoreBreakdown: AIScoreBreakdown;
  atsOptimization?: ATSOptimization;
  aiExplanation: string;
  draftSubject?: string;
  draftBody?: string;
  walkInDetails?: WalkInDetails;
}

export interface AIScoreBreakdown {
  skillsMatch: number;
  experienceMatch: number;
  locationMatch: number;
  techMatch: number;
  salaryMatch: number;
}

export interface WalkInDetails {
  date: string; // YYYY-MM-DD
  time: string; // e.g. "10:00 AM - 3:00 PM"
  venue: string;
  contactPerson?: string;
  requirements?: string;
  userStatus: 'upcoming' | 'attending' | 'attended' | 'applied' | 'skipped';
}

export interface Application {
  id: string;
  userId: string;
  jobId: string;
  company: string;
  roleTitle: string;
  sentAt: string;
  recipientEmail: string;
  subject: string;
  resumeUsed: string;
  status: 'delivered' | 'opened' | 'replied' | 'interview_scheduled' | 'offer_received' | 'rejected';
  gmailMessageId?: string;
}

export interface ResumeFile {
  id: string;
  userId: string;
  fileName: string;
  path: string;
  label: string; // e.g. "java_backend", "fullstack"
  targetFocus: string;
  usageCount: number;
  timesSent: number;
  avgMatchScore: number;
  lastUsed: string;
  skills: string[];
  isActive: boolean;
}

export interface DeveloperProfile {
  userId: string;
  name: string;
  title: string;
  currentCompany?: string;
  totalExperienceYears: number;
  currentSalary?: string;
  expectedSalaryRange?: string;
  structuredSkills: SkillItem[];
  preferredRoles: string[];
  preferredLocations: string[];
  preferredCompanyTypes: string[];
  targetIndustries: string[];
  excludedRoles: string[];
  blacklistedCompanies: string[];
  noticePeriodDays: number;
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  onboardingCompleted: boolean;
}

export interface AppConfig {
  userId: string;
  scanIntervalHours: number;
  minScoreThreshold: number;
  searchKeywords: string[];
  excludedKeywords: string[];
  activeSources: Record<string, boolean>;
  gmailConnected: boolean;
  gmailEmail?: string;
  telegramBotToken?: string;
  telegramChatId?: string;
  notifyOnHighMatch: boolean;
  notifyOnWalkIn: boolean;
  notifyOnFailure: boolean;
  dailyMorningSummary: boolean;
  aiProvider: 'gemini-2.5-flash' | 'gpt-4o';
  overrideRules: OverrideRule[];
  emailTemplate: string;
  coverLetterTemplate: string;
}

export interface AgentStatus {
  userId: string;
  isRunning: boolean;
  lastScanAt: string;
  nextScanAt: string;
  jobsDiscoveredToday: number;
  highMatchesToday: number;
  applicationsSentToday: number;
  pendingApprovalsCount: number;
  duplicatesSkippedToday: number;
  errorsLoggedToday: number;
}

export interface LogEntry {
  id: string;
  userId: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  module: 'SCRAPER' | 'MATCHER' | 'GMAIL' | 'SCHEDULER' | 'DB' | 'AUTH';
  message: string;
  details?: string;
}

export interface ReportSummary {
  totalJobsFound: number;
  totalApplicationsSent: number;
  approvalRate: number;
  emailDeliverySuccessRate: number;
  avgMatchScore: number;
  walkInsAttended: number;
  topCompaniesApplied: { name: string; count: number }[];
  resumePerformance: { fileName: string; selectionShare: number; avgScore: number }[];
}
