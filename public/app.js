const state = {
  activeTab: 'dashboard',
  dashboard: null,
  units: [],
  tests: [],
  attempts: [],
  notes: [],
  flashcards: [],
  pyqs: [],
  tutorMessages: [],
  tutorMode: 'local-mentor-engine',

  // UI filters
  syllabusSubject: 'All',
  vaultSubTab: 'flashcards',
  vaultSubject: 'All',
  dueOnly: true,
  flashcardIdx: 0,
  flashcardFlipped: false,
  flashcardHintOpen: false,
  flashcardDifficultOnly: false,
  editingFlashcardId: null,
  generatedFlashcards: [],
  generatedFlashcardNote: null,
  generatedFlashcardSource: 'local',
  generatedFlashcardMessage: '',
  noteSearch: '',
  noteUnitFilter: 'All',
  activeNoteId: null,
  noteSaveTimer: null,
  noteSaveInFlight: false,
  noteSaveQueued: false,
  noteSavePromise: null,
  noteSaveStatus: '',
  pyqSubject: 'All',
  pyqOnly: true,
  pyqSearch: '',
  revealedPyqIds: new Set(),

  // Active Exam Runner
  activeExam: null, // { test, questions, answers, marked, currentIdx, remainingSec, timerId }
  activeAnalysis: null, // result or attempt detail
};

const FULL_WEEKEND_SECTIONS = ['Physics', 'Chemistry', 'Botany', 'Zoology']
  .map(subject => ({ subject, questionCount: 45, durationSec: 45 * 60 }));

// Helpers
async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderSimpleMarkdown(md) {
  const lines = escapeHtml(md || '').split('\n');
  let html = '';
  let inList = false;

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('### ')) {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<h3>${formatInline(line.slice(4))}</h3>`;
    } else if (line.startsWith('## ')) {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<h4>${formatInline(line.slice(3))}</h4>`;
    } else if (line.startsWith('&gt; ')) {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<blockquote>${formatInline(line.slice(5))}</blockquote>`;
    } else if (line.startsWith('- ') || line.startsWith('* ') || line.startsWith('• ')) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${formatInline(line.slice(2))}</li>`;
    } else if (/^\d+\.\s/.test(line)) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${formatInline(line.replace(/^\d+\.\s/, ''))}</li>`;
    } else if (line === '---' || line === '***') {
      if (inList) { html += '</ul>'; inList = false; }
      html += '<hr style="border:none;border-top:1px solid var(--border);margin:10px 0;">';
    } else if (line === '') {
      if (inList) { html += '</ul>'; inList = false; }
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<p style="margin:6px 0">${formatInline(line)}</p>`;
    }
  }
  if (inList) html += '</ul>';
  return html;
}

function formatInline(text) {
  return text
    .replace(/\$([^$\n]+?)\$/g, (_, expr) =>
      expr
        .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
        .replace(/_([A-Za-z0-9+\-]+)/g, '<sub>$1</sub>')
        .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
        .replace(/\^([A-Za-z0-9+\-]+)/g, '<sup>$1</sup>')
    )
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:#f1f5f9;padding:1px 5px;border-radius:4px;">$1</code>');
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.getElementById('toastContainer').appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function formatTime(sec) {
  const hours = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const clock = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return hours ? `${String(hours).padStart(2, '0')}:${clock}` : clock;
}

// Navigation
async function switchTab(tabName, navId = null) {
  if (state.activeTab === 'vault' && state.vaultSubTab === 'notes' && (state.noteSaveTimer || state.noteSaveInFlight)) {
    if (!await saveNoteNow()) return;
  }
  state.activeTab = tabName;
  window.scrollTo(0, 0);
  const defaultNavIds = {
    dashboard: 'daily-command',
    tutor: 'teacher',
    tests: 'weekend-tests',
    syllabus: 'unit-guidance',
    vault: 'notes',
    pyqs: 'pyqs',
  };
  const activeNavId = navId || defaultNavIds[tabName];
  document.querySelectorAll('.nav-tab').forEach(btn => {
    const isActive = btn.dataset.navId === activeNavId;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
  const pageTitles = {
    dashboard: 'Daily Command',
    tutor: 'Personal Teacher',
    tests: 'Weekend & PYQ Tests',
    syllabus: 'Unit Guidance',
    vault: 'Notes & Flashcards',
    pyqs: 'PYQ Vault',
  };
  const pageTitle = document.getElementById('topbarPageTitle');
  if (pageTitle) pageTitle.textContent = pageTitles[tabName] || 'Study Desk';

  if (tabName === 'dashboard') loadDashboard();
  if (tabName === 'tutor') loadTutor();
  if (tabName === 'tests') loadTestsView();
  if (tabName === 'syllabus') loadSyllabus();
  if (tabName === 'vault') loadVault();
  if (tabName === 'pyqs') loadPyqVault();
}

// ==================== 1. DASHBOARD ====================
async function loadDashboard() {
  const data = await api('/api/dashboard');
  state.dashboard = data;

  const latest = data.attempts[0] || null;
  const completedTasks = data.tasks.filter(t => t.is_completed).length;

  const container = document.getElementById('tab-dashboard');
  container.innerHTML = `
    <div class="grid-4">
      <div class="card stat-card">
        <span class="stat-label">Aspirant Goal</span>
        <span class="stat-value">${data.profile.target_score}<span style="font-size:1rem;color:var(--text-light)">/720</span></span>
        <span class="stat-sub">Welcome, ${escapeHtml(data.profile.name)} • NEET ${data.profile.target_year}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Latest Projected Score</span>
        <span class="stat-value">${latest ? latest.projected_720 : '--'}<span style="font-size:1rem;color:var(--text-light)">/720</span></span>
        <span class="stat-sub">${latest ? `Accuracy ${latest.accuracy_pct}% • PYQ ${latest.pyq_accuracy_pct}%` : 'Take your 1st test to unlock projection'}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Today's Automated Plan</span>
        <span class="stat-value">${completedTasks}/${data.tasks.length}</span>
        <span class="stat-sub">${data.dueFlashcardsCount} flashcards due today • ${data.studyHoursToday}h logged</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">PYQ Engine Ready</span>
        <span class="stat-value">${data.pyqCount}<span style="font-size:1rem;color:var(--text-light)">/${data.totalQuestions}</span></span>
        <span class="stat-sub">PYQs auto-mixed in every Weekend Test</span>
      </div>
    </div>

    <div class="grid-2">
      <!-- Automated Weekend Test Banner -->
      <div class="card weekend-hero">
        <div class="card-header">
          <h2 class="card-title">🗓️ Automated Weekend Test (${escapeHtml(data.weekKey)})</h2>
          <span class="badge ${data.weekendTest?.status === 'completed' ? 'badge-success' : 'badge-pyq'}">
            ${data.weekendTest?.status === 'completed' ? 'Completed' : `Scheduled: ${data.weekendTest?.scheduled_for || 'Sunday'}`}
          </span>
        </div>
        <p class="muted" style="margin:0 0 12px;">
          ${escapeHtml(data.weekendTest?.title || 'Weekly Full-Pattern NEET Test')} — <strong>180 questions in 3 hours</strong>: Physics, Chemistry, Botany, and Zoology each have 45 questions and a separate 45-minute section.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-indigo" onclick="startTestById(${data.weekendTest?.id})">
            ${data.weekendTest?.status === 'completed' ? '🔁 Retake Weekend Test' : '🚀 Start Weekend Test Now'}
          </button>
          <button class="btn btn-outline" onclick="generateAndStartTest('daily_quiz', 12)">
            ⚡ Quick 12-Q Daily PYQ Quiz
          </button>
          <button class="btn btn-outline" onclick="switchTab('tests')">
            📊 View All Tests &amp; Reports
          </button>
        </div>
      </div>

      <!-- Honest Mentor Verdict -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">👨‍🏫 Personal Teacher's Honest Analysis</h2>
          ${latest ? `<button class="btn btn-sm btn-outline" onclick="viewAttemptDetail(${latest.id})">Full Report →</button>` : ''}
        </div>
        ${latest ? `
          <div class="mentor-box ${latest.projected_720 < 540 ? 'critical' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong>${escapeHtml(latest.test_title)}</strong>
              <span class="badge badge-danger">-${latest.negative_marks_lost} Negative Marks</span>
            </div>
            <div class="mentor-text">${escapeHtml(latest.mentor_verdict)}</div>
          </div>
        ` : `
          <div class="mentor-box">
            <div class="mentor-text">No test attempted yet! Click <strong>Start Weekend Test Now</strong> or <strong>Quick 12-Q Daily PYQ Quiz</strong>. Once you submit, I will diagnose your accuracy, negative-marking leaks, PYQ mastery, and tell you without hesitation exactly which units need fixing.</div>
          </div>
        `}
      </div>
    </div>

    <div class="grid-2">
      <!-- Today's Daily Plan -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">✅ Daily Life Study Checklist (${escapeHtml(data.today)})</h2>
          <span class="badge badge-muted">Auto-Updated</span>
        </div>
        <div class="task-list" id="dailyTaskList">
          ${data.tasks.map(t => `
            <div class="task-item ${t.is_completed ? 'done' : ''}">
              <label class="task-left">
                <input type="checkbox" ${t.is_completed ? 'checked' : ''} onchange="toggleTask(${t.id}, this.checked)" />
                <span class="task-title">${escapeHtml(t.title)}</span>
              </label>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="badge badge-muted">${escapeHtml(t.task_type)}</span>
                ${t.auto_generated ? '' : `<button class="btn-icon" onclick="deleteTask(${t.id})" title="Delete">✕</button>`}
              </div>
            </div>
          `).join('')}
        </div>
        <form onsubmit="addCustomTask(event)" style="display:flex;gap:8px;margin-top:12px;">
          <input type="text" id="newTaskInput" placeholder="Add your own daily target (e.g., Revise NCERT Organic Ch.12)..." required />
          <button class="btn btn-primary btn-sm" type="submit">+ Add</button>
        </form>
      </div>

      <!-- Weakest Units Radar & Subject Mastery -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">🎯 Weakest Units &amp; Priority Radar</h2>
          <button class="btn btn-sm btn-amber" onclick="generateAndStartTest('weak_area', 12)">Fix Weak Units Quiz</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${data.weakUnits.map(u => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border);border-radius:10px;">
              <div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <span class="badge badge-${u.subject}">${u.subject}</span>
                  <strong style="font-size:0.9rem;">${escapeHtml(u.title)}</strong>
                </div>
                <div class="muted" style="font-size:0.78rem;margin-top:3px;">
                  Weightage: ${u.weightage_pct}% • ${u.accuracy_pct !== null ? `Test Accuracy: ${u.accuracy_pct}%` : `Confidence: ${u.confidence}/5`}
                </div>
              </div>
              <button class="btn btn-sm btn-outline" onclick="askTeacherAboutUnit(${u.id}, '${escapeHtml(u.title)}')">Teach Me</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Subject Mastery & Recent Trend -->
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">📈 Subject Syllabus Mastery</h2>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${data.subjectSummary.map(s => {
            const pct = Math.round(((s.mastered_units + s.in_progress_units * 0.5) / Math.max(1, s.total_units)) * 100);
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;">
                  <span><span class="badge badge-${s.subject}">${s.subject}</span> (${s.mastered_units}/${s.total_units} mastered • ${s.total_hours}h)</span>
                  <strong>${pct}%</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">📊 Score History (Projected /720)</h2>
        </div>
        ${data.attempts.length === 0 ? `<p class="muted">Complete quizzes or weekend tests to track your weekly progression chart here.</p>` : `
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${data.attempts.slice(0, 6).map(a => `
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="width:165px;font-size:0.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${escapeHtml(a.test_title)}">${escapeHtml(a.test_title)}</span>
                <div class="progress-track" style="flex:1;">
                  <div class="progress-fill" style="width:${Math.max(4, Math.round((a.projected_720 / 720) * 100))}%;background:${a.projected_720 >= 600 ? 'var(--success)' : a.projected_720 >= 480 ? '#d97706' : 'var(--danger)'}"></div>
                </div>
                <strong style="width:74px;text-align:right;font-size:0.84rem;">${a.projected_720}/720</strong>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

async function toggleTask(id, completed) {
  await api(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ is_completed: completed }) });
  loadDashboard();
}

async function addCustomTask(e) {
  e.preventDefault();
  const input = document.getElementById('newTaskInput');
  if (!input.value.trim()) return;
  await api('/api/tasks', { method: 'POST', body: JSON.stringify({ title: input.value.trim() }) });
  input.value = '';
  toast('Daily task saved to database.');
  loadDashboard();
}

async function deleteTask(id) {
  await api(`/api/tasks/${id}`, { method: 'DELETE' });
  loadDashboard();
}

// ==================== 2. PERSONAL TEACHER ====================
async function loadTutor() {
  const [{ messages }, { units }] = await Promise.all([
    api('/api/tutor/messages'),
    state.units.length ? Promise.resolve({ units: state.units }) : api('/api/units'),
  ]);
  state.tutorMessages = messages;
  state.units = units;
  renderTutor();
}

function renderTutor() {
  const hasGemini = state.dashboard?.profile?.has_gemini_key;
  const isGeminiLive = state.tutorMode === 'gemini-live-tutor';
  const container = document.getElementById('tab-tutor');
  container.innerHTML = `
    <div class="tutor-layout">
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">📖 Quick Topic Lessons</h2>
        </div>
        <p class="muted" style="margin:0 0 10px;">Select any unit or prompt to get taught step-by-step with NCERT traps &amp; a PYQ check:</p>
        <div class="form-stack">
          <label>
            <span>Pick a Syllabus Unit</span>
            <select id="tutorUnitSelect">
              <option value="">-- Any Topic (Auto-Detect) --</option>
              ${state.units.map(u => `<option value="${u.id}">[${u.subject}] ${escapeHtml(u.title)}</option>`).join('')}
            </select>
          </label>
          <button class="btn btn-primary" onclick="teachSelectedUnit()">👨‍🏫 Teach Selected Unit</button>
          <hr style="border:none;border-top:1px solid var(--border);width:100%;margin:4px 0;">
          <strong style="font-size:0.82rem;">One-Click Mentor Prompts:</strong>
          <button class="btn btn-outline btn-sm" onclick="sendTutorPrompt('Analyze my score, negative marks, and weak spots honestly')">📊 Analyze My Weak Spots</button>
          <button class="btn btn-outline btn-sm" onclick="sendTutorPrompt('Give me a daily timetable to crack NEET in my first attempt')">🗓️ First-Attempt Timetable</button>
          <button class="btn btn-outline btn-sm" onclick="sendTutorPrompt('Teach me Genetics & Lac Operon with common traps')">🧬 Teach Genetics &amp; Lac Operon</button>
          <button class="btn btn-outline btn-sm" onclick="sendTutorPrompt('Teach me Electrostatics & Dielectric Capacitor rules')">⚡ Teach Electrostatics Capacitors</button>
          <button class="btn btn-outline btn-sm" onclick="sendTutorPrompt('Teach me GOC carbocation stability & Markovnikov rules')">🧪 Teach GOC &amp; Hydrocarbons</button>
          <button class="btn btn-outline btn-sm" onclick="resetTutorChat()" style="color:var(--danger);margin-top:6px;">🗑️ Reset Conversation</button>
        </div>
      </div>

      <div class="card chat-window">
        <div class="card-header">
          <h2 class="card-title">👨‍🏫 Personal NEET Teacher</h2>
          <span class="badge ${isGeminiLive ? 'badge-success' : hasGemini ? 'badge-pyq' : 'badge-muted'}">
            ${isGeminiLive ? 'Gemini Live Teacher' : hasGemini ? 'Gemini configured • Built-in fallback ready' : 'Built-In NEET Mentor Engine'}
          </span>
        </div>
        <div class="chat-messages" id="chatMessages">
          ${state.tutorMessages.map(m => `
            <div class="chat-bubble ${m.role}">
              ${m.role === 'assistant' ? renderSimpleMarkdown(m.message) : escapeHtml(m.message)}
            </div>
          `).join('')}
        </div>
        <form class="chat-input-bar" onsubmit="handleTutorSubmit(event)">
          <input type="text" id="tutorPromptInput" placeholder="Ask any NEET topic, formula, NCERT doubt, or request test feedback..." required />
          <button class="btn btn-primary" type="submit" id="tutorSendBtn">Ask Teacher</button>
        </form>
      </div>
    </div>
  `;

  const box = document.getElementById('chatMessages');
  if (box) box.scrollTop = box.scrollHeight;
}

async function handleTutorSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('tutorPromptInput');
  const unitId = document.getElementById('tutorUnitSelect')?.value || null;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  await sendTutorPrompt(text, unitId);
}

async function teachSelectedUnit() {
  const select = document.getElementById('tutorUnitSelect');
  if (!select || !select.value) {
    toast('Pick a unit from the dropdown first.');
    return;
  }
  const unitName = select.options[select.selectedIndex].text;
  await sendTutorPrompt(`Teach me ${unitName} thoroughly with formulas, traps, and a practice PYQ.`, select.value);
}

async function sendTutorPrompt(promptText, unitId = null) {
  const selectedUnitVal = document.getElementById('tutorUnitSelect')?.value || '';
  const btn = document.getElementById('tutorSendBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Teaching...'; }

  // Optimistically display user message & thinking indicator right away
  state.tutorMessages = [
    ...state.tutorMessages,
    { role: 'user', message: promptText },
    { role: 'assistant', message: '👨‍🏫 Checking NCERT concepts & preparing your explanation...' },
  ];
  renderTutor();

  try {
    const res = await api('/api/tutor/ask', {
      method: 'POST',
      body: JSON.stringify({ prompt: promptText, unit_id: unitId }),
    });
    state.tutorMessages = res.messages;
    state.tutorMode = res.mode;
    renderTutor();
    if (res.geminiFallback) {
      toast('Gemini did not respond, so the built-in teacher answered instead.');
    }
  } catch (err) {
    state.tutorMessages = state.tutorMessages.slice(0, -1);
    renderTutor();
    toast(err.message || 'Could not reach Personal Teacher.');
  } finally {
    const sel = document.getElementById('tutorUnitSelect');
    if (sel && selectedUnitVal) sel.value = selectedUnitVal;
    const newBtn = document.getElementById('tutorSendBtn');
    if (newBtn) { newBtn.disabled = false; newBtn.textContent = 'Ask Teacher'; }
    document.getElementById('tutorPromptInput')?.focus();
  }
}

async function resetTutorChat() {
  const res = await api('/api/tutor/messages', { method: 'DELETE' });
  state.tutorMessages = res.messages;
  renderTutor();
  toast('Tutor session reset.');
}

function askTeacherAboutUnit(unitId, unitTitle) {
  switchTab('tutor');
  setTimeout(() => {
    sendTutorPrompt(`Teach me ${unitTitle} with high-yield concepts, common traps, and a PYQ.`, unitId);
  }, 150);
}

// ==================== 3. WEEKEND & PYQ TESTS ====================
async function loadTestsView() {
  if (state.activeExam) {
    renderExamRunner();
    return;
  }
  if (state.activeAnalysis) {
    renderAnalysisReport(state.activeAnalysis);
    return;
  }

  const [{ tests }, { attempts }, { units }] = await Promise.all([
    api('/api/tests'),
    api('/api/attempts'),
    state.units.length ? Promise.resolve({ units: state.units }) : api('/api/units'),
  ]);
  state.tests = tests;
  state.attempts = attempts;
  state.units = units;
  const visibleTests = tests.filter(test =>
    test.test_type !== 'weekend' || test.total_questions === 180
  );

  const container = document.getElementById('tab-tests');
  container.innerHTML = `
    <div class="card weekend-hero" style="margin-bottom:18px;">
      <div class="card-header">
        <h2 class="card-title">🧪 Automated Test Generator (PYQs Included in Every Test)</h2>
        <span class="badge badge-pyq">Official NEET Marking: +4 / -1 / 0</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;">
        <div style="flex:1;min-width:160px;">
          <label style="font-size:0.78rem;font-weight:600;color:var(--text-muted);display:block;margin-bottom:4px;">Test Mode</label>
          <select id="genTestType" onchange="updateTestGeneratorOptions()">
            <option value="weekend">Weekend Full-Pattern Test (180 Q · all subjects)</option>
            <option value="pyq_drill">100% PYQ Mastery Drill (select subject/count)</option>
            <option value="weak_area">Surgical Weak-Area Fix Test (select subject/count)</option>
            <option value="daily_quiz">Daily Speed Quiz (select subject/count)</option>
          </select>
        </div>
        <div style="width:160px;">
          <label style="font-size:0.78rem;font-weight:600;color:var(--text-muted);display:block;margin-bottom:4px;"><span id="genSubjectLabel">Subject</span></label>
          <select id="genSubject" onchange="updateTestGeneratorOptions()">
            <option value="All">All 4 Subjects</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Botany">Botany</option>
            <option value="Zoology">Zoology</option>
          </select>
        </div>
        <div style="width:190px;">
          <label style="font-size:0.78rem;font-weight:600;color:var(--text-muted);display:block;margin-bottom:4px;"><span id="genCountLabel">Questions</span></label>
          <select id="genCount" onchange="updateTestGeneratorOptions()">
            <option value="180" selected>180 Qs (Full NEET: 45×4)</option>
            <option value="40">40 Qs (10×4)</option>
            <option value="20">20 Qs (5×4)</option>
            <option value="12">12 Qs (Quick)</option>
          </select>
        </div>
        <button class="btn btn-indigo" onclick="handleGenerateCustomTest()">⚡ Generate &amp; Start Test</button>
      </div>
      <p id="genTestConfiguration" class="muted" style="margin:10px 0 0;"></p>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">📋 Scheduled &amp; Generated Tests</h2>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${visibleTests.map(t => `
            <div style="border:1px solid var(--border);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                  <strong style="font-size:0.92rem;">${escapeHtml(t.title)}</strong>
                  <span class="badge badge-pyq">${t.pyq_count}/${t.total_questions} PYQs</span>
                  <span class="badge ${t.status === 'completed' ? 'badge-success' : 'badge-muted'}">${t.status}</span>
                </div>
                <div class="muted" style="font-size:0.78rem;margin-top:4px;">
                  Duration: ${t.duration_minutes} mins${t.duration_minutes === 180 ? ' (3 hours)' : ''}
                  ${t.test_type === 'weekend' && t.total_questions === 180 ? ' • 4 sections × 45 questions × 45 minutes' : ''}
                  ${t.latest_score !== null ? ` • Last Score: <strong>${t.latest_score}/${t.latest_max_score}</strong> (${t.latest_accuracy}% acc)` : ''}
                </div>
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-primary" onclick="startTestById(${t.id})">${t.status === 'completed' ? 'Retake' : 'Start'}</button>
                ${t.latest_attempt_id ? `<button class="btn btn-sm btn-outline" onclick="viewAttemptDetail(${t.latest_attempt_id})">Analysis</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">📊 Past Test Analyses &amp; Mentor Verdicts</h2>
        </div>
        ${attempts.length === 0 ? `<p class="muted">No completed tests yet. Start any test on the left to get your first honest score analysis!</p>` : `
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${attempts.map(a => `
              <div style="border:1px solid var(--border);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div>
                  <strong style="font-size:0.9rem;">${escapeHtml(a.test_title)}</strong>
                  <div class="muted" style="font-size:0.78rem;margin-top:3px;">
                    Score: <strong>${a.score}/${a.max_score}</strong> (~${a.projected_720}/720) • Acc: ${a.accuracy_pct}% • PYQ Acc: ${a.pyq_accuracy_pct}% • <span style="color:var(--danger)">-${a.negative_marks_lost} neg</span>
                  </div>
                </div>
                <button class="btn btn-sm btn-outline" onclick="viewAttemptDetail(${a.id})">Inspect</button>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
  updateTestGeneratorOptions();
}

function updateTestGeneratorOptions() {
  const testType = document.getElementById('genTestType');
  const subject = document.getElementById('genSubject');
  const count = document.getElementById('genCount');
  const note = document.getElementById('genTestConfiguration');
  const subjectLabel = document.getElementById('genSubjectLabel');
  const countLabel = document.getElementById('genCountLabel');
  if (!testType || !subject || !count || !note || !subjectLabel || !countLabel) return;

  const isWeekend = testType.value === 'weekend';
  subject.disabled = isWeekend;
  count.disabled = isWeekend;
  subjectLabel.textContent = isWeekend ? 'Subject (fixed: all 4)' : 'Subject';
  countLabel.textContent = isWeekend ? 'Questions (fixed: 180)' : 'Questions';
  if (isWeekend) {
    subject.value = 'All';
    count.value = '180';
    note.textContent = 'Full weekend mock is fixed at 180 questions in 3 hours: 45 each for Physics, Chemistry, Botany, and Zoology, with 45 minutes per section. Switch to PYQ, Weak-Area, or Daily mode to choose a subject and question count.';
  } else {
    note.textContent = 'Choose a subject and question count for this practice test.';
  }
}

async function handleGenerateCustomTest() {
  const test_type = document.getElementById('genTestType').value;
  const subject = document.getElementById('genSubject').value;
  const total_questions = Number(document.getElementById('genCount').value);
  await generateAndStartTest(
    test_type,
    test_type === 'weekend' ? 180 : total_questions,
    test_type === 'weekend' || subject === 'All' ? null : subject
  );
}

async function generateAndStartTest(testType, totalQuestions = 12, subject = null, unitId = null) {
  try {
    const { test } = await api('/api/tests/generate', {
      method: 'POST',
      body: JSON.stringify({ test_type: testType, total_questions: totalQuestions, subject, unit_id: unitId }),
    });
    switchTab('tests');
    await startTestById(test.id);
  } catch (err) {
    toast(err.message);
  }
}

function getTimedExamSections(test, questions) {
  if (test.test_type !== 'weekend' || Number(test.total_questions) !== 180) return [];
  if (Number(test.duration_minutes) !== 180 || questions.length !== 180) {
    throw new Error('The full weekend test must contain 180 questions and last 180 minutes.');
  }

  let startIndex = 0;
  const sections = FULL_WEEKEND_SECTIONS.map(section => {
    const sectionQuestions = questions.slice(startIndex, startIndex + section.questionCount);
    if (sectionQuestions.length !== section.questionCount || sectionQuestions.some(question => question.subject !== section.subject)) {
      throw new Error(`The weekend test must have 45 consecutive ${section.subject} questions in each section.`);
    }

    const result = {
      ...section,
      startIndex,
      endIndex: startIndex + section.questionCount - 1,
    };
    startIndex += section.questionCount;
    return result;
  });

  if (startIndex !== questions.length) {
    throw new Error('The weekend test question sections are incomplete.');
  }
  return sections;
}

async function startTestById(testId) {
  if (!testId) return;
  try {
    const data = await api(`/api/tests/${testId}`);
    const sections = getTimedExamSections(data.test, data.questions);
    if (state.activeExam?.timerId) clearInterval(state.activeExam.timerId);

    state.activeAnalysis = null;
    state.activeExam = {
      test: data.test,
      questions: data.questions,
      answers: {},
      marked: new Set(),
      currentIdx: 0,
      sections,
      currentSectionIdx: 0,
      sectionRemainingSec: sections[0]?.durationSec || 0,
      totalSec: data.test.duration_minutes * 60,
      remainingSec: data.test.duration_minutes * 60,
      timerId: setInterval(() => {
        if (!state.activeExam) return;
        const exam = state.activeExam;
        exam.remainingSec = Math.max(0, exam.remainingSec - 1);
        if (exam.sections.length) {
          exam.sectionRemainingSec = Math.max(0, exam.sectionRemainingSec - 1);
        }
        const timerEl = document.getElementById('examTimerDisplay');
        if (timerEl) timerEl.textContent = `Total: ${formatTime(exam.remainingSec)}`;
        const sectionTimerEl = document.getElementById('examSectionTimerDisplay');
        const currentSection = exam.sections[exam.currentSectionIdx];
        if (sectionTimerEl && currentSection) {
          sectionTimerEl.textContent = `${currentSection.subject}: ${formatTime(exam.sectionRemainingSec)} left`;
        }
        if (exam.remainingSec <= 0) {
          submitActiveExam();
          return;
        }
        if (exam.sections.length && exam.sectionRemainingSec <= 0) {
          advanceTimedExamSection();
        }
      }, 1000),
    };
    switchTab('tests');
    renderExamRunner();
  } catch (err) {
    toast(err.message);
  }
}

function advanceTimedExamSection() {
  const exam = state.activeExam;
  if (!exam?.sections.length) return;
  const previousSection = exam.sections[exam.currentSectionIdx];
  const nextSectionIdx = exam.currentSectionIdx + 1;
  if (nextSectionIdx >= exam.sections.length) {
    submitActiveExam();
    return;
  }

  exam.currentSectionIdx = nextSectionIdx;
  const nextSection = exam.sections[nextSectionIdx];
  exam.currentIdx = nextSection.startIndex;
  exam.sectionRemainingSec = nextSection.durationSec;
  toast(`${previousSection.subject} section ended. ${nextSection.subject} section started.`);
  renderExamRunner();
}

function renderExamRunner() {
  const ex = state.activeExam;
  const q = ex.questions[ex.currentIdx];
  const selected = ex.answers[q.id];
  const section = ex.sections[ex.currentSectionIdx] || null;
  const sectionStartIndex = section?.startIndex ?? 0;
  const sectionEndIndex = section?.endIndex ?? ex.questions.length - 1;
  const visibleQuestions = section
    ? ex.questions.slice(section.startIndex, section.endIndex + 1)
    : ex.questions;
  const sectionAnsweredCount = visibleQuestions.filter(item => ex.answers[item.id] !== undefined).length;
  const container = document.getElementById('tab-tests');

  container.innerHTML = `
    <div class="card" style="margin-bottom:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
      <div>
        <h2 style="font-size:1.1rem;">${escapeHtml(ex.test.title)}</h2>
        <span class="muted">Marking: +4 Correct • -1 Wrong • 0 Unattempted | PYQs in test: ${ex.test.pyq_count}</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        ${section ? `<span class="pill exam-section-timer" id="examSectionTimerDisplay">${section.subject}: ${formatTime(ex.sectionRemainingSec)} left</span>` : ''}
        <span class="pill exam-total-timer" id="examTimerDisplay">Total: ${formatTime(ex.remainingSec)}</span>
        <button class="btn btn-danger" onclick="submitActiveExam()">Finish &amp; Analyze Score</button>
      </div>
    </div>

    ${section ? `
      <div class="card exam-section-banner">
        <div class="exam-section-heading">
          <strong>Section ${ex.currentSectionIdx + 1} of ${ex.sections.length}: ${section.subject}</strong>
          <span>${section.questionCount} questions · 45 minutes</span>
        </div>
        <div class="exam-section-progress">
          ${ex.sections.map((item, index) => `
            <span class="exam-section-chip ${index === ex.currentSectionIdx ? 'active' : index < ex.currentSectionIdx ? 'complete' : ''}">
              ${item.subject} · ${item.questionCount}
              <small>${index < ex.currentSectionIdx ? 'Complete' : index === ex.currentSectionIdx ? 'In progress' : 'Upcoming'}</small>
            </span>
          `).join('')}
        </div>
        <p class="muted">This section ends automatically when its 45-minute timer expires. Earlier sections cannot be reopened.</p>
      </div>
    ` : ''}

    <div class="exam-layout">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <div style="display:flex;gap:6px;align-items:center;">
            <strong>${section ? `Question ${ex.currentIdx - sectionStartIndex + 1} of ${section.questionCount} · Overall ${ex.currentIdx + 1} of ${ex.questions.length}` : `Question ${ex.currentIdx + 1} of ${ex.questions.length}`}</strong>
            <span class="badge badge-${q.subject}">${q.subject}</span>
            <span class="badge badge-muted">${escapeHtml(q.unit_title)}</span>
          </div>
          ${q.is_pyq ? `<span class="badge badge-pyq">🏛️ PYQ • ${escapeHtml(q.pyq_year)}</span>` : `<span class="badge badge-muted">NCERT Concept</span>`}
        </div>

        <p style="font-size:1.02rem;font-weight:500;line-height:1.6;margin:10px 0 16px;">${escapeHtml(q.question_text)}</p>

        <div class="option-list">
          ${q.options.map((opt, idx) => `
            <button class="option-btn ${selected === idx ? 'selected' : ''}" onclick="selectExamOption(${q.id}, ${idx})">
              <strong>(${String.fromCharCode(65 + idx)})</strong>
              <span>${escapeHtml(opt)}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:16px;padding-top:12px;border-top:1px solid var(--border);">
          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline btn-sm" onclick="clearExamOption(${q.id})">Clear Choice</button>
            <button class="btn btn-outline btn-sm" onclick="toggleMarkQuestion(${q.id})">${ex.marked.has(q.id) ? 'Unmark Review' : '🔖 Mark for Review'}</button>
          </div>
          <div style="display:flex;gap:8px;">
              <button class="btn btn-outline" ${ex.currentIdx <= sectionStartIndex ? 'disabled' : ''} onclick="goExamQuestion(${ex.currentIdx - 1})">← Previous</button>
              ${ex.currentIdx < sectionEndIndex
              ? `<button class="btn btn-primary" onclick="goExamQuestion(${ex.currentIdx + 1})">Next →</button>`
                : section && ex.currentSectionIdx < ex.sections.length - 1
                  ? '<button class="btn btn-outline" disabled>Section ends when timer expires</button>'
                  : `<button class="btn btn-indigo" onclick="submitActiveExam()">Submit Test &amp; Get Mentor Analysis</button>`
            }
          </div>
        </div>
      </div>

      <div class="card">
        <h3 style="font-size:0.95rem;margin-bottom:8px;">${section ? `${section.subject} Questions` : 'Question Palette'}</h3>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
          ${section ? `<span class="badge badge-${section.subject}">${section.subject} · ${section.questionCount} questions</span>` : ''}
        </div>
        <div class="palette-grid">
          ${visibleQuestions.map((item, localIndex) => {
            const i = section ? section.startIndex + localIndex : localIndex;
            const isAns = ex.answers[item.id] !== undefined;
            const isMark = ex.marked.has(item.id);
            const cls = `${i === ex.currentIdx ? 'current' : ''} ${isMark ? 'marked' : isAns ? 'answered' : ''}`;
            return `<button class="pal-btn ${cls}" onclick="goExamQuestion(${i})">${localIndex + 1}</button>`;
          }).join('')}
        </div>
        <div class="muted" style="font-size:0.78rem;margin-top:8px;">
          Answered in section: <strong>${section ? sectionAnsweredCount : Object.keys(ex.answers).length}</strong> / ${section?.questionCount || ex.questions.length}<br/>
          Unattempted in section: <strong>${(section?.questionCount || ex.questions.length) - (section ? sectionAnsweredCount : Object.keys(ex.answers).length)}</strong><br/>
          Overall answered: <strong>${Object.keys(ex.answers).length}</strong> / ${ex.questions.length}
        </div>
        <button class="btn btn-outline btn-sm" style="width:100%;margin-top:12px;" onclick="cancelActiveExam()">Exit Without Submitting</button>
      </div>
    </div>
  `;
}

function selectExamOption(qId, idx) {
  state.activeExam.answers[qId] = idx;
  renderExamRunner();
}
function clearExamOption(qId) {
  delete state.activeExam.answers[qId];
  renderExamRunner();
}
function toggleMarkQuestion(qId) {
  if (state.activeExam.marked.has(qId)) state.activeExam.marked.delete(qId);
  else state.activeExam.marked.add(qId);
  renderExamRunner();
}
function goExamQuestion(idx) {
  const exam = state.activeExam;
  const section = exam?.sections[exam.currentSectionIdx];
  if (!exam || (section && (idx < section.startIndex || idx > section.endIndex))) return;
  exam.currentIdx = idx;
  renderExamRunner();
}
function cancelActiveExam() {
  if (state.activeExam?.timerId) clearInterval(state.activeExam.timerId);
  state.activeExam = null;
  loadTestsView();
}

async function submitActiveExam() {
  const ex = state.activeExam;
  if (!ex) return;
  clearInterval(ex.timerId);
  const timeSpent = Math.max(1, ex.totalSec - Math.max(0, ex.remainingSec));
  try {
    const { result } = await api(`/api/tests/${ex.test.id}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers: ex.answers, time_spent_seconds: timeSpent }),
    });
    state.activeExam = null;
    state.activeAnalysis = result;
    toast('Test graded! Mentor analysis saved to database.');
    renderAnalysisReport(result);
    loadDashboard();
  } catch (err) {
    toast(err.message);
  }
}

async function viewAttemptDetail(attemptId) {
  const { attempt } = await api(`/api/attempts/${attemptId}`);
  state.activeExam = null;
  state.activeAnalysis = attempt;
  switchTab('tests');
  renderAnalysisReport(attempt);
}

function renderAnalysisReport(res) {
  const container = document.getElementById('tab-tests');
  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
      <div>
        <h2 style="font-size:1.25rem;">📊 Test Scorecard &amp; Mentor Analysis</h2>
        <span class="muted">${escapeHtml(res.test_title)}</span>
      </div>
      <button class="btn btn-outline" onclick="closeAnalysisReport()">← Back to All Tests</button>
    </div>

    <div class="grid-4">
      <div class="card stat-card">
        <span class="stat-label">NEET Score</span>
        <span class="stat-value">${res.score}<span style="font-size:1rem;color:var(--text-light)">/${res.max_score}</span></span>
        <span class="stat-sub">Projected: <strong>~${res.projected_720}/720</strong></span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Accuracy Rate</span>
        <span class="stat-value">${res.accuracy_pct}%</span>
        <span class="stat-sub">✅ ${res.correct_count} • ❌ ${res.wrong_count} • ⏭️ ${res.unattempted_count}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">PYQ Mastery</span>
        <span class="stat-value">${res.pyq_accuracy_pct}%</span>
        <span class="stat-sub">Previous Year Questions accuracy</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Negative Marks Lost</span>
        <span class="stat-value" style="color:var(--danger)">-${res.negative_marks_lost}</span>
        <span class="stat-sub">Time: ${formatTime(res.time_spent_seconds || 0)}</span>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">👨‍🏫 Brutally Honest Personal Teacher Verdict</h3>
        </div>
        <div class="mentor-box ${res.projected_720 < 540 ? 'critical' : ''}">
          <div class="mentor-text">${escapeHtml(res.mentor_verdict)}</div>
        </div>
        <h4 style="margin:14px 0 8px;font-size:0.92rem;">Immediate Fix Action Plan (Auto-Added to Daily Tasks):</h4>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${(res.improvement_plan || []).map(item => `
            <div style="padding:9px 12px;border:1px solid var(--border);border-radius:9px;font-size:0.85rem;display:flex;gap:8px;align-items:center;">
              <span class="badge ${item.priority === 'URGENT' || item.priority === 'CRITICAL' ? 'badge-danger' : 'badge-pyq'}">${escapeHtml(item.priority)}</span>
              <span>${escapeHtml(item.action)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">📌 Subject &amp; Unit Weak-Spot Breakdown</h3>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${(res.subject_breakdown || []).map(s => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:3px;">
                <span><span class="badge badge-${s.subject}">${s.subject}</span> (${s.correct}✓ / ${s.wrong}✗ / ${s.unattempted} skip)</span>
                <strong>${s.score}/${s.max_score} (${s.accuracy_pct}%)</strong>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${s.accuracy_pct}%"></div></div>
            </div>
          `).join('')}
        </div>
        <h4 style="font-size:0.88rem;margin-bottom:8px;">Unit-Wise Accuracy (Weakest First):</h4>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:210px;overflow-y:auto;">
          ${(res.unit_breakdown || []).map(u => `
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;padding:6px 10px;background:var(--surface-alt);border-radius:8px;">
              <span><strong>${escapeHtml(u.unit_title)}</strong> (${u.subject})</span>
              <span class="badge ${u.accuracy_pct >= 75 ? 'badge-success' : u.accuracy_pct >= 50 ? 'badge-pyq' : 'badge-danger'}">${u.correct}/${u.total} (${u.accuracy_pct}%)</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">🔍 Question-by-Question Solutions &amp; NCERT References</h3>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${(res.question_results || []).map((q, idx) => `
          <div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:${q.status === 'wrong' ? '#fef2f2' : q.status === 'correct' ? '#f0fdf4' : '#f8fafc'};">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <div>
                <strong>Q${idx + 1}.</strong>
                <span class="badge badge-${q.subject}">${q.subject}</span>
                <span class="badge badge-muted">${escapeHtml(q.unit_title)}</span>
                ${q.is_pyq ? `<span class="badge badge-pyq">🏛️ ${escapeHtml(q.pyq_year)}</span>` : ''}
              </div>
              <span class="badge ${q.status === 'correct' ? 'badge-success' : q.status === 'wrong' ? 'badge-danger' : 'badge-muted'}">
                ${q.status === 'correct' ? '+4 Correct' : q.status === 'wrong' ? '-1 Wrong' : '0 Skipped'}
              </span>
            </div>
            <p style="margin:6px 0 10px;font-weight:500;">${escapeHtml(q.question_text)}</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px;margin-bottom:8px;">
              ${q.options.map((opt, oIdx) => {
                const isCorr = oIdx === q.correct_index;
                const isSel = oIdx === q.selected_index;
                return `
                  <div style="padding:7px 10px;border-radius:8px;font-size:0.84rem;border:1px solid ${isCorr ? 'var(--success)' : isSel ? 'var(--danger)' : 'var(--border)'};background:${isCorr ? 'var(--success-soft)' : isSel ? 'var(--danger-soft)' : '#fff'};">
                    <strong>${String.fromCharCode(65 + oIdx)})</strong> ${escapeHtml(opt)}
                    ${isCorr ? ' ✅' : (isSel && !isCorr ? ' ❌ (Your pick)' : '')}
                  </div>
                `;
              }).join('')}
            </div>
            <div style="font-size:0.84rem;color:#1e293b;">
              <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
              ${q.ncert_ref ? `<div class="muted" style="margin-top:3px;">📖 Ref: ${escapeHtml(q.ncert_ref)}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function closeAnalysisReport() {
  state.activeAnalysis = null;
  loadTestsView();
}

// ==================== 4. UNIT GUIDANCE ====================
async function loadSyllabus() {
  const { units } = await api('/api/units');
  state.units = units;
  renderSyllabus();
}

function renderSyllabus() {
  const filtered = state.syllabusSubject === 'All'
    ? state.units
    : state.units.filter(u => u.subject === state.syllabusSubject);

  const container = document.getElementById('tab-syllabus');
  container.innerHTML = `
    <div class="filter-bar">
      ${['All', 'Physics', 'Chemistry', 'Botany', 'Zoology'].map(s => `
        <button class="chip ${state.syllabusSubject === s ? 'active' : ''}" onclick="setSyllabusSubject('${s}')">${s}</button>
      `).join('')}
    </div>

    <div class="grid-2">
      ${filtered.map(u => `
        <div class="card unit-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:4px;">
                <span class="badge badge-${u.subject}">${u.subject} • Class ${u.class_level}</span>
                <span class="badge badge-pyq">Weightage ~${u.weightage_pct}%</span>
                <span class="badge badge-muted">${u.pyq_count} PYQs</span>
              </div>
              <h3 style="font-size:1.03rem;">${escapeHtml(u.title)}</h3>
            </div>
            <select onchange="updateUnitField(${u.id}, { status: this.value })" style="width:auto;font-size:0.78rem;padding:5px 8px;">
              <option value="not_started" ${u.status === 'not_started' ? 'selected' : ''}>Not Started</option>
              <option value="in_progress" ${u.status === 'in_progress' ? 'selected' : ''}>In Progress</option>
              <option value="mastered" ${u.status === 'mastered' ? 'selected' : ''}>Mastered</option>
            </select>
          </div>

          <p class="muted" style="margin:0;">${escapeHtml(u.guidance_summary)}</p>

          <div class="unit-details">
            <strong>Key Formulas &amp; NCERT Focus:</strong>
            <ul>${u.key_points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
            <strong style="color:var(--danger);">⚠️ Common -1 Mark Traps:</strong>
            <ul>${u.common_traps.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
          </div>

          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;">
            <span class="muted" style="font-size:0.78rem;">Confidence: <strong>${u.confidence}/5</strong> • Logged: <strong>${u.hours_logged}h</strong></span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" onclick="updateUnitField(${u.id}, { add_hours: 1 })">+1h Studied</button>
              <button class="btn btn-sm btn-outline" onclick="askTeacherAboutUnit(${u.id}, '${escapeHtml(u.title)}')">Ask Teacher</button>
              <button class="btn btn-sm btn-primary" onclick="generateAndStartTest('pyq_drill', 10, null, ${u.id})">Unit Quiz</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function setSyllabusSubject(subj) {
  state.syllabusSubject = subj;
  renderSyllabus();
}

async function updateUnitField(unitId, payload) {
  await api(`/api/units/${unitId}`, { method: 'PATCH', body: JSON.stringify(payload) });
  toast(payload.add_hours ? 'Logged +1 study hour!' : 'Unit status saved!');
  await loadSyllabus();
}

// ==================== 5. NOTES & FLASHCARDS ====================
async function loadVault() {
  const [{ notes }, { flashcards }, { units }] = await Promise.all([
    api('/api/notes'),
    api('/api/flashcards'),
    state.units.length ? Promise.resolve({ units: state.units }) : api('/api/units'),
  ]);
  state.notes = notes;
  state.flashcards = flashcards;
  state.units = units;
  if (state.activeNoteId && !notes.some(note => note.id === state.activeNoteId)) {
    state.activeNoteId = null;
  }
  renderVault();
}

function getVisibleFlashcards() {
  const today = new Date().toISOString().slice(0, 10);
  return state.flashcards.filter(card =>
    (state.vaultSubject === 'All' || card.subject === state.vaultSubject) &&
    (!state.dueOnly || card.next_review_date <= today) &&
    (!state.flashcardDifficultOnly || card.box_level <= 2)
  );
}

function getVisibleNotes() {
  const query = state.noteSearch.trim().toLowerCase();
  return state.notes.filter(note =>
    (state.vaultSubject === 'All' || note.subject === state.vaultSubject) &&
    (state.noteUnitFilter === 'All' || String(note.unit_id) === state.noteUnitFilter) &&
    (!query || `${note.title} ${note.content} ${note.tags} ${note.unit_title || ''}`.toLowerCase().includes(query))
  );
}

function renderVault() {
  const container = document.getElementById('tab-vault');
  const today = new Date().toISOString().slice(0, 10);
  const filteredCards = getVisibleFlashcards();
  if (state.flashcardIdx >= filteredCards.length) state.flashcardIdx = 0;
  const activeCard = filteredCards[state.flashcardIdx] || null;
  const activeNote = state.notes.find(note => note.id === state.activeNoteId) || null;
  const editingCard = state.flashcards.find(card => card.id === state.editingFlashcardId) || null;
  const dueCount = state.flashcards.filter(card => card.next_review_date <= today).length;
  const difficultCount = state.flashcards.filter(card => card.box_level <= 2).length;
  const reviewedToday = state.flashcards.filter(card => card.last_reviewed_at?.slice(0, 10) === today).length;
  const masteredCount = state.flashcards.filter(card => card.box_level >= 4).length;

  container.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
      <div style="display:flex;gap:8px;">
        <button class="btn ${state.vaultSubTab === 'flashcards' ? 'btn-primary' : 'btn-outline'}" onclick="setVaultSubTab('flashcards')">🃏 Flashcards (${filteredCards.length})</button>
        <button class="btn ${state.vaultSubTab === 'notes' ? 'btn-primary' : 'btn-outline'}" onclick="setVaultSubTab('notes')">📒 Notes (${getVisibleNotes().length})</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${['All', 'Physics', 'Chemistry', 'Botany', 'Zoology'].map(s => `
          <button class="chip ${state.vaultSubject === s ? 'active' : ''}" onclick="setVaultSubject('${s}')">${s}</button>
        `).join('')}
      </div>
    </div>

    ${state.vaultSubTab === 'flashcards' ? `
      <div class="card flashcard-progress">
        <strong>Revision progress</strong>
        <span>${dueCount} due today</span>
        <span>${difficultCount} difficult (box 1–2)</span>
        <span>${reviewedToday} reviewed today</span>
        <span>${masteredCount} mastered (box 4–5)</span>
      </div>
      ${state.generatedFlashcards.length ? `
        <section class="card ai-draft-card" aria-label="Generated flashcard drafts">
          <div class="card-header">
            <h2 class="card-title">✨ Draft cards from “${escapeHtml(state.generatedFlashcardNote?.title || 'your note')}”</h2>
            <span class="badge ${state.generatedFlashcardSource === 'gemini' ? 'badge-success' : 'badge-muted'}">${state.generatedFlashcardSource === 'gemini' ? 'Gemini AI' : 'Built-in drafts'}</span>
          </div>
          <p class="muted">${escapeHtml(state.generatedFlashcardMessage)}</p>
          <div class="ai-draft-list">
            ${state.generatedFlashcards.map((card, index) => `
              <div class="ai-draft-row">
                <label>
                  <span>Question ${index + 1}</span>
                  <textarea rows="2" maxlength="2000" oninput="updateGeneratedFlashcard(${index}, 'front', this.value)">${escapeHtml(card.front)}</textarea>
                </label>
                <label>
                  <span>Answer</span>
                  <textarea rows="2" maxlength="4000" oninput="updateGeneratedFlashcard(${index}, 'back', this.value)">${escapeHtml(card.back)}</textarea>
                </label>
                <label>
                  <span>Hint (optional)</span>
                  <input maxlength="500" value="${escapeHtml(card.hint || '')}" oninput="updateGeneratedFlashcard(${index}, 'hint', this.value)" />
                </label>
                <button class="btn btn-ghost btn-sm" type="button" onclick="removeGeneratedFlashcard(${index})">Remove draft</button>
              </div>
            `).join('')}
          </div>
          <div class="form-actions">
            <button class="btn btn-outline" type="button" onclick="addGeneratedFlashcard()" ${state.generatedFlashcards.length >= 10 ? 'disabled' : ''}>Add a card</button>
            <button class="btn btn-primary" type="button" onclick="saveGeneratedFlashcards()">Save ${state.generatedFlashcards.length} cards to DB</button>
            <button class="btn btn-ghost" type="button" onclick="clearGeneratedFlashcards()">Discard drafts</button>
          </div>
        </section>
      ` : ''}
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">🃏 Active Recall Deck</h2>
            <button class="btn btn-outline btn-sm" type="button" onclick="shuffleFlashcards()" ${filteredCards.length < 2 ? 'disabled' : ''}>🔀 Shuffle</button>
          </div>
          <div class="flashcard-filters">
            <label><input type="checkbox" ${state.dueOnly ? 'checked' : ''} onchange="toggleDueOnly(this.checked)" /> Due today</label>
            <label><input type="checkbox" ${state.flashcardDifficultOnly ? 'checked' : ''} onchange="toggleDifficultCards(this.checked)" /> Difficult only</label>
          </div>
          ${!activeCard ? `
            <div style="text-align:center;padding:36px 16px;">
              <h3>${state.flashcardDifficultOnly ? 'No difficult cards in this filter' : state.dueOnly ? '🎉 All due flashcards cleared!' : 'No cards match these filters'}</h3>
              <p class="muted">Change the filters or add a new card to continue studying.</p>
            </div>
          ` : `
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;color:var(--text-muted);">
              <span>Card ${state.flashcardIdx + 1} of ${filteredCards.length} • Box ${activeCard.box_level}/5 • Reviewed ${activeCard.times_reviewed} times</span>
              <span class="badge badge-${activeCard.subject}">${activeCard.subject}</span>
            </div>
            <div class="flashcard-stage">
              <div class="flashcard-box ${state.flashcardFlipped ? 'flipped' : ''}" role="button" tabindex="0" aria-label="${state.flashcardFlipped ? 'Flashcard answer; activate to show question' : 'Flashcard question; activate to reveal answer'}" onclick="flipFlashcard()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();flipFlashcard();}">
                <span class="badge badge-muted" style="margin-bottom:10px;">${state.flashcardFlipped ? 'ANSWER / HIGH-YIELD FACT' : 'QUESTION (Click to Flip)'}</span>
                <div style="font-size:1.08rem;font-weight:600;max-width:520px;" class="pre-wrap">${escapeHtml(state.flashcardFlipped ? activeCard.back : activeCard.front)}</div>
                ${!state.flashcardFlipped && activeCard.hint ? `
                  <div style="margin-top:14px;">
                    ${state.flashcardHintOpen
                      ? `<span class="muted">💡 Hint: ${escapeHtml(activeCard.hint)}</span>`
                      : `<button class="btn btn-sm btn-outline" onclick="event.stopPropagation();revealCardHint()">Show Hint</button>`
                    }
                  </div>
                ` : ''}
              </div>
            </div>
            <div class="flashcard-navigation">
              <button class="btn btn-outline" type="button" onclick="previousFlashcard()" ${filteredCards.length < 2 ? 'disabled' : ''}>← Previous</button>
              <button class="btn btn-outline" type="button" onclick="nextFlashcard()" ${filteredCards.length < 2 ? 'disabled' : ''}>Next →</button>
            </div>
            ${state.flashcardFlipped ? `
              <p class="muted" style="text-align:center;">How well did you remember it? Your choice schedules the next review.</p>
              <div class="flashcard-rating">
                <button class="btn btn-danger" type="button" onclick="reviewCard(${activeCard.id}, 'again')">Not Known — review today</button>
                <button class="btn btn-amber" type="button" onclick="reviewCard(${activeCard.id}, 'good')">Known — review later</button>
                <button class="btn btn-primary" type="button" onclick="reviewCard(${activeCard.id}, 'easy')">Very Easy</button>
              </div>
            ` : `<p class="muted" style="text-align:center;">Try to recall the answer, then flip the card to check and rate yourself.</p>`}
            ${activeCard.is_custom ? `
              <div class="form-actions">
                <button class="btn btn-outline btn-sm" type="button" onclick="editFlashcard(${activeCard.id})">Edit card</button>
                <button class="btn btn-ghost btn-sm" type="button" onclick="deleteFlashcard(${activeCard.id})">Delete card</button>
              </div>
            ` : ''}
            ${activeCard.unit_title ? `<p class="muted" style="text-align:center;">${escapeHtml(activeCard.unit_title)}</p>` : ''}
          `}
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">${editingCard ? '✏️ Edit Custom Flashcard' : '➕ Create Custom Flashcard'}</h2>
          </div>
          <form class="form-stack" onsubmit="saveFlashcard(event)">
            <label>
              <span>Subject / Unit</span>
              <select id="fcUnitId">
                ${state.units.map(u => `<option value="${u.id}" ${String(editingCard?.unit_id || '') === String(u.id) ? 'selected' : ''}>[${u.subject}] ${escapeHtml(u.title)}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Front (Question)</span>
              <textarea id="fcFront" rows="3" maxlength="2000" placeholder="Write one clear question or prompt..." required>${escapeHtml(editingCard?.front || '')}</textarea>
            </label>
            <label>
              <span>Back (Answer / Explanation)</span>
              <textarea id="fcBack" rows="3" maxlength="4000" placeholder="Write the answer and a short explanation..." required>${escapeHtml(editingCard?.back || '')}</textarea>
            </label>
            <label>
              <span>Optional Hint</span>
              <input type="text" id="fcHint" value="${escapeHtml(editingCard?.hint || '')}" placeholder="Add a clue to help you recall" />
            </label>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">${editingCard ? 'Save changes' : 'Save flashcard'}</button>
              ${editingCard ? '<button class="btn btn-ghost" type="button" onclick="cancelEditFlashcard()">Cancel edit</button>' : ''}
            </div>
          </form>
        </div>
      </div>
    ` : `
      <div class="notes-toolbar">
        <input type="search" id="noteSearch" value="${escapeHtml(state.noteSearch)}" placeholder="Search title, content, tag, or chapter..." oninput="searchNotes(this.value)" />
        <select id="noteUnitFilter" onchange="filterNotesByUnit(this.value)">
          <option value="All">All chapters / units</option>
          ${state.units.map(unit => `<option value="${unit.id}" ${state.noteUnitFilter === String(unit.id) ? 'selected' : ''}>[${unit.subject}] ${escapeHtml(unit.title)}</option>`).join('')}
        </select>
        <button class="btn btn-primary" type="button" onclick="startNewNote()">＋ New note</button>
      </div>
      <p class="hint-text">Auto-saves to this device as you type. When you choose “Generate flashcards,” the selected note text is sent to Gemini if a key is configured; otherwise built-in draft cards are created.</p>
      <div class="grid-2 note-workspace">
        <div id="noteList" class="note-list"></div>
        <section class="card note-editor">
          <div class="card-header">
            <h2 class="card-title">${activeNote ? '✏️ Edit Note' : '✍️ New Revision Note'}</h2>
            <span id="noteSaveStatus" class="badge badge-muted">${escapeHtml(state.noteSaveStatus || (activeNote ? 'Saved' : 'Not saved yet'))}</span>
          </div>
          <form class="form-stack" onsubmit="saveNoteForm(event)">
            <label>
              <span>Note title</span>
              <input type="text" id="noteTitle" maxlength="200" value="${escapeHtml(activeNote?.title || '')}" placeholder="e.g., My Electrochemistry mistakes" oninput="scheduleNoteAutosave()" required />
            </label>
            <label>
              <span>Subject</span>
              <select id="noteSubject" onchange="scheduleNoteAutosave()">
                ${['Physics', 'Chemistry', 'Botany', 'Zoology'].map(subject => `<option value="${subject}" ${(activeNote?.subject || (state.vaultSubject !== 'All' ? state.vaultSubject : 'Botany')) === subject ? 'selected' : ''}>${subject}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Chapter / Unit</span>
              <select id="noteUnitId" onchange="updateNoteSubjectFromUnit()">
                <option value="">General note (no chapter)</option>
                ${state.units.map(unit => `<option value="${unit.id}" ${String(activeNote?.unit_id || '') === String(unit.id) ? 'selected' : ''}>[${unit.subject}] ${escapeHtml(unit.title)}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Tags (optional)</span>
              <input type="text" id="noteTags" maxlength="200" value="${escapeHtml(activeNote?.tags || '')}" placeholder="e.g., formulas, mistakes, revision" oninput="scheduleNoteAutosave()" />
            </label>
            <label>
              <span>Note content</span>
              <textarea id="noteContent" rows="9" maxlength="20000" placeholder="Write concepts, formulas, examples, or mistakes to revise..." oninput="scheduleNoteAutosave()" required>${escapeHtml(activeNote?.content || '')}</textarea>
            </label>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">Save now</button>
              <button class="btn btn-outline" type="button" onclick="discardNoteEdits()">Discard edits</button>
            </div>
          </form>
        </section>
      </div>
    `}
  `;

  if (state.vaultSubTab === 'notes') renderNoteList();
}

function renderNoteList() {
  const list = document.getElementById('noteList');
  if (!list) return;
  const notes = getVisibleNotes();
  list.innerHTML = notes.length ? notes.map(note => `
    <article class="card note-card ${state.activeNoteId === note.id ? 'selected' : ''}">
      <div class="note-card-heading">
        <div>
          <span class="badge badge-${escapeHtml(note.subject)}">${escapeHtml(note.subject)}</span>
          ${note.unit_title ? `<span class="badge badge-muted">${escapeHtml(note.unit_title)}</span>` : ''}
          ${note.is_custom ? '<span class="badge badge-pyq">My note</span>' : '<span class="badge badge-muted">Study note</span>'}
          <h3>${escapeHtml(note.title)}</h3>
        </div>
        <button class="btn btn-outline btn-sm" type="button" onclick="selectNote(${note.id})">Edit</button>
      </div>
      <div class="note-card-content pre-wrap">${escapeHtml(note.content)}</div>
      ${note.tags ? `<p class="hint-text">Tags: ${escapeHtml(note.tags)}</p>` : ''}
      <div class="form-actions">
        <button class="btn btn-indigo btn-sm" type="button" onclick="generateAiFlashcards(${note.id})">✨ Generate flashcards</button>
        ${note.is_custom ? `<button class="btn btn-ghost btn-sm" type="button" onclick="deleteNote(${note.id})">Delete note</button>` : ''}
      </div>
    </article>
  `).join('') : '<div class="card"><p class="muted">No notes match these filters. Create a note or change the search/chapter filters.</p></div>';
}

async function setVaultSubTab(tab) {
  if (state.vaultSubTab === 'notes' && tab !== 'notes' && (state.noteSaveTimer || state.noteSaveInFlight)) {
    if (!await saveNoteNow()) return;
  }
  state.vaultSubTab = tab;
  renderVault();
}

async function setVaultSubject(subject) {
  if (state.vaultSubTab === 'notes' && (state.noteSaveTimer || state.noteSaveInFlight)) {
    if (!await saveNoteNow()) return;
  }
  state.vaultSubject = subject;
  state.flashcardIdx = 0;
  state.flashcardFlipped = false;
  renderVault();
}

function toggleDueOnly(value) {
  state.dueOnly = value;
  state.flashcardIdx = 0;
  state.flashcardFlipped = false;
  renderVault();
}

function toggleDifficultCards(value) {
  state.flashcardDifficultOnly = value;
  state.flashcardIdx = 0;
  state.flashcardFlipped = false;
  renderVault();
}

function flipFlashcard() {
  state.flashcardFlipped = !state.flashcardFlipped;
  state.flashcardHintOpen = false;
  renderVault();
}

function revealCardHint() {
  state.flashcardHintOpen = true;
  renderVault();
}

function shuffleFlashcards() {
  for (let i = state.flashcards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.flashcards[i], state.flashcards[j]] = [state.flashcards[j], state.flashcards[i]];
  }
  state.flashcardIdx = 0;
  state.flashcardFlipped = false;
  renderVault();
}

function previousFlashcard() {
  const cards = getVisibleFlashcards();
  if (!cards.length) return;
  state.flashcardIdx = (state.flashcardIdx - 1 + cards.length) % cards.length;
  state.flashcardFlipped = false;
  renderVault();
}

function nextFlashcard() {
  const cards = getVisibleFlashcards();
  if (!cards.length) return;
  state.flashcardIdx = (state.flashcardIdx + 1) % cards.length;
  state.flashcardFlipped = false;
  renderVault();
}

async function reviewCard(id, rating) {
  try {
    await api(`/api/flashcards/${id}/review`, { method: 'POST', body: JSON.stringify({ rating }) });
    state.flashcardFlipped = false;
    state.flashcardHintOpen = false;
    if (rating === 'again') state.flashcardIdx += 1;
    await loadVault();
  } catch (err) {
    toast(`Could not save review: ${err.message}`);
  }
}

function editFlashcard(id) {
  state.editingFlashcardId = id;
  renderVault();
}

function cancelEditFlashcard() {
  state.editingFlashcardId = null;
  renderVault();
}

async function saveFlashcard(event) {
  event.preventDefault();
  const id = state.editingFlashcardId;
  const payload = {
    unit_id: document.getElementById('fcUnitId').value,
    front: document.getElementById('fcFront').value,
    back: document.getElementById('fcBack').value,
    hint: document.getElementById('fcHint').value,
  };
  try {
    await api(id ? `/api/flashcards/${id}` : '/api/flashcards', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    });
    state.editingFlashcardId = null;
    state.flashcardIdx = 0;
    toast(id ? 'Flashcard changes saved.' : 'Flashcard saved to your revision deck.');
    await loadVault();
  } catch (err) {
    toast(`Could not save flashcard: ${err.message}`);
  }
}

async function deleteFlashcard(id) {
  if (!confirm('Delete this custom flashcard?')) return;
  try {
    await api(`/api/flashcards/${id}`, { method: 'DELETE' });
    state.editingFlashcardId = null;
    state.flashcardFlipped = false;
    state.flashcardIdx = 0;
    toast('Flashcard deleted.');
    await loadVault();
  } catch (err) {
    toast(`Could not delete flashcard: ${err.message}`);
  }
}

function searchNotes(query) {
  state.noteSearch = query;
  renderNoteList();
}

function filterNotesByUnit(unitId) {
  state.noteUnitFilter = unitId;
  renderNoteList();
}

async function selectNote(id) {
  if (state.noteSaveTimer || state.noteSaveInFlight) {
    const saved = await saveNoteNow();
    if (!saved) return;
  }
  state.activeNoteId = id;
  state.noteSaveStatus = 'Saved';
  renderVault();
}

async function startNewNote() {
  if (state.noteSaveTimer || state.noteSaveInFlight) {
    const saved = await saveNoteNow();
    if (!saved) return;
  }
  state.activeNoteId = null;
  state.noteSaveStatus = 'Not saved yet';
  renderVault();
  document.getElementById('noteTitle')?.focus();
}

function scheduleNoteAutosave() {
  clearTimeout(state.noteSaveTimer);
  state.noteSaveStatus = 'Unsaved changes';
  const status = document.getElementById('noteSaveStatus');
  if (status) status.textContent = state.noteSaveStatus;
  if (state.noteSaveInFlight) {
    state.noteSaveQueued = true;
    return;
  }
  state.noteSaveTimer = setTimeout(() => saveNoteNow(), 700);
}

function updateNoteSubjectFromUnit() {
  const unitId = document.getElementById('noteUnitId').value;
  const unit = state.units.find(item => String(item.id) === unitId);
  if (unit) document.getElementById('noteSubject').value = unit.subject;
  scheduleNoteAutosave();
}

async function saveNoteForm(event) {
  event.preventDefault();
  await saveNoteNow();
}

async function saveNoteNow() {
  clearTimeout(state.noteSaveTimer);
  state.noteSaveTimer = null;
  if (state.noteSaveInFlight) {
    state.noteSaveQueued = true;
    return state.noteSavePromise;
  }

  const title = document.getElementById('noteTitle')?.value.trim();
  const content = document.getElementById('noteContent')?.value.trim();
  if (!title || !content) {
    state.noteSaveStatus = 'Add a title and content to save';
    const status = document.getElementById('noteSaveStatus');
    if (status) status.textContent = state.noteSaveStatus;
    return false;
  }

  const noteId = state.activeNoteId;
  const payload = {
    title,
    content,
    tags: document.getElementById('noteTags').value,
    subject: document.getElementById('noteSubject').value,
    unit_id: document.getElementById('noteUnitId').value || null,
  };
  state.noteSaveInFlight = true;
  state.noteSavePromise = (async () => {
    let saved = false;
    try {
      const result = await api(noteId ? `/api/notes/${noteId}` : '/api/notes', {
        method: noteId ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      const note = result.note;
      state.activeNoteId = note.id;
      const index = state.notes.findIndex(item => item.id === note.id);
      if (index >= 0) state.notes[index] = note;
      else state.notes.unshift(note);
      state.noteSaveStatus = `Saved at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
      const status = document.getElementById('noteSaveStatus');
      if (status) status.textContent = state.noteSaveStatus;
      renderNoteList();
      saved = true;
    } catch (err) {
      state.noteSaveStatus = `Save failed: ${err.message}`;
      const status = document.getElementById('noteSaveStatus');
      if (status) status.textContent = state.noteSaveStatus;
      toast(`Could not save note: ${err.message}`);
    } finally {
      const saveQueued = state.noteSaveQueued;
      state.noteSaveQueued = false;
      state.noteSaveInFlight = false;
      state.noteSavePromise = null;
      if (saveQueued && saved) return await saveNoteNow();
    }
    return saved;
  })();
  return state.noteSavePromise;
}

async function discardNoteEdits() {
  clearTimeout(state.noteSaveTimer);
  state.noteSaveTimer = null;
  state.noteSaveQueued = false;
  if (state.noteSaveInFlight) await state.noteSavePromise;
  state.noteSaveStatus = state.activeNoteId ? 'Saved' : 'Not saved yet';
  renderVault();
}

async function generateAiFlashcards(noteId) {
  if (state.noteSaveTimer || state.noteSaveInFlight) {
    const saved = await saveNoteNow();
    if (!saved) return;
  }
  try {
    const result = await api(`/api/notes/${noteId}/flashcards/generate`, { method: 'POST' });
    state.generatedFlashcards = result.cards;
    state.generatedFlashcardNote = result.note;
    state.generatedFlashcardSource = result.source;
    state.generatedFlashcardMessage = result.message;
    state.vaultSubTab = 'flashcards';
    state.flashcardIdx = 0;
    await loadVault();
    toast(`Generated ${result.cards.length} editable flashcard drafts.`);
  } catch (err) {
    toast(`Could not generate flashcards: ${err.message}`);
  }
}

function updateGeneratedFlashcard(index, field, value) {
  if (state.generatedFlashcards[index]) state.generatedFlashcards[index][field] = value;
}

function removeGeneratedFlashcard(index) {
  state.generatedFlashcards.splice(index, 1);
  renderVault();
}

function addGeneratedFlashcard() {
  if (state.generatedFlashcards.length >= 10) return;
  state.generatedFlashcards.push({ front: '', back: '', hint: '' });
  renderVault();
}

function clearGeneratedFlashcards() {
  state.generatedFlashcards = [];
  state.generatedFlashcardNote = null;
  state.generatedFlashcardMessage = '';
  renderVault();
}

async function saveGeneratedFlashcards() {
  if (!state.generatedFlashcardNote || !state.generatedFlashcards.length) return;
  if (state.generatedFlashcards.some(card => !card.front.trim() || !card.back.trim())) {
    toast('Add a question and answer to every draft, or remove the empty drafts.');
    return;
  }
  try {
    const result = await api('/api/flashcards/bulk', {
      method: 'POST',
      body: JSON.stringify({
        cards: state.generatedFlashcards,
        unit_id: state.generatedFlashcardNote.unit_id,
        subject: state.generatedFlashcardNote.subject,
      }),
    });
    const count = result.flashcards.length;
    clearGeneratedFlashcards();
    toast(`Saved ${count} flashcards to your database.`);
    await loadVault();
  } catch (err) {
    toast(`Could not save generated cards: ${err.message}`);
  }
}

async function deleteNote(id) {
  if (!confirm('Delete this note?')) return;
  if (state.noteSaveTimer || state.noteSaveInFlight) {
    const saved = await saveNoteNow();
    if (!saved) return;
  }
  try {
    await api(`/api/notes/${id}`, { method: 'DELETE' });
    if (state.activeNoteId === id) {
      state.activeNoteId = null;
      state.noteSaveStatus = 'Not saved yet';
    }
    toast('Note deleted.');
    await loadVault();
  } catch (err) {
    toast(`Could not delete note: ${err.message}`);
  }
}

// ==================== 6. PYQ VAULT ====================
async function loadPyqVault() {
  const params = new URLSearchParams();
  if (state.pyqSubject !== 'All') params.set('subject', state.pyqSubject);
  if (state.pyqOnly) params.set('pyq_only', '1');
  if (state.pyqSearch.trim()) params.set('search', state.pyqSearch.trim());

  const { questions } = await api(`/api/questions?${params.toString()}`);
  state.pyqs = questions;
  renderPyqVault();
}

function renderPyqVault() {
  const container = document.getElementById('tab-pyqs');
  container.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <div class="card-header">
        <h2 class="card-title">🏛️ NEET Previous Year Questions (PYQ) &amp; NCERT Archive</h2>
        <button class="btn btn-amber btn-sm" onclick="generateAndStartTest('pyq_drill', 15, state.pyqSubject === 'All' ? null : state.pyqSubject)">⚡ Start 15-Q Timed PYQ Drill</button>
      </div>
      <div class="filter-bar" style="margin-bottom:0;">
        ${['All', 'Physics', 'Chemistry', 'Botany', 'Zoology'].map(s => `
          <button class="chip ${state.pyqSubject === s ? 'active' : ''}" onclick="setPyqSubject('${s}')">${s}</button>
        `).join('')}
        <label style="display:flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;margin-left:8px;">
          <input type="checkbox" ${state.pyqOnly ? 'checked' : ''} onchange="togglePyqOnly(this.checked)" />
          PYQs Only
        </label>
        <input type="text" id="pyqSearchInput" value="${escapeHtml(state.pyqSearch)}" placeholder="Search topic, formula, or keyword..." style="max-width:260px;margin-left:auto;" onkeydown="if(event.key==='Enter'){state.pyqSearch=this.value;loadPyqVault();}" />
        <button class="btn btn-outline btn-sm" onclick="state.pyqSearch=document.getElementById('pyqSearchInput').value;loadPyqVault();">Search</button>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;">
      ${state.pyqs.map((q, idx) => {
        const revealed = state.revealedPyqIds.has(q.id);
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <strong>#${idx + 1}</strong>
                <span class="badge badge-${q.subject}">${q.subject}</span>
                <span class="badge badge-muted">${escapeHtml(q.unit_title)}</span>
                ${q.is_pyq ? `<span class="badge badge-pyq">🏛️ ${escapeHtml(q.pyq_year)}</span>` : ''}
              </div>
              <span class="muted" style="font-size:0.78rem;">${escapeHtml(q.difficulty)}</span>
            </div>
            <p style="margin:6px 0 12px;font-weight:500;">${escapeHtml(q.question_text)}</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:10px;">
              ${q.options.map((opt, oIdx) => `
                <div style="padding:8px 12px;border-radius:8px;border:1px solid ${revealed && oIdx === q.correct_index ? 'var(--success)' : 'var(--border)'};background:${revealed && oIdx === q.correct_index ? 'var(--success-soft)' : 'var(--surface-alt)'};font-size:0.86rem;">
                  <strong>${String.fromCharCode(65 + oIdx)})</strong> ${escapeHtml(opt)}
                </div>
              `).join('')}
            </div>
            ${revealed ? `
              <div style="padding:10px 12px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:9px;font-size:0.85rem;">
                <strong>Answer: (${String.fromCharCode(65 + q.correct_index)})</strong> — ${escapeHtml(q.explanation)}
                ${q.ncert_ref ? `<div class="muted" style="margin-top:3px;">📖 ${escapeHtml(q.ncert_ref)}</div>` : ''}
              </div>
            ` : `
              <button class="btn btn-outline btn-sm" onclick="revealPyq(${q.id})">Reveal Answer &amp; Explanation</button>
            `}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function setPyqSubject(s) { state.pyqSubject = s; loadPyqVault(); }
function togglePyqOnly(v) { state.pyqOnly = v; loadPyqVault(); }
function revealPyq(id) { state.revealedPyqIds.add(id); renderPyqVault(); }

function openSettings() {
  const p = state.dashboard?.profile;
  if (p) {
    document.getElementById('set_name').value = p.name;
    document.getElementById('set_target_score').value = p.target_score;
    document.getElementById('set_target_year').value = p.target_year;
    document.getElementById('set_exam_date').value = p.exam_date;
    document.getElementById('set_daily_goal').value = p.daily_goal_hours;
  }
  document.getElementById('settingsModal').classList.remove('hidden');
}

function closeSettings() {
  document.getElementById('settingsModal').classList.add('hidden');
}

// ==================== BOOTSTRAP ====================
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab, btn.dataset.navId));
  });

  document.getElementById('openSettingsBtn').addEventListener('click', openSettings);
  document.getElementById('closeSettingsBtn').addEventListener('click', closeSettings);

  document.getElementById('settingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await api('/api/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: document.getElementById('set_name').value,
        target_score: document.getElementById('set_target_score').value,
        target_year: document.getElementById('set_target_year').value,
        exam_date: document.getElementById('set_exam_date').value,
        daily_goal_hours: document.getElementById('set_daily_goal').value,
      }),
    });
    closeSettings();
    toast('Profile & settings saved.');
    loadDashboard().then(() => window.scrollTo(0, 0));
  });

  loadDashboard();
});
