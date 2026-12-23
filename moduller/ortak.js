/* ÇizgiKod — modül kaydı ve görev denetiminde kullanılan küçük ölçüm araçları. */
(function (kok) {
  'use strict';
  var CK = kok.CK = kok.CK || {};
  CK.moduls = CK.moduls || [];
  CK.modulEkle = function (m) { CK.moduls.push(m); CK.moduls.sort(function (a, b) { return a.no - b.no; }); };
  var O = CK.olc = {
    uz: function (o) { var a = o.p[0], b = o.p[o.p.length - 1]; return Math.hypot(b[0] - a[0], b[1] - a[1]); },
    duz: function (y) { return y.yollar.filter(function (o) { return o.p.length === 2 && O.uz(o) > 0.5; }); },
    daire: function (y) { return y.yollar.filter(function (o) { return o.p.length > 4; }); },
    yakin: function (a, b, t) { return Math.abs(a - b) <= (t === undefined ? 1 : t); },
    kapali: function (d) { if (!d.length) return false; var a = d[0].p[0], b = d[d.length - 1].p[1]; return Math.hypot(a[0] - b[0], a[1] - b[1]) < 2; },
    yon: function (o) { return Math.atan2(o.p[1][1] - o.p[0][1], o.p[1][0] - o.p[0][0]) * 180 / Math.PI; },
    donus: function (d) { return d.slice(1).map(function (o, i) { var f = O.yon(o) - O.yon(d[i]); while (f > 180) f -= 360; while (f <= -180) f += 360; return f; }); },
    nokta: function (y) { return y.ops.filter(function (o) { return o.t === 'nokta'; }); },
    dolgu: function (y) { return y.ops.filter(function (o) { return o.t === 'dolgu'; }); },
    farkli: function (l) { return l.filter(function (x, i) { return l.indexOf(x) === i; }).length; },
    kucuk: function (s) { return s.toLocaleLowerCase('tr'); }
  };
  /* görev denetimi: kod + sessiz koşucu */
  CK.denetle = function (g, kod) {
    var d = {
      kod: kod, sade: kod.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#[^\n]*/g, function (h, m) { return m || ''; }),
      calistir: function (s, k) { return CK.sessiz(k === undefined ? kod : k, Object.assign({ dosyalar: g.dosyalar || {} }, s || {})); }, var: function (r) { return r.test(d.sade); }, say: function (r) { return (d.sade.match(r) || []).length; }, olc: O
    };
    d.satir = d.sade.split('\n').filter(function (s) { return s.trim(); }).length;
    var y = d.calistir(g.deneme);
    if (y.hata) return { hata: y.hata, girdiEksik: y.hata.tur === 'EOFError', liste: [[false, '', y.hata.tur === 'EOFError' ? 'Programın beklenenden fazla soru sordu ya da durması gereken yerde durmadı.' : 'Program çalışırken durdu: ' + y.hata.tr]], tamam: false };
    var l; try { l = g.kontrol(d, y); } catch (e) { if (kok.console) console.error(e); l = [[false, '', 'Kodunu denetlerken bir şey ters gitti. Kodu çalıştırıp çıktısına bak.']]; }
    return { liste: l, tamam: l.every(function (x) { return x[0]; }), ipucu: y.ipucu };
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
