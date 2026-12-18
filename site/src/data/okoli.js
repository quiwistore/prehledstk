// Vlastní data (prosinec 2026): vzdálenosti mezi stanicemi (souřadnice adres z RÚIAN, ČÚZK),
// nejbližší stanice pro druh vozidla, který tato stanice nekontroluje, a prořezání měst s jedinou stanicí.
import stanice from './stanice.json';
import K from './souradnice.json';
const R = 6371, rad = (x) => (x * Math.PI) / 180;
export const km = (a, b) => {
  const p = K[a.slug], q = K[b.slug]; if (!p || !q) return null;
  const h = Math.sin(rad(q.lat - p.lat) / 2) ** 2 + Math.cos(rad(p.lat)) * Math.cos(rad(q.lat)) * Math.sin(rad(q.lon - p.lon) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const kand = (s, f = () => true) => stanice.filter((x) => x.slug !== s.slug && f(x)).map((x) => ({ s: x, d: km(s, x) })).filter((x) => x.d != null).sort((a, b) => a.d - b.d);
export const nejblizsi = (s, n = 6) => kand(s).slice(0, n);
export const vRadiu = (s, r) => kand(s).filter((x) => x.d <= r).length;
export const DRUHY = { OA: 'osobní automobily', NA: 'nákladní automobily', TRA: 'traktory', ZS: 'zvláštní vozidla', ADR: 'vozidla ADR' };
// pro každý druh, který stanice nedělá: nejbližší stanice, která ho dělá
export const chybejici = (s) => Object.keys(DRUHY).filter((d) => !s.druhy.includes(d)).map((d) => ({ d, txt: DRUHY[d], x: kand(s, (y) => y.druhy.includes(d))[0] || null })).filter((v) => v.x);
export const fmtKm = (d) => (d < 1 ? 'méně než 1 km' : `${Math.round(d).toLocaleString('cs-CZ')} km`);
export const presnost = (s) => K[s.slug]?.presnost || null;
// města s vlastní stránkou: jen 2 a více stanic
const pocet = {}; for (const s of stanice) pocet[s.mestoSlug] = (pocet[s.mestoSlug] || 0) + 1;
export const mestoMaStranku = (slug) => (pocet[slug] || 0) >= 2;
export const mestoHref = (s) => (mestoMaStranku(s.mestoSlug) ? `/stk/${s.mestoSlug}/` : `/stanice/${s.slug}/`);
export const prorezana = () => [...new Set(stanice.map((s) => s.mestoSlug))].filter((m) => !mestoMaStranku(m)).map((m) => [`/stk/${m}/`, `/stanice/${stanice.find((s) => s.mestoSlug === m).slug}/`]);
export const REVIZE = '18. prosince 2026';
