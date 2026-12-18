// Postbuild: dist/_redirects (města s jedinou stanicí -> stránka stanice), kontrola odkazů na prořezané URL a souřadnic.
import fs from 'fs';
import path from 'path';
const S = JSON.parse(fs.readFileSync('site/src/data/stanice.json', 'utf8'));
const K = JSON.parse(fs.readFileSync('site/src/data/souradnice.json', 'utf8'));
const n = {}; for (const s of S) n[s.mestoSlug] = (n[s.mestoSlug] || 0) + 1;
const R = Object.keys(n).filter((m) => n[m] < 2).map((m) => [`/stk/${m}/`, `/stanice/${S.find((s) => s.mestoSlug === m).slug}/`]);
fs.writeFileSync('dist/_redirects', R.flatMap(([a, b]) => [`${a} ${b} 301`, `${a.slice(0, -1)} ${b} 301`]).join('\n') + '\n');
fs.mkdirSync('research', { recursive: true });
fs.writeFileSync('research/poda-dic2026.txt', R.map(([a, b]) => `${a} -> ${b}`).join('\n') + '\n');
let mal = 0;
const set = new Set(R.map(([a]) => a));
for (const f of fs.readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const h = fs.readFileSync(path.join('dist', f), 'utf8');
  for (const m of h.matchAll(/href="(\/stk\/[^"#]+\/)"/g)) if (set.has(m[1])) { mal++; if (mal < 8) console.log('LINK', f, m[1]); }
}
for (const [a] of R) if (fs.existsSync(path.join('dist', a, 'index.html'))) { mal++; console.log('EXISTE', a); }
const fuera = S.filter((s) => { const p = K[s.slug]; return !p || p.lat < 48.5 || p.lat > 51.1 || p.lon < 12 || p.lon > 18.9; });
console.log(`_redirects: ${R.length} měst. Odkazy/stránky navíc: ${mal}. Bez souřadnic nebo mimo ČR: ${fuera.map((s) => s.slug).join(', ') || 0}`);
if (mal || fuera.length) process.exit(1);
