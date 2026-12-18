// Kalkulačka další STK (§ 40 zákona č. 56/2001 Sb.). Vše běží v prohlížeči.
(function () {
  var L = { oa: [48, 24], taxi: [12, 12], moto: [72, 48], motoTaxi: [12, 12] };
  var $ = function (i) { return document.getElementById(i); };
  function addM(d, m) { var x = new Date(d.getFullYear(), d.getMonth() + m, 1), last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), last)); return x; }
  function f(d) { return d.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function p(v) { if (!v) return null; var a = v.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function run() {
    var t = $('k-druh').value, reg = p($('k-reg').value), last = p($('k-last').value), kr = $('k-kraj').value, o = $('k-out');
    var dnes = new Date(); dnes.setHours(0, 0, 0, 0);
    if (!reg && !last) { o.hidden = false; o.innerHTML = '<p>Zadejte datum první registrace nebo datum poslední STK.</p>'; return; }
    if ((reg && reg > dnes) || (last && last > dnes)) { o.hidden = false; o.innerHTML = '<p>Datum nemůže být v budoucnosti.</p>'; return; }
    var dalsi = last ? addM(last, L[t][1]) : addM(reg, L[t][0]);
    var dny = Math.round((dalsi - dnes) / 864e5);
    var h = '<h2>Výsledek</h2><p>' + (last ? 'Další pravidelná prohlídka' : 'První pravidelná prohlídka') + ' nejpozději do</p><p class="big">' + f(dalsi) + '</p>';
    h += dny >= 0 ? '<p>Zbývá ' + dny + ' dní. Lhůta další prohlídky pak poběží ode dne, kdy ji absolvujete, takže je výhodné jet až těsně před koncem platnosti.</p>'
      : '<p><strong>Platnost skončila před ' + (-dny) + ' dny.</strong> Co hrozí při jízdě bez platné STK, najdete v <a href="/jizda-bez-stk/">článku o propadlé STK</a>.</p>';
    h += '<p><a href="' + (kr ? '/kraj/' + kr + '/' : '/stanice/') + '">Stanice ' + (kr ? 'v kraji' : 'STK') + '</a> · <a href="/co-vzit-na-stk/">Co vzít s sebou</a> · <a href="/opakovana-prohlidka/">Když vozidlo neprojde</a></p>';
    o.innerHTML = h; o.hidden = false;
  }
  $('k-go').addEventListener('click', run);
  $('k').addEventListener('submit', function (e) { e.preventDefault(); run(); });
})();
