// Generates og-image.png, logo.png and apple-touch-icon.png from inline HTML (run once; outputs committed).
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
const { chromium } = pw;
const mark = `<svg viewBox="0 0 40 40" width="100%" height="100%"><rect width="40" height="40" rx="4" fill="#14161c"/><circle cx="20" cy="16" r="7" fill="none" stroke="#f5c623" stroke-width="3.2"/><rect x="17.4" y="21" width="5.2" height="12" rx="1.4" fill="#f5c623"/><rect x="22" y="27" width="4" height="2.6" rx=".8" fill="#f5c623"/></svg>`;
const b = await chromium.launch();
const p = await b.newPage();
async function shot(html, w, h, out) {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<html><body style="margin:0">${html}</body></html>`, { waitUntil: 'networkidle' });
  await p.screenshot({ path: out, omitBackground: false });
}
await shot(`<div style="width:1200px;height:630px;background:#14161c;color:#fff;font-family:system-ui,Arial,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box">
<div style="width:110px;height:110px;margin-bottom:30px">${mark}</div>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap" rel="stylesheet"><div style="font-family:\'Archivo Black\',Arial Black,sans-serif;font-size:64px;line-height:1.05">EMERGENCY 24 HOUR <span style="color:#f5c623">LOCKSMITHS</span></div>
<div style="font-size:34px;color:#c9d5e4;margin-top:18px">London · Surrey · Sussex · Kent</div>
<div style="font-size:46px;font-weight:800;color:#f5c623;margin-top:34px">020 8798 2063</div></div>`, 1200, 630, 'public/og-image.png');
await shot(`<div style="width:512px;height:512px">${mark}</div>`, 512, 512, 'public/logo.png');
await shot(`<div style="width:180px;height:180px">${mark.replace('rx="4"','rx="0"')}</div>`, 180, 180, 'public/apple-touch-icon.png');
await b.close();
