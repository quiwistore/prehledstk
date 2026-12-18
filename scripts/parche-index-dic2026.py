p = "site/src/pages/index.astro"; s = open(p).read()
for a, b in [
  ('<a class="btn sec" href="/cena-stk/"><i class="fa-solid fa-money-bill"></i> Ceny 2026</a>', '<a class="btn sec" href="/kdy-mi-konci-stk/"><i class="fa-solid fa-calculator"></i> Kdy mi končí STK</a>'),
  ('<h3><i class="fa-solid fa-money-bill"></i>Cena: 1 300–2 700 Kč</h3><p class="meta">Orientační ceny s emisemi a proč se stanice liší.</p>', '<h3><i class="fa-solid fa-money-bill"></i>Kolik stojí STK</h3><p class="meta">Z čeho se cena skládá a proč se stanice liší.</p>'),
  ('Plus ověření platnosti STK zdarma, ceny 2026 a lhůty.', 'Plus kalkulačka, kdy vám končí STK, a nejbližší stanice s vzdáleností.'),
]:
    if a not in s: raise SystemExit("falta: " + a[:60])
    s = s.replace(a, b, 1)
open(p, "w").write(s)
p = "site/src/layouts/Base.astro"; s = open(p).read()
a = '<a href="/lhuty-stk/">Lhůty</a>'
if a not in s: raise SystemExit("falta menu")
s = s.replace(a, '<a href="/kdy-mi-konci-stk/">Kdy mi končí STK</a>', 1)
open(p, "w").write(s)
print("ok")
