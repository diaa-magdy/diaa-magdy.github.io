/* Lingo Planet · daily reminders sender (runs on GitHub Actions, no packages needed).
   Reads approved students from Firestore and sends each one push notification
   through Firebase Cloud Messaging (free). Texts live in messages.json.

   Env:
     FIREBASE_SERVICE_ACCOUNT  the service-account JSON (GitHub secret, never in the code)
     MODE        test | study | evening | announce | auto   (auto = pick the slot from the cron that ran)
     SCHEDULE    the cron line that triggered the run (auto mode)
     ADMIN_EMAIL test mode sends only to this account
     DRY_RUN=1   print what would be sent, send nothing
     FIXTURE     path to a JSON list of students (local testing, skips Firestore) */
import { readFileSync } from 'node:fs';
import { createSign } from 'node:crypto';

const DIR = new URL('.', import.meta.url);
const MSG = JSON.parse(readFileSync(new URL('messages.json', DIR), 'utf8'));
const env = process.env;
const DRY = env.DRY_RUN === '1';
const ADMIN = (env.ADMIN_EMAIL || '').toLowerCase();
const LEGACY_BEFORE = 1794868100000;
const DAY = 864e5;

/* ---------- Cairo time ---------- */
const cairoParts = (t) => Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(t)).map(p => [p.type, p.value]));
const cairoDay = (t) => { const p = cairoParts(t); return `${p.year}-${p.month}-${p.day}`; };
const cairoOffset = (t) => { const p = cairoParts(t); return ((+p.hour - new Date(t).getUTCHours()) + 24) % 24; };

function pickSlot(now) {
  const mode = env.MODE || 'auto';
  if (mode !== 'auto') return mode;
  const m = String(env.SCHEDULE || '').trim().split(/\s+/);
  const utcHour = +m[1];
  if (!Number.isInteger(utcHour)) return null;
  const cairoHour = (utcHour + cairoOffset(now)) % 24;  /* Egypt moves the clock in summer; only the matching cron line sends */
  for (const [slot, h] of Object.entries(MSG.schedule)) if (h === cairoHour) return slot;
  return null;
}

/* ---------- who gets what ---------- */
export function hasOpenLevel(s, now) {
  const lv = s.levels || {};
  if (Object.values(lv).some(e => e && e.on && (!e.until || e.until > now))) return true;
  return !Object.keys(lv).length && (s.created || 0) < LEGACY_BEFORE; /* old Pre A1 students */
}
const first = (n) => String(n || '').trim().split(/\s+/)[0] || '';
const pick = (list, seed) => list[Math.abs(seed) % list.length];
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };

function unitLabel(nx) {
  if (!nx || !nx.u) return MSG.unitFallback;
  return `Unit ${nx.u}${nx.ut ? ' · ' + nx.ut : ''}`;
}
function unitHash(nx, sec) {
  if (!nx || !nx.u) return '';
  return (nx.lvl && nx.lvl !== 'preA1' ? nx.lvl + '/' : '') + 'unit-' + nx.u + (sec ? '/' + sec : '');
}
function speakingDue(s) {
  const nx = s.nx;
  if (!nx || !nx.spk || !nx.u) return false;
  const key = (nx.lvl && nx.lvl !== 'preA1' ? nx.lvl + '-' : '') + 'u' + nx.u;
  return !(s.speak || {})[key];
}

/* Let's Talk (daily speaking, 30 days a level): the feature saves students/{uid}.talk.last = time of the last finished day */
const talkedToday = (s, now) => { const t = s.talk && s.talk.last; return !!t && cairoDay(t) === cairoDay(now); };

export function messageFor(s, slot, now) {
  const nx = s.nx || null;
  const dayNo = Math.floor((now + 2 * 36e5) / DAY);
  const seed = dayNo + hash(s.uid);
  let group, url = './#' + unitHash(nx, '');
  if (slot === 'study') {
    if (speakingDue(s)) { group = 'speaking'; url = './#' + unitHash(nx, 'speaktest'); }
    else group = 'study';
  } else {
    const lv = (s.talk && s.talk.lv) || (nx && nx.lvl) || '';
    url = './#' + (lv ? (lv !== 'preA1' ? lv + '/' : '') + 'talk' : '');
    if (talkedToday(s, now)) group = 'letsTalkDone';
    else if (nx && nx.t && now - nx.t > 3 * DAY) group = 'letsTalkAway';
    else group = 'letsTalk';
  }
  const m = pick(MSG[group], seed);
  const fill = (t) => t.replace(/\{name\}/g, first(s.name)).replace(/\{unit\}/g, unitLabel(nx)).replace(/\s+([،,!])/g, '$1').replace(/([!?.])\./g, '$1').trim();
  return { group, title: fill(m.title), body: fill(m.body), url, tag: 'lp-' + slot };
}

export function recipients(students, mode, now) {
  return students.filter(s => s.push && s.push.on && s.push.token && (
    mode === 'test' ? (s.email || '').toLowerCase() === ADMIN
      : s.status === 'approved' && (s.email || '').toLowerCase() !== ADMIN && hasOpenLevel(s, now)));
}

/* ---------- Google auth (service account → access token) ---------- */
export async function accessToken(sa) {
  const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const claim = b64({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 });
  const sig = createSign('RSA-SHA256').update(head + '.' + claim).sign(sa.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: head + '.' + claim + '.' + sig }) });
  const j = await r.json();
  if (!j.access_token) throw new Error('Google sign-in failed: ' + (j.error_description || j.error || r.status));
  return j.access_token;
}

/* ---------- Firestore (read students, turn off dead tokens) ---------- */
export function fsValue(v) {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return Date.parse(v.timestampValue);
  if ('nullValue' in v) return null;
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, fsValue(x)]));
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fsValue);
  return null;
}
export async function loadStudents(project, token) {
  const out = []; let page = '';
  const fields = ['name', 'email', 'status', 'levels', 'created', 'push', 'nx', 'speak', 'talk'].map(f => 'mask.fieldPaths=' + f).join('&');
  do {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/students?pageSize=300&${fields}${page ? '&pageToken=' + page : ''}`, { headers: { authorization: 'Bearer ' + token } });
    const j = await r.json();
    if (!r.ok) throw new Error('Firestore read failed: ' + JSON.stringify(j.error || j));
    for (const d of j.documents || []) out.push(Object.assign({ uid: d.name.split('/').pop() }, fsValue({ mapValue: { fields: d.fields || {} } })));
    page = j.nextPageToken || '';
  } while (page);
  return out;
}
export async function turnOff(project, token, uid) {
  await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/students/${uid}?updateMask.fieldPaths=push.on`, { method: 'PATCH', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ fields: { push: { mapValue: { fields: { on: { booleanValue: false } } } } } }) }).catch(() => {});
}

/* ---------- FCM ---------- */
export async function send(project, token, to, m) {
  const r = await fetch(`https://fcm.googleapis.com/v1/projects/${project}/messages:send`, {
    method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ message: { token: to, data: { title: m.title, body: m.body, url: m.url, tag: m.tag }, webpush: { headers: { TTL: '21600', Urgency: 'normal' } } } })
  });
  if (r.ok) return 'sent';
  const j = await r.json().catch(() => ({}));
  const code = JSON.stringify(j.error || {});
  return /UNREGISTERED|registration-token-not-registered|INVALID_ARGUMENT.*token|NOT_FOUND/i.test(code) ? 'dead' : 'error: ' + code.slice(0, 200);
}

/* ---------- main ---------- */
async function main() {
  const now = Date.now();
  const mode = env.MODE || 'auto';
  const slot = mode === 'announce' ? 'announce' : pickSlot(now);
  if (!slot) { console.log('Not a sending hour in Cairo right now, nothing to do.'); return; }
  let students, sa = null, token = null, project;
  if (env.FIXTURE) { students = JSON.parse(readFileSync(env.FIXTURE, 'utf8')); project = 'fixture'; }
  else {
    if (!env.FIREBASE_SERVICE_ACCOUNT) throw new Error('Add the FIREBASE_SERVICE_ACCOUNT secret first.');
    sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT); project = sa.project_id;
    token = await accessToken(sa); students = await loadStudents(project, token);
  }
  const list = recipients(students, mode === 'test' ? 'test' : 'live', now);
  console.log(`Slot: ${mode === 'test' ? 'test' : slot} · students read: ${students.length} · will notify: ${list.length}`);
  const tally = {};
  const jobs = [];
  for (const s of list) {
    const msgs = mode === 'test'
      ? [messageFor(Object.assign({}, s, { speak: { u1: 1 } }), 'study', now), messageFor(Object.assign({}, s, { nx: Object.assign({ u: 1, lvl: 'preA1', ut: 'Hello!' }, s.nx || {}, { spk: true }), speak: {} }), 'study', now), messageFor(Object.assign({}, s, { talk: {} }), 'evening', now)]
      : slot === 'announce' ? [{ group: 'announce', title: MSG.announce.title, body: MSG.announce.body, url: './#home', tag: 'lp-announce' }]
      : [messageFor(s, slot, now)];
    for (const m of msgs) jobs.push([s, m]);
  }
  const run = async ([s, m]) => {
    if (DRY || !token) { console.log(`[dry] ${s.name || s.uid}: ${m.title} | ${m.body} → ${m.url}`); tally.dry = (tally.dry || 0) + 1; return; }
    const r = await send(project, token, s.push.token, m);
    tally[r.startsWith('error') ? 'error' : r] = (tally[r.startsWith('error') ? 'error' : r] || 0) + 1;
    if (r === 'dead') await turnOff(project, token, s.uid);
    if (r.startsWith('error')) console.log('Failed for', s.uid, r);
  };
  for (let i = 0; i < jobs.length; i += 10) await Promise.all(jobs.slice(i, i + 10).map(run));
  console.log('Done:', JSON.stringify(tally));
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e.message || e); process.exit(1); });
