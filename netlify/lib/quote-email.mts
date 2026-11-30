/** Email templates for quote enquiries (team notification, customer confirmation, failure alert). */
export interface Enquiry {
  name: string; phone: string; email: string; postcode: string; address: string;
  service: string; category: string; urgency: string; timeWindow: string; lockedOut: string; vulnerable: string;
  property: string; role: string; door: string; lock: string; keys: string; doors: string; sites: string;
  insurance: string; crimeRef: string; contactMethod: string; source: string; details: string;
  pageUrl: string; pageH1: string; pageService: string; pageLocation: string;
  leadChannel: string; landingPage: string; leadParams: string; formId: string; submittedAt: string; photoNames: string[];
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const telLink = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;
const waLink = (p: string) => {
  let d = p.replace(/\D/g, '');
  if (d.startsWith('0')) d = '44' + d.slice(1);
  return `https://wa.me/${d}`;
};

function rows(pairs: [string, string][]) {
  return pairs.filter(([, v]) => v);
}

export function buildEmails(e: Enquiry, biz: { brand: string; phone: string }) {
  const job = rows([
    ['Service needed', e.service],
    ['Urgency', e.urgency],
    ['Preferred time', e.timeWindow],
    ['Locked out right now?', e.lockedOut],
    ['Anyone vulnerable / at risk inside?', e.vulnerable],
    ['Key situation', e.keys],
    ['Property type', e.property],
    ['Customer is', e.role],
    ['Door type', e.door],
    ['Lock type', e.lock],
    ['Number of doors', e.doors],
    ['Number of properties / sites', e.sites],
    ['Insurance lock requirement', e.insurance],
    ['Police crime reference', e.crimeRef],
    ['Photos attached', e.photoNames.length ? `${e.photoNames.length} (${e.photoNames.join(', ')})` : ''],
  ]);
  const contact = rows([
    ['Name', e.name], ['Phone', e.phone], ['Email', e.email], ['Postcode', e.postcode], ['Address', e.address],
    ['Preferred contact', e.contactMethod],
  ]);
  const context = rows([
    ['Submitted', `${e.submittedAt} (UK time)`],
    ['Form page', e.pageUrl], ['Page heading', e.pageH1], ['Page service', e.pageService],
    ['Page target area (not the customer address)', e.pageLocation],
    ['How they found us (customer said)', e.source],
    ['Lead source (estimated from referrer/UTM)', e.leadChannel], ['First page visited', e.landingPage], ['Campaign parameters', e.leadParams],
    ['Form', e.formId],
  ]);

  const table = (title: string, data: [string, string][]) => data.length ? `
    <h3 style="margin:22px 0 8px;font:700 15px Arial,sans-serif;color:#14161c">${esc(title)}</h3>
    <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font:14px Arial,sans-serif">
      ${data.map(([k, v]) => `<tr><td style="padding:7px 10px;border:1px solid #e3e5ea;background:#f6f7f9;width:38%;color:#555">${esc(k)}</td><td style="padding:7px 10px;border:1px solid #e3e5ea;color:#111">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}
    </table>` : '';
  const textBlock = (title: string, data: [string, string][]) => data.length ? `${title}\n${data.map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n` : '';

  const urgent = /emergency|now/i.test(e.urgency) || e.lockedOut.startsWith('Yes');
  const vulnerableAlert = e.vulnerable.startsWith('Yes');
  const teamHtml = `<!doctype html><html><body style="margin:0;padding:20px;background:#f2f3f5">
  <div style="max-width:640px;margin:0 auto;background:#fff;border-radius:6px;overflow:hidden;border:1px solid #e3e5ea">
    <div style="background:#14161c;color:#fff;padding:18px 22px;font:700 18px Arial,sans-serif">EMERGENCY 24 HOUR <span style="color:#f5c623">LOCKSMITHS</span> – new enquiry</div>
    <div style="padding:6px 22px 24px">
      ${urgent ? `<p style="margin:16px 0 0;padding:10px 12px;background:#fdecea;color:#8c1d18;font:700 14px Arial,sans-serif;border-radius:4px">URGENT – customer has asked for help now.</p>` : ''}
      ${vulnerableAlert ? `<p style="margin:10px 0 0;padding:10px 12px;background:#fff4d6;color:#7a5200;font:700 14px Arial,sans-serif;border-radius:4px">Customer indicated someone vulnerable or at risk may be inside. They were shown advice to call 999 if there is a risk to life.</p>` : ''}
      <p style="margin:16px 0 0">
        <a href="${telLink(e.phone)}" style="display:inline-block;background:#f5c623;color:#14161c;padding:10px 16px;border-radius:4px;font:700 14px Arial,sans-serif;text-decoration:none">Call ${esc(e.name)} – ${esc(e.phone)}</a>
        <a href="${waLink(e.phone)}" style="display:inline-block;margin-left:6px;background:#138a49;color:#fff;padding:10px 16px;border-radius:4px;font:700 14px Arial,sans-serif;text-decoration:none">WhatsApp</a>
      </p>
      ${table('The job', job)}
      ${e.details ? `<h3 style="margin:22px 0 8px;font:700 15px Arial,sans-serif;color:#14161c">Customer’s description</h3><div style="padding:12px;border:1px solid #e3e5ea;border-radius:4px;font:14px Arial,sans-serif;white-space:pre-wrap">${esc(e.details)}</div>` : ''}
      ${table('Contact details', contact)}
      ${table('Enquiry context', context)}
    </div>
  </div></body></html>`;
  const teamText = [
    `NEW ENQUIRY – ${biz.brand}`, urgent ? 'URGENT – customer asked for help now.' : '', vulnerableAlert ? 'Customer indicated someone vulnerable/at risk may be inside.' : '', '',
    textBlock('THE JOB', job), e.details ? `DESCRIPTION\n${e.details}\n` : '', textBlock('CONTACT', contact), textBlock('CONTEXT', context),
  ].filter((l) => l !== undefined).join('\n');

  const first = esc(e.name.split(' ')[0] || 'there');
  const customerHtml = `<!doctype html><html><body style="margin:0;padding:20px;background:#f2f3f5">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:6px;overflow:hidden;border:1px solid #e3e5ea;font:15px/1.6 Arial,sans-serif;color:#222">
    <div style="background:#14161c;color:#fff;padding:18px 22px;font:700 18px Arial,sans-serif">EMERGENCY 24 HOUR <span style="color:#f5c623">LOCKSMITHS</span></div>
    <div style="padding:20px 22px">
      <p>Hi ${first},</p>
      <p>Thank you – we’ve received your enquiry about <strong>${esc(e.service)}</strong> in <strong>${esc(e.postcode)}</strong>. A member of the team will contact you${e.contactMethod ? ` by ${esc(e.contactMethod.toLowerCase())}` : ''} as soon as possible.</p>
      <p><strong>If you’re locked out or it’s urgent, please call us now on <a href="${telLink(biz.phone)}" style="color:#14161c">${biz.phone}</a></strong> – it’s the quickest way to reach us, 24 hours a day. You can also message us on WhatsApp on the same number.</p>
      <p>Before any work starts, please ask for the full price, including call-out, labour and any parts.</p>
      <p style="color:#666;font-size:13px">You’re receiving this because you submitted an enquiry on emergency24hourlocksmiths.co.uk. If this wasn’t you, please ignore this email.</p>
    </div>
  </div></body></html>`;
  const customerText = `Hi ${e.name.split(' ')[0] || 'there'},\n\nThank you – we've received your enquiry about ${e.service} in ${e.postcode}. We'll contact you as soon as possible.\n\nIf you're locked out or it's urgent, please call ${biz.phone} (24 hours) or WhatsApp the same number.\n\nPlease ask for the full price before any work starts.\n\n${biz.brand}`;

  const alertText = `The confirmation email to ${e.name} <${e.email}> failed to send. Please contact them directly on ${e.phone}.`;
  return {
    team: { html: teamHtml, text: teamText },
    customer: { subject: `We’ve received your enquiry – ${biz.brand}`, html: customerHtml, text: customerText },
    alert: { subject: `Confirmation email failed – ${e.name} – ${e.postcode}`, html: `<p>${esc(alertText)}</p>`, text: alertText },
  };
}
