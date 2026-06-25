import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { 
  initialProfile, 
  initialConfig, 
  initialResumes, 
  initialJobs, 
  initialApplications, 
  initialLogs, 
  initialStatus 
} from "./src/server/db.js";
import { Job, AppConfig, DeveloperProfile, ResumeFile, Application } from "./src/types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory state database
let profile = { ...initialProfile };
let config = { ...initialConfig };
let resumes = [ ...initialResumes ];
let jobs = [ ...initialJobs ];
let applications = [ ...initialApplications ];
let logs = [ ...initialLogs ];
let status = { ...initialStatus };

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ==================== REST API ENDPOINTS ====================

  // 1. Get Dashboard Overview Stats
  app.get("/api/status", (req, res) => {
    status.pendingApprovalsCount = jobs.filter(j => j.status === 'pending_approval').length;
    res.json({
      status,
      profile,
      config
    });
  });

  // 2. Get Discovered Jobs Queue
  app.get("/api/jobs", (req, res) => {
    const { status: filterStatus, source, search } = req.query;
    let filtered = [...jobs];
    
    if (filterStatus && filterStatus !== 'all') {
      filtered = filtered.filter(j => j.status === filterStatus);
    }
    if (source && source !== 'all') {
      filtered = filtered.filter(j => j.source === source);
    }
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(q) || 
        j.company.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q)
      );
    }
    res.json(filtered);
  });

  // 3. Get Walk-in Events Schedule
  app.get("/api/walkins", (req, res) => {
    const walkins = jobs.filter(j => j.isWalkIn && j.walkInDetails);
    res.json(walkins);
  });

  // 4. Get Sent Applications History
  app.get("/api/applications", (req, res) => {
    res.json(applications);
  });

  // 5. Get Resumes List
  app.get("/api/resumes", (req, res) => {
    res.json(resumes);
  });

  // 6. Get System Logs
  app.get("/api/logs", (req, res) => {
    res.json(logs);
  });

  // 7. Trigger Manual Scan (Simulates Python APScheduler worker cycle)
  app.post("/api/scan", (req, res) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add simulated newly discovered job
    const newJob: Job = {
      id: `job-${Date.now()}`,
      userId: "usr-1",
      title: "Backend Lead - Java & Microservices",
      company: "Flipkart",
      location: "Bangalore",
      experience: "3-6 Years Exp",
      salary: "₹30L - ₹42L PA",
      source: "Adzuna API",
      url: "https://adzuna.in/jobs/details/flipkart-java-lead",
      description: "Looking for an engineer with strong Java 17, Spring Boot, Kafka, and high availability systems background.",
      postedDate: "Just now",
      detectedAt: "Just now",
      matchScore: 94,
      status: "pending_approval",
      isWalkIn: false,
      recruiterEmail: "backend-hiring@flipkart.com",
      recruiterName: "Vikram Sethi",
      selectedResume: "java_backend_kafka.pdf",
      aiScoreBreakdown: {
        skillsMatch: 98,
        experienceMatch: 95,
        locationMatch: 100,
        techMatch: 92,
        salaryMatch: 88
      },
      aiExplanation: "Top tier match (94%). Flipkart's supply chain team requires high throughput Kafka message processing and Spring Boot microservices.",
      draftSubject: "Application: Backend Lead (Java) - Rahul Sharma",
      draftBody: "Hi Vikram,\n\nI am applying for the Backend Lead position..."
    };

    jobs.unshift(newJob);
    status.jobsDiscoveredToday += 12;
    status.highMatchesToday += 3;
    status.lastScanAt = `${nowTime} Today`;
    status.nextScanAt = "1h 59m";
    status.pendingApprovalsCount = jobs.filter(j => j.status === 'pending_approval').length;

    logs.unshift({
      id: `log-${Date.now()}`,
      userId: "usr-1",
      timestamp: `Today ${nowTime}`,
      level: "INFO",
      module: "SCRAPER",
      message: "MANUAL SCAN TRIGGERED: Adzuna & Naukri adapters discovered 12 new Java postings. 1 high match added to approval queue."
    });

    res.json({ message: "Scan cycle completed successfully", status });
  });

  // 8. Approve & Send Job Application (Gmail OAuth simulation)
  app.post("/api/jobs/:id/approve", (req, res) => {
    const jobId = req.params.id;
    const job = jobs.find(j => j.id === jobId);
    
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    job.status = "approved_sent";
    status.applicationsSentToday += 1;
    status.pendingApprovalsCount = jobs.filter(j => j.status === 'pending_approval').length;

    // Increment resume usage
    const resFile = resumes.find(r => r.fileName === job.selectedResume);
    if (resFile) {
      resFile.usageCount += 1;
      resFile.lastUsed = "Just now";
    }

    const newApp: Application = {
      id: `app-${Date.now()}`,
      userId: job.userId || "usr-1",
      jobId: job.id,
      company: job.company,
      roleTitle: job.title,
      sentAt: "Just now",
      recipientEmail: job.recruiterEmail || "hr@company.com",
      subject: job.draftSubject || `Application for ${job.title}`,
      resumeUsed: job.selectedResume,
      status: "delivered",
      gmailMessageId: `msg_${Math.random().toString(36).substring(2, 10)}`
    };
    applications.unshift(newApp);

    logs.unshift({
      id: `log-${Date.now()}`,
      userId: job.userId || "usr-1",
      timestamp: new Date().toLocaleTimeString(),
      level: "INFO",
      module: "GMAIL",
      message: `HUMAN APPROVED: Sent application to ${job.company} (${job.recruiterEmail || 'HR'}) with attachment ${job.selectedResume}.`
    });

    res.json({ success: true, job, application: newApp });
  });

  // 9. Reject Job
  app.post("/api/jobs/:id/reject", (req, res) => {
    const jobId = req.params.id;
    const job = jobs.find(j => j.id === jobId);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }
    job.status = "rejected";
    status.pendingApprovalsCount = jobs.filter(j => j.status === 'pending_approval').length;
    res.json({ success: true, job });
  });

  // 10. Update Config
  app.put("/api/config", (req, res) => {
    config = { ...config, ...req.body };
    res.json({ success: true, config });
  });

  // 11. Update Profile
  app.put("/api/profile", (req, res) => {
    profile = { ...profile, ...req.body };
    res.json({ success: true, profile });
  });

  // 12. Send Daily Morning Walk-in Summary Notification Simulation
  app.post("/api/notifications/walkin-summary", (req, res) => {
    logs.unshift({
      id: `log-${Date.now()}`,
      userId: "usr-1",
      timestamp: new Date().toLocaleTimeString(),
      level: "INFO",
      module: "SCHEDULER",
      message: "TELEGRAM ALERT SENT: Daily morning walk-in summary dispatched to Rahul (2 upcoming drives in Bangalore & Chennai)."
    });
    res.json({ success: true, message: "Morning walk-in notification dispatched to Telegram channel" });
  });

  // ==================== VITE MIDDLEWARE SETUP ====================
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Job Hunter Agent running on http://localhost:${PORT}`);
  });
}

startServer();
