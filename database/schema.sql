-- ============================================================
-- Smart Student Counselling System — PostgreSQL Schema
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ---------- STUDENTS ----------
CREATE TABLE IF NOT EXISTS students (
    student_id      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    google_id       VARCHAR(255) UNIQUE NOT NULL,
    name            VARCHAR(150) NOT NULL,
    gmail           VARCHAR(150) UNIQUE NOT NULL,
    avatar_url      TEXT,
    education_level VARCHAR(100),      -- e.g. Matric, FSc, ICS, BS
    interest        VARCHAR(100),      -- e.g. Computer, Medical, Business
    city            VARCHAR(100),
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- ADMINS ----------
CREATE TABLE IF NOT EXISTS admins (
    admin_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            VARCHAR(150) NOT NULL,
    email           VARCHAR(150) UNIQUE NOT NULL,
    password_hash   VARCHAR(255) NOT NULL,
    role            VARCHAR(50) NOT NULL DEFAULT 'admin',
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- UNIVERSITIES ----------
CREATE TABLE IF NOT EXISTS universities (
    university_id   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            VARCHAR(200) NOT NULL,
    city            VARCHAR(100),
    merit           VARCHAR(50),        -- e.g. "82%"
    programs        TEXT[],             -- array of programs offered
    website         TEXT,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- SCHOLARSHIPS ----------
CREATE TABLE IF NOT EXISTS scholarships (
    scholarship_id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            VARCHAR(200) NOT NULL,
    eligibility     TEXT,
    deadline        DATE,
    provider        VARCHAR(150),
    link            TEXT,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- QUESTIONS ----------
CREATE TABLE IF NOT EXISTS questions (
    question_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id      UUID NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    question_text   TEXT NOT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- ANSWERS ----------
CREATE TABLE IF NOT EXISTS answers (
    answer_id       UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id     UUID NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    ai_response     TEXT NOT NULL,
    source          VARCHAR(50) DEFAULT 'gemini', -- gemini | rule-based
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- AI KNOWLEDGE BASE (editable by admin) ----------
CREATE TABLE IF NOT EXISTS ai_knowledge_base (
    kb_id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    topic           VARCHAR(150) NOT NULL,
    keywords        TEXT[],
    guidance        TEXT NOT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ---------- INDEXES ----------
CREATE INDEX IF NOT EXISTS idx_questions_student ON questions(student_id);
CREATE INDEX IF NOT EXISTS idx_answers_question ON answers(question_id);
CREATE INDEX IF NOT EXISTS idx_students_gmail ON students(gmail);

-- ---------- SEED DATA ----------
INSERT INTO universities (name, city, merit, programs, website) VALUES
('University of the Punjab (PU)', 'Lahore', '80%', ARRAY['BS Computer Science','MBBS','BBA'], 'https://pu.edu.pk'),
('Islamia University of Bahawalpur (IUB)', 'Bahawalpur', '65%', ARRAY['BS Computer Science','BS IT','BBA'], 'https://iub.edu.pk'),
('University of Engineering & Technology (UET)', 'Lahore', '85%', ARRAY['BSc Electrical Engineering','BSc Civil Engineering'], 'https://uet.edu.pk'),
('COMSATS University', 'Islamabad', '70%', ARRAY['BS Computer Science','BS Software Engineering'], 'https://comsats.edu.pk'),
('FAST NUCES', 'Multiple Cities', '75%', ARRAY['BS Computer Science','BS AI'], 'https://nu.edu.pk')
ON CONFLICT DO NOTHING;

INSERT INTO scholarships (name, eligibility, provider, link) VALUES
('HEC Need-Based Scholarship', 'Family income below threshold, 60%+ marks', 'HEC', 'https://hec.gov.pk'),
('Ehsaas Undergraduate Scholarship', 'Financially deserving students', 'Government of Pakistan', 'https://ehsaas.gov.pk'),
('PEEF Scholarship', 'Punjab domicile, merit + need based', 'PEEF', 'https://peef.org.pk')
ON CONFLICT DO NOTHING;

INSERT INTO ai_knowledge_base (topic, keywords, guidance) VALUES
('Matric ke baad kya karun', ARRAY['matric','after matric','field selection'],
 'Matric ke baad aap apne interest ke mutabiq field choose karein: Computer se interest hai to ICS ya FSc Pre-Engineering, Doctor banna hai to FSc Pre-Medical, Business mein interest hai to ICom.'),
('ICS ya FSc', ARRAY['ics','fsc','pre-engineering'],
 'Agar aapko Computer Science, Programming ya IT mein interest hai to ICS behtar hai. Agar Engineering (Mechanical, Civil, Electrical) mein jana hai to FSc Pre-Engineering behtar hai.'),
('Scholarship kaise milegi', ARRAY['scholarship','financial aid'],
 'Pakistan mein HEC, Ehsaas aur PEEF scholarships available hain. Inke liye apply karne ke liye respective websites par form submit karein aur required documents (income certificate, marksheets) attach karein.')
ON CONFLICT DO NOTHING;
