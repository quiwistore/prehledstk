# Cambio único dic. 2026 (prehledstk): poda de ciudades con 1 STK, dato propio de cercanía, calculadora, fechas fijas.
import re
B = "site/"
def ed(p, pares):
    s = open(B + p).read()
    for a, b in pares:
        if a not in s: raise SystemExit(f"NO ENCONTRADO en {p}: {a[:70]}")
        s = s.replace(a, b, 1)
    open(B + p, "w").write(s)

ed("public/kalkulacka.js", [("' dny.</strong> S vozidlem bez platné STK se nesmí jezdit, kromě cesty na prohlídku podle pravidel v <a href=\"/jizda-bez-stk/\">článku o propadlé STK</a>.</p>'",
    "' dny.</strong> Co hrozí při jízdě bez platné STK, najdete v <a href=\"/jizda-bez-stk/\">článku o propadlé STK</a>.</p>'")])

# ciudades: solo 2+ stanice
ed("src/pages/stk/[mesto].astro", [
  ("return Object.values(mapa).map(m => ({ params: { mesto: m.slug }, props: { m } }));", "return Object.values(mapa).filter(m => m.list.length >= 2).map(m => ({ params: { mesto: m.slug }, props: { m } }));"),
  ("{ q: `Kolik stojí STK ve městě ${m.mesto}?`, a: `Ceny si každá stanice určuje sama — nejsou centrálně regulované. U osobního auta včetně měření emisí počítejte zpravidla s 1 300 až 2 700 Kč. Vyplatí se obvolat stanice a porovnat ceník.` },",
   "{ q: `Které stanice ve městě ${m.mesto} kontrolují motocykly a nákladní auta?`, a: (() => { const na = m.list.filter(s => s.druhy.includes('NA')).map(s => 'č. ' + s.cislo); return `Osobní auta kontroluje ${m.list.filter(s => s.druhy.includes('OA')).length} z ${m.list.length} stanic. Nákladní automobily: ${na.length ? na.join(', ') : 'žádná stanice ve městě'}. Druhy vozidel každé stanice podle seznamu Ministerstva dopravy najdete na její stránce.`; })() },"),
  ("  { q: `Jak dlouho prohlídka trvá?`, a: `Samotná technická prohlídka s měřením emisí zabere obvykle 30 až 60 minut. S čekáním počítejte celkově s hodinou až dvěma podle vytížení stanice.` }\n", ""),
  ("  { q: `Musím se na STK objednat předem?`, a: `Většina stanic funguje i bez objednání, ale termín po telefonu vám ušetří čekání — zejména na konci měsíce, kdy jezdí nejvíce řidičů s končící platností.` },",
   "  { q: `Kdy mi končí STK?`, a: `Osobní auto jede poprvé po 4 letech od registrace a pak každé 2 roky ode dne poslední prohlídky. Datum si spočítáte v naší kalkulačce na stránce Kdy mi končí STK.` },"),
  ('<a class="tarjeta" href="/cena-stk/" style="display:block"><h3><i class="fa-solid fa-money-bill"></i>Kolik stojí STK</h3><p class="meta">Orientační ceny 2026 a z čeho se skládají.</p></a>',
   '<a class="tarjeta" href="/kdy-mi-konci-stk/" style="display:block"><h3><i class="fa-solid fa-calendar-check"></i>Kdy mi končí STK</h3><p class="meta">Kalkulačka podle § 40 zákona 56/2001 Sb.</p></a>'),
])
ed("src/pages/okres/[okres].astro", [("<h2><a href={`/stk/${mm.slug}/`}>{mm.mesto}</a></h2>", "<h2>{mm.n >= 2 ? <a href={`/stk/${mm.slug}/`}>{mm.mesto}</a> : mm.mesto}</h2>")])
# sitemap: solo ciudades publicadas, herramienta, fecha fija
ed("src/pages/sitemap.xml.js", [
  ("  for (const m of set.mesto) rutas.push(`/stk/${m}/`);", "  const n = {}; for (const s of stanice) n[s.mestoSlug] = (n[s.mestoSlug] || 0) + 1;\n  for (const m of set.mesto) if (n[m] >= 2) rutas.push(`/stk/${m}/`);\n  rutas.push('/kdy-mi-konci-stk/');"),
  ("const hoy = new Date().toISOString().split('T')[0];", "const hoy = '2026-12-18';"),
])
print("ok")
