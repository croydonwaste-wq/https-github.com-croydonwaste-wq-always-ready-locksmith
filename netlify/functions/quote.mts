/**
 * Quote form handler → Resend (same pattern as the owner's other sites:
 * team notification + BCC, customer confirmation, failure alert, idempotency key, one retry).
 *
 * Environment variables (Netlify → Site configuration → Environment variables):
 *   RESEND_API_KEY   required  – Resend API key (never commit it)
 *   RESEND_FROM      required  – sender on a Resend-verified domain, e.g. quotes@emergency24hourlocksmiths.co.uk
 *   TEAM_INBOX       optional  – defaults to hello@emergency24hourlocksmiths.co.uk
 *   TEAM_BCC         optional  – comma-separated BCC list for team notifications
 *   ALLOWED_ORIGINS  optional  – comma-separated; defaults to the live domains
 *
 * Endpoint: POST /api/quote (multipart/form-data). Photos are attached to the team email.
 */
import { buildEmails, type Enquiry } from '../lib/quote-email.mts';

const BRAND = 'Emergency 24 Hour Locksmiths';
const DEFAULT_ORIGINS = ['https://emergency24hourlocksmiths.co.uk', 'https://www.emergency24hourlocksmiths.co.uk'];
const UK_POSTCODE = /^[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 2_500_000; // after client-side compression photos are ~200–500 KB
const MAX_TOTAL_PHOTO_BYTES = 4_000_000; // keeps the Resend payload + function body well inside limits

// Best-effort rate limit (per warm function instance): 5 submissions / 10 min / IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? '').replace(/\u0000/g, '').trim().slice(0, max);

export function validPhone(p: string) {
  const digits = p.replace(/\D/g, '');
  return /^[0-9+() -]{10,20}$/.test(p) && digits.length >= 10 && digits.length <= 13;
}

async function sendEmail(apiKey: string, payload: Record<string, unknown>, idempotencyKey: string, fetchImpl: typeof fetch) {
  let lastError = '';
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
        body: JSON.stringify(payload),
      });
      if (res.ok) return { ok: true as const };
      lastError = `[${res.status}] ${await res.text()}`;
      if (res.status >= 400 && res.status < 500 && res.status !== 429) break; // don't retry bad requests
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
    if (attempt === 1) await new Promise((r) => setTimeout(r, 800));
  }
  return { ok: false as const, error: lastError };
}

const toBase64 = (buf: ArrayBuffer) => {
  // Works in Netlify's Node runtime and in tests
  // eslint-disable-next-line no-undef
  return Buffer.from(buf).toString('base64');
};

export async function handle(req: Request, env: Record<string, string | undefined>, fetchImpl: typeof fetch = fetch): Promise<Response> {
  if (req.method !== 'POST') return json({ success: false, error: 'Method not allowed' }, 405);

  const origins = (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS.join(',')).split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.get('origin');
  if (origin && !origins.includes(origin) && !/^https:\/\/[a-z0-9-]+\.netlify\.app$/.test(origin)) {
    return json({ success: false, error: 'Forbidden' }, 403);
  }

  const apiKey = env.RESEND_API_KEY;
  const from = env.RESEND_FROM;
  if (!apiKey || !from) {
    console.error('RESEND_API_KEY / RESEND_FROM not configured');
    return json({ success: false, error: 'Enquiry service is not configured. Please call us.' }, 503);
  }
  const teamInbox = env.TEAM_INBOX || 'hello@emergency24hourlocksmiths.co.uk';
  const bcc = (env.TEAM_BCC || '').split(',').map((s) => s.trim()).filter(Boolean);

  let fd: FormData;
  try { fd = await req.formData(); } catch { return json({ success: false, error: 'Invalid form submission' }, 400); }

  // Spam guards: honeypot + minimum time on form → silently accept and drop.
  if (str(fd, 'website')) return json({ success: true });
  const elapsed = Number(str(fd, '_elapsed', 12)) || 0;
  if (elapsed > 0 && elapsed < 2500) return json({ success: true });

  const ip = req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return json({ success: false, error: 'Too many enquiries – please call us instead.' }, 429);

  const e: Enquiry = {
    name: str(fd, 'name', 120),
    phone: str(fd, 'phone', 30),
    email: str(fd, 'email', 254),
    postcode: str(fd, 'postcode', 10).toUpperCase(),
    address: str(fd, 'address', 200),
    service: str(fd, 'service', 160),
    category: str(fd, 'category', 60),
    urgency: str(fd, 'urgency', 80),
    timeWindow: str(fd, 'time_window', 80),
    lockedOut: str(fd, 'locked_out', 40),
    vulnerable: str(fd, 'vulnerable', 40),
    property: str(fd, 'property', 80),
    role: str(fd, 'role', 80),
    door: str(fd, 'door', 80),
    lock: str(fd, 'lock', 120),
    keys: str(fd, 'keys', 80),
    doors: str(fd, 'doors', 20),
    sites: str(fd, 'sites', 20),
    insurance: str(fd, 'insurance', 120),
    crimeRef: str(fd, 'crime_ref', 60),
    contactMethod: str(fd, 'contact_method', 40),
    source: str(fd, 'source', 80),
    details: str(fd, 'details', 3000),
    pageUrl: str(fd, 'page_url', 300),
    pageH1: str(fd, 'page_h1', 200),
    pageService: str(fd, 'page_service', 120),
    pageLocation: str(fd, 'page_location', 120),
    leadChannel: str(fd, 'lead_channel', 120),
    landingPage: str(fd, 'lead_landing_page', 300),
    leadParams: str(fd, 'lead_params', 400),
    formId: str(fd, 'form_id', 40),
    submittedAt: new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', dateStyle: 'medium', timeStyle: 'short' }).format(new Date()),
    photoNames: [],
  };

  const errors: string[] = [];
  if (!e.name) errors.push('name');
  if (!validPhone(e.phone)) errors.push('phone');
  if (!UK_POSTCODE.test(e.postcode)) errors.push('postcode');
  if (!e.service) errors.push('service');
  if (e.email && !EMAIL.test(e.email)) errors.push('email');
  if (str(fd, 'consent') !== 'true') errors.push('consent');
  if ((e.details.match(/https?:\/\//gi) || []).length > 2) errors.push('details');
  if (errors.length) return json({ success: false, error: 'Please check the highlighted fields.', fields: errors }, 400);

  // Photos → Resend attachments
  const attachments: { filename: string; content: string }[] = [];
  let total = 0;
  for (const f of fd.getAll('photos').slice(0, MAX_PHOTOS)) {
    if (typeof f === 'string' || !f || f.size === 0) continue;
    if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(f.type) || f.size > MAX_PHOTO_BYTES) continue;
    total += f.size;
    if (total > MAX_TOTAL_PHOTO_BYTES) break;
    const ext = f.type.split('/')[1].replace('jpeg', 'jpg');
    const filename = `photo-${attachments.length + 1}.${ext}`;
    attachments.push({ filename, content: toBase64(await f.arrayBuffer()) });
    e.photoNames.push(filename);
  }

  const { team, customer, alert } = buildEmails(e, { brand: BRAND, phone: '020 8798 2063' });
  const id = crypto.randomUUID();
  const urgentTag = /emergency|now/i.test(e.urgency) || e.category === 'emergency-locksmith' ? '🚨 URGENT – ' : '';

  const teamRes = await sendEmail(apiKey, {
    from: `${BRAND} Enquiries <${from}>`,
    to: [teamInbox],
    ...(bcc.length ? { bcc } : {}),
    subject: `${urgentTag}New enquiry: ${e.service} – ${e.postcode} – ${e.name}`,
    html: team.html,
    text: team.text,
    ...(e.email ? { reply_to: e.email } : {}),
    ...(attachments.length ? { attachments } : {}),
  }, `${id}-team`, fetchImpl);
  if (!teamRes.ok) {
    console.error('Team email failed', teamRes.error);
    return json({ success: false, error: 'Sorry, we could not send your enquiry. Please call or WhatsApp us.' }, 502);
  }

  let confirmationSent = false;
  if (e.email) {
    const c = await sendEmail(apiKey, {
      from: `${BRAND} <${from}>`, to: [e.email], subject: customer.subject, html: customer.html, text: customer.text, reply_to: teamInbox,
    }, `${id}-customer`, fetchImpl);
    confirmationSent = c.ok;
    if (!c.ok) {
      console.error('Confirmation failed', c.error);
      const a = await sendEmail(apiKey, {
        from: `${BRAND} Enquiries <${from}>`, to: [teamInbox], ...(bcc.length ? { bcc } : {}),
        subject: alert.subject, html: alert.html, text: alert.text, reply_to: e.email,
      }, `${id}-alert`, fetchImpl);
      if (!a.ok) console.error('Alert also failed', a.error);
    }
  }
  return json({ success: true, confirmationSent });
}

export default async (req: Request) => handle(req, process.env as Record<string, string | undefined>);

export const config = { path: '/api/quote' };
