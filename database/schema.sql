-- ============================================================================
-- AI Job Hunter Agent — PostgreSQL Database Schema (Production Ready)
-- Developer Profile: Java Backend Developer (4 Years Experience)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Companies table
CREATE TABLE IF NOT EXISTS companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    domain VARCHAR(255),
    company_type VARCHAR(100) DEFAULT 'Product', -- Product, MNC, Startup, Service
    location_hq VARCHAR(100),
    preferred_score INT DEFAULT 85,
    is_excluded BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Recruiters table
CREATE TABLE IF NOT EXISTS recruiters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    linkedin_url VARCHAR(512),
    title VARCHAR(255),
    source_found VARCHAR(100), -- AI JD Extraction, Hunter API, LinkedIn
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Resumes metadata table
CREATE TABLE IF NOT EXISTS resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name VARCHAR(255) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    target_skills TEXT[], -- e.g. {'Spring Boot', 'Kafka', 'Microservices'}
    description TEXT,
    times_used INT DEFAULT 0,
    success_rate NUMERIC(5,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Jobs table (discovered from Naukri, Indeed, LinkedIn Alert, Adzuna, Walk-in)
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id_source VARCHAR(255),
    title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    location VARCHAR(255) NOT NULL,
    source_adapter VARCHAR(100) NOT NULL, -- Naukri, Indeed, Adzuna, WalkInDetector, LinkedIn
    job_url TEXT NOT NULL,
    description TEXT NOT NULL,
    min_experience INT,
    max_experience INT,
    salary_range VARCHAR(100),
    match_score INT NOT NULL, -- Percentage 0-100
    is_walk_in BOOLEAN DEFAULT FALSE,
    dedup_hash VARCHAR(64) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING_APPROVAL', -- DISCOVERED, PENDING_APPROVAL, REJECTED, APPLIED, SKIPPED, ERROR
    rejection_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- AI Scoring detailed breakdown table
CREATE TABLE IF NOT EXISTS ai_scores (
    job_id UUID PRIMARY KEY REFERENCES jobs(id) ON DELETE CASCADE,
    overall_score INT NOT NULL,
    skills_match INT NOT NULL,
    experience_match INT NOT NULL,
    location_match INT NOT NULL,
    technology_match INT NOT NULL,
    salary_match INT NOT NULL,
    ai_reasoning TEXT NOT NULL,
    recommended_resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
    extracted_recruiter_email VARCHAR(255),
    walk_in_signal_detected BOOLEAN DEFAULT FALSE,
    scored_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Walk-in Drive Events table
CREATE TABLE IF NOT EXISTS walk_in_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    role_title VARCHAR(255) NOT NULL,
    drive_date DATE NOT NULL,
    drive_time VARCHAR(100),
    venue_address TEXT NOT NULL,
    contact_person VARCHAR(255),
    eligibility_criteria TEXT,
    status VARCHAR(50) DEFAULT 'UPCOMING', -- UPCOMING, TODAY, ATTENDED, APPLIED, MISSED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Sent Applications table
CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    role_title VARCHAR(255) NOT NULL,
    resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
    recruiter_email VARCHAR(255),
    cover_letter_body TEXT NOT NULL,
    email_subject VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'SENT', -- SENT, INTERVIEWING, REJECTED, OFFER, GHOSTED
    applied_via VARCHAR(100) DEFAULT 'Gmail OAuth 2.0 API',
    approved_by_user BOOLEAN DEFAULT TRUE,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Email Logs table
CREATE TABLE IF NOT EXISTS email_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    application_id UUID REFERENCES applications(id) ON DELETE CASCADE,
    recipient_email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL, -- SUCCESS, FAILED, RETRYING, NO_RECIPIENT_FOUND
    provider_response TEXT,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Notifications table (Telegram / Email)
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    notification_type VARCHAR(100) NOT NULL, -- HIGH_MATCH_JOB, WALKIN_TODAY, APP_SENT, APP_FAILED, MORNING_SUMMARY
    channel VARCHAR(50) DEFAULT 'TELEGRAM', -- TELEGRAM, EMAIL
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Errors table (full context logging)
CREATE TABLE IF NOT EXISTS errors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module VARCHAR(100) NOT NULL, -- Scraper, AI Matcher, Gmail API, Scheduler
    error_type VARCHAR(100) NOT NULL,
    error_message TEXT NOT NULL,
    stack_trace TEXT,
    context_payload JSONB,
    occurred_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for fast querying
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_match_score ON jobs(match_score DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_walkins_date ON walk_in_events(drive_date);
CREATE INDEX IF NOT EXISTS idx_applications_sent_at ON applications(sent_at DESC);
