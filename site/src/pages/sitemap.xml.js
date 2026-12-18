import stanice from '../data/stanice.json';
import { radce } from '../data/radce.js';
const BASE = 'https://prehledstk.com';
export function GET() {
  const rutas = ['/', '/stanice/', '/radce/', '/o-webu/', '/kontakt/', '/ochrana-soukromi/', '/podminky-uzivani/', '/cookies/'];
  for (const g of radce) rutas.push(`/${g.slug}/`);
  const set = { mesto: new Set(), okres: new Set(), kraj: new Set() };
  for (const s of stanice) {
    rutas.push(`/stanice/${s.slug}/`);
    set.mesto.add(s.mestoSlug); set.okres.add(s.okresSlug); set.kraj.add(s.krajSlug);
  }
  const n = {}; for (const s of stanice) n[s.mestoSlug] = (n[s.mestoSlug] || 0) + 1;
  for (const m of set.mesto) if (n[m] >= 2) rutas.push(`/stk/${m}/`);
  rutas.push('/kdy-mi-konci-stk/');
  for (const o of set.okres) rutas.push(`/okres/${o}/`);
  for (const k of set.kraj) rutas.push(`/kraj/${k}/`);
  const unicas = [...new Set(rutas)];
  const hoy = '2026-12-18';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    unicas.map(r => `<url><loc>${BASE}${r}</loc><lastmod>${hoy}</lastmod></url>`).join('\n') + `\n</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
