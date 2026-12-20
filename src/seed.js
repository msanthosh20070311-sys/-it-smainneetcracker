const { db, initSchema } = require('./db');
const { SYLLABUS_UNITS } = require('./data/syllabus');
const { QUESTIONS_DATA } = require('./data/questions');
const { NOTES_DATA, FLASHCARDS_DATA } = require('./data/studyMaterials');

function seedDatabase(resetCurriculum = false) {
  initSchema();

  if (resetCurriculum) {
    db.exec(`
      DELETE FROM test_attempts;
      DELETE FROM tests;
      DELETE FROM daily_tasks WHERE auto_generated = 1;
      DELETE FROM flashcards WHERE is_custom = 0;
      DELETE FROM notes WHERE is_custom = 0;
      DELETE FROM questions;
      DELETE FROM units;
    `);
  }

  // 1. Student profile
  const profileCount = db.prepare('SELECT COUNT(*) as c FROM student_profile').get().c;
  if (profileCount === 0) {
    const today = new Date().toISOString().slice(0, 10);
    db.prepare(`
      INSERT INTO student_profile (id, name, target_year, target_score, daily_goal_hours, exam_date, streak_days, last_active_date)
      VALUES (1, 'NEET Aspirant', 2027, 680, 8, '2027-05-02', 1, ?)
    `).run(today);
  }

  // 2. Syllabus units
  const unitCount = db.prepare('SELECT COUNT(*) as c FROM units').get().c;
  if (unitCount === 0) {
    const insertUnit = db.prepare(`
      INSERT INTO units (subject, class_level, code, title, weightage_pct, priority, status, confidence, guidance_summary, key_points_json, common_traps_json, study_order)
      VALUES (?, ?, ?, ?, ?, ?, 'not_started', 2, ?, ?, ?, ?)
    `);
    for (const u of SYLLABUS_UNITS) {
      insertUnit.run(
        u.subject,
        u.class_level,
        u.code,
        u.title,
        u.weightage_pct,
        u.priority,
        u.guidance_summary,
        JSON.stringify(u.key_points),
        JSON.stringify(u.common_traps),
        u.study_order
      );
    }
  }

  // Map unit code -> id
  const unitRows = db.prepare('SELECT id, code FROM units').all();
  const unitByCode = new Map(unitRows.map(r => [r.code, r.id]));

  // 3. Questions & PYQs
  const qCount = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
  if (qCount === 0) {
    const insertQ = db.prepare(`
      INSERT INTO questions (unit_id, subject, topic, question_text, options_json, correct_index, explanation, is_pyq, pyq_year, difficulty, ncert_ref)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const q of QUESTIONS_DATA) {
      const unitId = unitByCode.get(q.unit_code);
      if (!unitId) {
        throw new Error(`Missing unit_code ${q.unit_code} for question: ${q.topic}`);
      }
      insertQ.run(
        unitId,
        q.subject,
        q.topic,
        q.question_text,
        JSON.stringify(q.options),
        q.correct_index,
        q.explanation,
        q.is_pyq,
        q.pyq_year,
        q.difficulty,
        q.ncert_ref
      );
    }
  }

  // 4. Notes
  const noteCount = db.prepare('SELECT COUNT(*) as c FROM notes').get().c;
  if (noteCount === 0) {
    const insertNote = db.prepare(`
      INSERT INTO notes (unit_id, subject, title, content, tags, is_custom)
      VALUES (?, ?, ?, ?, ?, 0)
    `);
    for (const n of NOTES_DATA) {
      const unitId = unitByCode.get(n.unit_code) || null;
      insertNote.run(unitId, n.subject, n.title, n.content, n.tags);
    }
  }

  // 5. Flashcards
  const fcCount = db.prepare('SELECT COUNT(*) as c FROM flashcards').get().c;
  if (fcCount === 0) {
    const today = new Date().toISOString().slice(0, 10);
    const insertFc = db.prepare(`
      INSERT INTO flashcards (unit_id, subject, front, back, hint, box_level, next_review_date, times_reviewed, is_custom)
      VALUES (?, ?, ?, ?, ?, 1, ?, 0, 0)
    `);
    for (const f of FLASHCARDS_DATA) {
      const unitId = unitByCode.get(f.unit_code) || null;
      insertFc.run(unitId, f.subject, f.front, f.back, f.hint, today);
    }
  }

  // 6. Initial Tutor Welcome Message
  const msgCount = db.prepare('SELECT COUNT(*) as c FROM tutor_messages').get().c;
  if (msgCount === 0) {
    db.prepare(`
      INSERT INTO tutor_messages (role, topic, message)
      VALUES ('assistant', 'Welcome & Strategy', ?)
    `).run(
      `Welcome to **It's Mine NEET Cracker**! I am your Personal NEET Teacher & Performance Mentor.\n\nHere is our First-Attempt Crack Blueprint:\n1. **NCERT First, Always**: 95%+ of Biology & Inorganic Chemistry comes directly from NCERT lines.\n2. **PYQs in Every Test**: Every automated weekend test and quiz mixes Previous Year Questions so you master the exact NTA mindset.\n3. **Zero-Mercy Analysis**: After every quiz, I will tell you honestly where negative marks are bleeding your rank and assign targeted revision.\n\nAsk me to teach **any topic** (e.g., *"What is number of ribosomes in prokaryotic cells?"*, *"Meaning of homologous series"*, *"Teach me Lac Operon"*), or start today's automated plan!`
    );
  }
}

if (require.main === module) {
  const reset = process.argv.includes('--reset');
  seedDatabase(reset);
  console.log(`Database ${reset ? 'reset and ' : ''}seeded successfully.`);
}

module.exports = { seedDatabase };
