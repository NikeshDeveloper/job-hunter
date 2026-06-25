-- ============================================================================
-- AI Job Hunter Agent - PostgreSQL Production Schema
-- Version: 2.1.0
-- Description: Tracks jobs, walk-ins, AI scoring breakdowns, Gmail applications,
--              resumes metadata, and scraper logs.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Companies Table
CREATE TABLE IF NOT EXISTS companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) UNIQUE NOT NULL,
    domain VARCHAR(255),
    company_type VARCHAR(100) DEFAULT 'Product', -- MNC, Startup, Product
    headquarters VARCHAR(255),
    is_excluded BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Recruiters Table
CREATE TABLE IF NOT EXISTS recruiters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    linkedin_url TEXT,
    source VARCHAR(100) DEFAULT 'JD_EXTRACTION',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Resumes Table
CREATE TABLE IF NOT EXISTS resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name VARCHAR(255) UNIQUE NOT NULL,
    file_path TEXT NOT NULL,
    target_focus VARCHAR(255) NOT NULL, -- Spring Boot, Kafka, Microservices
    skills_tags TEXT[],
    usage_count INTEGER DEFAULT 0,
    last_used_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Jobs Table
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_hash VARCHAR(64) UNIQUE NOT NULL, -- Deduplication hash
    title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    location VARCHAR(255) NOT NULL,
    experience_range VARCHAR(100),
    salary_offered VARCHAR(100),
    source_board VARCHAR(100) NOT NULL, -- Naukri, LinkedIn Alert, Indeed, etc.
    job_url TEXT NOT NULL,
    description TEXT NOT NULL,
    match_score NUMERIC(5,2) DEFAULT 0.00,
    status VARCHAR(50) DEFAULT 'pending_approval', 
    -- pending_approval, approved_sent, rejected, duplicate, error, email_not_found
    is_walk_in BOOLEAN DEFAULT FALSE,
    recruiter_email VARCHAR(255),
    selected_resume_name VARCHAR(255) REFERENCES resumes(file_name) ON DELETE SET NULL,
    ai_explanation TEXT,
    draft_subject TEXT,
    draft_body TEXT,
    detected_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    posted_at TIMESTAMP WITH TIME ZONE
);

-- 5. AI Scores Breakdown Table
CREATE TABLE IF NOT EXISTS ai_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
    overall_score NUMERIC(5,2) NOT NULL,
    skills_match NUMERIC(5,2) NOT NULL,
    experience_match NUMERIC(5,2) NOT NULL,
    location_match NUMERIC(5,2) NOT NULL,
    technology_match NUMERIC(5,2) NOT NULL,
    salary_match NUMERIC(5,2) NOT NULL,
    llm_model_used VARCHAR(100) DEFAULT 'gemini-2.5-flash',
    evaluated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Walk-in Events Table
CREATE TABLE IF NOT EXISTS walk_in_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    role_title VARCHAR(255) NOT NULL,
    event_date DATE NOT NULL,
    event_time VARCHAR(100) NOT NULL,
    venue_address TEXT NOT NULL,
    contact_person VARCHAR(255),
    eligibility_criteria TEXT,
    user_status VARCHAR(50) DEFAULT 'upcoming', -- upcoming, attending, attended, skipped
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Sent Applications & Email Logs
CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
    company_name VARCHAR(255) NOT NULL,
    role_title VARCHAR(255) NOT NULL,
    recipient_email VARCHAR(255) NOT NULL,
    subject TEXT NOT NULL,
    email_body TEXT NOT NULL,
    resume_attached VARCHAR(255) NOT NULL,
    gmail_message_id VARCHAR(255),
    gmail_thread_id VARCHAR(255),
    application_status VARCHAR(50) DEFAULT 'delivered',
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Notifications History Table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    channel VARCHAR(50) DEFAULT 'TELEGRAM', -- TELEGRAM, EMAIL
    notification_type VARCHAR(100) NOT NULL, -- HIGH_MATCH_JOB, WALKIN_TODAY, DAILY_SUMMARY
    title VARCHAR(255) NOT NULL,
    payload JSONB NOT NULL,
    is_sent BOOLEAN DEFAULT TRUE,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. System Errors Log
CREATE TABLE IF NOT EXISTS system_errors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module VARCHAR(100) NOT NULL, -- SCRAPER, GMAIL, MATCHER, SCHEDULER
    error_type VARCHAR(255) NOT NULL,
    error_message TEXT NOT NULL,
    stack_trace TEXT,
    retry_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_match_score ON jobs(match_score DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_detected_at ON jobs(detected_at DESC);
CREATE INDEX IF NOT EXISTS idx_walkin_date ON walk_in_events(event_date);
CREATE INDEX IF NOT EXISTS idx_applications_sent_at ON applications(sent_at DESC);

-- VIEW: Upcoming Walk-in Calendar View
CREATE OR REPLACE VIEW view_upcoming_walkins AS
SELECT 
    w.id,
    w.event_date,
    w.event_time,
    w.company_name,
    w.role_title,
    w.venue_address,
    w.user_status,
    j.match_score,
    j.job_url
FROM walk_in_events w
JOIN jobs j ON w.job_id = j.id
WHERE w.event_date >= CURRENT_DATE
ORDER BY w.event_date ASC, w.event_time ASC;
