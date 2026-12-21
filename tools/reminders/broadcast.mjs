/* Lingo Planet · notifications written by Mr. Diaa in the dashboard (📢).
   The dashboard saves each message in Firestore: announce/{id} = {title, body, link, btn, lv, at, by, status:'pending'}.
   This script (GitHub Actions, every few minutes) sends every pending message as a push notification to the
   students' phones, then writes back: status 'sent', sent (phones that got it), failed, total, sentAt.
   Students who open it (or see the banner in the app) are counted in announce/{id}/seen/{uid} by the app itself.

   Env: FIREBASE_SERVICE_ACCOUNT (GitHub secret) · ADMIN_EMAIL · DRY_RUN=1 · FIXTURE (+ FIXTURE_ANN) for local tests */
import { readFileSync } from 'node:fs';
import { accessToken, loadStudents, send, turnOff, hasOpenLevel, fsValue } from './send.mjs';

const env = process.env;
const DRY = env.DRY_RUN === '1';
const ADMIN = (env.ADMIN_EMAIL || '').toLowerCase();

/* is this student in the chosen audience? */
export function inAudience(s, lv, now) {
  if (!lv || lv === 'all') return hasOpenLevel(s, now);
  const e = (s.levels || {})[lv];
  if (e && e.on && (!e.until || e.until > now)) return true;
  return lv === 'preA1' && !Object.keys(s.levels || {}).length && hasOpenLevel(s, now); /* old Pre A1 students */
}
export function audience(students, a, now) {
  return students.filter(s => s.push && s.push.on && s.push.token && (
    (s.email || '').toLowerCase() === ADMIN /* Mr. Diaa gets it too, to see how it looks */
    || (s.status === 'approved' && inAudience(s, a.lv, now))));
}
const clip = (t, n) => { t = String(t || '').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

const fsv = (v) => typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : typeof v === 'boolean' ? { booleanValue: v } : { stringValue: String(v) };
async function patch(project, token, id, obj) {
  const mask = Object.keys(obj).map(k => 'updateMask.fieldPaths=' + k).join('&');
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/announce/${id}?${mask}`, {
    method: 'PATCH', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ fields: Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fsv(v)])) })
  });
  if (!r.ok) throw new Error('Could not update announce/' + id + ': ' + (await r.text()).slice(0, 300));
}
async function pending(project, token) {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/announce?pageSize=100`, { headers: { authorization: 'Bearer ' + token } });
  const j = await r.json();
  if (!r.ok) throw new Error('Firestore read failed: ' + JSON.stringify(j.error || j));
  return (j.documents || []).map(d => Object.assign({ id: d.name.split('/').pop() }, fsValue({ mapValue: { fields: d.fields || {} } })))
    .filter(a => a.status === 'pending').sort((a, b) => (a.at || 0) - (b.at || 0));
}

async function main() {
  const now = Date.now();
  let students, list, token = null, project = 'fixture';
  if (env.FIXTURE) { students = JSON.parse(readFileSync(env.FIXTURE, 'utf8')); list = JSON.parse(readFileSync(env.FIXTURE_ANN, 'utf8')).filter(a => a.status === 'pending'); }
  else {
    if (!env.FIREBASE_SERVICE_ACCOUNT) { console.log('FIREBASE_SERVICE_ACCOUNT secret is not added yet, nothing sent.'); return; }
    const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT); project = sa.project_id;
    token = await accessToken(sa);
    list = await pending(project, token);
    if (!list.length) { console.log('No new messages.'); return; }
    students = await loadStudents(project, token);
  }
  for (const a of list) {
    if (token && !DRY) await patch(project, token, a.id, { status: 'sending' });
    const to = audience(students, a, now);
    const m = { title: clip(a.title || 'Lingo Planet', 80), body: clip(a.body, 240), url: './?ann=' + a.id + '#home', tag: 'lp-ann-' + a.id };
    console.log(`Message ${a.id} "${m.title}" · audience ${a.lv || 'all'} · phones: ${to.length}`);
    const tally = { sent: 0, dead: 0, error: 0 };
    const run = async (s) => {
      if (DRY || !token) { console.log(`[dry] ${s.name || s.uid}: ${m.title} | ${m.body}`); tally.sent++; return; }
      const r = await send(project, token, s.push.token, m);
      if (r === 'sent') tally.sent++; else if (r === 'dead') { tally.dead++; await turnOff(project, token, s.uid); } else { tally.error++; console.log('Failed for', s.uid, r); }
    };
    for (let i = 0; i < to.length; i += 10) await Promise.all(to.slice(i, i + 10).map(run));
    console.log('Done:', JSON.stringify(tally));
    if (token && !DRY) await patch(project, token, a.id, { status: 'sent', sent: tally.sent, failed: tally.dead + tally.error, total: to.length, sentAt: Date.now() });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e.message || e); process.exit(1); });
