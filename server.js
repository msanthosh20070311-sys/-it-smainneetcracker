const express = require('express');
const path = require('path');
const { db, DB_PATH } = require('./src/db');
const { seedDatabase } = require('./src/seed');
const {
  getTodayStr,
  getWeekKey,
  getWeakUnits,
  generateTest,
  ensureAutomatedState,
  gradeAndAnalyzeAttempt,
} = require('./src/services/automationEngine');
const { askPersonalTeacher } = require('./src/services/tutorEngine');
const {
  getSupabaseStatus,
  getSchemaSql,
  pushAllToSupabase,
  syncRowAsync,
  deleteRowAsync,
  configureSupabase,
  clearSupabaseConfig,
} = require('./src/services/supabaseBackend');

const app = express();
const PORT = process.env.PORT || 3456;

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Initialize DB & automated schedule on boot
seedDatabase();
ensureAutomatedState();

// Automated periodic check every 30 minutes so week transitions & daily tasks trigger automatically
setInterval(() => {
  try {
    ensureAutomatedState();
  } catch (err) {
    console.error('Automation tick error:', err.message);
  }
}, 30 * 60 * 1000);

function sanitizeProfile(row) {
  if (!row) return null;
  return {
    ...row,
    has_gemini_key: Boolean(row.gemini_api_key && row.gemini_api_key.trim().length > 0),
    gemini_api_key: undefined,
  };
}

function makeLocalFlashcards(note) {
  const statements = note.content
    .split(/\r?\n+/)
    .flatMap(line => line.split(/[.!?]\s+/))
    .map(line => line.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').replace(/\*\*/g, '').trim())
    .filter(line => line.length >= 20)
    .slice(0, 10);

  return statements.map(statement => {
    const colonAt = statement.indexOf(':');
    const topic = colonAt > 0 && colonAt < 80
      ? statement.slice(0, colonAt).trim()
      : statement.split(/\s+/).slice(0, 5).join(' ');
    return {
      front: `What should you remember about "${topic}" in "${note.title}"?`,
      back: statement,
      hint: '',
    };
  });
}

function normalizeGeneratedFlashcards(value) {
  if (!Array.isArray(value)) return [];
  return value
    .slice(0, 10)
    .filter(card => card && typeof card.front === 'string' && typeof card.back === 'string')
    .map(card => ({
      front: card.front.trim(),
      back: card.back.trim(),
      hint: typeof card.hint === 'string' ? card.hint.trim() : '',
    }))
    .filter(card => card.front && card.back && card.front.length <= 2000 && card.back.length <= 4000 && card.hint.length <= 500);
}

// Health check
app.get('/api/health', (req, res) => {
  const counts = {
    units: db.prepare('SELECT COUNT(*) as c FROM units').get().c,
    questions: db.prepare('SELECT COUNT(*) as c FROM questions').get().c,
    pyqs: db.prepare('SELECT COUNT(*) as c FROM questions WHERE is_pyq = 1').get().c,
    notes: db.prepare('SELECT COUNT(*) as c FROM notes').get().c,
    flashcards: db.prepare('SELECT COUNT(*) as c FROM flashcards').get().c,
    attempts: db.prepare('SELECT COUNT(*) as c FROM test_attempts').get().c,
  };
  res.json({ ok: true, db_path: DB_PATH, counts });
});

// Dashboard overview
app.get('/api/dashboard', (req, res) => {
  ensureAutomatedState();
  const today = getTodayStr();
  const weekKey = getWeekKey();

  const profile = sanitizeProfile(db.prepare('SELECT * FROM student_profile WHERE id = 1').get());
  const examDate = new Date((profile?.exam_date || '2027-05-02') + 'T00:00:00Z');
  const nowDate = new Date(today + 'T00:00:00Z');
  const daysToNeet = Math.max(0, Math.ceil((examDate - nowDate) / 86400000));

  const tasks = db.prepare(`
    SELECT dt.*, u.subject as unit_subject, u.title as unit_title
    FROM daily_tasks dt
    LEFT JOIN units u ON dt.unit_id = u.id
    WHERE dt.task_date = ?
    ORDER BY dt.is_completed ASC, dt.id ASC
  `).all(today);

  const weekendTest = db.prepare(`
    SELECT * FROM tests WHERE test_type = 'weekend' AND week_key = ?
    ORDER BY CASE WHEN total_questions = 180 THEN 0 ELSE 1 END, id DESC
    LIMIT 1
  `).get(weekKey);

  const weakUnits = getWeakUnits(5);

  const attempts = db.prepare(`
    SELECT a.id, a.test_id, a.score, a.max_score, a.correct_count, a.wrong_count,
           a.unattempted_count, a.accuracy_pct, a.pyq_accuracy_pct, a.negative_marks_lost,
           a.subject_breakdown_json, a.unit_breakdown_json, a.mentor_verdict,
           a.improvement_plan_json, a.submitted_at, t.title as test_title, t.test_type
    FROM test_attempts a
    JOIN tests t ON a.test_id = t.id
    ORDER BY a.submitted_at DESC
    LIMIT 12
  `).all();

  const dueFlashcardsCount = db.prepare(`
    SELECT COUNT(*) as c FROM flashcards WHERE next_review_date <= ?
  `).get(today).c;

  const subjectSummary = db.prepare(`
    SELECT subject,
           COUNT(*) as total_units,
           SUM(CASE WHEN status = 'mastered' THEN 1 ELSE 0 END) as mastered_units,
           SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress_units,
           ROUND(AVG(confidence), 1) as avg_confidence,
           ROUND(SUM(hours_logged), 1) as total_hours
    FROM units
    GROUP BY subject
  `).all();

  const studyHoursToday = db.prepare(`
    SELECT COALESCE(SUM(hours), 0) as hrs FROM study_logs WHERE log_date = ?
  `).get(today).hrs;

  const pyqCount = db.prepare('SELECT COUNT(*) as c FROM questions WHERE is_pyq = 1').get().c;
  const totalQuestions = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;

  res.json({
    profile,
    today,
    weekKey,
    daysToNeet,
    studyHoursToday,
    tasks,
    weekendTest,
    weakUnits,
    dueFlashcardsCount,
    subjectSummary,
    pyqCount,
    totalQuestions,
    attempts: attempts.map(a => ({
      ...a,
      projected_720: Math.round((a.score / Math.max(1, a.max_score)) * 720),
      subject_breakdown: JSON.parse(a.subject_breakdown_json || '[]'),
      unit_breakdown: JSON.parse(a.unit_breakdown_json || '[]'),
      improvement_plan: JSON.parse(a.improvement_plan_json || '[]'),
    })),
  });
});

// Profile update
app.put('/api/profile', (req, res) => {
  const { name, target_year, target_score, daily_goal_hours, exam_date, gemini_api_key, clear_gemini_key } = req.body || {};
  const existing = db.prepare('SELECT * FROM student_profile WHERE id = 1').get();
  const nextKey = clear_gemini_key
    ? ''
    : (typeof gemini_api_key === 'string' && gemini_api_key.trim() !== '' ? gemini_api_key.trim() : existing.gemini_api_key);

  db.prepare(`
    UPDATE student_profile
    SET name = ?, target_year = ?, target_score = ?, daily_goal_hours = ?, exam_date = ?, gemini_api_key = ?, updated_at = datetime('now')
    WHERE id = 1
  `).run(
    name || existing.name,
    Number(target_year) || existing.target_year,
    Number(target_score) || existing.target_score,
    Number(daily_goal_hours) || existing.daily_goal_hours,
    exam_date || existing.exam_date,
    nextKey
  );

  const updatedProfile = db.prepare('SELECT * FROM student_profile WHERE id = 1').get();
  syncRowAsync('student_profile', updatedProfile);
  res.json({ profile: sanitizeProfile(updatedProfile) });
});

// Syllabus Units & Unit Guidance
app.get('/api/units', (req, res) => {
  const { subject } = req.query;
  const rows = subject && subject !== 'All'
    ? db.prepare('SELECT * FROM units WHERE subject = ? ORDER BY class_level ASC, study_order ASC').all(subject)
    : db.prepare('SELECT * FROM units ORDER BY subject ASC, class_level ASC, study_order ASC').all();

  const qCounts = db.prepare(`
    SELECT unit_id, COUNT(*) as total_q, SUM(is_pyq) as pyq_q FROM questions GROUP BY unit_id
  `).all();
  const countMap = new Map(qCounts.map(c => [c.unit_id, c]));

  res.json({
    units: rows.map(u => ({
      ...u,
      key_points: JSON.parse(u.key_points_json || '[]'),
      common_traps: JSON.parse(u.common_traps_json || '[]'),
      question_count: countMap.get(u.id)?.total_q || 0,
      pyq_count: countMap.get(u.id)?.pyq_q || 0,
    })),
  });
});

app.patch('/api/units/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM units WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Unit not found' });

  const { status, confidence, add_hours } = req.body || {};
  const nextStatus = status || existing.status;
  const nextConf = confidence !== undefined ? Math.min(5, Math.max(1, Number(confidence))) : existing.confidence;
  const added = add_hours ? Math.max(0, Number(add_hours)) : 0;
  const nextHours = Math.round((existing.hours_logged + added) * 10) / 10;

  db.prepare(`UPDATE units SET status = ?, confidence = ?, hours_logged = ? WHERE id = ?`)
    .run(nextStatus, nextConf, nextHours, id);

  if (added > 0) {
    const logInfo = db.prepare(`INSERT INTO study_logs (log_date, unit_id, subject, hours, notes) VALUES (?, ?, ?, ?, ?)`)
      .run(getTodayStr(), id, existing.subject, added, `Studied ${existing.title}`);
    syncRowAsync('study_logs', db.prepare('SELECT * FROM study_logs WHERE id = ?').get(logInfo.lastInsertRowid));
  }

  const updated = db.prepare('SELECT * FROM units WHERE id = ?').get(id);
  syncRowAsync('units', updated);
  res.json({
    unit: {
      ...updated,
      key_points: JSON.parse(updated.key_points_json || '[]'),
      common_traps: JSON.parse(updated.common_traps_json || '[]'),
    },
  });
});

// PYQ & Question Bank
app.get('/api/questions', (req, res) => {
  const { subject, unit_id, pyq_only, search } = req.query;
  let sql = `
    SELECT q.*, u.title as unit_title, u.code as unit_code
    FROM questions q
    JOIN units u ON q.unit_id = u.id
    WHERE 1=1
  `;
  const params = [];
  if (subject && subject !== 'All') {
    sql += ' AND q.subject = ?';
    params.push(subject);
  }
  if (unit_id) {
    sql += ' AND q.unit_id = ?';
    params.push(Number(unit_id));
  }
  if (pyq_only === 'true' || pyq_only === '1') {
    sql += ' AND q.is_pyq = 1';
  }
  if (search && search.trim()) {
    sql += ' AND (q.question_text LIKE ? OR q.topic LIKE ? OR u.title LIKE ?)';
    const pat = `%${search.trim()}%`;
    params.push(pat, pat, pat);
  }
  sql += ' ORDER BY q.is_pyq DESC, q.id DESC';

  const rows = db.prepare(sql).all(...params);
  res.json({
    questions: rows.map(q => ({
      ...q,
      options: JSON.parse(q.options_json),
    })),
  });
});

app.post('/api/questions', (req, res) => {
  const { unit_id, topic, question_text, options, correct_index, explanation, is_pyq, pyq_year, difficulty, ncert_ref } = req.body || {};
  const unit = db.prepare('SELECT * FROM units WHERE id = ?').get(Number(unit_id));
  if (!unit) return res.status(400).json({ error: 'Valid unit_id is required' });
  if (!question_text || !Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ error: 'Question text and options array are required' });
  }

  const info = db.prepare(`
    INSERT INTO questions (unit_id, subject, topic, question_text, options_json, correct_index, explanation, is_pyq, pyq_year, difficulty, ncert_ref)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    unit.id,
    unit.subject,
    topic || unit.title,
    question_text,
    JSON.stringify(options),
    Number(correct_index) || 0,
    explanation || 'Saved custom question.',
    is_pyq ? 1 : 0,
    pyq_year || null,
    difficulty || 'Medium',
    ncert_ref || ''
  );

  res.status(201).json({ id: info.lastInsertRowid });
});

// Tests & Automated Weekend Test Engine
app.get('/api/tests', (req, res) => {
  ensureAutomatedState();
  const tests = db.prepare(`
    SELECT t.*,
      (SELECT a.id FROM test_attempts a WHERE a.test_id = t.id ORDER BY a.submitted_at DESC LIMIT 1) as latest_attempt_id,
      (SELECT a.score FROM test_attempts a WHERE a.test_id = t.id ORDER BY a.submitted_at DESC LIMIT 1) as latest_score,
      (SELECT a.max_score FROM test_attempts a WHERE a.test_id = t.id ORDER BY a.submitted_at DESC LIMIT 1) as latest_max_score,
      (SELECT a.accuracy_pct FROM test_attempts a WHERE a.test_id = t.id ORDER BY a.submitted_at DESC LIMIT 1) as latest_accuracy
    FROM tests t
    ORDER BY t.created_at DESC, t.id DESC
  `).all();

  res.json({ tests });
});

app.post('/api/tests/generate', (req, res) => {
  try {
    const { test_type, total_questions, subject, unit_id, title } = req.body || {};
    if (test_type === 'weekend' && ((subject && subject !== 'All') || unit_id)) {
      throw new Error('Weekend full-pattern tests always include all four subjects.');
    }
    const test = generateTest({
      testType: test_type || 'daily_quiz',
      totalQuestions: test_type === 'weekend'
        ? 180
        : Number(total_questions) || 12,
      subjectFilter: test_type === 'weekend' ? null : subject || null,
      unitId: unit_id || null,
      title: title || null,
      weekKey: test_type === 'weekend' ? getWeekKey() : null,
    });
    res.status(201).json({ test });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/tests/:id', (req, res) => {
  const test = db.prepare('SELECT * FROM tests WHERE id = ?').get(Number(req.params.id));
  if (!test) return res.status(404).json({ error: 'Test not found' });

  const questionIds = JSON.parse(test.question_ids_json);
  const placeholders = questionIds.map(() => '?').join(',');
  const rows = db.prepare(`
    SELECT q.id, q.unit_id, q.subject, q.topic, q.question_text, q.options_json,
           q.is_pyq, q.pyq_year, q.difficulty, q.ncert_ref, u.title as unit_title
    FROM questions q
    JOIN units u ON q.unit_id = u.id
    WHERE q.id IN (${placeholders})
  `).all(...questionIds);

  const map = new Map(rows.map(r => [r.id, r]));
  const ordered = questionIds.map(id => map.get(id)).filter(Boolean).map(q => ({
    ...q,
    options: JSON.parse(q.options_json),
  }));

  res.json({ test, questions: ordered });
});

app.post('/api/tests/:id/submit', (req, res) => {
  try {
    const { answers, time_spent_seconds } = req.body || {};
    const result = gradeAndAnalyzeAttempt(
      Number(req.params.id),
      answers || {},
      Number(time_spent_seconds) || 0
    );
    res.json({ result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Attempts & Detailed Analytics
app.get('/api/attempts', (req, res) => {
  const rows = db.prepare(`
    SELECT a.*, t.title as test_title, t.test_type, t.pyq_count, t.total_questions
    FROM test_attempts a
    JOIN tests t ON a.test_id = t.id
    ORDER BY a.submitted_at DESC
  `).all();

  res.json({
    attempts: rows.map(a => ({
      ...a,
      projected_720: Math.round((a.score / Math.max(1, a.max_score)) * 720),
      subject_breakdown: JSON.parse(a.subject_breakdown_json || '[]'),
      unit_breakdown: JSON.parse(a.unit_breakdown_json || '[]'),
      improvement_plan: JSON.parse(a.improvement_plan_json || '[]'),
    })),
  });
});

app.get('/api/attempts/:id', (req, res) => {
  const attempt = db.prepare(`
    SELECT a.*, t.title as test_title, t.test_type, t.question_ids_json
    FROM test_attempts a
    JOIN tests t ON a.test_id = t.id
    WHERE a.id = ?
  `).get(Number(req.params.id));

  if (!attempt) return res.status(404).json({ error: 'Attempt not found' });

  const questionIds = JSON.parse(attempt.question_ids_json);
  const answers = JSON.parse(attempt.answers_json || '{}');
  const placeholders = questionIds.map(() => '?').join(',');
  const qRows = db.prepare(`
    SELECT q.*, u.title as unit_title FROM questions q
    JOIN units u ON q.unit_id = u.id
    WHERE q.id IN (${placeholders})
  `).all(...questionIds);
  const qMap = new Map(qRows.map(q => [q.id, q]));

  const questionResults = questionIds.map(id => {
    const q = qMap.get(id);
    if (!q) return null;
    const raw = answers[String(q.id)] ?? answers[q.id];
    const selectedIndex = (raw === undefined || raw === null || raw === '') ? null : Number(raw);
    const status = selectedIndex === null ? 'unattempted' : (selectedIndex === q.correct_index ? 'correct' : 'wrong');
    return {
      question_id: q.id,
      subject: q.subject,
      unit_title: q.unit_title,
      topic: q.topic,
      question_text: q.question_text,
      options: JSON.parse(q.options_json),
      selected_index: selectedIndex,
      correct_index: q.correct_index,
      status,
      explanation: q.explanation,
      is_pyq: q.is_pyq,
      pyq_year: q.pyq_year,
      ncert_ref: q.ncert_ref,
    };
  }).filter(Boolean);

  res.json({
    attempt: {
      ...attempt,
      projected_720: Math.round((attempt.score / Math.max(1, attempt.max_score)) * 720),
      subject_breakdown: JSON.parse(attempt.subject_breakdown_json || '[]'),
      unit_breakdown: JSON.parse(attempt.unit_breakdown_json || '[]'),
      improvement_plan: JSON.parse(attempt.improvement_plan_json || '[]'),
      question_results: questionResults,
    },
  });
});

// Notes
app.get('/api/notes', (req, res) => {
  const { subject, unit_id, search } = req.query;
  let sql = `
    SELECT n.*, u.title as unit_title FROM notes n
    LEFT JOIN units u ON n.unit_id = u.id
    WHERE 1=1
  `;
  const params = [];
  if (subject && subject !== 'All') {
    sql += ' AND n.subject = ?';
    params.push(subject);
  }
  if (unit_id) {
    const unitId = Number(unit_id);
    if (!Number.isInteger(unitId) || unitId < 1) {
      return res.status(400).json({ error: 'Invalid unit_id filter' });
    }
    sql += ' AND n.unit_id = ?';
    params.push(unitId);
  }
  if (search && search.trim()) {
    sql += ' AND (n.title LIKE ? OR n.content LIKE ? OR n.tags LIKE ?)';
    const pat = `%${search.trim()}%`;
    params.push(pat, pat, pat);
  }
  sql += ' ORDER BY n.is_custom DESC, n.updated_at DESC, n.id DESC';
  res.json({ notes: db.prepare(sql).all(...params) });
});

app.post('/api/notes', (req, res) => {
  const { unit_id, subject, title, content, tags } = req.body || {};
  if (typeof title !== 'string' || !title.trim() || typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  if (title.trim().length > 200 || content.length > 20000) {
    return res.status(400).json({ error: 'Title must be at most 200 characters and content at most 20,000 characters.' });
  }

  let resolvedSubject = subject || 'Botany';
  let resolvedUnitId = null;
  if (unit_id) {
    const unit = db.prepare('SELECT id, subject FROM units WHERE id = ?').get(Number(unit_id));
    if (!unit) return res.status(400).json({ error: 'Selected unit does not exist' });
    resolvedUnitId = unit.id;
    resolvedSubject = unit.subject;
  }

  const info = db.prepare(`
    INSERT INTO notes (unit_id, subject, title, content, tags, is_custom)
    VALUES (?, ?, ?, ?, ?, 1)
  `).run(resolvedUnitId, resolvedSubject, title.trim(), content.trim(), typeof tags === 'string' ? tags.trim() : 'personal');

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(info.lastInsertRowid);
  syncRowAsync('notes', note);
  res.status(201).json({ note });
});

app.put('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = Number.isInteger(id) && id > 0
    ? db.prepare('SELECT * FROM notes WHERE id = ?').get(id)
    : null;
  if (!existing) return res.status(404).json({ error: 'Note not found' });

  const { title, content, tags, unit_id } = req.body || {};
  if (typeof title !== 'string' || !title.trim() || typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  if (title.trim().length > 200 || content.length > 20000) {
    return res.status(400).json({ error: 'Title must be at most 200 characters and content at most 20,000 characters.' });
  }

  let resolvedUnitId = existing.unit_id;
  let resolvedSubject = existing.subject;
  if (unit_id !== undefined) {
    if (unit_id === null || unit_id === '') {
      resolvedUnitId = null;
      resolvedSubject = req.body.subject || existing.subject;
    } else {
      const unit = db.prepare('SELECT id, subject FROM units WHERE id = ?').get(Number(unit_id));
      if (!unit) return res.status(400).json({ error: 'Selected unit does not exist' });
      resolvedUnitId = unit.id;
      resolvedSubject = unit.subject;
    }
  }

  db.prepare(`
    UPDATE notes
    SET unit_id = ?, subject = ?, title = ?, content = ?, tags = ?, is_custom = 1, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    resolvedUnitId,
    resolvedSubject,
    title.trim(),
    content.trim(),
    typeof tags === 'string' ? tags.trim() : existing.tags,
    id
  );

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(id);
  syncRowAsync('notes', note);
  res.json({ note });
});

app.post('/api/notes/:id/flashcards/generate', async (req, res) => {
  const id = Number(req.params.id);
  const note = Number.isInteger(id) && id > 0
    ? db.prepare('SELECT * FROM notes WHERE id = ?').get(id)
    : null;
  if (!note) return res.status(404).json({ error: 'Note not found' });
  if (!note.content.trim()) return res.status(400).json({ error: 'Add note content before generating flashcards.' });

  const profile = db.prepare('SELECT gemini_api_key FROM student_profile WHERE id = 1').get();
  const apiKey = process.env.GEMINI_API_KEY || profile?.gemini_api_key?.trim() || '';
  let cards = [];
  let source = 'local';
  let message = 'Review and edit these built-in draft cards before saving.';

  if (apiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(20000),
          body: JSON.stringify({
            contents: [{
              role: 'user',
              parts: [{
                text: `Create up to 10 concise NEET revision flashcards from this note. Use only facts in the note; do not add outside facts. Each front must be a clear question and each back a concise answer. Return only valid JSON with this shape: {"cards":[{"front":"question","back":"answer","hint":"optional hint"}]}.\n\nNote title: ${note.title}\nSubject: ${note.subject}\nNote:\n${note.content.slice(0, 12000)}`,
              }],
            }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 1800, responseMimeType: 'application/json' },
          }),
        }
      );
      if (response.ok) {
        const result = await response.json();
        const text = result?.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('\n') || '';
        const parsed = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ''));
        cards = normalizeGeneratedFlashcards(parsed.cards);
        if (cards.length) {
          source = 'gemini';
          message = 'Gemini drafted these cards from your note. Review them before saving.';
        }
      }
    } catch {
      cards = [];
    }
  }

  if (!cards.length) {
    cards = makeLocalFlashcards(note);
    message = apiKey
      ? 'Gemini could not generate cards, so built-in draft cards are shown instead. Review and edit before saving.'
      : 'No Gemini key is configured; built-in draft cards are shown. Review and edit before saving.';
  }
  if (!cards.length) {
    return res.status(400).json({ error: 'This note needs a few complete sentences before flashcards can be generated.' });
  }

  res.json({ cards, source, message, note: { id: note.id, title: note.title, subject: note.subject, unit_id: note.unit_id } });
});

app.delete('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare('DELETE FROM notes WHERE id = ?').run(id);
  if (info.changes > 0) deleteRowAsync('notes', id);
  res.json({ deleted: info.changes > 0 });
});

// Flashcards with Spaced Repetition
app.get('/api/flashcards', (req, res) => {
  const { subject, due_only, difficult_only } = req.query;
  const today = getTodayStr();
  let sql = `
    SELECT f.*, u.title as unit_title FROM flashcards f
    LEFT JOIN units u ON f.unit_id = u.id
    WHERE 1=1
  `;
  const params = [];
  if (subject && subject !== 'All') {
    sql += ' AND f.subject = ?';
    params.push(subject);
  }
  if (due_only === 'true' || due_only === '1') {
    sql += ' AND f.next_review_date <= ?';
    params.push(today);
  }
  if (difficult_only === 'true' || difficult_only === '1') {
    sql += ' AND f.box_level <= 2';
  }
  sql += ' ORDER BY f.next_review_date ASC, f.box_level ASC, f.id ASC';
  res.json({ flashcards: db.prepare(sql).all(...params), today });
});

app.post('/api/flashcards', (req, res) => {
  const { unit_id, subject, front, back, hint } = req.body || {};
  if (typeof front !== 'string' || !front.trim() || typeof back !== 'string' || !back.trim()) {
    return res.status(400).json({ error: 'Front and back are required' });
  }
  if (front.length > 2000 || back.length > 4000) {
    return res.status(400).json({ error: 'Question must be at most 2,000 characters and answer at most 4,000 characters.' });
  }

  let resolvedSubject = subject || 'Botany';
  let resolvedUnitId = null;
  if (unit_id) {
    const unit = db.prepare('SELECT id, subject FROM units WHERE id = ?').get(Number(unit_id));
    if (!unit) return res.status(400).json({ error: 'Selected unit does not exist' });
    resolvedUnitId = unit.id;
    resolvedSubject = unit.subject;
  }

  const info = db.prepare(`
    INSERT INTO flashcards (unit_id, subject, front, back, hint, box_level, next_review_date, times_reviewed, is_custom)
    VALUES (?, ?, ?, ?, ?, 1, ?, 0, 1)
  `).run(resolvedUnitId, resolvedSubject, front.trim(), back.trim(), typeof hint === 'string' ? hint.trim() : '', getTodayStr());

  const createdCard = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(info.lastInsertRowid);
  syncRowAsync('flashcards', createdCard);
  res.status(201).json({ flashcard: createdCard });
});

app.post('/api/flashcards/bulk', (req, res) => {
  const { cards, unit_id, subject } = req.body || {};
  if (!Array.isArray(cards) || cards.length < 1 || cards.length > 10) {
    return res.status(400).json({ error: 'Save between 1 and 10 flashcards at a time.' });
  }
  if (cards.some(card => !card || typeof card.front !== 'string' || !card.front.trim() || typeof card.back !== 'string' || !card.back.trim())) {
    return res.status(400).json({ error: 'Every flashcard needs a question and an answer.' });
  }

  let resolvedUnitId = null;
  let resolvedSubject = subject || 'Botany';
  if (unit_id) {
    const unit = db.prepare('SELECT id, subject FROM units WHERE id = ?').get(Number(unit_id));
    if (!unit) return res.status(400).json({ error: 'Selected unit does not exist' });
    resolvedUnitId = unit.id;
    resolvedSubject = unit.subject;
  }

  const insertCard = db.prepare(`
    INSERT INTO flashcards (unit_id, subject, front, back, hint, box_level, next_review_date, times_reviewed, is_custom)
    VALUES (?, ?, ?, ?, ?, 1, ?, 0, 1)
  `);
  const ids = [];
  db.exec('BEGIN');
  try {
    for (const card of cards) {
      if (card.front.length > 2000 || card.back.length > 4000) {
        throw new Error('Question must be at most 2,000 characters and answer at most 4,000 characters.');
      }
      const info = insertCard.run(
        resolvedUnitId,
        resolvedSubject,
        card.front.trim(),
        card.back.trim(),
        typeof card.hint === 'string' ? card.hint.trim() : '',
        getTodayStr()
      );
      ids.push(info.lastInsertRowid);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    return res.status(400).json({ error: err.message });
  }

  const createdCards = ids.map(id => db.prepare('SELECT * FROM flashcards WHERE id = ?').get(id));
  createdCards.forEach(card => syncRowAsync('flashcards', card));
  res.status(201).json({ flashcards: createdCards });
});

app.put('/api/flashcards/:id', (req, res) => {
  const id = Number(req.params.id);
  const card = Number.isInteger(id) && id > 0
    ? db.prepare('SELECT * FROM flashcards WHERE id = ?').get(id)
    : null;
  if (!card) return res.status(404).json({ error: 'Flashcard not found' });

  const { front, back, hint, unit_id, subject } = req.body || {};
  if (typeof front !== 'string' || !front.trim() || typeof back !== 'string' || !back.trim()) {
    return res.status(400).json({ error: 'Front and back are required' });
  }
  if (front.length > 2000 || back.length > 4000) {
    return res.status(400).json({ error: 'Question must be at most 2,000 characters and answer at most 4,000 characters.' });
  }

  let resolvedUnitId = card.unit_id;
  let resolvedSubject = card.subject;
  if (unit_id !== undefined) {
    if (unit_id === null || unit_id === '') {
      resolvedUnitId = null;
      resolvedSubject = subject || card.subject;
    } else {
      const unit = db.prepare('SELECT id, subject FROM units WHERE id = ?').get(Number(unit_id));
      if (!unit) return res.status(400).json({ error: 'Selected unit does not exist' });
      resolvedUnitId = unit.id;
      resolvedSubject = unit.subject;
    }
  }

  db.prepare('UPDATE flashcards SET unit_id = ?, subject = ?, front = ?, back = ?, hint = ? WHERE id = ?')
    .run(resolvedUnitId, resolvedSubject, front.trim(), back.trim(), typeof hint === 'string' ? hint.trim() : card.hint, id);
  const updatedCard = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(id);
  syncRowAsync('flashcards', updatedCard);
  res.json({ flashcard: updatedCard });
});

app.delete('/api/flashcards/:id', (req, res) => {
  const id = Number(req.params.id);
  const card = Number.isInteger(id) && id > 0
    ? db.prepare('SELECT * FROM flashcards WHERE id = ?').get(id)
    : null;
  if (!card) return res.status(404).json({ error: 'Flashcard not found' });
  if (!card.is_custom) return res.status(403).json({ error: 'Only custom flashcards can be deleted.' });

  db.prepare('DELETE FROM flashcards WHERE id = ?').run(id);
  deleteRowAsync('flashcards', id);
  res.json({ deleted: true });
});

app.post('/api/flashcards/:id/review', (req, res) => {
  const id = Number(req.params.id);
  const { rating } = req.body || {};
  if (!['again', 'good', 'easy'].includes(rating)) {
    return res.status(400).json({ error: 'Rating must be again, good, or easy.' });
  }
  const card = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(id);
  if (!card) return res.status(404).json({ error: 'Flashcard not found' });

  let nextBox = card.box_level;
  let daysToAdd = 1;
  if (rating === 'again') {
    nextBox = 1;
    daysToAdd = 0; // keep due today for immediate re-drill
  } else if (rating === 'good') {
    nextBox = Math.min(5, card.box_level + 1);
    daysToAdd = [1, 2, 4, 7, 14][nextBox - 1] || 3;
  } else {
    nextBox = Math.min(5, card.box_level + 2);
    daysToAdd = [2, 4, 7, 14, 30][nextBox - 1] || 7;
  }

  const nextDate = new Date();
  nextDate.setUTCDate(nextDate.getUTCDate() + daysToAdd);
  const nextDateStr = nextDate.toISOString().slice(0, 10);

  db.prepare(`
    UPDATE flashcards
    SET box_level = ?, next_review_date = ?, times_reviewed = times_reviewed + 1, last_reviewed_at = ?
    WHERE id = ?
  `).run(nextBox, nextDateStr, new Date().toISOString(), id);

  const updatedCard = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(id);
  syncRowAsync('flashcards', updatedCard);
  res.json({ flashcard: updatedCard });
});

// Daily Tasks
app.get('/api/tasks', (req, res) => {
  const date = req.query.date || getTodayStr();
  const tasks = db.prepare(`
    SELECT dt.*, u.subject as unit_subject, u.title as unit_title
    FROM daily_tasks dt
    LEFT JOIN units u ON dt.unit_id = u.id
    WHERE dt.task_date = ?
    ORDER BY dt.is_completed ASC, dt.id ASC
  `).all(date);
  res.json({ tasks });
});

app.post('/api/tasks', (req, res) => {
  const { title, task_type, unit_id, task_date } = req.body || {};
  if (!title) return res.status(400).json({ error: 'Task title is required' });
  const info = db.prepare(`
    INSERT INTO daily_tasks (task_date, unit_id, title, task_type, is_completed, auto_generated)
    VALUES (?, ?, ?, ?, 0, 0)
  `).run(task_date || getTodayStr(), unit_id ? Number(unit_id) : null, title.trim(), task_type || 'study');
  const createdTask = db.prepare('SELECT * FROM daily_tasks WHERE id = ?').get(info.lastInsertRowid);
  syncRowAsync('daily_tasks', createdTask);
  res.status(201).json({ task: createdTask });
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = db.prepare('SELECT * FROM daily_tasks WHERE id = ?').get(id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  const completed = req.body?.is_completed !== undefined ? (req.body.is_completed ? 1 : 0) : (task.is_completed ? 0 : 1);
  db.prepare('UPDATE daily_tasks SET is_completed = ? WHERE id = ?').run(completed, id);
  const updatedTask = db.prepare('SELECT * FROM daily_tasks WHERE id = ?').get(id);
  syncRowAsync('daily_tasks', updatedTask);
  res.json({ task: updatedTask });
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare('DELETE FROM daily_tasks WHERE id = ?').run(id);
  if (info.changes > 0) deleteRowAsync('daily_tasks', id);
  res.json({ deleted: info.changes > 0 });
});

// Supabase Backend Endpoints
app.get('/api/supabase/status', async (req, res) => {
  res.json(await getSupabaseStatus());
});

app.get('/api/supabase/schema', (req, res) => {
  res.json({ sql: getSchemaSql() });
});

app.post('/api/supabase/configure', async (req, res) => {
  try {
    const status = await configureSupabase(req.body || {});
    res.json(status);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/supabase/sync', async (req, res) => {
  try {
    const status = await pushAllToSupabase();
    res.json(status);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/supabase/configure', (req, res) => {
  res.json(clearSupabaseConfig());
});

// Personal Teacher Tutor Chat
app.get('/api/tutor/messages', (req, res) => {
  const messages = db.prepare(`
    SELECT * FROM tutor_messages ORDER BY id ASC LIMIT 60
  `).all();
  res.json({ messages });
});

app.post('/api/tutor/ask', async (req, res) => {
  try {
    const { prompt, unit_id } = req.body || {};
    const result = await askPersonalTeacher(prompt, unit_id);
    const messages = db.prepare('SELECT * FROM tutor_messages ORDER BY id ASC LIMIT 60').all();
    res.json({ ...result, messages });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/tutor/messages', (req, res) => {
  db.prepare('DELETE FROM tutor_messages').run();
  seedDatabase();
  const messages = db.prepare('SELECT * FROM tutor_messages ORDER BY id ASC').all();
  res.json({ messages });
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`It's Mine NEET Cracker running at http://localhost:${PORT}`);
  console.log(`SQLite DB connected at ${DB_PATH}`);
});
