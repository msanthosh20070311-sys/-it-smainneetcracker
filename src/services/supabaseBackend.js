const { createClient } = require('@supabase/supabase-js');
const fs = require('node:fs');
const path = require('node:path');
const { db } = require('../db');

const ROOT_DIR = path.join(__dirname, '..', '..');
const ENV_PATH = path.join(ROOT_DIR, '.env');
const CONFIG_PATH = path.join(ROOT_DIR, 'data', 'supabase.json');
const SCHEMA_PATH = path.join(ROOT_DIR, 'supabase', 'schema.sql');

let client = null;
let activeUrl = '';
let activeKey = '';
let lastSyncAt = null;
let lastError = null;

function parseDotEnv() {
  if (!fs.existsSync(ENV_PATH)) return {};
  const out = {};
  const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    let v = trimmed.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    out[k] = v;
  }
  return out;
}

function loadConfig() {
  const dotEnv = parseDotEnv();
  let fileCfg = {};
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      fileCfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    } catch (_) {}
  }

  const url = (
    process.env.SUPABASE_URL ||
    dotEnv.SUPABASE_URL ||
    fileCfg.url ||
    ''
  ).trim();

  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    dotEnv.SUPABASE_SERVICE_ROLE_KEY ||
    dotEnv.SUPABASE_KEY ||
    dotEnv.SUPABASE_ANON_KEY ||
    fileCfg.key ||
    ''
  ).trim();

  return { url, key };
}

function getSupabaseClient() {
  const { url, key } = loadConfig();
  if (!url || !key) {
    client = null;
    activeUrl = '';
    activeKey = '';
    return null;
  }
  if (!client || activeUrl !== url || activeKey !== key) {
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    activeUrl = url;
    activeKey = key;
  }
  return client;
}

function getSchemaSql() {
  if (!fs.existsSync(SCHEMA_PATH)) return '';
  return fs.readFileSync(SCHEMA_PATH, 'utf8');
}

async function getSupabaseStatus() {
  const { url, key } = loadConfig();
  const sb = getSupabaseClient();
  if (!sb) {
    return {
      configured: false,
      connected: false,
      url: '',
      needs_schema: false,
      remote_counts: null,
      last_sync: lastSyncAt,
      last_error: null,
    };
  }

  try {
    const { error: unitsErr, count: unitsCount } = await sb
      .from('units')
      .select('id', { count: 'exact' })
      .limit(1);

    if (unitsErr) {
      const msg = unitsErr.message || String(unitsErr);
      const needsSchema = msg.includes('Could not find the table') || msg.includes('does not exist') || unitsErr.code === '42P01' || unitsErr.code === 'PGRST205';
      lastError = msg;
      return {
        configured: true,
        connected: needsSchema ? true : false,
        url,
        needs_schema: needsSchema,
        remote_counts: null,
        last_sync: lastSyncAt,
        last_error: msg,
      };
    }

    const [qRes, aRes, nRes, fRes] = await Promise.all([
      sb.from('questions').select('id', { count: 'exact' }).limit(1),
      sb.from('test_attempts').select('id', { count: 'exact' }).limit(1),
      sb.from('notes').select('id', { count: 'exact' }).limit(1),
      sb.from('flashcards').select('id', { count: 'exact' }).limit(1),
    ]);

    lastError = null;
    return {
      configured: true,
      connected: true,
      url,
      needs_schema: false,
      remote_counts: {
        units: unitsCount || 0,
        questions: qRes.count || 0,
        attempts: aRes.count || 0,
        notes: nRes.count || 0,
        flashcards: fRes.count || 0,
      },
      last_sync: lastSyncAt,
      last_error: null,
    };
  } catch (err) {
    lastError = err.message;
    return {
      configured: true,
      connected: false,
      url,
      needs_schema: false,
      remote_counts: null,
      last_sync: lastSyncAt,
      last_error: err.message,
    };
  }
}

async function upsertInChunks(sb, table, rows, chunkSize = 100) {
  if (!rows || rows.length === 0) return;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const slice = rows.slice(i, i + chunkSize);
    const { error } = await sb.from(table).upsert(slice, { onConflict: 'id' });
    if (error) {
      throw new Error(`Supabase upsert [${table}] failed: ${error.message}`);
    }
  }
}

async function pushAllToSupabase() {
  const sb = getSupabaseClient();
  if (!sb) throw new Error('Supabase is not configured yet.');

  const profileRows = db.prepare(`
    SELECT id, name, target_year, target_score, daily_goal_hours, exam_date, streak_days, last_active_date, created_at, updated_at
    FROM student_profile
  `).all();
  const unitRows = db.prepare('SELECT * FROM units ORDER BY id ASC').all();
  const questionRows = db.prepare('SELECT * FROM questions ORDER BY id ASC').all();
  const testRows = db.prepare('SELECT * FROM tests ORDER BY id ASC').all();
  const attemptRows = db.prepare('SELECT * FROM test_attempts ORDER BY id ASC').all();
  const noteRows = db.prepare('SELECT * FROM notes ORDER BY id ASC').all();
  const flashcardRows = db.prepare('SELECT * FROM flashcards ORDER BY id ASC').all();
  const taskRows = db.prepare('SELECT * FROM daily_tasks ORDER BY id ASC').all();
  const tutorRows = db.prepare('SELECT * FROM tutor_messages ORDER BY id ASC').all();
  const logRows = db.prepare('SELECT * FROM study_logs ORDER BY id ASC').all();

  await upsertInChunks(sb, 'student_profile', profileRows);
  await upsertInChunks(sb, 'units', unitRows);
  await upsertInChunks(sb, 'questions', questionRows);
  await upsertInChunks(sb, 'tests', testRows);
  await upsertInChunks(sb, 'test_attempts', attemptRows);
  await upsertInChunks(sb, 'notes', noteRows);
  await upsertInChunks(sb, 'flashcards', flashcardRows);
  await upsertInChunks(sb, 'daily_tasks', taskRows);
  await upsertInChunks(sb, 'tutor_messages', tutorRows);
  await upsertInChunks(sb, 'study_logs', logRows);

  lastSyncAt = new Date().toISOString();
  lastError = null;
  return await getSupabaseStatus();
}

function syncRowAsync(table, row) {
  const sb = getSupabaseClient();
  if (!sb || !row) return;
  const clean = { ...row };
  if (table === 'student_profile') delete clean.gemini_api_key;
  sb.from(table)
    .upsert(clean, { onConflict: 'id' })
    .then(({ error }) => {
      if (error) lastError = error.message;
      else lastSyncAt = new Date().toISOString();
    })
    .catch(err => { lastError = err.message; });
}

function deleteRowAsync(table, id) {
  const sb = getSupabaseClient();
  if (!sb || id === undefined || id === null) return;
  sb.from(table)
    .delete()
    .eq('id', id)
    .then(({ error }) => {
      if (error) lastError = error.message;
      else lastSyncAt = new Date().toISOString();
    })
    .catch(err => { lastError = err.message; });
}

async function configureSupabase({ url, key }) {
  const cleanUrl = String(url || '').trim().replace(/\/+$/, '');
  const cleanKey = String(key || '').trim();
  if (!cleanUrl || !cleanUrl.startsWith('https://')) {
    throw new Error('Please enter a valid Supabase Project URL starting with https://');
  }
  if (!cleanKey || cleanKey.length < 20) {
    throw new Error('Please enter a valid Supabase API Key (anon or service_role).');
  }

  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify({ url: cleanUrl, key: cleanKey }, null, 2), 'utf8');
  client = null; // force client recreation

  const status = await getSupabaseStatus();
  if (status.connected && !status.needs_schema) {
    return await pushAllToSupabase();
  }
  return status;
}

function clearSupabaseConfig() {
  if (fs.existsSync(CONFIG_PATH)) {
    fs.unlinkSync(CONFIG_PATH);
  }
  client = null;
  activeUrl = '';
  activeKey = '';
  lastError = null;
  return { cleared: true };
}

module.exports = {
  getSupabaseClient,
  getSupabaseStatus,
  getSchemaSql,
  pushAllToSupabase,
  syncRowAsync,
  deleteRowAsync,
  configureSupabase,
  clearSupabaseConfig,
};
