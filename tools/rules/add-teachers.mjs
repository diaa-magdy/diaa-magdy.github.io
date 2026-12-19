/* Lingo Planet · add the teachers line to the live Firestore rules (runs on GitHub Actions, no packages needed).
   It reads the rules that are live now, adds ONE line (the teachers rule) above the students rule,
   and publishes that. Nothing else in the live rules changes. If the line is already there, it does nothing.

   Env:
     FIREBASE_SERVICE_ACCOUNT  the service-account JSON (GitHub secret, never in the code)
     DRY_RUN=1                 print the new rules, publish nothing
     FIXTURE                   path to a rules file to use as "live" (local testing, no network) */
import { readFileSync } from 'node:fs';
import { createSign } from 'node:crypto';

const env = process.env;
const DRY = env.DRY_RUN === '1';
const LINE = " match /teachers/{em} { allow get: if isStaff() || (signedIn() && request.auth.token.email_verified == true && myEmail() == em); allow list: if isStaff(); allow write: if isOwner(); }";
const ANCHOR = /^([ \t]*)match\s*\/students\/\{uid\}\s*\{/m;

export function addLine(src) {
  if (/match\s*\/teachers\/\{/.test(src)) return { changed: false, src, why: 'the teachers rule is already live' };
  for (const fn of ['isStaff', 'isOwner', 'signedIn', 'myEmail'])
    if (!new RegExp('function\\s+' + fn + '\\s*\\(').test(src)) throw new Error('the live rules have no ' + fn + '(): nothing was changed');
  const m = src.match(ANCHOR);
  if (!m) throw new Error('the live rules have no "match /students/{uid}" line: nothing was changed');
  const at = m.index;
  return { changed: true, src: src.slice(0, at) + LINE + '\n' + src.slice(at), why: 'added the teachers line above the students rule' };
}

async function token(sa) {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const claim = b64({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase https://www.googleapis.com/auth/cloud-platform', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 });
  const sig = createSign('RSA-SHA256').update(head + '.' + claim).sign(sa.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: head + '.' + claim + '.' + sig }) });
  const j = await r.json();
  if (!j.access_token) throw new Error('Google sign-in failed: ' + (j.error_description || j.error || r.status));
  return j.access_token;
}

async function api(tok, method, path, body) {
  const r = await fetch('https://firebaserules.googleapis.com/v1/' + path, { method, headers: { authorization: 'Bearer ' + tok, 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(method + ' ' + path + ' → ' + r.status + ' ' + ((j.error && j.error.message) || ''));
  return j;
}

async function main() {
  if (env.FIXTURE) {
    const out = addLine(readFileSync(env.FIXTURE, 'utf8'));
    console.log(out.why); if (out.changed) console.log(out.src); return;
  }
  if (!env.FIREBASE_SERVICE_ACCOUNT) throw new Error('The FIREBASE_SERVICE_ACCOUNT secret is missing in GitHub (Settings > Secrets and variables > Actions). Nothing was changed.');
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT);
  const p = sa.project_id;
  const tok = await token(sa);
  const rel = await api(tok, 'GET', `projects/${p}/releases/cloud.firestore`);
  const live = await api(tok, 'GET', rel.rulesetName);
  const files = (live.source && live.source.files) || [];
  if (files.length !== 1) throw new Error('the live rules have ' + files.length + ' files; expected 1. Nothing was changed.');
  const out = addLine(files[0].content);
  console.log(out.why);
  if (!out.changed) return;
  if (DRY) { console.log(out.src); return; }
  const rs = await api(tok, 'POST', `projects/${p}/rulesets`, { source: { files: [{ name: files[0].name || 'firestore.rules', content: out.src }] } });
  await api(tok, 'PATCH', `projects/${p}/releases/cloud.firestore`, { release: { name: `projects/${p}/releases/cloud.firestore`, rulesetName: rs.name } });
  console.log('Published. The rules from before are kept in Firebase as ' + rel.rulesetName + ' (Firebase console > Firestore > Rules > history).');
}

if (import.meta.url === 'file://' + process.argv[1]) main().catch(e => { console.error('Stopped: ' + e.message); process.exit(1); });
