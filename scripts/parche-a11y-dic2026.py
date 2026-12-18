p = "site/src/layouts/Base.astro"; s = open(p).read()
for a, b in [
  ("--acento:#d94f5c;", "--acento:#b8323f;"),
  (".btn{display:inline-block;background:var(--acento);color:#3d2c08;", ".btn{display:inline-block;background:var(--acento);color:#fff;"),
  (".migas{font-size:.83rem;color:#7a8a83;", ".migas{font-size:.83rem;color:#4f5d57;"),
  (".fuente{font-size:.82rem;color:#7a8a83;", ".fuente{font-size:.82rem;color:#4f5d57;"),
  (".fuente a{color:#7a8a83;", ".fuente a{color:#3f4c47;"),
  ("footer.pie a{color:#cbd9e8}", "footer.pie a{color:#cbd9e8;display:inline-block;padding:5px 0}main p a,main li a,main td a{text-decoration:underline;text-underline-offset:2px}"),
  ('<label for="menu-toggle" class="hamburguesa" aria-label="Abrir menú"><i class="fa-solid fa-bars"></i></label>', '<label for="menu-toggle" class="hamburguesa"><i class="fa-solid fa-bars" aria-hidden="true"></i><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Menu</span></label>'),
  ("family=IBM+Plex+Serif:wght@500;600;700&display=swap", "family=IBM+Plex+Serif:wght@500;600;700&display=optional"),
]:
    if a not in s: raise SystemExit("falta: " + a[:50])
    s = s.replace(a, b, 1)
open(p, "w").write(s); print("ok")
