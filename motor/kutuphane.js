/* ÇizgiKod — hazır modüller: random, math, time, colorsys */
(function (kok) {
  'use strict';
  var CK = kok.CK, Y = CK.Yerlesik, hata = CK.hata, h = CK.yardim, O = h.O, Demet = CK.Demet;
  function modul(ad, d) { var g = Object.create(null); g.__name__ = ad; for (var k in d) g[k] = typeof d[k] === 'function' ? new Y(k, d[k]) : d[k]; return new CK.Modul(ad, g); }
  CK.modulYap = modul;

  CK.moduller.random = function (R) {
    function r() { return R.rast(); }
    function tamAra(a, b, ad) {
      a = R.tam(a, ad + ' için'); b = R.tam(b, ad + ' için');
      if (a > b) throw hata('ValueError', 'empty range in randrange(' + a + ', ' + (b + 1) + ')', 'Önce küçük, sonra büyük sayı yazılır: ' + ad + '(' + b + ', ' + a + ')');
      return a + Math.floor(r() * (b - a + 1));
    }
    function karistir(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
    return modul('random', {
      random: function () { return O(r()); },
      randint: function (a, kw) { if (a.length !== 2) throw hata('TypeError', 'Random.randint() missing required positional argument', 'randint iki sayı ister: en küçük ve en büyük. Örnek: random.randint(1, 6)'); return tamAra(a[0], a[1], 'randint'); },
      randrange: function (a) {
        if (a.length === 1) { if (R.tam(a[0], 'randrange için') <= 0) throw hata('ValueError', 'empty range for randrange()', 'randrange(' + a[0] + ') içinde seçilecek sayı yok.'); return Math.floor(r() * a[0]); }
        var b = R.tam(a[0], 'randrange için'), s = R.tam(a[1], 'randrange için'), d = a.length > 2 ? R.tam(a[2]) : 1, n = Math.ceil((s - b) / d);
        if (n <= 0) throw hata('ValueError', 'empty range in randrange(' + b + ', ' + s + ')', 'Bu aralıkta hiç sayı yok; önce küçük, sonra büyük olmalı.'); return b + d * Math.floor(r() * n);
      },
      choice: function (a) { var d = R.dizi(a[0]); if (!d.length) throw hata('IndexError', 'Cannot choose from an empty sequence', 'Boş bir listeden seçim yapılamaz.'); if (typeof a[0] === 'string') d = Array.from(a[0]); return d[Math.floor(r() * d.length)]; },
      choices: function (a, kw) {
        var d = R.dizi(a[0]), k = kw && kw.k || 1, w = a[1] || kw && kw.weights, s = [];
        if (w) { w = R.dizi(w).map(function (x) { return R.say(x); }); var t = w.reduce(function (p, q) { return p + q; }, 0); for (var i = 0; i < k; i++) { var z = r() * t, j = 0; while (j < w.length - 1 && (z -= w[j]) >= 0) j++; s.push(d[j]); } }
        else for (var q = 0; q < k; q++) s.push(d[Math.floor(r() * d.length)]); return s;
      },
      shuffle: function (a) { if (!Array.isArray(a[0])) throw hata('TypeError', "'" + CK.tipAdi(a[0]) + "' object does not support item assignment", 'shuffle yalnızca listeleri karıştırır; listenin kendisini değiştirir.'); karistir(a[0]); return null; },
      sample: function (a, kw) { var d = R.dizi(a[0]).slice(), k = R.tam(a.length > 1 ? a[1] : kw.k); if (k > d.length) throw hata('ValueError', 'Sample larger than population or is negative', d.length + ' elemanın içinden ' + k + ' farklı eleman çekilemez.'); return karistir(d).slice(0, k); },
      uniform: function (a) { var x = R.say(a[0]), y = R.say(a[1]); return O(x + (y - x) * r()); },
      seed: function (a) { var t = a.length && a[0] !== null ? a[0] : Date.now(), n = 0; if (typeof t === 'number') n = t; else { var m = R.metin(t); for (var i = 0; i < m.length; i++) n = (n * 31 + m.charCodeAt(i)) | 0; } R.rast = CK.tohumlu(n); return null; }
    });
  };
  CK.tohumlu = function (a) { a = (a * 2654435761) | 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

  CK.moduller.math = function (R) {
    var d = { pi: O(Math.PI), e: O(Math.E), tau: O(2 * Math.PI), inf: O(Infinity) };
    ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'exp', 'cbrt'].forEach(function (k) { d[k] = function (a) { return O(Math[k](R.say(a[0], k))); }; });
    d.sqrt = function (a) { var x = R.say(a[0], 'sqrt'); if (x < 0) throw hata('ValueError', 'expected a nonnegative input, got ' + R.metin(O(x)), 'Eksi sayıların karekökü alınamaz.'); return O(Math.sqrt(x)); };
    d.floor = function (a) { return Math.floor(R.say(a[0])) + 0; }; d.ceil = function (a) { return Math.ceil(R.say(a[0])) + 0; }; d.trunc = function (a) { return Math.trunc(R.say(a[0])) + 0; };
    d.fabs = function (a) { return O(Math.abs(R.say(a[0]))); }; d.pow = function (a) { return O(Math.pow(R.say(a[0]), R.say(a[1]))); }; d.atan2 = function (a) { return O(Math.atan2(R.say(a[0]), R.say(a[1]))); };
    d.hypot = function (a) { return O(Math.hypot.apply(null, a.map(function (x) { return R.say(x); }))); }; d.radians = function (a) { return O(R.say(a[0]) * Math.PI / 180); }; d.degrees = function (a) { return O(R.say(a[0]) * 180 / Math.PI); };
    d.dist = function (a) { var p = R.dizi(a[0]), q = R.dizi(a[1]); return O(Math.hypot.apply(null, p.map(function (x, i) { return R.say(x) - R.say(q[i]); }))); };
    d.log = function (a) { var x = R.say(a[0]); if (x <= 0) throw hata('ValueError', 'expected a positive input', 'Logaritma yalnızca artı sayılar için var.'); return O(a.length > 1 ? Math.log(x) / Math.log(R.say(a[1])) : Math.log(x)); }; d.log10 = function (a) { return O(Math.log10(R.say(a[0]))); }; d.log2 = function (a) { return O(Math.log2(R.say(a[0]))); };
    d.gcd = function (a) { var x = Math.abs(R.tam(a[0])), y = Math.abs(R.tam(a[1])); while (y) { var t = x % y; x = y; y = t; } return x; };
    d.factorial = function (a) { var n = R.tam(a[0]), s = 1; if (n < 0) throw hata('ValueError', 'factorial() not defined for negative values', 'Eksi sayının faktöriyeli olmaz.'); for (var i = 2; i <= n; i++) s = R.carp(s, i); return s; };
    return modul('math', d);
  };

  CK.moduller.time = function (R) {
    var m = modul('time', { time: function () { return O(1.8e9 + R.simdi() / 1000); }, perf_counter: function () { return O(R.simdi() / 1000); }, monotonic: function () { return O(R.simdi() / 1000); } });
    m.d.sleep = new Y('sleep', null, { hizli: false, gen: function* (a) { var s = R.say(a[0], 'sleep'); if (s < 0) throw hata('ValueError', 'sleep length must be non-negative', 'Eksi süre beklenemez.'); yield { t: 'bekle', ms: s * 1000 }; return null; } });
    return m;
  };
  CK.Ortam.prototype.simdi = function () { return this.konak.simdi ? this.konak.simdi() : 0; };

  CK.moduller.colorsys = function (R) {
    return modul('colorsys', {
      hsv_to_rgb: function (a) { var x = R.say(a[0]), s = R.say(a[1]), v = R.say(a[2]), i = Math.floor(x * 6), f = x * 6 - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f)), r = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][((i % 6) + 6) % 6]; return new Demet(r.map(O)); }
    });
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
