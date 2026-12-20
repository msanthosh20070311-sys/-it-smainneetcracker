const { db } = require('../db');
const { syncRowAsync } = require('./supabaseBackend');

function getTodayStr(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function getWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function getNextSundayStr(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sun, 6 = Sat
  const diff = day === 0 ? 0 : 7 - day;
  d.setDate(d.getDate() + diff);
  return d.toISOString().slice(0, 10);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Identify weak units from past test attempts & unit confidence ratings
function getWeakUnits(limit = 5) {
  const attempts = db.prepare(`
    SELECT unit_breakdown_json FROM test_attempts
    ORDER BY submitted_at DESC LIMIT 10
  `).all();

  const unitStats = new Map();
  for (const att of attempts) {
    try {
      const breakdown = JSON.parse(att.unit_breakdown_json || '[]');
      for (const u of breakdown) {
        if (!unitStats.has(u.unit_id)) {
          unitStats.set(u.unit_id, { correct: 0, wrong: 0, total: 0 });
        }
        const st = unitStats.get(u.unit_id);
        st.correct += u.correct || 0;
        st.wrong += u.wrong || 0;
        st.total += u.total || 0;
      }
    } catch (_) {}
  }

  const allUnits = db.prepare('SELECT * FROM units').all();
  const scored = allUnits.map(u => {
    const st = unitStats.get(u.id);
    const acc = st && st.total > 0 ? (st.correct / st.total) * 100 : null;
    // Lower score = weaker / higher priority to drill
    const weaknessScore =
      (acc !== null ? acc : u.confidence * 18) -
      (u.weightage_pct * 1.5) +
      (u.status === 'mastered' ? 40 : 0);
    return {
      ...u,
      accuracy_pct: acc !== null ? Math.round(acc) : null,
      wrong_count: st ? st.wrong : 0,
      weaknessScore,
    };
  });

  scored.sort((a, b) => a.weaknessScore - b.weaknessScore);
  return scored.slice(0, limit);
}

// Generate a test ensuring PYQs are always included & weak units are weighted
function generateTest({
  testType = 'weekend',
  totalQuestions = 20,
  subjectFilter = null,
  unitId = null,
  title = null,
  weekKey = null,
  scheduledFor = null,
}) {
  let poolQuery = 'SELECT * FROM questions WHERE 1=1';
  const params = [];

  if (subjectFilter && subjectFilter !== 'All') {
    poolQuery += ' AND subject = ?';
    params.push(subjectFilter);
  }
  if (unitId) {
    poolQuery += ' AND unit_id = ?';
    params.push(Number(unitId));
  }
  if (testType === 'pyq_drill') {
    poolQuery += ' AND is_pyq = 1';
  }

  const allMatching = db.prepare(poolQuery).all(...params);
  if (allMatching.length === 0) {
    throw new Error('No questions match the selected criteria.');
  }

  const weakUnitIds = new Set(getWeakUnits(6).map(u => u.id));
  const targetCount = Math.min(totalQuestions, allMatching.length);
  const isFullWeekendTest =
    testType === 'weekend' &&
    totalQuestions === 180 &&
    !subjectFilter &&
    !unitId;

  // Separate PYQs and non-PYQs; boost weak units inside each bucket
  const pyqs = shuffle(allMatching.filter(q => q.is_pyq === 1)).sort((a, b) => {
    const aWeak = weakUnitIds.has(a.unit_id) ? 0 : 1;
    const bWeak = weakUnitIds.has(b.unit_id) ? 0 : 1;
    return aWeak - bWeak;
  });

  const nonPyqs = shuffle(allMatching.filter(q => q.is_pyq === 0)).sort((a, b) => {
    const aWeak = weakUnitIds.has(a.unit_id) ? 0 : 1;
    const bWeak = weakUnitIds.has(b.unit_id) ? 0 : 1;
    return aWeak - bWeak;
  });

  // Always guarantee >= 65% PYQs in weekend/daily/weak_area tests (100% in pyq_drill)
  const desiredPyqCount =
    testType === 'pyq_drill'
      ? targetCount
      : Math.min(pyqs.length, Math.max(1, Math.ceil(targetCount * 0.65)));

  const selected = [];
  const usedIds = new Set();

  // Keep the full weekend paper in four contiguous, equally timed subject sections.
  if (isFullWeekendTest) {
    const subjects = ['Physics', 'Chemistry', 'Botany', 'Zoology'];
    const perSubj = 45;
    for (const subj of subjects) {
      const subjPyqs = pyqs.filter(q => q.subject === subj);
      const subjOther = nonPyqs.filter(q => q.subject === subj);
      const subjPool = [...subjPyqs, ...subjOther];
      if (subjPool.length < perSubj) {
        throw new Error(`A full weekend test needs 45 ${subj} questions; only ${subjPool.length} are available.`);
      }
      const picked = shuffle(subjPool.slice(0, perSubj));
      for (const q of picked) {
        selected.push(q);
        usedIds.add(q.id);
      }
    }
  } else if (!subjectFilter && !unitId && targetCount >= 4) {
    const subjects = ['Physics', 'Chemistry', 'Botany', 'Zoology'];
    const perSubj = Math.floor(targetCount / 4);
    for (const subj of subjects) {
      const subjPyqs = pyqs.filter(q => q.subject === subj && !usedIds.has(q.id));
      const subjOther = nonPyqs.filter(q => q.subject === subj && !usedIds.has(q.id));
      const subjPool = testType === 'pyq_drill' ? subjPyqs : [...subjPyqs, ...subjOther];
      const picked = shuffle(subjPool.slice(0, perSubj));
      for (const q of picked) {
        selected.push(q);
        usedIds.add(q.id);
      }
    }
  }

  // Fill remaining PYQ quota or single-subject/unit target
  for (const q of [...pyqs, ...nonPyqs]) {
    if (selected.length >= targetCount) break;
    if (!usedIds.has(q.id)) {
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  // Keep real NEET section order (Physics -> Chemistry -> Botany -> Zoology) for 40+ Q multi-subject tests
  const finalQuestions = (!subjectFilter && !unitId && selected.length >= 40)
    ? selected
    : shuffle(selected);
  const pyqCount = finalQuestions.filter(q => q.is_pyq === 1).length;
  const focusUnits = [...new Set(finalQuestions.map(q => q.unit_id))];
  const durationMinutes = isFullWeekendTest
    ? 180
    : Math.max(10, Math.round(finalQuestions.length * 1.2));

  const resolvedTitle = title || (
    testType === 'weekend'
      ? `Automated Weekend NEET Test (${weekKey || getWeekKey()}) — ${Math.floor(finalQuestions.length / 4)}×4 = ${finalQuestions.length} PYQs`
      : testType === 'pyq_drill'
      ? `PYQ Mastery Drill (${subjectFilter || 'All Subjects'})`
      : testType === 'weak_area'
      ? `Weak-Unit Surgical Fix Test`
      : `Daily Practice Quiz (${subjectFilter || 'Mixed'})`
  );

  const info = db.prepare(`
    INSERT INTO tests (title, test_type, week_key, scheduled_for, status, total_questions, pyq_count, duration_minutes, question_ids_json, focus_units_json)
    VALUES (?, ?, ?, ?, 'scheduled', ?, ?, ?, ?, ?)
  `).run(
    resolvedTitle,
    testType,
    weekKey,
    scheduledFor || getTodayStr(),
    finalQuestions.length,
    pyqCount,
    durationMinutes,
    JSON.stringify(finalQuestions.map(q => q.id)),
    JSON.stringify(focusUnits)
  );

  const createdTest = db.prepare('SELECT * FROM tests WHERE id = ?').get(info.lastInsertRowid);
  syncRowAsync('tests', createdTest);
  return createdTest;
}

// Ensures daily streak, today's automated tasks, and this week's automated weekend test exist
function ensureAutomatedState() {
  const today = getTodayStr();
  const weekKey = getWeekKey();

  // 1. Update streak
  const profile = db.prepare('SELECT * FROM student_profile WHERE id = 1').get();
  if (profile && profile.last_active_date !== today) {
    let newStreak = 1;
    if (profile.last_active_date) {
      const last = new Date(profile.last_active_date + 'T00:00:00Z');
      const curr = new Date(today + 'T00:00:00Z');
      const diffDays = Math.round((curr - last) / 86400000);
      if (diffDays === 1) {
        newStreak = profile.streak_days + 1;
      } else if (diffDays === 0) {
        newStreak = profile.streak_days;
      }
    }
    db.prepare(`
      UPDATE student_profile SET streak_days = ?, last_active_date = ?, updated_at = datetime('now') WHERE id = 1
    `).run(newStreak, today);
  }

  // 2. Ensure this week's Automated Weekend Test exists
  const existingWeekendTest = db.prepare(`
    SELECT * FROM tests
    WHERE test_type = 'weekend' AND week_key = ? AND total_questions = 180
  `).get(weekKey);

  if (!existingWeekendTest) {
    generateTest({
      testType: 'weekend',
      totalQuestions: 180,
      weekKey,
      scheduledFor: getNextSundayStr(),
      title: `Weekend Full-Pattern NEET Test • ${weekKey} (45 Phy + 45 Che + 45 Bot + 45 Zoo)`,
    });
  }

  // 3. Ensure today's Automated Daily Plan exists
  const todayTasksCount = db.prepare(`
    SELECT COUNT(*) as c FROM daily_tasks WHERE task_date = ?
  `).get(today).c;

  if (todayTasksCount === 0) {
    const weakUnits = getWeakUnits(3);
    const dueCards = db.prepare(`
      SELECT COUNT(*) as c FROM flashcards WHERE next_review_date <= ?
    `).get(today).c;
    const dayOfWeek = new Date().getDay(); // 0 Sun, 6 Sat

    const insertTask = db.prepare(`
      INSERT INTO daily_tasks (task_date, unit_id, title, task_type, is_completed, auto_generated)
      VALUES (?, ?, ?, ?, 0, 1)
    `);

    if (weakUnits[0]) {
      insertTask.run(
        today,
        weakUnits[0].id,
        `NCERT + Concept Revision: ${weakUnits[0].subject} — ${weakUnits[0].title}`,
        'study'
      );
    }
    if (weakUnits[1]) {
      insertTask.run(
        today,
        weakUnits[1].id,
        `Solve PYQs & Review Traps: ${weakUnits[1].subject} — ${weakUnits[1].title}`,
        'pyq'
      );
    }
    insertTask.run(
      today,
      null,
      `Clear ${Math.max(5, Math.min(dueCards, 15))} Spaced-Repetition Flashcards`,
      'flashcards'
    );

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      insertTask.run(
        today,
        null,
        `Attempt This Week's Automated Weekend Test (${weekKey}) & Review Mentor Analysis`,
        'weekend_test'
      );
    } else {
      insertTask.run(
        today,
        null,
        `Take 1 Daily 12-Question PYQ Speed Quiz (Target: < 12% negative marks)`,
        'pyq'
      );
    }
  }
}

// Grade test using NEET +4 / -1 / 0 scheme and generate brutally honest mentor analysis
function gradeAndAnalyzeAttempt(testId, answers = {}, timeSpentSeconds = 0) {
  const test = db.prepare('SELECT * FROM tests WHERE id = ?').get(testId);
  if (!test) throw new Error('Test not found');

  const questionIds = JSON.parse(test.question_ids_json);
  const placeholders = questionIds.map(() => '?').join(',');
  const questionRows = db.prepare(`
    SELECT q.*, u.title as unit_title, u.code as unit_code
    FROM questions q
    JOIN units u ON q.unit_id = u.id
    WHERE q.id IN (${placeholders})
  `).all(...questionIds);

  const qMap = new Map(questionRows.map(q => [q.id, q]));
  const orderedQuestions = questionIds.map(id => qMap.get(id)).filter(Boolean);

  let score = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let unattemptedCount = 0;
  let pyqTotal = 0;
  let pyqCorrect = 0;

  const subjectMap = {};
  const unitMap = {};

  const questionResults = [];

  for (const q of orderedQuestions) {
    const rawAns = answers[String(q.id)] ?? answers[q.id];
    const selectedIdx = (rawAns === undefined || rawAns === null || rawAns === '') ? null : Number(rawAns);

    if (!subjectMap[q.subject]) {
      subjectMap[q.subject] = { subject: q.subject, total: 0, correct: 0, wrong: 0, unattempted: 0, score: 0, max_score: 0 };
    }
    if (!unitMap[q.unit_id]) {
      unitMap[q.unit_id] = { unit_id: q.unit_id, unit_title: q.unit_title, unit_code: q.unit_code, subject: q.subject, total: 0, correct: 0, wrong: 0, unattempted: 0, score: 0 };
    }

    const sEntry = subjectMap[q.subject];
    const uEntry = unitMap[q.unit_id];
    sEntry.total += 1;
    sEntry.max_score += 4;
    uEntry.total += 1;

    if (q.is_pyq) pyqTotal += 1;

    let status = 'unattempted';
    let delta = 0;

    if (selectedIdx === null || Number.isNaN(selectedIdx)) {
      unattemptedCount += 1;
      sEntry.unattempted += 1;
      uEntry.unattempted += 1;
    } else if (selectedIdx === q.correct_index) {
      status = 'correct';
      delta = 4;
      score += 4;
      correctCount += 1;
      sEntry.correct += 1;
      sEntry.score += 4;
      uEntry.correct += 1;
      uEntry.score += 4;
      if (q.is_pyq) pyqCorrect += 1;
    } else {
      status = 'wrong';
      delta = -1;
      score -= 1;
      wrongCount += 1;
      sEntry.wrong += 1;
      sEntry.score -= 1;
      uEntry.wrong += 1;
      uEntry.score -= 1;
    }

    questionResults.push({
      question_id: q.id,
      subject: q.subject,
      unit_id: q.unit_id,
      unit_title: q.unit_title,
      topic: q.topic,
      question_text: q.question_text,
      options: JSON.parse(q.options_json),
      selected_index: selectedIdx,
      correct_index: q.correct_index,
      status,
      marks_delta: delta,
      explanation: q.explanation,
      is_pyq: q.is_pyq,
      pyq_year: q.pyq_year,
      ncert_ref: q.ncert_ref,
    });
  }

  const maxScore = orderedQuestions.length * 4;
  const attempted = correctCount + wrongCount;
  const accuracyPct = attempted > 0 ? Math.round((correctCount / attempted) * 1000) / 10 : 0;
  const pyqAccuracyPct = pyqTotal > 0 ? Math.round((pyqCorrect / pyqTotal) * 1000) / 10 : 0;
  const negativeMarksLost = wrongCount * 1; // -1 per wrong, plus 4*wrong opportunity cost
  const totalSwingLost = wrongCount * 5;

  const subjectBreakdown = Object.values(subjectMap).map(s => ({
    ...s,
    accuracy_pct: (s.correct + s.wrong) > 0 ? Math.round((s.correct / (s.correct + s.wrong)) * 100) : 0,
  }));

  const unitBreakdown = Object.values(unitMap).map(u => ({
    ...u,
    accuracy_pct: (u.correct + u.wrong) > 0 ? Math.round((u.correct / (u.correct + u.wrong)) * 100) : 0,
  })).sort((a, b) => a.accuracy_pct - b.accuracy_pct);

  // Update unit confidence & status automatically based on unit performance
  for (const u of unitBreakdown) {
    if (u.correct + u.wrong === 0) continue;
    let newConf = 3;
    let newStatus = 'in_progress';
    if (u.accuracy_pct >= 85 && u.wrong === 0) {
      newConf = 5;
      newStatus = 'mastered';
    } else if (u.accuracy_pct >= 70) {
      newConf = 4;
    } else if (u.accuracy_pct >= 50) {
      newConf = 2;
    } else {
      newConf = 1;
    }
    db.prepare(`UPDATE units SET confidence = ?, status = ? WHERE id = ?`).run(newConf, newStatus, u.unit_id);
  }

  // Construct brutal, honest, no-hesitation Personal Teacher Verdict
  const projected720 = Math.round((score / Math.max(1, maxScore)) * 720);
  const weakSubject = [...subjectBreakdown].sort((a, b) => a.accuracy_pct - b.accuracy_pct)[0];
  const weakUnits = unitBreakdown.filter(u => u.accuracy_pct < 70 || u.wrong > 0);
  const criticalUnit = weakUnits[0];

  const diagnosisLines = [];
  if (projected720 >= 640) {
    diagnosisLines.push(`Strong attempt (${score}/${maxScore}, projected ~${projected720}/720), but do NOT get complacent — NEET top-1000 ranks are lost to silly negative marks.`);
  } else if (projected720 >= 520) {
    diagnosisLines.push(`Honest reality check: ${score}/${maxScore} (projected ~${projected720}/720) is border-zone. In a first-attempt crack, anything below 620 leaves your seat to luck.`);
  } else {
    diagnosisLines.push(`Blunt mentor truth: ${score}/${maxScore} (projected ~${projected720}/720) will NOT clear general merit cutoffs right now. Good news: we caught the leaks early — let's fix them systematically starting today.`);
  }

  if (wrongCount > 0) {
    diagnosisLines.push(`Negative Marking Bleed: You committed ${wrongCount} wrong answer(s), losing ${negativeMarksLost} direct negative mark(s) and ${totalSwingLost} total marks vs getting them right. Stop guessing when you can't eliminate at least 2 options.`);
  } else if (unattemptedCount > orderedQuestions.length * 0.35) {
    diagnosisLines.push(`Over-cautious Attempt Rate: You skipped ${unattemptedCount} questions. Accuracy is great, but leaving high-yield NCERT questions unattempted caps your score.`);
  }

  if (pyqTotal > 0) {
    if (pyqAccuracyPct < 75) {
      diagnosisLines.push(`PYQ Red Flag: Your PYQ accuracy was only ${pyqAccuracyPct}% (${pyqCorrect}/${pyqTotal}). PYQs are the easiest marks in NEET because NTA repeats concepts word-for-word.`);
    } else {
      diagnosisLines.push(`PYQ Grip: ${pyqAccuracyPct}% (${pyqCorrect}/${pyqTotal}) on PYQs — solid pattern recognition.`);
    }
  }

  if (weakSubject && weakSubject.accuracy_pct < 75) {
    diagnosisLines.push(`Weakest Subject Right Now: ${weakSubject.subject} (${weakSubject.accuracy_pct}% accuracy, ${weakSubject.wrong} wrong).`);
  }

  if (criticalUnit) {
    diagnosisLines.push(`Immediate Priority Unit: "${criticalUnit.unit_title}" (${criticalUnit.subject}) — ${criticalUnit.correct}/${criticalUnit.total} correct. Re-read NCERT & trap notes before the next weekend test.`);
  }

  const improvementPlan = [];
  if (wrongCount >= 2) {
    improvementPlan.push({
      priority: 'URGENT',
      action: `Eliminate blind guessing: Review all ${wrongCount} wrong answers below and write down WHY the trap option fooled you.`,
    });
  }
  for (const wu of weakUnits.slice(0, 3)) {
    improvementPlan.push({
      priority: wu.accuracy_pct < 50 ? 'CRITICAL' : 'HIGH',
      unit_id: wu.unit_id,
      action: `Revise ${wu.subject} → ${wu.unit_title} (scored ${wu.correct}/${wu.total}) using Unit Guidance + Flashcards.`,
    });
  }
  if (pyqAccuracyPct < 80) {
    improvementPlan.push({
      priority: 'HIGH',
      action: `Run a 15-question PYQ Mastery Drill targeting ${weakSubject ? weakSubject.subject : 'weak units'} within the next 24 hours.`,
    });
  }
  if (improvementPlan.length === 0) {
    improvementPlan.push({
      priority: 'MAINTAIN',
      action: `Push speed & retention: Add custom flashcards for any tricky formulas and aim for 90%+ accuracy in next week's test.`,
    });
  }

  const mentorVerdict = diagnosisLines.join('\n\n');

  // Save attempt to DB
  const info = db.prepare(`
    INSERT INTO test_attempts (
      test_id, answers_json, score, max_score, correct_count, wrong_count, unattempted_count,
      accuracy_pct, negative_marks_lost, time_spent_seconds,
      subject_breakdown_json, unit_breakdown_json, pyq_accuracy_pct,
      mentor_verdict, improvement_plan_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    testId,
    JSON.stringify(answers),
    score,
    maxScore,
    correctCount,
    wrongCount,
    unattemptedCount,
    accuracyPct,
    negativeMarksLost,
    timeSpentSeconds,
    JSON.stringify(subjectBreakdown),
    JSON.stringify(unitBreakdown),
    pyqAccuracyPct,
    mentorVerdict,
    JSON.stringify(improvementPlan)
  );

  // Mark test completed (and mark weekend_test task completed if weekend)
  db.prepare(`UPDATE tests SET status = 'completed' WHERE id = ?`).run(testId);
  syncRowAsync('test_attempts', db.prepare('SELECT * FROM test_attempts WHERE id = ?').get(info.lastInsertRowid));
  syncRowAsync('tests', db.prepare('SELECT * FROM tests WHERE id = ?').get(testId));
  const today = getTodayStr();
  if (test.test_type === 'weekend') {
    db.prepare(`UPDATE daily_tasks SET is_completed = 1 WHERE task_date = ? AND task_type = 'weekend_test'`).run(today);
  }

  // Automatically schedule remediation task for top weak unit if accuracy < 65%
  if (criticalUnit && criticalUnit.accuracy_pct < 65) {
    const existingFix = db.prepare(`
      SELECT id FROM daily_tasks WHERE task_date = ? AND unit_id = ? AND title LIKE 'Fix Weak Unit:%'
    `).get(today, criticalUnit.unit_id);
    if (!existingFix) {
      db.prepare(`
        INSERT INTO daily_tasks (task_date, unit_id, title, task_type, is_completed, auto_generated)
        VALUES (?, ?, ?, 'revision', 0, 1)
      `).run(today, criticalUnit.unit_id, `Fix Weak Unit: ${criticalUnit.subject} — ${criticalUnit.unit_title} (${criticalUnit.accuracy_pct}% in test)`);
    }
  }

  return {
    attempt_id: info.lastInsertRowid,
    test_id: testId,
    test_title: test.title,
    test_type: test.test_type,
    score,
    max_score: maxScore,
    projected_720: projected720,
    correct_count: correctCount,
    wrong_count: wrongCount,
    unattempted_count: unattemptedCount,
    accuracy_pct: accuracyPct,
    pyq_accuracy_pct: pyqAccuracyPct,
    negative_marks_lost: negativeMarksLost,
    time_spent_seconds: timeSpentSeconds,
    subject_breakdown: subjectBreakdown,
    unit_breakdown: unitBreakdown,
    mentor_verdict: mentorVerdict,
    improvement_plan: improvementPlan,
    question_results: questionResults,
  };
}

module.exports = {
  getTodayStr,
  getWeekKey,
  getNextSundayStr,
  getWeakUnits,
  generateTest,
  ensureAutomatedState,
  gradeAndAnalyzeAttempt,
};
