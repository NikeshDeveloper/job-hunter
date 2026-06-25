import { Job, ResumeFile, DeveloperProfile, AppConfig, AgentStatus, LogEntry, Application, User, ReportSummary, OverrideRule, SkillItem } from '../types.js';

export const mockUsers: User[] = [
  {
    id: "usr-1",
    email: "rahul.backend.dev@gmail.com",
    name: "Rahul Sharma",
    role: "Senior Java & Kafka Engineer",
    createdAt: "2026-01-15"
  },
  {
    id: "usr-2",
    email: "priya.patel.dev@gmail.com",
    name: "Priya Patel",
    role: "Fullstack React & Node.js Developer",
    createdAt: "2026-03-02"
  },
  {
    id: "usr-3",
    email: "ankit.devops@gmail.com",
    name: "Ankit Verma",
    role: "Cloud DevOps & Kubernetes Architect",
    createdAt: "2026-05-10"
  }
];

export const initialSkills: SkillItem[] = [
  { name: "Java 17", proficiency: "expert", category: "technical" },
  { name: "Spring Boot 3", proficiency: "expert", category: "framework" },
  { name: "Apache Kafka", proficiency: "expert", category: "technical" },
  { name: "Microservices Architecture", proficiency: "expert", category: "technical" },
  { name: "PostgreSQL & JPA", proficiency: "intermediate", category: "technical" },
  { name: "Docker & Kubernetes", proficiency: "intermediate", category: "technical" },
  { name: "Redis Caching", proficiency: "expert", category: "technical" },
  { name: "System Design & Concurrency", proficiency: "expert", category: "technical" }
];

export const initialOverrideRules: OverrideRule[] = [
  { id: "rule-1", keywordTrigger: "Kafka", targetResumeName: "java_backend_kafka.pdf", isEnabled: true },
  { id: "rule-2", keywordTrigger: "Spring Security", targetResumeName: "springboot.pdf", isEnabled: true },
  { id: "rule-3", keywordTrigger: "Kubernetes", targetResumeName: "microservices.pdf", isEnabled: true },
  { id: "rule-4", keywordTrigger: "System Design", targetResumeName: "portfolio.pdf", isEnabled: true }
];

export const initialProfile: DeveloperProfile = {
  userId: "usr-1",
  name: "Rahul Sharma",
  title: "Java Backend & Distributed Systems Engineer",
  totalExperienceYears: 5,
  currentCompany: "Infosys Platform Engineering",
  currentSalary: "₹22,00,000 PA",
  expectedSalaryRange: "₹28,00,000 - ₹38,00,000 PA",
  structuredSkills: initialSkills,
  preferredRoles: ["Senior Backend Engineer", "Java Technical Lead", "Platform Engineer Java"],
  preferredLocations: ["Bangalore", "Hyderabad", "Pune", "Remote"],
  preferredCompanyTypes: ["Product", "MNCs", "Fast-growth Startups"],
  targetIndustries: ["Fintech", "SaaS", "E-commerce", "Cloud Infrastructure"],
  excludedRoles: ["PHP Developer", "Wordpress", "Pure Frontend"],
  blacklistedCompanies: ["ToxicCorp", "SlowBureaucracy IT"],
  noticePeriodDays: 30,
  portfolioUrl: "https://rahulsharma-backend.dev",
  githubUrl: "https://github.com/rahulsharma-java",
  linkedinUrl: "https://linkedin.com/in/rahulsharma-javadev",
  email: "rahul.backend.dev@gmail.com",
  phone: "+91 98765 43210",
  onboardingCompleted: true
};

export const initialConfig: AppConfig = {
  userId: "usr-1",
  scanIntervalHours: 2,
  minScoreThreshold: 80,
  searchKeywords: ["Java Backend", "Backend Engineer", "Spring Boot", "Microservices", "Apache Kafka", "Distributed Systems"],
  excludedKeywords: ["Senior (>8 years)", "Frontend-only", "PHP", "Python-only", "Ruby"],
  activeSources: {
    "Adzuna API": true,
    "Naukri": true,
    "Indeed": true,
    "LinkedIn Alert": true,
    "Wellfound": true,
    "Instahyre": true,
    "Greenhouse/Lever": true,
    "Google Jobs": true
  },
  gmailConnected: true,
  gmailEmail: "rahul.backend.dev@gmail.com",
  telegramBotToken: "6789012345:AAH_telegram_bot_token_demo",
  telegramChatId: "-100987654321",
  notifyOnHighMatch: true,
  notifyOnWalkIn: true,
  notifyOnFailure: true,
  dailyMorningSummary: true,
  aiProvider: 'gemini-2.5-flash',
  overrideRules: initialOverrideRules,
  emailTemplate: "Dear {recruiter_name},\n\nI am writing to express my strong interest in the {role_title} position at {company}. With {years_exp} years of dedicated backend engineering experience specializing in {top_skills}, I am excited about solving high-throughput engineering challenges at {company}.\n\nI have attached my tailored resume ({selected_resume}) which highlights relevant domain expertise. I am serving a {notice_period}-day notice period.\n\nWarm regards,\n{user_name}\n{phone}\n{portfolio_url}",
  coverLetterTemplate: "Dear Hiring Team at {company},\n\nI am thrilled to submit my candidacy for the {role_title} position. Upon inspecting your job requirements, I noted a strong emphasis on {top_skills}. In my previous role, I architected distributed microservices handling over 10,000 requests per second using Java 17 and Apache Kafka, achieving 99.99% availability.\n\nMy competency in PostgreSQL indexing and Redis distributed locking directly aligns with your requirements. I welcome the opportunity to discuss how my system architecture experience can contribute to {company}'s growth.\n\nSincerely,\n{user_name}"
};

export const initialResumes: ResumeFile[] = [
  {
    id: "res-1",
    userId: "usr-1",
    fileName: "java_backend_kafka.pdf",
    path: "/resumes/java_backend_kafka.pdf",
    label: "java_backend",
    targetFocus: "Event-Driven Microservices, Apache Kafka & High Concurrency",
    usageCount: 16,
    timesSent: 12,
    avgMatchScore: 91,
    lastUsed: "2 hours ago",
    skills: ["Java 17", "Spring Boot 3", "Kafka", "Zookeeper", "PostgreSQL", "Docker", "Redis"],
    isActive: true
  },
  {
    id: "res-2",
    userId: "usr-1",
    fileName: "springboot.pdf",
    path: "/resumes/springboot.pdf",
    label: "springboot",
    targetFocus: "Core Spring Boot REST APIs, Hibernate & Spring Security",
    usageCount: 24,
    timesSent: 19,
    avgMatchScore: 87,
    lastUsed: "4 hours ago",
    skills: ["Spring Boot", "Spring Security", "JPA", "Hibernate", "JUnit 5", "Mockito"],
    isActive: true
  },
  {
    id: "res-3",
    userId: "usr-1",
    fileName: "microservices.pdf",
    path: "/resumes/microservices.pdf",
    label: "fullstack",
    targetFocus: "Distributed Systems, Kubernetes & Cloud Native Architecture",
    usageCount: 11,
    timesSent: 8,
    avgMatchScore: 89,
    lastUsed: "1 day ago",
    skills: ["Spring Cloud", "API Gateway", "Eureka", "Docker", "Kubernetes", "AWS EKS"],
    isActive: true
  },
  {
    id: "res-4",
    userId: "usr-1",
    fileName: "generic.pdf",
    path: "/resumes/generic.pdf",
    label: "generic",
    targetFocus: "Broad Software Engineering & Data Structures",
    usageCount: 6,
    timesSent: 4,
    avgMatchScore: 83,
    lastUsed: "3 days ago",
    skills: ["System Design", "Object Oriented Design", "SQL", "Java 17"],
    isActive: true
  }
];

export const initialJobs: Job[] = [
  {
    id: "job-razorpay",
    userId: "usr-1",
    title: "Senior Backend Engineer (Java & Kafka)",
    company: "Razorpay",
    location: "Bangalore (Hybrid)",
    experience: "4-6 Years Exp",
    salary: "₹28L - ₹36L PA",
    source: "Adzuna API",
    url: "https://adzuna.in/jobs/details/razorpay-senior-backend-java",
    description: "We are looking for a Senior Java Backend Engineer to scale our core payment gateway settlement engine. You will design fault-tolerant Kafka asynchronous streaming pipelines, tune JVM garbage collection for sub-20ms latency, and manage sharded PostgreSQL clusters.",
    postedDate: "Today",
    detectedAt: "1h ago",
    matchScore: 94,
    status: "pending_approval",
    isWalkIn: false,
    recruiterEmail: "ta-tech@razorpay.com",
    recruiterName: "Priya Nair (Lead Tech HR)",
    selectedResume: "java_backend_kafka.pdf",
    aiScoreBreakdown: { skillsMatch: 98, experienceMatch: 95, locationMatch: 100, techMatch: 94, salaryMatch: 90 },
    atsOptimization: {
      topJdKeywords: ["Java 17", "Spring Boot", "Apache Kafka", "PostgreSQL", "Sub-20ms latency", "Redis"],
      matchedKeywords: ["Java 17", "Spring Boot", "Kafka", "PostgreSQL", "Redis"],
      missingKeywords: ["Sub-20ms latency"],
      atsCompatibilityScore: 93
    },
    aiExplanation: "Score: 94% (Exceptional). JD explicitly mandates Java 17, Kafka consumer tuning, and PostgreSQL transactions. Override rule #1 fired: JD mentioned 'Kafka' -> selected 'java_backend_kafka.pdf'. ATS compatibility score evaluated at 93%.",
    draftSubject: "Application: Senior Backend Engineer (Java & Kafka) | 5 Years Exp | Rahul Sharma",
    draftBody: "Dear Priya Nair,\n\nI am writing to express my strong interest in the Senior Backend Engineer position at Razorpay. With 5 years of dedicated backend engineering experience specializing in Java 17, Spring Boot 3, and Apache Kafka, I am excited about solving high-throughput payment settlement challenges at Razorpay.\n\nIn my current role at Infosys Platform Engineering, I architected distributed event-driven microservices handling over 10,000 TPS with 99.99% reliability. I have attached my tailored resume (java_backend_kafka.pdf) which highlights relevant domain expertise.\n\nI am serving a 30-day notice period and am based in Bangalore.\n\nWarm regards,\nRahul Sharma\n+91 98765 43210\nhttps://rahulsharma-backend.dev"
  },
  {
    id: "job-zomato",
    userId: "usr-1",
    title: "SDE II - Platform Engineering (Java)",
    company: "Zomato",
    location: "Gurgaon / Remote",
    experience: "3-6 Years Exp",
    salary: "₹26L - ₹38L PA",
    source: "LinkedIn Alert",
    url: "https://linkedin.com/jobs/view/zomato-sde2-platform",
    description: "Join Zomato's real-time order dispatch subsystem. Requires deep mastery of Java Spring Boot, Redis distributed locking, gRPC microservices communication, and AWS Kubernetes infrastructure.",
    postedDate: "Today",
    detectedAt: "3h ago",
    matchScore: 89,
    status: "pending_approval",
    isWalkIn: false,
    recruiterEmail: "hiring-platform@zomato.com",
    recruiterName: "Ankit Verma (Engineering Manager)",
    selectedResume: "springboot.pdf",
    aiScoreBreakdown: { skillsMatch: 92, experienceMatch: 90, locationMatch: 90, techMatch: 88, salaryMatch: 90 },
    atsOptimization: {
      topJdKeywords: ["Java", "Spring Boot", "Redis", "gRPC", "Kubernetes", "AWS"],
      matchedKeywords: ["Java", "Spring Boot", "Redis", "Kubernetes"],
      missingKeywords: ["gRPC"],
      atsCompatibilityScore: 88
    },
    aiExplanation: "Score: 89% (High). Strong alignment with Rahul's Spring Boot and Redis lock implementation. Remote option meets location preference.",
    draftSubject: "Application: SDE II Platform Engineering | 5 Years Experience | Rahul Sharma",
    draftBody: "Dear Ankit Verma,\n\nI am excited to apply for the SDE II Platform Engineering role at Zomato. Having built resilient Spring Boot microservices and integrated distributed Redis caching systems over the past 5 years, I greatly admire Zomato's real-time order dispatch scale...\n\nAttached is my resume (springboot.pdf).\n\nRegards,\nRahul Sharma"
  },
  {
    id: "job-phonepe",
    userId: "usr-1",
    title: "Backend Engineer - Java & UPI Ledger",
    company: "PhonePe",
    location: "Bangalore",
    experience: "4+ Years Exp",
    salary: "₹30L - ₹42L PA",
    source: "Instahyre",
    url: "https://instahyre.com/phonepe-backend-java",
    description: "Build ultra-secure UPI payment ledgers. Required: Java 17, Spring Boot, MySQL sharding, distributed tracing, and high concurrency.",
    postedDate: "Yesterday",
    detectedAt: "5h ago",
    matchScore: 91,
    status: "pending_approval",
    isWalkIn: false,
    recruiterEmail: "careers-tech@phonepe.com",
    recruiterName: "Siddharth Rao",
    selectedResume: "springboot.pdf",
    aiScoreBreakdown: { skillsMatch: 94, experienceMatch: 92, locationMatch: 100, techMatch: 90, salaryMatch: 95 },
    atsOptimization: {
      topJdKeywords: ["Java 17", "Spring Boot", "MySQL Sharding", "High Concurrency", "UPI Ledger"],
      matchedKeywords: ["Java 17", "Spring Boot", "MySQL", "High Concurrency"],
      missingKeywords: ["UPI Ledger"],
      atsCompatibilityScore: 91
    },
    aiExplanation: "Score: 91%. Perfect fit for Bangalore location and 5 years backend experience.",
    draftSubject: "Application: Backend Engineer Java | Rahul Sharma",
    draftBody: "Dear Siddharth Rao,\n\nPlease find my application attached for the Backend Engineer position at PhonePe."
  },
  {
    id: "job-swiggy",
    userId: "usr-1",
    title: "Software Engineer III (Backend)",
    company: "Swiggy",
    location: "Bangalore",
    experience: "4-7 Years Exp",
    salary: "₹28L - ₹36L PA",
    source: "Indeed",
    url: "https://indeed.co.in/swiggy-se3-java",
    description: "Core backend development using Java, Spring Boot, Kafka, Docker, Kubernetes.",
    postedDate: "Yesterday",
    detectedAt: "8h ago",
    matchScore: 86,
    status: "pending_approval",
    isWalkIn: false,
    recruiterEmail: "talent@swiggy.in",
    selectedResume: "java_backend_kafka.pdf",
    aiScoreBreakdown: { skillsMatch: 88, experienceMatch: 90, locationMatch: 100, techMatch: 85, salaryMatch: 85 },
    aiExplanation: "Score: 86%. Kafka override rule triggered.",
    draftSubject: "Application: SE III Backend | Rahul Sharma",
    draftBody: "Hi Swiggy Hiring Team,\n\nAttached is my resume for the Software Engineer III role."
  },
  // Walk-in Interview Drives
  {
    id: "walkin-wipro",
    userId: "usr-1",
    title: "Java Full Stack & Backend Mega Walk-in Drive",
    company: "Wipro Technologies",
    location: "Bangalore",
    experience: "3-7 Years Exp",
    source: "Naukri",
    url: "https://naukri.com/wipro-walkin-bangalore",
    description: "Direct Walk-in Interview for Java Spring Boot Microservices developers. Date: Today (25 June). Time: 09:30 AM - 03:00 PM. Venue: Wipro Sarjapur Road Campus, SJP-2, Gate 1, Bangalore. Contact Person: Ramesh K (HR Desk). Bring 2 copies of updated resume & Govt ID.",
    postedDate: "Today",
    detectedAt: "2h ago",
    matchScore: 88,
    status: "pending_approval",
    isWalkIn: true,
    selectedResume: "springboot.pdf",
    aiScoreBreakdown: { skillsMatch: 90, experienceMatch: 88, locationMatch: 100, techMatch: 86, salaryMatch: 80 },
    atsOptimization: {
      topJdKeywords: ["Walk-in Interview", "Java Spring Boot", "Microservices", "Bangalore"],
      matchedKeywords: ["Java", "Spring Boot", "Microservices", "Bangalore"],
      missingKeywords: [],
      atsCompatibilityScore: 95
    },
    aiExplanation: "Walk-in drive detected via NLP keyword signals: 'Direct Walk-in Interview', 'Venue', 'Bring updated resume'. Scheduled for Today starting 09:30 AM.",
    walkInDetails: {
      date: new Date().toISOString().split('T')[0],
      time: "09:30 AM - 03:00 PM",
      venue: "Wipro Sarjapur Road Campus, SJP-2, Gate 1, Bangalore",
      contactPerson: "Ramesh K (HR Desk)",
      requirements: "Java 17, Spring Boot, Microservices, 3+ years experience. Bring Govt ID.",
      userStatus: "upcoming"
    }
  },
  {
    id: "walkin-tcs",
    userId: "usr-1",
    title: "TCS Java Platform Direct Spot Offer Drive",
    company: "Tata Consultancy Services (TCS)",
    location: "Bangalore",
    experience: "4-8 Years Exp",
    source: "Naukri",
    url: "https://naukri.com/tcs-spot-offer-walkin",
    description: "TCS Mega Walk-in Drive for Senior Java Backend Engineers. Spot Offer for immediate joiners. Date: This Saturday 28 June. Time: 10:00 AM - 04:00 PM. Venue: TCS Vydehi RC, Whitefield, Bangalore. Contact: TCS Talent Acquisition.",
    postedDate: "2 days ago",
    detectedAt: "12h ago",
    matchScore: 85,
    status: "pending_approval",
    isWalkIn: true,
    selectedResume: "generic.pdf",
    aiScoreBreakdown: { skillsMatch: 85, experienceMatch: 88, locationMatch: 100, techMatch: 82, salaryMatch: 80 },
    aiExplanation: "Spot offer walk-in drive detected in Whitefield Bangalore for June 28.",
    walkInDetails: {
      date: "2026-06-28",
      time: "10:00 AM - 04:00 PM",
      venue: "TCS Vydehi RC, Whitefield, Bangalore",
      contactPerson: "TCS Talent Acquisition Team",
      requirements: "Java, Spring Boot, SQL, Microservices.",
      userStatus: "upcoming"
    }
  },
  {
    id: "walkin-infosys",
    userId: "usr-1",
    title: "Infosys Direct Interview - Spring Boot & Cloud Native",
    company: "Infosys",
    location: "Hyderabad",
    experience: "4-8 Years Exp",
    source: "LinkedIn Alert",
    url: "https://linkedin.com/infosys-walkin-hyd",
    description: "Open House Interview on Monday 30 June at 10:00 AM. Venue: Infosys Pocharam Campus, Building 12, Hyderabad. Skills: Java, Apache Kafka, Docker.",
    postedDate: "3 days ago",
    detectedAt: "1d ago",
    matchScore: 84,
    status: "pending_approval",
    isWalkIn: true,
    selectedResume: "java_backend_kafka.pdf",
    aiScoreBreakdown: { skillsMatch: 86, experienceMatch: 85, locationMatch: 85, techMatch: 86, salaryMatch: 80 },
    aiExplanation: "Walk-in drive detected in Hyderabad for June 30.",
    walkInDetails: {
      date: "2026-06-30",
      time: "10:00 AM - 02:00 PM",
      venue: "Infosys Pocharam Campus, Building 12, Hyderabad",
      contactPerson: "Srinivas Rao (HR)",
      requirements: "Java 17, Kafka, Cloud Architecture.",
      userStatus: "upcoming"
    }
  },
  // Already Approved & Sent
  {
    id: "job-freshworks",
    userId: "usr-1",
    title: "Lead Backend Engineer (Java & Microservices)",
    company: "Freshworks",
    location: "Chennai / Remote",
    experience: "4-7 Years Exp",
    salary: "₹32L - ₹40L PA",
    source: "Wellfound",
    url: "https://wellfound.com/freshworks-lead-java",
    description: "Build high-speed SaaS APIs.",
    postedDate: "3 days ago",
    detectedAt: "2d ago",
    matchScore: 92,
    status: "approved_sent",
    isWalkIn: false,
    recruiterEmail: "careers@freshworks.com",
    selectedResume: "springboot.pdf",
    aiScoreBreakdown: { skillsMatch: 95, experienceMatch: 90, locationMatch: 95, techMatch: 92, salaryMatch: 90 },
    aiExplanation: "Approved by Rahul Sharma via Telegram Bot button. Sent via Gmail OAuth API.",
    draftSubject: "Application: Lead Backend Engineer - Rahul Sharma",
    draftBody: "Delivered successfully."
  }
];

export const initialApplications: Application[] = [
  {
    id: "app-1",
    userId: "usr-1",
    jobId: "job-freshworks",
    company: "Freshworks",
    roleTitle: "Lead Backend Engineer (Java)",
    sentAt: "24 June 2:15 PM",
    recipientEmail: "careers@freshworks.com",
    subject: "Application: Lead Backend Engineer - Rahul Sharma",
    resumeUsed: "springboot.pdf",
    status: "opened",
    gmailMessageId: "msg_18fa92b492a"
  },
  {
    id: "app-2",
    userId: "usr-1",
    jobId: "job-juspay",
    company: "Juspay",
    roleTitle: "SDE II - Functional Java & Kafka",
    sentAt: "22 June 11:30 AM",
    recipientEmail: "talent@juspay.in",
    subject: "Application: SDE II Backend - Rahul Sharma",
    resumeUsed: "java_backend_kafka.pdf",
    status: "interview_scheduled",
    gmailMessageId: "msg_18fa11c998"
  },
  {
    id: "app-3",
    userId: "usr-1",
    jobId: "job-chargebee",
    company: "Chargebee",
    roleTitle: "Backend Developer (Spring Boot)",
    sentAt: "20 June 4:45 PM",
    recipientEmail: "recruiting@chargebee.com",
    subject: "Application: Backend Developer - Rahul Sharma",
    resumeUsed: "springboot.pdf",
    status: "replied",
    gmailMessageId: "msg_18f9882a1b"
  },
  {
    id: "app-4",
    userId: "usr-1",
    jobId: "job-atlassian",
    company: "Atlassian",
    roleTitle: "Senior Backend Engineer (Platform)",
    sentAt: "18 June 10:10 AM",
    recipientEmail: "hiring@atlassian.com",
    subject: "Application: Senior Backend Engineer - Rahul Sharma",
    resumeUsed: "microservices.pdf",
    status: "offer_received",
    gmailMessageId: "msg_18f87711c"
  }
];

export const initialLogs: LogEntry[] = [
  {
    id: "log-1",
    userId: "usr-1",
    timestamp: "Today 07:15:00",
    level: "INFO",
    module: "SCHEDULER",
    message: "Celery Beat per-user cron trigger fired for usr-1 (Rahul Sharma). Initiating isolated job discovery."
  },
  {
    id: "log-2",
    userId: "usr-1",
    timestamp: "Today 07:15:02",
    level: "INFO",
    module: "SCRAPER",
    message: "Adzuna API Adapter fetched 48 structured India job records. Evaluated against user knowledgebase."
  },
  {
    id: "log-3",
    userId: "usr-1",
    timestamp: "Today 07:15:05",
    level: "INFO",
    module: "SCRAPER",
    message: "LinkedIn Alert Forwarder scanned 6 forwarded Gmail emails in inbox. Extracted 2 structured JD URLs."
  },
  {
    id: "log-4",
    userId: "usr-1",
    timestamp: "Today 07:15:09",
    level: "INFO",
    module: "MATCHER",
    message: "AI Knowledgebase Matcher scored 18 jobs. 4 jobs passed >=80% gate. 3 walk-in spot offer drives indexed."
  },
  {
    id: "log-5",
    userId: "usr-1",
    timestamp: "Today 07:15:12",
    level: "INFO",
    module: "GMAIL",
    message: "Dispatched Telegram inline approval buttons (Approve / Reject) for Razorpay (94%) & PhonePe (91%)."
  }
];

export const initialStatus: AgentStatus = {
  userId: "usr-1",
  isRunning: true,
  lastScanAt: "07:15 Today",
  nextScanAt: "1h 45m",
  jobsDiscoveredToday: 148,
  highMatchesToday: 22,
  applicationsSentToday: 38,
  pendingApprovalsCount: 5,
  duplicatesSkippedToday: 42,
  errorsLoggedToday: 0
};

export const initialReportSummary: ReportSummary = {
  totalJobsFound: 482,
  totalApplicationsSent: 38,
  approvalRate: 86.4,
  emailDeliverySuccessRate: 98.2,
  avgMatchScore: 89.5,
  walkInsAttended: 3,
  topCompaniesApplied: [
    { name: "Freshworks", count: 4 },
    { name: "Razorpay", count: 3 },
    { name: "Juspay", count: 3 },
    { name: "PhonePe", count: 2 },
    { name: "Atlassian", count: 2 }
  ],
  resumePerformance: [
    { fileName: "springboot.pdf", selectionShare: 45, avgScore: 88 },
    { fileName: "java_backend_kafka.pdf", selectionShare: 32, avgScore: 92 },
    { fileName: "microservices.pdf", selectionShare: 15, avgScore: 89 },
    { fileName: "generic.pdf", selectionShare: 8, avgScore: 83 }
  ]
};
