const { DatabaseSync } = require('node:sqlite');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'its-mine-neet-cracker')
  : path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'neet_cracker.db');
const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS student_profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL DEFAULT 'Future Doctor',
      target_year INTEGER NOT NULL DEFAULT 2027,
      target_score INTEGER NOT NULL DEFAULT 680,
      daily_goal_hours REAL NOT NULL DEFAULT 8,
      exam_date TEXT NOT NULL DEFAULT '2027-05-02',
      streak_days INTEGER NOT NULL DEFAULT 1,
      last_active_date TEXT,
      gemini_api_key TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS units (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      class_level TEXT NOT NULL,
      code TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      weightage_pct REAL NOT NULL DEFAULT 3.0,
      priority TEXT NOT NULL DEFAULT 'High',
      status TEXT NOT NULL DEFAULT 'not_started',
      confidence INTEGER NOT NULL DEFAULT 2,
      hours_logged REAL NOT NULL DEFAULT 0,
      guidance_summary TEXT NOT NULL,
      key_points_json TEXT NOT NULL DEFAULT '[]',
      common_traps_json TEXT NOT NULL DEFAULT '[]',
      study_order INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unit_id INTEGER NOT NULL REFERENCES units(id) ON DELETE CASCADE,
      subject TEXT NOT NULL,
      topic TEXT NOT NULL,
      question_text TEXT NOT NULL,
      options_json TEXT NOT NULL,
      correct_index INTEGER NOT NULL,
      explanation TEXT NOT NULL,
      is_pyq INTEGER NOT NULL DEFAULT 0,
      pyq_year TEXT DEFAULT NULL,
      difficulty TEXT NOT NULL DEFAULT 'Medium',
      ncert_ref TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS tests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      test_type TEXT NOT NULL,
      week_key TEXT,
      scheduled_for TEXT,
      status TEXT NOT NULL DEFAULT 'scheduled',
      total_questions INTEGER NOT NULL,
      pyq_count INTEGER NOT NULL DEFAULT 0,
      duration_minutes INTEGER NOT NULL DEFAULT 45,
      question_ids_json TEXT NOT NULL,
      focus_units_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS test_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      test_id INTEGER NOT NULL REFERENCES tests(id) ON DELETE CASCADE,
      answers_json TEXT NOT NULL,
      score INTEGER NOT NULL,
      max_score INTEGER NOT NULL,
      correct_count INTEGER NOT NULL,
      wrong_count INTEGER NOT NULL,
      unattempted_count INTEGER NOT NULL,
      accuracy_pct REAL NOT NULL,
      negative_marks_lost INTEGER NOT NULL,
      time_spent_seconds INTEGER NOT NULL DEFAULT 0,
      subject_breakdown_json TEXT NOT NULL,
      unit_breakdown_json TEXT NOT NULL,
      pyq_accuracy_pct REAL NOT NULL DEFAULT 0,
      mentor_verdict TEXT NOT NULL,
      improvement_plan_json TEXT NOT NULL,
      submitted_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unit_id INTEGER REFERENCES units(id) ON DELETE SET NULL,
      subject TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      tags TEXT DEFAULT '',
      is_custom INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS flashcards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unit_id INTEGER REFERENCES units(id) ON DELETE SET NULL,
      subject TEXT NOT NULL,
      front TEXT NOT NULL,
      back TEXT NOT NULL,
      hint TEXT DEFAULT '',
      box_level INTEGER NOT NULL DEFAULT 1,
      next_review_date TEXT NOT NULL DEFAULT (date('now')),
      times_reviewed INTEGER NOT NULL DEFAULT 0,
      last_reviewed_at TEXT,
      is_custom INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS daily_tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_date TEXT NOT NULL,
      unit_id INTEGER REFERENCES units(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      task_type TEXT NOT NULL DEFAULT 'study',
      is_completed INTEGER NOT NULL DEFAULT 0,
      auto_generated INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS tutor_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL,
      topic TEXT DEFAULT '',
      unit_id INTEGER REFERENCES units(id) ON DELETE SET NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS study_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      log_date TEXT NOT NULL DEFAULT (date('now')),
      unit_id INTEGER REFERENCES units(id) ON DELETE SET NULL,
      subject TEXT NOT NULL,
      hours REAL NOT NULL,
      notes TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const flashcardColumns = db.prepare('PRAGMA table_info(flashcards)').all();
  if (!flashcardColumns.some(column => column.name === 'last_reviewed_at')) {
    db.exec('ALTER TABLE flashcards ADD COLUMN last_reviewed_at TEXT');
  }
}

module.exports = {
  db,
  DB_PATH,
  initSchema,
};
