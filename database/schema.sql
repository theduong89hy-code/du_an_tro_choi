-- =====================================================================
-- DATABASE SCHEMA: PRIMARY SCHOOL INTERACTIVE LEARNING PLATFORM
-- Curriculum: "Kết nối tri thức với cuộc sống" (Grades 1 to 5)
-- Target RDBMS: PostgreSQL 14+
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ---------------------------------------------------------------------
-- 1. ENUM TYPES
-- ---------------------------------------------------------------------
CREATE TYPE user_role AS ENUM ('STUDENT', 'TEACHER', 'PARENT', 'ADMIN');
CREATE TYPE grade_level AS ENUM ('GRADE_1', 'GRADE_2', 'GRADE_3', 'GRADE_4', 'GRADE_5');
CREATE TYPE game_type AS ENUM (
    'MATH_BUBBLE',         -- Bắn bóng toán học (Ôn tập số, phép tính, phân số)
    'WORD_MATCHING',       -- Ghép từ & Điền từ Tiếng Việt
    'QUIZ_EXPLORER',       -- Đố vui khám phá Tự nhiên & Xã hội / Lịch sử / Địa lý
    'ETHICS_SORTER',       -- Phân loại hành vi đúng/sai môn Đạo đức
    'TECH_PUZZLE',         -- Ghép hình & Trắc nghiệm Công nghệ & Tin học
    'ENGLISH_CHALLENGE'    -- Thử thách Tiếng Anh
);
CREATE TYPE difficulty_level AS ENUM ('EASY', 'MEDIUM', 'HARD', 'EXPERT');

-- ---------------------------------------------------------------------
-- 2. USERS & AUTHENTICATION
-- ---------------------------------------------------------------------
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(255) DEFAULT '/avatars/default_student.png',
    role user_role NOT NULL DEFAULT 'STUDENT',
    grade_level grade_level DEFAULT 'GRADE_1',
    total_xp INT DEFAULT 0,
    current_streak INT DEFAULT 0,
    max_streak INT DEFAULT 0,
    last_active_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_total_xp ON users(total_xp DESC);

-- ---------------------------------------------------------------------
-- 3. CLASSES & ENROLLMENT (Dành cho Giáo viên & Lớp học)
-- ---------------------------------------------------------------------
CREATE TABLE classes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    class_code VARCHAR(10) UNIQUE NOT NULL,
    class_name VARCHAR(100) NOT NULL, -- e.g., "Lớp 3A1"
    grade_level grade_level NOT NULL,
    teacher_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    school_year VARCHAR(20) DEFAULT '2025-2026',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE class_students (
    class_id UUID REFERENCES classes(id) ON DELETE CASCADE,
    student_id UUID REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (class_id, student_id)
);

-- ---------------------------------------------------------------------
-- 4. CURRICULUM MANAGEMENT (Cây thư mục Sách Giáo Khoa Kết Nối Tri Thức)
-- ---------------------------------------------------------------------
CREATE TABLE subjects (
    id VARCHAR(50) PRIMARY KEY, -- e.g., 'math', 'vietnamese', 'ethics', 'nature_society', 'technology', 'english'
    name_vi VARCHAR(100) NOT NULL,
    icon_name VARCHAR(50) NOT NULL,
    theme_color VARCHAR(30) DEFAULT '#4F46E5',
    description TEXT,
    order_index INT DEFAULT 0
);

CREATE TABLE chapters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id VARCHAR(50) REFERENCES subjects(id) ON DELETE CASCADE,
    grade_level grade_level NOT NULL,
    chapter_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(subject_id, grade_level, chapter_number)
);

CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
    lesson_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    order_index INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_lessons_chapter ON lessons(chapter_id);

-- ---------------------------------------------------------------------
-- 5. GAME ENGINE & QUESTION BANK
-- ---------------------------------------------------------------------
CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    game_type game_type NOT NULL,
    difficulty difficulty_level DEFAULT 'EASY',
    max_score INT DEFAULT 100,
    time_limit_seconds INT DEFAULT 180,
    xp_reward INT DEFAULT 50,
    description TEXT,
    instructions TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_games_lesson ON games(lesson_id);
CREATE INDEX idx_games_type ON games(game_type);

CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID REFERENCES games(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    media_url VARCHAR(255), -- Hình ảnh/âm thanh gợi ý
    question_type VARCHAR(30) DEFAULT 'MULTIPLE_CHOICE', -- MULTIPLE_CHOICE, BUBBLE_MATH, MATCHING, SORTING
    points INT DEFAULT 10,
    explanation TEXT,
    order_index INT DEFAULT 0
);

CREATE TABLE question_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
    answer_text TEXT NOT NULL,
    media_url VARCHAR(255),
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    matching_pair_id VARCHAR(50) -- Dành cho trò chơi nối từ / nối hình
);

-- ---------------------------------------------------------------------
-- 6. STUDENT PROGRESS, SCORES & ANALYTICS
-- ---------------------------------------------------------------------
CREATE TABLE game_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    score INT NOT NULL DEFAULT 0,
    xp_earned INT NOT NULL DEFAULT 0,
    correct_count INT DEFAULT 0,
    wrong_count INT DEFAULT 0,
    duration_seconds INT DEFAULT 0,
    is_completed BOOLEAN DEFAULT TRUE,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sessions_student ON game_sessions(student_id);
CREATE INDEX idx_sessions_game ON game_sessions(game_id);

-- ---------------------------------------------------------------------
-- 7. GAMIFICATION & BADGES (Huy hiệu & Đổi quà)
-- ---------------------------------------------------------------------
CREATE TABLE badges (
    id VARCHAR(50) PRIMARY KEY, -- e.g., 'math_wizard_1', 'streak_master_7'
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    icon_url VARCHAR(255) NOT NULL,
    category VARCHAR(50) DEFAULT 'ACHIEVEMENT',
    required_xp INT DEFAULT 0
);

CREATE TABLE student_badges (
    student_id UUID REFERENCES users(id) ON DELETE CASCADE,
    badge_id VARCHAR(50) REFERENCES badges(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id, badge_id)
);

-- ---------------------------------------------------------------------
-- 8. VIEWS FOR LEADERBOARD & ANALYTICS
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_leaderboard_global AS
SELECT 
    u.id AS student_id,
    u.full_name,
    u.avatar_url,
    u.grade_level,
    u.total_xp,
    u.current_streak,
    COUNT(DISTINCT gs.id) AS total_games_played
FROM users u
LEFT JOIN game_sessions gs ON u.id = gs.student_id
WHERE u.role = 'STUDENT'
GROUP BY u.id, u.full_name, u.avatar_url, u.grade_level, u.total_xp, u.current_streak
ORDER BY u.total_xp DESC;
