// Souřadnice adres STK z RÚIAN (ČÚZK, vyhledávací služba nad daty RÚIAN). Pomalé tempo, navazuje na uložené.
// Uso: node scripts/geokodovat.mjs -> site/src/data/souradnice.json {slug: {lat, lon, adresa, presnost}}
import fs from 'fs';
const S = JSON.parse(fs.readFileSync('site/src/data/stanice.json', 'utf8'));
const F = 'site/src/data/souradnice.json';
const out = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {};
const B = 'https://ags.cuzk.gov.cz/arcgis/rest/services/RUIAN/Vyhledavaci_sluzba_nad_daty_RUIAN/MapServer/exts/GeocodeSOE/findAddressCandidates';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function q(s) {
  const u = B + '?' + new URLSearchParams({ SingleLine: s, outSR: '4326', f: 'json' });
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(u); if (r.ok) { const j = await r.json(); await sleep(400); return (j.candidates || [])[0] || null; } } catch {}
    await sleep(2000);
  }
  return null;
}
const psc = (x) => (x || '').replace(/\s/g, '');
for (const s of S) {
  if (out[s.slug]) continue;
  const ul = (s.ulice || '').trim(), m = (s.mesto || '').replace(/\s+\d+$/, '').trim();
  let c = null, pr = '';
  // la dirección debe caer en el mismo PSČ o al menos en la misma ciudad
  const ok = (x) => x && x.score >= 90 && (x.address.replace(/\s/g, '').includes(psc(s.psc)) || x.address.includes(m));
  for (const [t, p] of [[`${ul}, ${s.mesto}`, 'adresa'], [`${ul}, ${m}`, 'adresa'], [ul, 'adresa'], [`${s.mesto}`, 'obec'], [m, 'obec']]) {
    if (!t || t.startsWith(',')) continue;
    const x = await q(t); if (ok(x) || (p === 'obec' && x)) { c = x; pr = p; break; }
  }
  out[s.slug] = c ? { lat: +c.location.y.toFixed(5), lon: +c.location.x.toFixed(5), adresa: c.address, presnost: pr } : null;
  console.log(s.slug, pr || 'NIC', c ? c.address : '');
  fs.writeFileSync(F, JSON.stringify(out));
}
console.log('hotovo', Object.values(out).filter(Boolean).length, '/', S.length);
