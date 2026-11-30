// Run: node --test tests/  (Node 22+ strips TypeScript types natively)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../netlify/functions/quote.mts';

const ENV = { RESEND_API_KEY: 're_test', RESEND_FROM: 'quotes@example.test', TEAM_INBOX: 'team@example.test', TEAM_BCC: 'bcc1@example.test' };
const ORIGIN = 'https://emergency24hourlocksmiths.co.uk';
let ipCounter = 0;

function form(over: Record<string, string> = {}, photos: Blob[] = []) {
  const fd = new FormData();
  const base = { name: 'Jane Test', phone: '07700 900123', postcode: 'cr0 1aa', service: 'Locked out of my house', category: 'emergency-locksmith',
    urgency: 'Emergency – I need someone now', locked_out: 'Yes – locked out now', vulnerable: 'No', consent: 'true', _elapsed: '9000',
    email: 'jane@example.test', details: 'Front door, uPVC <b>bold</b>', page_url: ORIGIN + '/services/emergency-locksmith/', lead_channel: 'Google (organic or Maps)', ...over };
  for (const [k, v] of Object.entries(base)) fd.set(k, v);
  photos.forEach((p, i) => fd.append('photos', p, `p${i}.jpg`));
  return fd;
}
const req = (fd: FormData, origin = ORIGIN) => new Request('https://x/api/quote', { method: 'POST', body: fd, headers: { origin, 'x-nf-client-connection-ip': `10.0.0.${++ipCounter}` } });
function mockFetch(statuses: number[] = []) {
  const calls: any[] = [];
  const f = (async (_url: string, init: any) => { calls.push({ headers: init.headers, body: JSON.parse(init.body) }); const s = statuses.shift() ?? 200; return new Response(s === 200 ? '{"id":"x"}' : 'err', { status: s }); }) as unknown as typeof fetch;
  return { f, calls };
}

test('valid enquiry sends team email (with BCC, reply_to, urgent subject) and customer confirmation', async () => {
  const m = mockFetch();
  const r = await handle(req(form()), ENV, m.f);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { success: true, confirmationSent: true });
  assert.equal(m.calls.length, 2);
  const team = m.calls[0].body;
  assert.deepEqual(team.to, ['team@example.test']);
  assert.deepEqual(team.bcc, ['bcc1@example.test']);
  assert.equal(team.reply_to, 'jane@example.test');
  assert.match(team.subject, /URGENT.*Locked out of my house – CR0 1AA – Jane Test/);
  assert.match(team.html, /&lt;b&gt;bold&lt;\/b&gt;/, 'customer text must be HTML-escaped');
  assert.match(team.text, /Locked out right now\?: Yes/);
  assert.ok(m.calls[0].headers['Idempotency-Key'].endsWith('-team'));
  assert.deepEqual(m.calls[1].body.to, ['jane@example.test']);
});

test('photos are attached to the team email', async () => {
  const m = mockFetch();
  const jpg = new Blob([new Uint8Array(2048)], { type: 'image/jpeg' });
  await handle(req(form({}, [jpg, jpg])), ENV, m.f);
  assert.equal(m.calls[0].body.attachments.length, 2);
  assert.equal(m.calls[0].body.attachments[0].filename, 'photo-1.jpg');
});

test('missing/invalid fields return 400 with field list', async () => {
  const m = mockFetch();
  const r = await handle(req(form({ phone: '123', postcode: 'nope', consent: '' })), ENV, m.f);
  assert.equal(r.status, 400);
  const j = await r.json();
  assert.deepEqual(j.fields.sort(), ['consent', 'phone', 'postcode']);
  assert.equal(m.calls.length, 0);
});

test('honeypot and too-fast submissions are silently dropped', async () => {
  const m = mockFetch();
  assert.equal((await handle(req(form({ website: 'spam.com' })), ENV, m.f)).status, 200);
  assert.equal((await handle(req(form({ _elapsed: '800' })), ENV, m.f)).status, 200);
  assert.equal(m.calls.length, 0);
});

test('foreign origin is rejected', async () => {
  const m = mockFetch();
  assert.equal((await handle(req(form(), 'https://evil.example'), ENV, m.f)).status, 403);
});

test('no email → no confirmation; team failure → 502 after one retry', async () => {
  const m = mockFetch();
  const r = await handle(req(form({ email: '' })), ENV, m.f);
  assert.deepEqual(await r.json(), { success: true, confirmationSent: false });
  assert.equal(m.calls.length, 1);
  const m2 = mockFetch([500, 500]);
  assert.equal((await handle(req(form()), ENV, m2.f)).status, 502);
  assert.equal(m2.calls.length, 2);
});

test('failed confirmation triggers team alert', async () => {
  const m = mockFetch([200, 422]);
  const r = await handle(req(form()), ENV, m.f);
  assert.deepEqual(await r.json(), { success: true, confirmationSent: false });
  assert.equal(m.calls.length, 3);
  assert.match(m.calls[2].body.subject, /Confirmation email failed/);
});

test('missing configuration returns 503', async () => {
  assert.equal((await handle(req(form()), {}, mockFetch().f)).status, 503);
});
