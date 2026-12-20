const { db } = require('../db');
const { getWeakUnits } = require('./automationEngine');
const { NCERT_CONCEPTS } = require('../data/ncertKnowledge');
const { syncRowAsync } = require('./supabaseBackend');

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'what', 'how', 'why', 'who', 'which', 'where', 'when',
  'teach', 'explain', 'help', 'about', 'with', 'neet', 'topic', 'please', 'give',
  'notes', 'meaning', 'define', 'definition', 'tell', 'know', 'number', 'count',
  'series', 'cells', 'cell', 'biology', 'chemistry', 'physics', 'botany', 'zoology',
  'ncert', 'class', 'chapter', 'unit', 'high', 'yield', 'common', 'traps', 'pyq',
  'value', 'types', 'type', 'between', 'difference', 'short', 'note', 'question',
  'cycle', 'system', 'effect', 'theory', 'reaction', 'force', 'energy', 'work', 'law'
]);

function extractTokens(queryText) {
  return queryText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 3 && !STOP_WORDS.has(t));
}

function countWholeWordMatches(haystack, tokens) {
  const lower = haystack.toLowerCase();
  const words = new Set(lower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/));
  let hits = 0;
  for (const t of tokens) {
    if (words.has(t)) {
      hits += 1;
    } else if (t.length >= 5 && lower.includes(t)) {
      hits += 0.75;
    }
  }
  return hits;
}

function matchNcertConcept(queryText) {
  const lower = queryText.toLowerCase();
  const cleanTokens = extractTokens(queryText);

  let best = null;
  let bestScore = 0;

  for (const concept of NCERT_CONCEPTS) {
    let score = 0;
    for (const kw of concept.keywords) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 8 : 5;
      } else {
        for (const tok of cleanTokens) {
          if (kw.includes(tok) || tok.includes(kw)) {
            score += 2.5;
          }
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = concept;
    }
  }

  return bestScore >= 4 ? best : null;
}

function findBestMatchingUnits(queryText) {
  const tokens = extractTokens(queryText);
  if (tokens.length === 0) return { units: [], questions: [], notes: [] };

  const units = db.prepare('SELECT * FROM units').all();
  const questions = db.prepare('SELECT * FROM questions').all();
  const notes = db.prepare('SELECT * FROM notes').all();

  const scoredUnits = units.map(u => {
    const titleScore = countWholeWordMatches(u.title, tokens) * 4;
    const bodyScore = countWholeWordMatches(`${u.guidance_summary} ${u.key_points_json} ${u.common_traps_json}`, tokens) * 2;
    return { unit: u, score: titleScore + bodyScore };
  }).filter(x => x.score >= 4).sort((a, b) => b.score - a.score);

  const scoredQuestions = questions.map(q => {
    const topicScore = countWholeWordMatches(q.topic, tokens) * 4;
    const bodyScore = countWholeWordMatches(`${q.question_text} ${q.explanation}`, tokens) * 2;
    return { question: q, score: topicScore + bodyScore };
  }).filter(x => x.score >= 4).sort((a, b) => b.score - a.score);

  const scoredNotes = notes.map(n => {
    const titleScore = countWholeWordMatches(`${n.title} ${n.tags}`, tokens) * 4;
    const bodyScore = countWholeWordMatches(n.content, tokens) * 1.5;
    return { note: n, score: titleScore + bodyScore };
  }).filter(x => x.score >= 4).sort((a, b) => b.score - a.score);

  return {
    units: scoredUnits.slice(0, 2).map(x => x.unit),
    questions: scoredQuestions.slice(0, 2).map(x => x.question),
    notes: scoredNotes.slice(0, 2).map(x => x.note),
  };
}

async function fetchWikipediaConcept(queryText) {
  const filler = new Set(['what', 'is', 'are', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'meaning', 'define', 'definition', 'explain', 'teach', 'me', 'tell', 'about', 'biology', 'chemistry', 'physics', 'botany', 'zoology', 'neet', 'please']);
  const tokens = queryText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 2 && !filler.has(t));
  if (tokens.length === 0) return null;
  const searchQuery = tokens.slice(0, 5).join(' ');

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);

    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&utf8=&format=json&srlimit=2`;
    const searchRes = await fetch(searchUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'ItsMineNEETCracker/1.0 (Educational App)' },
    });
    clearTimeout(timer);
    if (!searchRes.ok) return null;

    const searchData = await searchRes.json();
    const firstTitle = searchData?.query?.search?.[0]?.title;
    if (!firstTitle) return null;

    const c2 = new AbortController();
    const t2 = setTimeout(() => c2.abort(), 3500);
    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(firstTitle)}`;
    const sumRes = await fetch(summaryUrl, {
      signal: c2.signal,
      headers: { 'User-Agent': 'ItsMineNEETCracker/1.0 (Educational App)' },
    });
    clearTimeout(t2);
    if (!sumRes.ok) return null;

    const sumData = await sumRes.json();
    if (!sumData?.extract) return null;

    return {
      title: sumData.title || firstTitle,
      extract: sumData.extract,
      url: sumData?.content_urls?.desktop?.page || '',
    };
  } catch (_) {
    return null;
  }
}

async function buildLocalTeacherReply(prompt, unitId = null) {
  const lower = prompt.toLowerCase();
  const profile = db.prepare('SELECT * FROM student_profile WHERE id = 1').get();
  const weakUnits = getWeakUnits(3);
  const latestAttempt = db.prepare(`
    SELECT a.*, t.title as test_title FROM test_attempts a
    JOIN tests t ON a.test_id = t.id
    ORDER BY a.submitted_at DESC LIMIT 1
  `).get();

  // Case 1: Explicit Unit Lesson requested from Unit Guidance or Dropdown
  if (unitId) {
    const targetUnit = db.prepare('SELECT * FROM units WHERE id = ?').get(Number(unitId));
    if (targetUnit) {
      return formatUnitLesson(targetUnit);
    }
  }

  // Case 2: Student asks for score / weak-area / performance analysis
  if (lower.includes('analy') || lower.includes('weak spot') || lower.includes('my score') || lower.includes('my mistake')) {
    if (!latestAttempt) {
      return `You haven't submitted a test yet, so let's get real data right away!

**Here is your starting diagnosis based on high-weightage NEET priorities:**
${weakUnits.map((u, i) => `${i + 1}. **${u.subject} — ${u.title}** (${u.weightage_pct}% weightage)\n   *Guidance:* ${u.guidance_summary}`).join('\n')}

👉 **Action right now:** Head to **Weekend & PYQ Tests** and take a quick 12-question Daily Quiz or this week's Automated Weekend Test. As soon as you submit, I will dissect every mark you lost!`;
    }

    const subjBreakdown = JSON.parse(latestAttempt.subject_breakdown_json || '[]');
    const unitBreakdown = JSON.parse(latestAttempt.unit_breakdown_json || '[]');
    return `### 📊 Personal Mentor Diagnosis (No Sugarcoating)
Based on your latest test **${latestAttempt.test_title}**:
- **Score:** ${latestAttempt.score}/${latestAttempt.max_score} | **Accuracy:** ${latestAttempt.accuracy_pct}% | **PYQ Accuracy:** ${latestAttempt.pyq_accuracy_pct}%
- **Negative Marks Lost:** −${latestAttempt.negative_marks_lost} marks (${latestAttempt.wrong_count} wrong answers)

${latestAttempt.mentor_verdict}

**Subject Breakdown:**
${subjBreakdown.map(s => `- **${s.subject}:** ${s.correct}/${s.total} correct, ${s.wrong} wrong (${s.accuracy_pct}% accuracy)`).join('\n')}

**Lowest Units to Fix Today:**
${unitBreakdown.slice(0, 3).map(u => `- **${u.unit_title}** (${u.subject}): ${u.accuracy_pct}% accuracy`).join('\n')}`;
  }

  // Case 3: Student asks about daily timetable / strategy / cracking NEET in first attempt
  if (lower.includes('timetable') || lower.includes('schedule') || lower.includes('first attempt') || lower.includes('study plan')) {
    return `### 🎯 First-Attempt NEET Cracker Daily Routine (${profile ? profile.daily_goal_hours : 8} hrs Target)
To hit **${profile ? profile.target_score : 680}+/720** in your first attempt, follow this strict 3-block system every day:

1. **Block 1 — Morning High-Focus Biology NCERT (2.5 hrs)**
   - Read 1 NCERT chapter line-by-line + label diagrams.
   - Review today's due **Flashcards** (spaced repetition locks 100% recall).
2. **Block 2 — Physics Numericals & Error Log (3 hrs)**
   - Review formulas first, then solve 35–45 timed MCQs (including PYQs).
   - Focus right now on: **${weakUnits[0] ? `${weakUnits[0].subject}: ${weakUnits[0].title}` : 'Modern Physics & Mechanics'}**.
3. **Block 3 — Chemistry + Daily Quiz & Error Analysis (2.5 hrs)**
   - Alternate Organic mechanisms / Inorganic NCERT trends / Physical numericals.
   - Take a 12-question **Daily PYQ Quiz** before dinner and write every wrong concept into your Notes.
4. **Every Weekend (Saturday/Sunday):**
   - Attempt the **Automated Weekend Test** in exam conditions. Never skip post-test analysis!`;
  }

  // Case 4: Specific NCERT Concept Q&A (e.g., prokaryotic ribosomes, homologous series, etc.)
  const concept = matchNcertConcept(prompt);
  if (concept) {
    let reply = concept.answer;
    const matches = findBestMatchingUnits(prompt);
    if (matches.questions.length > 0) {
      const q = matches.questions[0];
      const opts = JSON.parse(q.options_json);
      reply += `\n\n**Quick NEET Practice Check (${q.is_pyq ? q.pyq_year : 'NCERT'}):**\n> ${q.question_text}\n${opts.map((o, idx) => `${String.fromCharCode(65 + idx)}) ${o}`).join('\n')}\n\n*Answer:* **${String.fromCharCode(65 + q.correct_index)}) ${opts[q.correct_index]}** — ${q.explanation}`;
    }
    return reply;
  }

  // Case 5: Strong unit / note / question match
  const matches = findBestMatchingUnits(prompt);
  if (matches.units.length > 0) {
    return formatUnitLesson(matches.units[0]);
  }
  if (matches.notes.length > 0 || matches.questions.length > 0) {
    let reply = `### 👨‍🏫 Teacher's Explanation for "${prompt}"\n`;
    if (matches.notes.length > 0) {
      reply += `\n**Revision Note — ${matches.notes[0].title}:**\n${matches.notes[0].content}\n`;
    }
    if (matches.questions.length > 0) {
      const q = matches.questions[0];
      const opts = JSON.parse(q.options_json);
      reply += `\n**Related ${q.is_pyq ? q.pyq_year + ' PYQ' : 'NCERT Question'}:**\n> ${q.question_text}\n**Solution:** ${String.fromCharCode(65 + q.correct_index)}) ${opts[q.correct_index]} — ${q.explanation}`;
    }
    return reply;
  }

  // Case 6: Live Wikipedia scientific concept lookup (no API key needed)
  const wiki = await fetchWikipediaConcept(prompt);
  if (wiki) {
    return `### 👨‍🏫 Concept Answer: ${wiki.title}
${wiki.extract}

**NEET Exam Tip:** Cross-check the exact NCERT wording, diagrams, and exception cases for **${wiki.title}** inside your NCERT textbook, and add a custom flashcard if this is a recurring weak point!`;
  }

  // Case 7: Honest fallback — never return an unrelated subject!
  return `### 👨‍🏫 I want to make sure I give you the exact right answer!
I couldn't find an exact match for **"${prompt}"** in my offline NCERT concept bank yet.

**Try one of these two quick options:**
1. **Select the related unit** from the *Pick a Syllabus Unit* dropdown on the left and click **Teach Selected Unit**, or rephrase with the exact NCERT chapter/concept name (e.g., *"Krebs cycle steps"*, *"70S ribosomes in prokaryotes"*, *"Homologous series"*).
2. Ask one focused question at a time, such as *"Explain why the embryo sac has 8 nuclei"* or *"Show the steps for this Physics numerical."*`;
}

function formatUnitLesson(targetUnit) {
  const keyPoints = JSON.parse(targetUnit.key_points_json || '[]');
  const traps = JSON.parse(targetUnit.common_traps_json || '[]');
  const unitPyqs = db.prepare(`
    SELECT * FROM questions WHERE unit_id = ? ORDER BY is_pyq DESC LIMIT 2
  `).all(targetUnit.id);
  const unitNotes = db.prepare(`
    SELECT * FROM notes WHERE unit_id = ? LIMIT 1
  `).all(targetUnit.id);

  let reply = `### 👨‍🏫 Personal Teacher Lesson: ${targetUnit.title}
**Subject:** ${targetUnit.subject} | **Class:** ${targetUnit.class_level} | **NEET priority:** ${targetUnit.priority}

**Lesson goal**
By the end, you should be able to explain the main ideas in this unit and avoid its common exam mistakes.

**Start with the big picture**
${targetUnit.guidance_summary}

**Learn it one idea at a time**
${keyPoints.map((point, index) => `${index + 1}. ${point}`).join('\n')}

**Common NEET traps to avoid**
${traps.map(trap => `- ${trap}`).join('\n')}`;

  if (unitNotes.length > 0) {
    reply += `\n\n**Quick revision — ${unitNotes[0].title}:**\n${unitNotes[0].content}`;
  }

  if (unitPyqs.length > 0) {
    const q = unitPyqs[0];
    const opts = JSON.parse(q.options_json);
    reply += `\n\n**Try this practice question first (${q.is_pyq ? q.pyq_year : 'NCERT concept'}):**
> ${q.question_text}
${opts.map((o, idx) => `${String.fromCharCode(65 + idx)}) ${o}`).join('\n')}

**Answer and explanation:** ${String.fromCharCode(65 + q.correct_index)}) ${opts[q.correct_index]}. ${q.explanation}`;
  }

  return reply;
}

async function askPersonalTeacher(prompt, unitId = null) {
  const cleanPrompt = String(prompt || '').trim();
  if (!cleanPrompt) throw new Error('Question cannot be empty.');

  // Save user message
  const userInfo = db.prepare(`
    INSERT INTO tutor_messages (role, topic, unit_id, message) VALUES ('user', ?, ?, ?)
  `).run(cleanPrompt.slice(0, 80), unitId || null, cleanPrompt);
  syncRowAsync('tutor_messages', db.prepare('SELECT * FROM tutor_messages WHERE id = ?').get(userInfo.lastInsertRowid));

  const profile = db.prepare('SELECT * FROM student_profile WHERE id = 1').get();
  const apiKey = process.env.GEMINI_API_KEY || (profile && profile.gemini_api_key ? profile.gemini_api_key.trim() : '');

  let replyText = '';
  let mode = 'local-mentor-engine';
  let geminiFallback = false;

  if (apiKey) {
    try {
      const weakUnits = getWeakUnits(3);
      const latestAttempt = db.prepare(`
        SELECT score, max_score, accuracy_pct, pyq_accuracy_pct
        FROM test_attempts ORDER BY submitted_at DESC LIMIT 1
      `).get();

      const systemContext = `You are "It's Mine NEET Cracker", an encouraging yet brutally honest, laser-focused Personal NEET UG Teacher helping an Indian medical aspirant crack NEET in their FIRST attempt.
Student Goal: ${profile?.target_score || 680}/720 in NEET ${profile?.target_year || 2027}.
Current Weakest Units from DB: ${weakUnits.map(u => `${u.subject} - ${u.title} (${u.accuracy_pct ?? 'untested'}%)`).join('; ')}.
Latest Test Snapshot: ${latestAttempt ? `${latestAttempt.score}/${latestAttempt.max_score}, accuracy ${latestAttempt.accuracy_pct}%, PYQ accuracy ${latestAttempt.pyq_accuracy_pct}%` : 'No test attempted yet'}.

Instructions:
1. Teach for understanding, not memorization. Start with a one-sentence explanation in simple English, then build the idea in small, ordered steps.
2. Define scientific terms and symbols the first time you use them. Avoid unexplained abbreviations, dense paragraphs, and assuming prior knowledge.
3. Explain why each step happens. Use a simple analogy or everyday example when it is accurate, and connect it back to the real science.
4. For numericals, show the given values, formula, substitution, calculation, units, and final answer in that order.
5. Use NCERT wording for exam facts, distinguish exceptions clearly, and never invent a fact or claim a paraphrase is an exact NCERT quote.
6. Organize answers with short headings and bullets. Give a brief recap and one relevant NEET-style practice question with its answer and reasoning at the end. Keep it focused unless the student asks for more detail.
7. Be encouraging and direct. If a question is ambiguous, state your assumption or ask one short clarifying question. Give honest, evidence-based performance feedback when asked.`;

      for (const modelName of ['gemini-3.5-flash-lite', 'gemini-2.5-flash']) {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemContext }] },
              contents: [{ role: 'user', parts: [{ text: cleanPrompt }] }],
              generationConfig: { temperature: 0.4, maxOutputTokens: 1200 },
            }),
          }
        );

        if (resp.ok) {
          const data = await resp.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            replyText = text;
            mode = 'gemini-live-tutor';
            break;
          }
        }
      }
    } catch {
      geminiFallback = true;
    }
  }

  if (!replyText) {
    if (apiKey) geminiFallback = true;
    replyText = await buildLocalTeacherReply(cleanPrompt, unitId);
  }

  const botInfo = db.prepare(`
    INSERT INTO tutor_messages (role, topic, unit_id, message) VALUES ('assistant', ?, ?, ?)
  `).run(cleanPrompt.slice(0, 80), unitId || null, replyText);
  syncRowAsync('tutor_messages', db.prepare('SELECT * FROM tutor_messages WHERE id = ?').get(botInfo.lastInsertRowid));

  return {
    reply: replyText,
    mode,
    geminiFallback,
  };
}

module.exports = { askPersonalTeacher };
