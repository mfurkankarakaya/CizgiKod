/* ÇizgiKod — Python çalışma ortamı: değerler, işlemler, yerleşik komutlar, Türkçe hata açıklamaları. */
(function (kok) {
  'use strict';
  var CK = kok.CK = kok.CK || {};

  /* ---------- değer türleri ---------- */
  function Ondalik(v) { this.v = v; }
  function Demet(a) { this.a = a; }
  function Sozluk() { this.m = new Map(); }
  function Kume() { this.m = new Map(); }
  function Aralik(b, s, a) { this.b = b; this.s = s; this.a = a; this.n = Math.max(0, Math.ceil((s - b) / a)); }
  function Dilim(a, b, c) { this.a = a; this.b = b; this.c = c; }
  function Yerlesik(ad, fn, sec) { this.ad = ad; this.fn = fn; this.hizli = true; if (sec) for (var k in sec) this[k] = sec[k]; }
  function Fonk(ad, par, vars, yildiz, cift, l, gen, dosya, np) { this.np = np; this.ad = ad; this.par = par; this.vars = vars; this.yildiz = yildiz; this.cift = cift; this.l = l; this.gen = gen; this.dosya = dosya; }
  function Bagli(ben, f) { this.ben = ben; this.f = f; }
  function Sinif(ad, ust, d) { this.ad = ad; this.ust = ust; this.d = d; }
  function Nesne(cls) { this.cls = cls; this.d = Object.create(null); }
  function Modul(ad, d) { this.ad = ad; this.d = d; }
  function Yineleyici(it) { this.it = it; }
  function PyHata(nesne, en, tr) { this.nesne = nesne; this.tur = nesne.cls.ad; this.en = en; this.tr = tr || ''; this.satir = CK.etkin ? CK.etkin.l : 0; this.dosya = CK.etkin ? CK.etkin.dosya : ''; }
  function Durdu() { this.durdu = true; }
  CK.Ondalik = Ondalik; CK.Demet = Demet; CK.Sozluk = Sozluk; CK.Kume = Kume; CK.Yerlesik = Yerlesik; CK.Fonk = Fonk; CK.Bagli = Bagli;
  CK.Sinif = Sinif; CK.Nesne = Nesne; CK.Modul = Modul; CK.PyHata = PyHata; CK.Durdu = Durdu; CK.Aralik = Aralik; CK.Yineleyici = Yineleyici;
  CK.moduller = CK.moduller || {};

  /* ---------- istisna sınıfları ---------- */
  var IST = {}, agac = {
    BaseException: null, SystemExit: 'BaseException', KeyboardInterrupt: 'BaseException', Exception: 'BaseException', ArithmeticError: 'Exception', ZeroDivisionError: 'ArithmeticError', OverflowError: 'ArithmeticError',
    LookupError: 'Exception', IndexError: 'LookupError', KeyError: 'LookupError', NameError: 'Exception', UnboundLocalError: 'NameError', TypeError: 'Exception', ValueError: 'Exception', AttributeError: 'Exception',
    RuntimeError: 'Exception', RecursionError: 'RuntimeError', NotImplementedError: 'RuntimeError', ImportError: 'Exception', ModuleNotFoundError: 'ImportError', AssertionError: 'Exception', StopIteration: 'Exception',
    SyntaxError: 'Exception', IndentationError: 'SyntaxError', EOFError: 'Exception', OSError: 'Exception', FileNotFoundError: 'OSError', TurtleGraphicsError: 'Exception'
  };
  Object.keys(agac).forEach(function (k) { IST[k] = new Sinif(k, agac[k] ? [IST[agac[k]]] : [], Object.create(null)); IST[k].istisna = true; });
  CK.IST = IST;
  function hata(tur, en, tr) { var n = new Nesne(IST[tur]); n.d.args = new Demet([en]); return new PyHata(n, en, tr); }
  CK.hata = hata;

  function tipAdi(v) {
    if (v === null || v === undefined) return 'NoneType';
    switch (typeof v) { case 'number': case 'bigint': return 'int'; case 'string': return 'str'; case 'boolean': return 'bool'; }
    if (Array.isArray(v)) return 'list';
    if (v instanceof Ondalik) return 'float'; if (v instanceof Demet) return 'tuple'; if (v instanceof Sozluk) return 'dict'; if (v instanceof Kume) return 'set';
    if (v instanceof Aralik) return 'range'; if (v instanceof Nesne) return v.cls.ad; if (v instanceof Fonk) return 'function'; if (v instanceof Bagli) return 'method';
    if (v instanceof Yerlesik) return v.tip ? 'type' : 'builtin_function_or_method'; if (v instanceof Sinif) return 'type'; if (v instanceof Modul) return 'module'; if (v instanceof Yineleyici) return v.ad || 'generator';
    if (v instanceof Dilim) return 'slice';
    return v._tip || 'object';
  }
  CK.tipAdi = tipAdi;
  var TUR_TR = { int: 'tam sayı', float: 'ondalıklı sayı', str: 'metin', list: 'liste', tuple: 'demet', dict: 'sözlük', bool: 'doğru/yanlış', NoneType: 'boş değer (None)', set: 'küme', function: 'fonksiyon', range: 'sayı aralığı', module: 'modül', method: 'komut', builtin_function_or_method: 'komut', type: 'sınıf', Turtle: 'kaplumbağa', _Screen: 'ekran', Surface: 'yüzey' };
  function turTr(v) { var t = tipAdi(v); return TUR_TR[t] || t; }

  /* ---------- sayılar ---------- */
  function sayiMi(v) { var t = typeof v; return t === 'number' || t === 'bigint' || t === 'boolean' || v instanceof Ondalik; }
  function js(v) { return v instanceof Ondalik ? v.v : Number(v); }
  function norm(b) { return b >= -9007199254740991n && b <= 9007199254740991n ? Number(b) : b; }
  function O(v) { return new Ondalik(v); }
  function ondMi(a, b) { return a instanceof Ondalik || b instanceof Ondalik; }

  function ondYaz(x) {
    if (x === Infinity) return 'inf'; if (x === -Infinity) return '-inf'; if (x !== x) return 'nan';
    if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
    var a = Math.abs(x);
    if (a >= 1e16 || a < 1e-4) {
      var s = x.toExponential(), p = s.split('e'), n = p[1].slice(1); if (n.length < 2) n = '0' + n; return p[0] + 'e' + p[1][0] + n;
    }
    var t = String(x); return t.indexOf('.') < 0 ? t + '.0' : t;
  }
  function yuvarla(x, n) {
    if (!isFinite(x)) return x;
    if (n > 15) return x;
    if (n < 0) { var q = Math.pow(10, -n); return yuvarla(x / q, 0) * q; }
    if (Math.abs(x) >= 1e21) return x;
    /* tam ortada kalan sayılar Python'da çift olana yuvarlanır */
    var t = Math.abs(x).toFixed(Math.min(100, n + 40)), k = t.indexOf('.') + 1 + n;
    if (/^50*$/.test(t.slice(k))) { var p = Math.pow(10, n), f = Math.floor(Math.abs(x) * p); return (x < 0 ? -1 : 1) * (f % 2 === 0 ? f : f + 1) / p; }
    return Number(x.toFixed(n));
  }

  /* ---------- metinler ---------- */
  function harfler(s) { return /[\ud800-\udfff]/.test(s) ? Array.from(s) : null; }
  function metinUz(s) { var h = harfler(s); return h ? h.length : s.length; }
  function metinRepr(s) {
    var q = s.indexOf("'") >= 0 && s.indexOf('"') < 0 ? '"' : "'";
    return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/\r/g, '\\r').replace(q === "'" ? /'/g : /^$/, "\\'") + q;
  }

  /* ---------- sözlük anahtarı ---------- */
  var kimlikNo = 0, kimlikler = new WeakMap();
  function kimlik(o) { if (!kimlikler.has(o)) kimlikler.set(o, ++kimlikNo); return kimlikler.get(o); }
  function anahtar(v) {
    switch (typeof v) { case 'string': return 's' + v; case 'number': case 'bigint': return 'n' + v; case 'boolean': return 'n' + (v ? 1 : 0); }
    if (v === null) return 'z'; if (v instanceof Ondalik) return 'n' + v.v; if (v instanceof Demet) return 't(' + v.a.map(anahtar).join('|') + ')';
    if (Array.isArray(v) || v instanceof Sozluk || v instanceof Kume) throw hata('TypeError', "unhashable type: '" + tipAdi(v) + "'", 'Bir ' + turTr(v) + ' sözlük anahtarı ya da küme elemanı olamaz, çünkü sonradan değişebilir. Onun yerine metin, sayı ya da demet kullan.');
    return 'o' + kimlik(v);
  }
  Sozluk.prototype.al = function (k) { var e = this.m.get(anahtar(k)); return e ? e[1] : undefined; };
  Sozluk.prototype.koy = function (k, v) { var a = anahtar(k), e = this.m.get(a); if (e) e[1] = v; else this.m.set(a, [k, v]); };
  Kume.prototype.ekle = function (k) { var a = anahtar(k); if (!this.m.has(a)) this.m.set(a, k); };

  /* ---------- en yakın ad ---------- */
  function uzaklik(a, b) {
    var m = a.length, n = b.length, d = [], i, j; if (Math.abs(m - n) > 3) return 9;
    for (i = 0; i <= m; i++) { d[i] = [i]; } for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  }
  function yakin(ad, l) {
    var en = null, p = 99, ka = ad.toLowerCase();
    l.forEach(function (x) { if (x[0] === '_') return; var u = x.toLowerCase() === ka ? 0 : uzaklik(ka, x.toLowerCase()); if (u < p) { p = u; en = x; } });
    return p <= (ad.length < 3 ? 0 : Math.max(1, Math.min(2, Math.floor(ad.length / 3)))) ? en : null;
  }
  CK.yakin = yakin;

  var SOZ_TR = { yazdir: 'print', yaz: 'print', girdi: 'input', eger: 'if', 'eğer': 'if', true: 'True', false: 'False', none: 'None', ileri: 'forward', sag: 'right', sol: 'left' };

  /* ================================================================= */
  function Ortam(konak) {
    this.konak = konak || {};
    this.l = 0; this.n = 0; this.adim = false; this.dur = false; this.toplam = 0; this.sinir = Infinity; this.sonMola = 0;
    this.derin = 0; this.cerceve = []; this.sonHata = []; this.modul = Object.create(null); this.dosyalar = {}; this.dosya = '';
    this.G = Object.create(null); this.G.__name__ = '__main__';
    this.rast = Math.random;
  }
  CK.Ortam = Ortam;
  var P = Ortam.prototype;
  P.Demet = Demet; P.Dilim = Dilim; P.bos = Object.freeze(Object.create(null));
  P.saat = function () { return typeof performance !== 'undefined' ? performance.now() : Date.now(); };
  P.mola = function* (deyim) {
    if (this.dur) throw new Durdu();
    if (this.adim) { this.n = 0; if (deyim) yield { t: 'adim', l: this.l }; if (this.dur) throw new Durdu(); return; }
    this.n = 800; this.toplam += 800;
    if (this.toplam > this.sinir) { var h = hata('RuntimeError', 'program did not finish', 'Program çok uzun sürdü; büyük olasılıkla döngü hiç bitmiyor. Döngünün koşulunu yanlış yapacak bir satır var mı?'); h.sonsuz = true; throw h; }
    if (this.saat() - this.sonMola > 9) { yield { t: 'mola' }; if (this.dur) throw new Durdu(); }
  };
  P.gir = function (ad, f) { this.cerceve.push({ ad: ad, f: f, l: this.l }); };
  P.cik = function () { this.cerceve.pop(); };
  /* bir üreteci beklemeden sonuna kadar çalıştır (anahtar fonksiyonları, __str__ …) */
  P.esz = function (g) { var r = g.next(), i = 0, a = this.adim; this.adim = false; try { while (!r.done) { if (++i > 4000) throw hata('RuntimeError', 'program did not finish', 'Bu işlem çok uzun sürdü.'); r = g.next(); } } finally { this.adim = a; } return r.value; };
  P.cagirEsz = function (f, a, kw) { return f && f.hizli ? f.fn(a, kw || this.bos) : this.esz(this.cagir(f, a, kw || this.bos)); };

  /* ---------- adlar ---------- */
  P.ad = function (G, ad) {
    var v = this.yerlesik[ad]; if (v !== undefined) return v;
    if (ad in this.yerlesik) return v;
    var tr, aday = Object.keys(G).concat(Object.keys(this.yerlesik)), c = this.cerceve[this.cerceve.length - 1];
    if (c) { var y = c.f(); aday = Object.keys(y).filter(function (k) { return y[k] !== undefined; }).concat(aday); }
    var s = SOZ_TR[ad] || yakin(ad, aday);
    if (CK.moduller[ad]) tr = '"' + ad + '" modülünü kullanmadan önce en üste import ' + ad + ' yazmalısın.';
    else if (s) tr = '"' + ad + '" diye bir ad tanımıyorum. Yoksa ' + s + ' mi demek istedin?';
    else tr = '"' + ad + '" diye bir ad tanımıyorum. Metin olacaksa tırnak içine al; değişkense önce ona bir değer ver.';
    throw hata('NameError', "name '" + ad + "' is not defined" + (s && !SOZ_TR[ad] ? ". Did you mean: '" + s + "'?" : ''), tr);
  };
  P.yerelYok = function (ad) {
    throw hata('UnboundLocalError', "cannot access local variable '" + ad + "' where it is not associated with a value", '"' + ad + '" bu fonksiyonun içinde değer almadan kullanılıyor. Dışarıdaki "' + ad + '" değişkenini değiştirmek istiyorsan fonksiyonun ilk satırına global ' + ad + ' yaz.');
  };

  /* ---------- doğruluk, eşitlik, sıralama ---------- */
  P.dogru = function (v) {
    if (v === true || v === false) return v; if (v === null || v === undefined) return false;
    switch (typeof v) { case 'number': return v !== 0; case 'string': return v !== ''; case 'bigint': return v !== 0n; }
    if (v instanceof Ondalik) return v.v !== 0; if (Array.isArray(v)) return v.length > 0; if (v instanceof Demet) return v.a.length > 0;
    if (v instanceof Sozluk || v instanceof Kume) return v.m.size > 0; if (v instanceof Aralik) return v.n > 0;
    if (v instanceof Nesne) { var f = this.bul(v.cls, '__bool__') || this.bul(v.cls, '__len__'); if (f) return this.dogru(this.cagirEsz(f, [v])); }
    if (v._uzun) return v._uzun() > 0;
    return true;
  };
  P.esit = function (a, b) {
    if (a === b) return true; if (a === null || b === null) return false;
    var ta = typeof a, tb = typeof b;
    if (ta === 'string' || tb === 'string') return false;
    if (sayiMi(a) && sayiMi(b)) { if (ta === 'bigint' || tb === 'bigint') return a == b; return js(a) === js(b); }
    var i, ben = this;
    if (Array.isArray(a) && Array.isArray(b)) { if (a.length !== b.length) return false; for (i = 0; i < a.length; i++) if (!this.esit(a[i], b[i])) return false; return true; }
    if (a instanceof Demet && b instanceof Demet) return this.esit(a.a, b.a);
    if (a instanceof Sozluk && b instanceof Sozluk) { if (a.m.size !== b.m.size) return false; i = true; a.m.forEach(function (e, k) { var f = b.m.get(k); if (!f || !ben.esit(e[1], f[1])) i = false; }); return i; }
    if (a instanceof Kume && b instanceof Kume) { if (a.m.size !== b.m.size) return false; i = true; a.m.forEach(function (e, k) { if (!b.m.has(k)) i = false; }); return i; }
    if (a instanceof Aralik && b instanceof Aralik) return a.n === b.n && (!a.n || a.b === b.b && (a.n < 2 || a.a === b.a));
    if (a instanceof Nesne) { var f = this.bul(a.cls, '__eq__'); if (f) return this.dogru(this.cagirEsz(f, [a, b])); }
    if (a && a._esit) return a._esit(b);
    return false;
  };
  P.farkli = function (a, b) { return !this.esit(a, b); };
  P.ayni = function (a, b) { return a === b || a instanceof Ondalik && b instanceof Ondalik && a.v === b.v; }; P.baska = function (a, b) { return !this.ayni(a, b); };
  P.kars = function (a, b, op) {
    if (typeof a === 'number' && typeof b === 'number') return a < b ? -1 : a > b ? 1 : 0;
    if (sayiMi(a) && sayiMi(b)) { if (typeof a === 'bigint' || typeof b === 'bigint') { a = a instanceof Ondalik ? a.v : a; b = b instanceof Ondalik ? b.v : b; } else { a = js(a); b = js(b); } return a < b ? -1 : a > b ? 1 : a == b ? 0 : NaN; }
    if (typeof a === 'string' && typeof b === 'string') { if (a === b) return 0; var x = harfler(a), y = harfler(b); if (!x && !y) return a < b ? -1 : 1; x = Array.from(a); y = Array.from(b); for (var k = 0; k < Math.min(x.length, y.length); k++) if (x[k] !== y[k]) return x[k].codePointAt(0) - y[k].codePointAt(0); return x.length - y.length; }
    var A = a instanceof Demet && b instanceof Demet ? [a.a, b.a] : Array.isArray(a) && Array.isArray(b) ? [a, b] : null;
    if (A) { for (var i = 0; i < Math.min(A[0].length, A[1].length); i++) if (!this.esit(A[0][i], A[1][i])) return this.kars(A[0][i], A[1][i], op); return A[0].length - A[1].length; }
    if (a instanceof Nesne) {
      var ad = { '<': '__lt__', '>': '__gt__', '<=': '__le__', '>=': '__ge__' }[op], f = this.bul(a.cls, ad);
      if (f) { var r = this.dogru(this.cagirEsz(f, [a, b])); return op[0] === '<' ? (r ? -1 : 1) : (r ? 1 : -1); }
    }
    var ip = (typeof a === 'string' && sayiMi(b)) || (typeof b === 'string' && sayiMi(a)) ? ' input() her zaman metin verir; sayıya çevirmek için int(...) kullan.' : (a === null || b === null) ? ' Değerlerden biri boş (None) kalmış.' : '';
    throw hata('TypeError', "'" + op + "' not supported between instances of '" + tipAdi(a) + "' and '" + tipAdi(b) + "'", 'Bir ' + turTr(a) + ' ile bir ' + turTr(b) + ' büyük mü küçük mü diye karşılaştırılamaz.' + ip);
  };
  P.kucuk = function (a, b) { return this.kars(a, b, '<') < 0; }; P.buyuk = function (a, b) { return this.kars(a, b, '>') > 0; };
  P.kesit = function (a, b) { return this.kars(a, b, '<=') <= 0; }; P.besit = function (a, b) { return this.kars(a, b, '>=') >= 0; };
  P.icinde = function (a, b) {
    if (typeof b === 'string') {
      if (typeof a !== 'string') throw hata('TypeError', "'in <string>' requires string as left operand, not " + tipAdi(a), 'Bir metnin içinde yalnızca başka bir metni arayabilirsin.');
      return b.indexOf(a) >= 0;
    }
    if (b instanceof Sozluk || b instanceof Kume) return b.m.has(anahtar(a));
    if (b instanceof Aralik) { if (!sayiMi(a)) return false; var x = js(a), k = (x - b.b) / b.a; return Number.isInteger(k) && k >= 0 && k < b.n; }
    if (b && b._icinde) return b._icinde(a);
    if (b instanceof Nesne) { var fc = this.bul(b.cls, '__contains__'); if (fc) return this.dogru(this.cagirEsz(fc, [b, a])); }
    if (!Array.isArray(b) && !(b instanceof Demet) && !(b instanceof Yineleyici) && !(b && b._yinele) && !(b instanceof Nesne && this.bul(b.cls, '__iter__'))) throw hata('TypeError', "argument of type '" + tipAdi(b) + "' is not iterable", 'in ile bir ' + turTr(b) + ' içinde arama yapılamaz; liste, metin ya da aralık gerekir.');
    var d = this.dizi(b); for (var i = 0; i < d.length; i++) if (this.esit(d[i], a)) return true; return false;
  };
  P.disinda = function (a, b) { return !this.icinde(a, b); };

  /* ---------- işlemler ---------- */
  P.islemYok = function (op, a, b) {
    var tr = 'Bir ' + turTr(a) + ' ile bir ' + turTr(b) + ' arasında ' + op + ' işlemi yapılamaz.';
    if (a === null || b === null) tr += ' Değerlerden biri boş (None): bir fonksiyon return ile değer vermemiş olabilir.';
    else if (typeof a === 'string' || typeof b === 'string') tr += op === '+' ? ' Sayıyı metne eklemek için str(...), metni sayıya çevirmek için int(...) kullan.' : ' Metni sayıya çevirmek için int(...) kullan.';
    throw hata('TypeError', "unsupported operand type(s) for " + op + ": '" + tipAdi(a) + "' and '" + tipAdi(b) + "'", tr);
  };
  function buyukMu(a, b) { return typeof a === 'bigint' || typeof b === 'bigint'; }
  function B(v) { return BigInt(v); }
  P.ozelIslem = function (ad, a, b) {
    var f; if (a instanceof Nesne && (f = this.bul(a.cls, ad))) return this.cagirEsz(f, [a, b]);
    if (b instanceof Nesne && (f = this.bul(b.cls, ad.replace('__', '__r')))) return this.cagirEsz(f, [b, a]);
    return undefined;
  };
  P.topla = function (a, b) {
    if (typeof a === 'number' && typeof b === 'number') { var r = a + b; return Number.isSafeInteger(r) ? r : norm(B(a) + B(b)); }
    if (typeof a === 'string' && typeof b === 'string') return a + b;
    if (sayiMi(a) && sayiMi(b)) { if (ondMi(a, b)) return O(js(a) + js(b)); return buyukMu(a, b) ? norm(B(a) + B(b)) : Number(a) + Number(b); }
    if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
    if (a instanceof Demet && b instanceof Demet) return new Demet(a.a.concat(b.a));
    var o = this.ozelIslem('__add__', a, b); if (o !== undefined) return o;
    if (typeof a === 'string') throw hata('TypeError', 'can only concatenate str (not "' + tipAdi(b) + '") to str', 'Metne yalnızca metin eklenir; sağdaki bir ' + turTr(b) + '. Onu str(...) ile metne çevir ya da print içinde virgülle ayır.');
    if (Array.isArray(a)) throw hata('TypeError', 'can only concatenate list (not "' + tipAdi(b) + '") to list', 'Listeye + ile yalnızca başka bir liste eklenir. Tek bir eleman için liste.append(...) kullan.');
    if (a instanceof Demet) throw hata('TypeError', 'can only concatenate tuple (not "' + tipAdi(b) + '") to tuple', 'Demete + ile yalnızca başka bir demet eklenir.');
    this.islemYok('+', a, b);
  };
  P.cikar = function (a, b) {
    if (typeof a === 'number' && typeof b === 'number') { var r = a - b; return Number.isSafeInteger(r) ? r : norm(B(a) - B(b)); }
    if (sayiMi(a) && sayiMi(b)) { if (ondMi(a, b)) return O(js(a) - js(b)); return buyukMu(a, b) ? norm(B(a) - B(b)) : Number(a) - Number(b); }
    if (a instanceof Kume && b instanceof Kume) { var k = new Kume(); a.m.forEach(function (v, h) { if (!b.m.has(h)) k.m.set(h, v); }); return k; }
    var o = this.ozelIslem('__sub__', a, b); if (o !== undefined) return o; this.islemYok('-', a, b);
  };
  P.tekrar = function (d, n) {
    n = Math.max(0, Number(n)); var u = typeof d === 'string' ? d.length : d.length;
    if (u * n > 5e6) throw hata('OverflowError', 'result is too large', 'Bu kadar uzun bir şey üretmek belleği doldurur. Daha küçük bir sayı dene.');
    if (typeof d === 'string') return d.repeat(n); var r = []; for (var i = 0; i < n; i++) for (var j = 0; j < u; j++) r.push(d[j]); return r;
  };
  P.carp = function (a, b) {
    if (typeof a === 'number' && typeof b === 'number') { var r = a * b; return Number.isSafeInteger(r) ? r + 0 : norm(B(a) * B(b)); }
    if (sayiMi(a) && sayiMi(b)) { if (ondMi(a, b)) return O(js(a) * js(b)); return buyukMu(a, b) ? norm(B(a) * B(b)) : Number(a) * Number(b); }
    var x = a, y = b; if (typeof x === 'number' || typeof x === 'boolean') { x = b; y = a; }
    var tam = typeof y === 'number' || typeof y === 'boolean' || typeof y === 'bigint';
    if (typeof x === 'string' || Array.isArray(x) || x instanceof Demet) {
      if (tam) return x instanceof Demet ? new Demet(this.tekrar(x.a, y)) : this.tekrar(x, y);
      throw hata('TypeError', "can't multiply sequence by non-int of type '" + tipAdi(y) + "'", 'Bir ' + turTr(x) + ' yalnızca tam sayıyla çarpılır (o kadar kez tekrarlanır). Buradaki çarpan bir ' + turTr(y) + '.' + (typeof x === 'string' && typeof y === 'string' ? ' Sayıya çevirmek için int(...) kullan.' : ''));
    }
    var o = this.ozelIslem('__mul__', a, b); if (o !== undefined) return o; this.islemYok('*', a, b);
  };
  function sifir() { return hata('ZeroDivisionError', 'division by zero', 'Hiçbir sayı sıfıra bölünemez. Bölen değişkenin 0 olduğu anı yakalaman gerekiyor; örneğin bir if ile.'); }
  P.bol = function (a, b) {
    if (sayiMi(a) && sayiMi(b)) { if (js(b) === 0) throw sifir(); return O(js(a) / js(b)); }
    var o = this.ozelIslem('__truediv__', a, b); if (o !== undefined) return o; this.islemYok('/', a, b);
  };
  P.tbol = function (a, b) {
    if (sayiMi(a) && sayiMi(b)) {
      if (js(b) === 0) throw sifir(); if (ondMi(a, b)) return O(Math.floor(js(a) / js(b)));
      if (buyukMu(a, b)) { var x = B(a), y = B(b), q = x / y; if ((x % y !== 0n) && ((x < 0n) !== (y < 0n))) q -= 1n; return norm(q); }
      return Math.floor(Number(a) / Number(b)) + 0;
    }
    var o = this.ozelIslem('__floordiv__', a, b); if (o !== undefined) return o; this.islemYok('//', a, b);
  };
  P.mod = function (a, b) {
    if (typeof a === 'number' && typeof b === 'number' && b !== 0) { var r = a % b; return r !== 0 && (r < 0) !== (b < 0) ? r + b : r + 0; }
    if (sayiMi(a) && sayiMi(b)) {
      if (js(b) === 0) throw sifir();
      if (!ondMi(a, b) && buyukMu(a, b)) { var x = B(a), y = B(b), m = x % y; if (m !== 0n && (m < 0n) !== (y < 0n)) m += y; return norm(m); }
      var q = js(a) % js(b); if (q !== 0 && (q < 0) !== (js(b) < 0)) q += js(b); return ondMi(a, b) ? O(q) : q;
    }
    if (typeof a === 'string') return this.yuzdeBicim(a, b);
    this.islemYok('%', a, b);
  };
  P.yuzdeBicim = function (s, v) {
    var a = v instanceof Demet ? v.a.slice() : [v], ben = this;
    return s.replace(/%(-?\d*)(?:\.(\d+))?([sdfr%])/g, function (h, g, p, t) {
      if (t === '%') return '%'; if (!a.length) throw hata('TypeError', 'not enough arguments for format string', 'Metindeki % yerleri kadar değer verilmemiş.');
      var x = a.shift(), r = t === 'd' ? String(Math.trunc(ben.say(x))) : t === 'f' ? sabitYaz(ben.say(x), p === undefined ? 6 : +p) : t === 'r' ? ben.repr(x) : ben.metin(x);
      var w = Math.abs(+g || 0); return g[0] === '-' ? r.padEnd(w) : r.padStart(w);
    });
  };
  P.us = function (a, b) {
    if (sayiMi(a) && sayiMi(b)) {
      if (!ondMi(a, b) && js(b) >= 0) {
        var r = Math.pow(Number(a), Number(b)); if (Number.isSafeInteger(r)) return r;
        if (Number(b) * Math.log2(Math.abs(Number(a)) + 1) > 2e5) throw hata('OverflowError', 'result is too large', 'Bu sayı on binlerce basamak olurdu; daha küçük bir üs dene.');
        return norm(B(a) ** B(b));
      }
      if (js(a) === 0 && js(b) < 0) throw hata('ZeroDivisionError', 'zero to a negative power', 'Sıfırın eksi kuvveti alınamaz.');
      return O(Math.pow(js(a), js(b)));
    }
    this.islemYok('** or pow()', a, b);
  };
  function bit(op, f, g) {
    return function (a, b) {
      if (a instanceof Kume && b instanceof Kume && g) return g(a, b);
      if (typeof a === 'boolean' && typeof b === 'boolean' && op.length === 1) return f(a ? 1n : 0n, b ? 1n : 0n) !== 0n;
      if (!sayiMi(a) || !sayiMi(b) || ondMi(a, b)) this.islemYok(op, a, b);
      return norm(f(B(a), B(b)));
    };
  }
  P.vebit = bit('&', function (a, b) { return a & b; }, function (a, b) { var k = new Kume(); a.m.forEach(function (v, h) { if (b.m.has(h)) k.m.set(h, v); }); return k; });
  P.yabit = bit('|', function (a, b) { return a | b; }, function (a, b) { var k = new Kume(); [a, b].forEach(function (q) { q.m.forEach(function (v, h) { if (!k.m.has(h)) k.m.set(h, v); }); }); return k; });
  P.xor = bit('^', function (a, b) { return a ^ b; }, function (a, b) { var k = new Kume(); a.m.forEach(function (v, h) { if (!b.m.has(h)) k.m.set(h, v); }); b.m.forEach(function (v, h) { if (!a.m.has(h)) k.m.set(h, v); }); return k; });
  P.sola = bit('<<', function (a, b) { return a << b; }); P.saga = bit('>>', function (a, b) { return a >> b; });
  P.matcarp = function (a, b) { this.islemYok('@', a, b); };
  P.eksi = function (a) { if (typeof a === 'number') return -a + 0; if (a instanceof Ondalik) return O(-a.v); if (typeof a === 'boolean') return a ? -1 : 0; if (typeof a === 'bigint') return norm(-a); var f = a instanceof Nesne && this.bul(a.cls, '__neg__'); if (f) return this.cagirEsz(f, [a]); throw hata('TypeError', "bad operand type for unary -: '" + tipAdi(a) + "'", 'Yalnızca sayıların eksilisi olur; bu bir ' + turTr(a) + '.'); };
  P.arti = function (a) { if (!sayiMi(a)) throw hata('TypeError', "bad operand type for unary +: '" + tipAdi(a) + "'", 'Tek başına + yalnızca sayıların önüne gelir. Metin birleştiriyorsan bir fazla + yazmış olabilirsin.'); return typeof a === 'boolean' ? +a : a; };
  P.tersbit = function (a) { return norm(~B(a)); };
  P.yerinde = function (op, a, b) {
    if (op === '+' && Array.isArray(a)) { var d = this.dizi(b); for (var i = 0; i < d.length; i++) a.push(d[i]); return a; }
    if (a instanceof Nesne) { var y = { '+': '__iadd__', '-': '__isub__', '*': '__imul__' }[op], f = y && this.bul(a.cls, y); if (f) return this.cagirEsz(f, [a, b]); }
    switch (op) { case '+': return this.topla(a, b); case '-': return this.cikar(a, b); case '*': return this.carp(a, b); case '/': return this.bol(a, b); case '//': return this.tbol(a, b); case '%': return this.mod(a, b); case '**': return this.us(a, b); case '&': return this.vebit(a, b); case '|': return this.yabit(a, b); case '^': return this.xor(a, b); case '<<': return this.sola(a, b); case '>>': return this.saga(a, b); }
  };

  /* ---------- yineleme ---------- */
  P.yinele = function (v) {
    if (Array.isArray(v)) return v; if (v instanceof Demet) return v.a; if (typeof v === 'string') return v;
    if (v instanceof Aralik) return (function* () { for (var i = 0, x = v.b; i < v.n; i++, x += v.a) yield x; })();
    if (v instanceof Sozluk) return Array.from(v.m.values(), function (e) { return e[0]; }); if (v instanceof Kume) return Array.from(v.m.values());
    if (v instanceof Yineleyici) return { [Symbol.iterator]: function () { return { next: function () { return v.it.next(); } }; } };
    if (v && v._yinele) return v._yinele();
    if (v instanceof Nesne) {
      var f = this.bul(v.cls, '__iter__'), ben = this;
      if (f) { var it = this.cagirEsz(f, [v]); if (!(it instanceof Nesne)) return this.yinele(it); return (function* () { for (;;) { var x; try { x = ben.cagirEsz(ben.ozn(it, '__next__'), []); } catch (h) { if (h instanceof PyHata && h.tur === 'StopIteration') return; throw h; } yield x; } })(); }
      f = this.bul(v.cls, '__getitem__');
    }
    var tr = 'Bir ' + turTr(v) + ' üzerinde tek tek gezilemez.'; if (sayiMi(v)) tr += ' ' + this.metin(v) + ' kez tekrarlamak istiyorsan range(' + this.metin(v) + ') yaz.';
    throw hata('TypeError', "'" + tipAdi(v) + "' object is not iterable", tr);
  };
  P.dizi = function (v) { var y = this.yinele(v); return Array.isArray(y) ? y : Array.from(y); };
  P.uretec = function (d) { return new Yineleyici(d[Symbol.iterator]()); };
  P.ac = function (v, n, y) {
    if (!Array.isArray(v) && !(v instanceof Demet) && typeof v !== 'string' && !(v && v._yinele) && !(v instanceof Aralik) && !(v instanceof Sozluk) && !(v instanceof Yineleyici) && !(v instanceof Kume))
      throw hata('TypeError', 'cannot unpack non-iterable ' + tipAdi(v) + ' object', 'Solda ' + n + ' ad var ama sağda tek bir değer duruyor. Sağda da virgülle ayrılmış ' + n + ' değer olmalı.');
    var d = this.dizi(v);
    if (y >= 0) { if (d.length < n - 1) throw hata('ValueError', 'not enough values to unpack (expected at least ' + (n - 1) + ', got ' + d.length + ')', 'Sağda yeterli değer yok.'); var s = n - 1 - y; return d.slice(0, y).concat([d.slice(y, d.length - s)], d.slice(d.length - s)); }
    if (d.length < n) throw hata('ValueError', 'not enough values to unpack (expected ' + n + ', got ' + d.length + ')', 'Solda ' + n + ' ad var ama sağdan ' + d.length + ' değer geldi. Sayılar eşit olmalı.');
    if (d.length > n) throw hata('ValueError', 'too many values to unpack (expected ' + n + ', got ' + d.length + ')', 'Solda ' + n + ' ad var ama sağdan ' + d.length + ' değer geldi. Sayılar eşit olmalı.');
    return d;
  };
  P.sozluk = function (p) { var s = new Sozluk(); p.forEach(function (e) { s.koy(e[0], e[1]); }); return s; };
  P.kume = function (d) { var k = new Kume(); d.forEach(function (e) { k.ekle(e); }); return k; };
  P.adli = function (o, ek) { if (ek) ek.m.forEach(function (e) { o[e[0]] = e[1]; }); return o; };

  /* ---------- [ ] erişimi ---------- */
  function dilimle(R, s, n) {
    var c = s.c === null ? 1 : R.tam(s.c), a, b; if (c === 0) throw hata('ValueError', 'slice step cannot be zero', 'Dilimde adım 0 olamaz.');
    function sin(x, v) { if (x === null) return v; x = R.tam(x); if (x < 0) x += n; return c > 0 ? Math.min(Math.max(x, 0), n) : Math.min(Math.max(x, -1), n - 1); }
    a = sin(s.a, c > 0 ? 0 : n - 1); b = sin(s.b, c > 0 ? n : -1);
    var r = []; if (c > 0) for (; a < b; a += c) r.push(a); else for (; a > b; a += c) r.push(a); return r;
  }
  P.sira = function (i, n, ne, tur) {
    if (typeof i === 'boolean') i = +i;
    if (typeof i !== 'number') throw hata('TypeError', ne + ' indices must be integers or slices, not ' + tipAdi(i), 'Sıra numarası tam sayı olmalı; buraya bir ' + turTr(i) + ' gelmiş.' + (i instanceof Ondalik ? ' / işlemi hep ondalıklı sonuç verir, // kullan.' : ''));
    var k = i < 0 ? i + n : i;
    if (k < 0 || k >= n) throw hata('IndexError', ne + ' index out of range', (n === 0 ? 'Bu ' + tur + ' boş, içinden eleman alınamaz.' : 'Bu ' + tur + ' ' + n + ' elemanlı. Saymak 0\'dan başladığı için en son sıra numarası ' + (n - 1) + '; sen ' + i + ' istedin.'));
    return k;
  };
  P.alt = function (o, i) {
    if (Array.isArray(o)) { if (i instanceof Dilim) return dilimle(this, i, o.length).map(function (k) { return o[k]; }); if (typeof i === 'number' && i >= 0 && i < o.length) return o[i]; return o[this.sira(i, o.length, 'list', 'liste')]; }
    if (typeof o === 'string') { var h = harfler(o) || o; if (i instanceof Dilim) return dilimle(this, i, h.length).map(function (k) { return h[k]; }).join(''); return h[this.sira(i, h.length, 'string', 'metin')]; }
    if (o instanceof Demet) { if (i instanceof Dilim) return new Demet(this.alt(o.a, i)); return o.a[this.sira(i, o.a.length, 'tuple', 'demet')]; }
    if (o instanceof Sozluk) { var v = o.al(i); if (v === undefined) { var n = hata('KeyError', this.repr(i), 'Sözlükte ' + this.repr(i) + ' anahtarı yok. Anahtarın yazılışını kontrol et ya da .get(...) kullan.'); n.nesne.d.args = new Demet([i]); throw n; } return v; }
    if (o instanceof Aralik) { if (i instanceof Dilim) return this.alt(this.dizi(o), i); return o.b + o.a * this.sira(i, o.n, 'range object', 'aralık'); }
    if (o && o._alt) return o._alt(i);
    if (o instanceof Nesne) { var f = this.bul(o.cls, '__getitem__'); if (f) return this.cagirEsz(f, [o, i]); }
    if (o instanceof Fonk || o instanceof Yerlesik || o instanceof Bagli) throw hata('TypeError', "'" + tipAdi(o) + "' object is not subscriptable", 'Komutlar yuvarlak parantezle çağrılır; köşeli parantez listeler içindir.');
    throw hata('TypeError', "'" + tipAdi(o) + "' object is not subscriptable", 'Bir ' + turTr(o) + ' içinden [ ] ile eleman alınamaz; liste ya da metin olmalı.');
  };
  P.altKoy = function (o, i, v) {
    if (Array.isArray(o)) {
      if (i instanceof Dilim) { var k = dilimle(this, i, o.length); if (i.c !== null) this.dizi(v).forEach(function (x, j) { o[k[j]] = x; }); else { var a = i.a === null ? 0 : this.tam(i.a); if (a < 0) a = Math.max(0, a + o.length); Array.prototype.splice.apply(o, [Math.min(a, o.length), k.length].concat(this.dizi(v))); } return; }
      if (typeof i === 'number' && (i >= o.length || i < -o.length)) throw hata('IndexError', 'list assignment index out of range', 'Liste ' + o.length + ' elemanlı; ' + i + ' numaralı yer yok. Sona yeni eleman eklemek için append kullan.');
      o[this.sira(i, o.length, 'list', 'liste')] = v; return;
    }
    if (o instanceof Sozluk) { o.koy(i, v); return; }
    if (o instanceof Nesne) { var f = this.bul(o.cls, '__setitem__'); if (f) { this.cagirEsz(f, [o, i, v]); return; } }
    if (o && o._altKoy) { o._altKoy(i, v); return; }
    throw hata('TypeError', "'" + tipAdi(o) + "' object does not support item assignment", typeof o === 'string' ? 'Metinlerin tek bir harfi yerinde değiştirilemez. Yeni bir metin üret: örneğin .replace(...)' : 'Bir ' + turTr(o) + ' sonradan değiştirilemez. Değişecekse liste kullan.');
  };
  P.altSil = function (o, i) {
    if (Array.isArray(o)) { if (i instanceof Dilim) { dilimle(this, i, o.length).sort(function (a, b) { return b - a; }).forEach(function (k) { o.splice(k, 1); }); return; } o.splice(this.sira(i, o.length, 'list', 'liste'), 1); return; }
    if (o instanceof Sozluk) { this.alt(o, i); o.m.delete(anahtar(i)); return; }
    throw hata('TypeError', "'" + tipAdi(o) + "' object doesn't support item deletion", 'Buradan eleman silinemez.');
  };

  /* ---------- özellikler ---------- */
  P.bul = function (cls, ad) { if (ad in cls.d) return cls.d[ad]; for (var i = 0; i < cls.ust.length; i++) { var r = this.bul(cls.ust[i], ad); if (r !== undefined) return r; } return undefined; };
  P.altSinif = function (c, u) { if (c === u) return true; return c.ust.some(function (x) { return this.altSinif(x, u); }, this); };
  P.ozn = function (o, ad) {
    var v;
    if (o instanceof Nesne) {
      if (ad in o.d) return o.d[ad]; v = this.bul(o.cls, ad);
      if (v !== undefined) { if (v instanceof Fonk || v instanceof Yerlesik && v.yontem) return new Bagli(o, v); return v; }
      if (ad === '__class__') return o.cls; if (ad === '__dict__') return this.sozluk(Object.keys(o.d).map(function (k) { return [k, o.d[k]]; }));
    } else if (o instanceof Modul) { v = o.d[ad]; if (v !== undefined) return v; }
    else if (o instanceof Sinif) { v = this.bul(o, ad); if (v !== undefined) return v; if (ad === '__name__') return o.ad; }
    else if (o && typeof o === 'object' && o._al) { v = o._al(ad, this); if (v !== undefined) return v; }
    else {
      var y = this.yontemler[tipAdi(o)]; if (y && y[ad]) { var f = y[ad], ben = this; v = new Yerlesik(ad, function (a, kw) { return f.call(ben, o, a, kw); }); return v; }
      if (ad === '__name__' && o && o.ad) return o.ad; if (ad === '__class__') return this.yerlesik[tipAdi(o)];
      if (o instanceof Demet && ad === 'args') return o;
    }
    this.oznYok(o, ad);
  };
  P.oznAdlari = function (o) {
    if (o instanceof Nesne) { var l = Object.keys(o.d); (function g(c) { l = l.concat(Object.keys(c.d)); c.ust.forEach(g); })(o.cls); return l; }
    if (o instanceof Modul) return Object.keys(o.d); if (o instanceof Sinif) return Object.keys(o.d); if (o && o._adlar) return o._adlar(); return Object.keys(this.yontemler[tipAdi(o)] || {});
  };
  P.oznYok = function (o, ad) {
    var s = yakin(ad, this.oznAdlari(o)), t = tipAdi(o), en, tr;
    if (o instanceof Modul) { en = "module '" + o.ad + "' has no attribute '" + ad + "'"; tr = o.ad + ' modülünde "' + ad + '" diye bir şey yok.'; if (o.kullanici) tr += ' Kendi dosyanın adı bir modülle aynı olmasın.'; }
    else if (o instanceof Sinif) { en = "type object '" + o.ad + "' has no attribute '" + ad + "'"; tr = o.ad + ' sınıfında "' + ad + '" yok.'; }
    else {
      en = "'" + t + "' object has no attribute '" + ad + "'"; tr = 'Bir ' + turTr(o) + ' için "' + ad + '" diye bir komut ya da özellik yok.';
      if (o === null) tr = 'Noktanın solundaki değer boş (None), bu yüzden .' + ad + ' çalışmıyor. O değişkene değer veren satıra bak.';
    }
    var h = CK.OZN_IPUCU && CK.OZN_IPUCU[ad]; if (h) tr += ' ' + h; else if (s) tr += ' Yoksa ' + s + ' mi demek istedin?';
    if (s) en += ". Did you mean: '" + s + "'?";
    throw hata('AttributeError', en, tr);
  };
  P.oznKoy = function (o, ad, v) {
    if (o instanceof Nesne) { o.d[ad] = v; return; } if (o instanceof Sinif || o instanceof Modul) { o.d[ad] = v; return; }
    if (o && typeof o === 'object' && o._koy && o._koy(ad, v, this) !== false) return;
    throw hata('AttributeError', "'" + tipAdi(o) + "' object has no attribute '" + ad + "' and no __dict__ for setting new attributes", 'Bir ' + turTr(o) + ' üzerine .' + ad + ' yazılamaz.');
  };
  P.oznSil = function (o, ad) { this.ozn(o, ad); if (o.d) delete o.d[ad]; };

  /* ---------- fonksiyonlar ve sınıflar ---------- */
  P.fonk = function (ad, par, vars, y, c, l, np, gen) { return new Fonk(ad, par, vars, y, c, l, gen, this.dosya, np); };
  function say(n, s) { return n + ' ' + s + (n === 1 ? '' : 's'); }
  P.bagla = function (f, a, kw) {
    var n = f.par.length, m = f.np, r = new Array(n), i, ad = f.ad, eks = [];
    if (a.length > m && !f.yildiz) {
      var kendi = f.par[0] === 'self' ? 1 : 0;
      throw hata('TypeError', ad + '() takes ' + say(m, 'positional argument') + ' but ' + a.length + (a.length === 1 ? ' was' : ' were') + ' given', ad + ' fonksiyonu ' + (m - kendi ? (m - kendi) + ' bilgi bekliyor' : 'parantez içinde bilgi beklemiyor') + ' ama ' + (a.length - kendi) + ' tane verdin.' + (f.par.length === 0 && ad.indexOf('.') > 0 ? ' Sınıf içindeyse ilk parametreye self yazmayı unutmuş olabilirsin.' : ''));
    }
    for (i = 0; i < m; i++) if (i < a.length) r[i] = a[i];
    var ek = f.cift ? new Sozluk() : null;
    if (kw) for (var k in kw) {
      i = f.par.indexOf(k);
      if (i < 0) { if (ek) { ek.koy(k, kw[k]); continue; } var s = yakin(k, f.par); throw hata('TypeError', ad + "() got an unexpected keyword argument '" + k + "'", ad + ' fonksiyonunun "' + k + '" adlı bir parametresi yok.' + (s ? ' Yoksa ' + s + ' mi?' : '')); }
      if (r[i] !== undefined) throw hata('TypeError', ad + "() got multiple values for argument '" + k + "'", '"' + k + '" parametresine iki kez değer vermişsin.');
      r[i] = kw[k];
    }
    for (i = 0; i < n; i++) if (r[i] === undefined) { if (f.vars[i] !== undefined) r[i] = f.vars[i]; else eks.push(f.par[i]); }
    if (eks.length) {
      var q = eks.map(function (e) { return "'" + e + "'"; });
      throw hata('TypeError', ad + '() missing ' + say(eks.length, 'required positional argument') + ': ' + (q.length > 1 ? q.slice(0, -1).join(', ') + ' and ' + q[q.length - 1] : q[0]), ad + ' fonksiyonunu çağırırken şu bilgiler eksik kalmış: ' + eks.join(', ') + '.');
    }
    if (f.yildiz) r.push(new Demet(a.slice(m))); if (f.cift) r.push(ek);
    return r;
  };
  P.cagir = function* (f, a, kw) {
    kw = kw || this.bos;
    if (f instanceof Bagli) { a = [f.ben].concat(a); f = f.f; }
    if (f instanceof Yerlesik) { if (f.hizli) return f.fn(a, kw); var l0 = this.l, r0 = yield* f.gen(a, kw); this.l = l0; return r0; }
    if (f instanceof Fonk) {
      var d = this.bagla(f, a, kw), l = this.l, dy = this.dosya, ad = this.adim;
      if (++this.derin > 400) { this.derin = 0; throw hata('RecursionError', 'maximum recursion depth exceeded', f.ad + ' fonksiyonu durmadan kendini çağırıyor. Onu durduracak bir if koşulu gerekiyor.'); }
      if (f.dosya !== dy) { this.dosya = f.dosya; if (this.adim) { this.adim = false; } }
      try { return yield* f.gen.apply(null, d); }
      finally { if (this.derin) this.derin--; this.l = this.dosya === dy ? l : l; if (f.dosya !== dy) { this.dosya = dy; if (ad) { this.adim = true; this.n = 0; } } }
    }
    if (f instanceof Sinif) {
      var n = new Nesne(f), k = this.bul(f, '__init__');
      if (this.ististaMi(f)) n.d.args = new Demet(a);
      if (k !== undefined) yield* this.cagir(k, [n].concat(a), kw);
      else if (a.length && !this.ististaMi(f)) throw hata('TypeError', f.ad + '() takes no arguments', f.ad + ' sınıfının __init__ yöntemi yok; o yüzden parantez içinde bilgi alamıyor.');
      return n;
    }
    if (f instanceof Nesne) { var c = this.bul(f.cls, '__call__'); if (c) return yield* this.cagir(c, [f].concat(a), kw); }
    var tr = 'Bir ' + turTr(f) + ' komut gibi çağrılamaz.';
    if (typeof f === 'string') tr += ' Metnin hemen ardından parantez gelmiş; arada virgül ya da + eksik olabilir. Bir komut adını değişken yapmış da olabilirsin.';
    else if (sayiMi(f)) tr += ' Çarpma için * yazmak gerekir: 3 * (4 + 1)'; else if (f instanceof Modul) tr += ' ' + f.ad + '. yazıp modülün içindeki komutu seç.';
    throw hata('TypeError', "'" + tipAdi(f) + "' object is not callable", tr);
  };
  P.ististaMi = function (c) { return this.altSinif(c, IST.BaseException); };
  P.sinif = function (ad, ust, d) {
    ust = ust.filter(function (u) { return u !== this.yerlesik.object; }, this);
    ust.forEach(function (u) { if (!(u instanceof Sinif)) throw hata('TypeError', 'cannot create class from ' + tipAdi(u), 'Sınıfın parantezine yalnızca başka bir sınıf yazılabilir.'); });
    var s = new Sinif(ad, ust, d); if (d.__qualname__ === undefined) for (var k in d) if (d[k] instanceof Fonk && d[k].ad === k) { d[k].ad = ad + '.' + k; }
    return s;
  };
  P.ust = function (cls, ben) {
    var R = this;
    return { _tip: 'super', _al: function (ad) { for (var i = 0; i < cls.ust.length; i++) { var v = R.bul(cls.ust[i], ad); if (v !== undefined) return v instanceof Fonk || v.yontem ? new Bagli(ben, v) : v; } if (ad === '__init__') return new Yerlesik('__init__', function () { return null; }); } };
  };

  /* ---------- istisnalar ---------- */
  P.yakala = function (h) {
    if (h instanceof PyHata) return h;
    if (h instanceof RangeError && /call stack/i.test(h.message) || h && h.name === 'InternalError') return hata('RecursionError', 'maximum recursion depth exceeded', 'Bir fonksiyon durmadan kendini çağırıyor. Onu durduracak bir koşul gerekiyor.');
    throw h;
  };
  P.tutar = function (x, c) { if (c instanceof Demet) return c.a.some(function (y) { return this.tutar(x, y); }, this); return this.altSinif(x.nesne.cls, c); };
  P.firlat = function (e) {
    if (e === null) { if (this.sonHata.length) throw this.sonHata[this.sonHata.length - 1]; throw hata('RuntimeError', 'No active exception to reraise', 'raise tek başına yalnızca except içinde kullanılır.'); }
    if (e instanceof Sinif) e = this.cagirEsz(e, []);
    if (!(e instanceof Nesne) || !this.ististaMi(e.cls)) throw hata('TypeError', 'exceptions must derive from BaseException', 'raise ile yalnızca bir hata türü fırlatılır: raise ValueError("açıklama")');
    throw new PyHata(e, this.metin(e), 'Bu hatayı programın kendisi raise ile verdi.');
  };
  P.iddia = function (m) { throw hata('AssertionError', m === null ? '' : this.metin(m), 'assert satırındaki koşul doğru çıkmadı.'); };

  /* ---------- modüller ---------- */
  P.getir = function* (don, tam) {
    var ad = tam.split('.')[0], m = this.modul[ad];
    if (!m) {
      if (this.dosyalar[ad] !== undefined) m = yield* this.dosyaCalistir(ad);
      else if (CK.moduller[ad]) m = this.modul[ad] = CK.moduller[ad](this);
      else {
        var s = yakin(ad, Object.keys(CK.moduller).concat(Object.keys(this.dosyalar)));
        throw hata('ModuleNotFoundError', "No module named '" + ad + "'", '"' + ad + '" adında bir modül bulamadım.' + (s ? ' Yoksa ' + s + ' mi?' : ' ÇizgiKod\'da hazır gelenler: ' + Object.keys(CK.moduller).join(', ') + '.'));
      }
    }
    if (tam.indexOf('.') > 0 && don !== ad) { var o = m, ben = this; tam.split('.').slice(1).forEach(function (p) { o = ben.ozn(o, p); }); return o; }
    return m;
  };
  P.dosyaCalistir = function* (ad) {
    var G = Object.create(null), m = new Modul(ad, G), a = this.adim, l = this.l, dy = this.dosya; G.__name__ = ad; m.kullanici = true; this.modul[ad] = m;
    var c; this.dosya = ad;
    try { c = CK.derle(CK.ayristir(this.dosyalar[ad])); } catch (h) { if (h instanceof CK.SozdizimiHatasi) h.dosya = ad; throw h; }
    this.adim = false;
    try { yield* c.calis(this, G, c.sabit); } catch (h2) { delete this.modul[ad]; throw h2; }
    finally { this.adim = a; this.l = l; this.dosya = dy; }
    return m;
  };
  P.modulden = function (m, ad) { var v = m instanceof Modul ? m.d[ad] : undefined; if (v === undefined) { if (!(m instanceof Modul)) return this.ozn(m, ad); var s = yakin(ad, Object.keys(m.d)); throw hata('ImportError', "cannot import name '" + ad + "' from '" + m.ad + "'", m.ad + ' modülünün içinde "' + ad + '" yok.' + (s ? ' Yoksa ' + s + ' mi?' : '')); } return v; };
  P.hepsi = function (G, m) { Object.keys(m.d).forEach(function (k) { if (k[0] !== '_') G[k] = m.d[k]; }); };

  /* ---------- dönüştürme ve yazdırma ---------- */
  P.say = function (v, ne) {
    if (typeof v === 'number') return v; if (v instanceof Ondalik) return v.v; if (typeof v === 'boolean') return +v; if (typeof v === 'bigint') return Number(v);
    throw hata('TypeError', 'must be real number, not ' + tipAdi(v), (ne ? ne + ' için sayı' : 'Burada sayı') + ' gerekiyor ama bir ' + turTr(v) + ' geldi.' + (typeof v === 'string' ? ' input() ile aldıysan int(...) ile sayıya çevir.'  : ''));
  };
  P.tam = function (v, ne) {
    if (typeof v === 'number') return v; if (typeof v === 'boolean') return +v; if (typeof v === 'bigint') return Number(v);
    throw hata('TypeError', "'" + tipAdi(v) + "' object cannot be interpreted as an integer", (ne || 'Burada') + ' tam sayı gerekiyor ama bir ' + turTr(v) + ' geldi.' + (v instanceof Ondalik ? ' / işlemi hep ondalıklı sonuç verir; // kullan ya da int(...) ile çevir.' : typeof v === 'string' ? ' int(...) ile sayıya çevir.' : ''));
  };
  P.metin = function (v) {
    if (typeof v === 'string') return v;
    if (v instanceof Nesne) {
      var f = this.bul(v.cls, '__str__'); if (f) return this.cagirEsz(f, [v]);
      if (this.ististaMi(v.cls) && v.d.args && !this.bul(v.cls, '__repr__')) { var a = v.d.args.a; return a.length === 0 ? '' : a.length === 1 ? (v.cls === IST.KeyError ? (typeof a[0] === 'string' && /^'/.test(a[0]) ? a[0] : this.repr(a[0])) : this.metin(a[0])) : this.repr(v.d.args); }
    }
    return this.repr(v);
  };
  P.repr = function (v, d) {
    var ben = this; d = d || 0;
    if (v === null || v === undefined) return 'None';
    switch (typeof v) { case 'number': case 'bigint': return String(v); case 'boolean': return v ? 'True' : 'False'; case 'string': return metinRepr(v); }
    if (d > 40) return '...';
    if (v instanceof Ondalik) return ondYaz(v.v);
    function r(x) { return x === v ? '[...]' : ben.repr(x, d + 1); }
    if (Array.isArray(v)) return '[' + v.map(r).join(', ') + ']';
    if (v instanceof Demet && v.vec) return '(' + js(v.a[0]).toFixed(2) + ',' + js(v.a[1]).toFixed(2) + ')';
    if (v instanceof Demet) return '(' + v.a.map(r).join(', ') + (v.a.length === 1 ? ',' : '') + ')';
    if (v instanceof Sozluk) return '{' + Array.from(v.m.values(), function (e) { return r(e[0]) + ': ' + r(e[1]); }).join(', ') + '}';
    if (v instanceof Kume) return v.m.size ? '{' + Array.from(v.m.values(), r).join(', ') + '}' : 'set()';
    if (v instanceof Aralik) return 'range(' + v.b + ', ' + v.s + (v.a !== 1 ? ', ' + v.a : '') + ')';
    if (v instanceof Nesne) {
      var f = this.bul(v.cls, '__repr__'); if (f) return this.cagirEsz(f, [v]);
      if (this.ististaMi(v.cls)) { var a = v.d.args ? v.d.args.a : []; return v.cls.ad + '(' + a.map(r).join(', ') + ')'; }
      return '<__main__.' + v.cls.ad + ' object>';
    }
    if (v instanceof Fonk) return '<function ' + v.ad + '>'; if (v instanceof Bagli) return '<bound method ' + (v.f.ad || '') + '>';
    if (v instanceof Yerlesik) return v.tip ? "<class '" + v.ad + "'>" : '<built-in function ' + v.ad + '>'; if (v instanceof Sinif) return "<class '" + (v.istisna ? '' : '__main__.') + v.ad + "'>";
    if (v instanceof Modul) return "<module '" + v.ad + "'>"; if (v instanceof Yineleyici) return '<' + (v.ad || 'generator') + ' object>';
    if (v._repr) return v._repr(this); return '<' + tipAdi(v) + ' object>';
  };
  function sabitYaz(x, p) {
    if (!isFinite(x)) return ondYaz(x); var y = p <= 15 ? yuvarla(x, p) : x;
    return (Object.is(y, -0) || (y === 0 && x < 0)) ? '-' + (0).toFixed(p) : Math.abs(y) < 1e21 ? y.toFixed(p) : String(BigInt(y)) + (p ? '.' + '0'.repeat(p) : '');
  }
  P.bicimle = function (v, cevir, spec) {
    if (cevir === 'r') v = this.repr(v); else if (cevir === 's') v = this.metin(v);
    if (!spec) return this.metin(v);
    var m = /^(?:(.)?([<>=^]))?([+\- ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([a-zA-Z%])?$/u.exec(spec);
    if (!m) throw hata('ValueError', 'Invalid format specifier', '":' + spec + '" geçerli bir yazım biçimi değil. Örnek: {sayi:.2f}');
    var dol = m[1] || ' ', yas = m[2], isr = m[3] || '-', gen = +(m[6] || 0), bin = m[7], has = m[8] === undefined ? null : +m[8], tur = m[9], g, neg = '';
    if (m[5] && !yas) { dol = '0'; yas = '='; }
    if (sayiMi(v) && tur !== 's' && !(typeof v === 'boolean' && !tur)) {
      var x = js(v), a = Math.abs(x);
      if (x < 0 || Object.is(x, -0)) neg = '-'; else if (isr !== '-') neg = isr;
      if (v instanceof Ondalik && (tur === 'd' || tur === 'x' || tur === 'b')) throw hata('ValueError', "Unknown format code '" + tur + "' for object of type 'float'", '":' + tur + '" yalnızca tam sayılar içindir. Ondalıklı sayıda .2f gibi bir biçim kullan.');
      if (tur === 'f' || tur === 'F') g = sabitYaz(a, has === null ? 6 : has); else if (tur === '%') g = sabitYaz(a * 100, has === null ? 6 : has) + '%';
      else if (tur === 'e') { g = a.toExponential(has === null ? 6 : has).replace(/e([+-])(\d)$/, 'e$10$2'); }
      else if (tur === 'x') g = a.toString(16); else if (tur === 'X') g = a.toString(16).toUpperCase(); else if (tur === 'b') g = a.toString(2); else if (tur === 'o') g = a.toString(8);
      else if (v instanceof Ondalik && has !== null) { g = ondYaz(Number(a.toPrecision(Math.max(1, has)))); if (tur === 'g' || g.slice(-2) === '.0' && has <= Math.floor(Math.log10(a || 1)) + 1) g = g.replace(/\.0$/, ''); }
      else if (tur === 'g') g = String(Number(a.toPrecision(6)));
      else g = v instanceof Ondalik ? ondYaz(a) : typeof v === 'bigint' ? String(v).replace('-', '') : String(a);
      if (bin) { var p = g.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, bin); g = p.join('.'); }
      if (!yas) yas = '>';
      if (yas === '=') { while (metinUz(g) + neg.length < gen) g = dol + g; return neg + g; }
      g = neg + g;
    } else {
      if (tur && tur !== 's') throw hata('ValueError', "Unknown format code '" + tur + "' for object of type '" + tipAdi(v) + "'", '":' + spec + '" sayılar içindir ama burada bir ' + turTr(v) + ' var.');
      g = this.metin(v); if (has !== null) g = (harfler(g) || g).slice(0, has); if (Array.isArray(g)) g = g.join('');
      if (!yas) yas = '<';
    }
    var u = metinUz(g), e = Math.max(0, gen - u);
    if (yas === '<') return g + dol.repeat(e); if (yas === '^') return dol.repeat(Math.floor(e / 2)) + g + dol.repeat(Math.ceil(e / 2)); return dol.repeat(e) + g;
  };

  /* ---------- tür yöntemleri ---------- */
  function mt(v, ad) { if (typeof v !== 'string') throw hata('TypeError', ad + '() argument must be str, not ' + tipAdi(v), ad + ' burada bir metin bekliyor ama ' + turTr(v) + ' geldi.'); return v; }
  function buyukHarf(s) { return s.toUpperCase(); }
  var HARF = /\p{L}/u;
  P.yontemler = {
    str: {
      upper: function (s) { return buyukHarf(s); }, lower: function (s) { return s.toLowerCase(); }, casefold: function (s) { return s.toLowerCase(); },
      capitalize: function (s) { var h = Array.from(s); return h.length ? buyukHarf(h[0]) + h.slice(1).join('').toLowerCase() : ''; },
      title: function (s) { return s.toLowerCase().replace(/\p{L}+/gu, function (k) { var h = Array.from(k); return h[0].toUpperCase() + h.slice(1).join(''); }); },
      swapcase: function (s) { return Array.from(s, function (c) { return c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase(); }).join(''); },
      strip: function (s, a) { return soy(soy(s, a[0], 0), a[0], 1); }, lstrip: function (s, a) { return soy(s, a[0], 0); }, rstrip: function (s, a) { return soy(s, a[0], 1); },
      split: function (s, a, kw) {
        var ay = a.length ? a[0] : kw && kw.sep, n = a.length > 1 ? a[1] : kw && kw.maxsplit !== undefined ? kw.maxsplit : -1;
        if (ay === undefined || ay === null) { s = s.replace(/^\s+/, ''); if (n < 0) { s = s.replace(/\s+$/, ''); return s ? s.split(/\s+/) : []; } var r = []; while (s && r.length < n) { var m = /^(\S+)\s*/.exec(s); r.push(m[1]); s = s.slice(m[0].length); } if (s) r.push(s); return r; }
        if (mt(ay, 'split') === '') throw hata('ValueError', 'empty separator', 'Boş metinle bölünmez. Harflere ayırmak için list(metin) kullan.');
        var p = s.split(ay); if (n >= 0 && p.length > n + 1) p = p.slice(0, n).concat(p.slice(n).join(ay)); return p;
      },
      splitlines: function (s) { var p = s.split('\n'); if (p[p.length - 1] === '') p.pop(); return p; },
      join: function (s, a) { return this.dizi(a[0]).map(function (x, i) { if (typeof x !== 'string') throw hata('TypeError', 'sequence item ' + i + ': expected str instance, ' + tipAdi(x) + ' found', 'join yalnızca metinleri birleştirir; listenin ' + i + '. elemanı bir ' + turTr(x) + '. Önce str(...) ile çevir.'); return x; }).join(s); },
      replace: function (s, a) { var n = a.length > 2 ? a[2] : -1, b = mt(a[0], 'replace'), c = mt(a[1], 'replace'); if (n < 0) return s.split(b).join(c); var p = s.split(b), r = p[0]; for (var i = 1; i < p.length; i++) r += (i <= n ? c : b) + p[i]; return r; },
      find: function (s, a) { var k = s.indexOf(mt(a[0], 'find'), a[1] || 0); return k < 0 ? -1 : metinUz(s.slice(0, k)); }, rfind: function (s, a) { return s.lastIndexOf(mt(a[0], 'rfind')); },
      index: function (s, a) { var i = s.indexOf(mt(a[0], 'index')); if (i < 0) throw hata('ValueError', 'substring not found', metinRepr(a[0]) + ' bu metnin içinde yok.'); return metinUz(s.slice(0, i)); },
      count: function (s, a) { return a[0] === '' ? metinUz(s) + 1 : s.split(mt(a[0], 'count')).length - 1; },
      startswith: function (s, a) { return a[0] instanceof Demet ? a[0].a.some(function (x) { return s.startsWith(x); }) : s.startsWith(mt(a[0], 'startswith')); }, endswith: function (s, a) { return a[0] instanceof Demet ? a[0].a.some(function (x) { return s.endsWith(x); }) : s.endsWith(mt(a[0], 'endswith')); },
      isdigit: function (s) { return /^\d+$/.test(s); }, isdecimal: function (s) { return /^\d+$/.test(s); }, isnumeric: function (s) { return /^\p{N}+$/u.test(s); }, isalpha: function (s) { return /^\p{L}+$/u.test(s); }, isalnum: function (s) { return /^[\p{L}\p{N}]+$/u.test(s); }, isspace: function (s) { return /^\s+$/.test(s); },
      isupper: function (s) { return HARF.test(s) && s === s.toUpperCase() && s !== s.toLowerCase(); }, islower: function (s) { return HARF.test(s) && s === s.toLowerCase() && s !== s.toUpperCase(); }, istitle: function (s) { return s !== '' && s === P.yontemler.str.title(s); },
      center: function (s, a) { var e = Math.max(0, a[0] - metinUz(s)), d = a[1] || ' ', sol = Math.floor(e / 2) + (e & a[0] & 1); return d.repeat(sol) + s + d.repeat(e - sol); },
      ljust: function (s, a) { return s + (a[1] || ' ').repeat(Math.max(0, a[0] - metinUz(s))); }, rjust: function (s, a) { return (a[1] || ' ').repeat(Math.max(0, a[0] - metinUz(s))) + s; },
      zfill: function (s, a) { var i = /^[+-]/.test(s) ? s[0] : ''; return i + s.slice(i.length).padStart(a[0] - i.length, '0'); },
      removeprefix: function (s, a) { return s.startsWith(a[0]) ? s.slice(a[0].length) : s; }, removesuffix: function (s, a) { return a[0] && s.endsWith(a[0]) ? s.slice(0, -a[0].length) : s; },
      partition: function (s, a) { var i = s.indexOf(a[0]); return new Demet(i < 0 ? [s, '', ''] : [s.slice(0, i), a[0], s.slice(i + a[0].length)]); },
      format: function (s, a, kw) {
        var ben = this, n = 0;
        return s.replace(/\{\{|\}\}|\{([^{}:!]*)(?:!([rs]))?(?::([^{}]*))?\}/g, function (h, ad, c, sp) {
          if (h === '{{') return '{'; if (h === '}}') return '}'; var v = ad === '' ? a[n++] : /^\d+$/.test(ad) ? a[+ad] : kw && kw[ad];
          if (v === undefined) throw hata('IndexError', 'Replacement index ' + (ad || n - 1) + ' out of range for positional args tuple', 'Metindeki {} sayısı kadar değer verilmemiş.'); return ben.bicimle(v, c || null, sp || '');
        });
      }
    },
    list: {
      append: function (l, a) { if (a.length !== 1) throw hata('TypeError', 'list.append() takes exactly one argument (' + a.length + ' given)', 'append tek seferde tek eleman ekler.'); l.push(a[0]); return null; },
      extend: function (l, a) { this.dizi(a[0]).slice().forEach(function (x) { l.push(x); }); return null; },
      insert: function (l, a) { var i = this.tam(a[0]); if (i < 0) i = Math.max(0, i + l.length); l.splice(i, 0, a[1]); return null; },
      remove: function (l, a) { for (var i = 0; i < l.length; i++) if (this.esit(l[i], a[0])) { l.splice(i, 1); return null; } throw hata('ValueError', 'list.remove(x): x not in list', this.repr(a[0]) + ' listede yok, o yüzden çıkarılamaz.'); },
      pop: function (l, a) { if (!l.length) throw hata('IndexError', 'pop from empty list', 'Liste boş; çıkarılacak eleman kalmamış.'); var i = a.length ? this.tam(a[0]) : l.length - 1; if (i < 0) i += l.length; if (i < 0 || i >= l.length) throw hata('IndexError', 'pop index out of range', 'Listede ' + a[0] + ' numaralı eleman yok.'); return l.splice(i, 1)[0]; },
      index: function (l, a) { for (var i = a[1] || 0; i < l.length; i++) if (this.esit(l[i], a[0])) return i; throw hata('ValueError', this.repr(a[0]) + ' is not in list', this.repr(a[0]) + ' listede yok.'); },
      count: function (l, a) { var n = 0; for (var i = 0; i < l.length; i++) if (this.esit(l[i], a[0])) n++; return n; },
      sort: function (l, a, kw) { var s = this.sirala(l, kw); for (var i = 0; i < s.length; i++) l[i] = s[i]; return null; },
      reverse: function (l) { l.reverse(); return null; }, copy: function (l) { return l.slice(); }, clear: function (l) { l.length = 0; return null; }
    },
    tuple: { index: function (t, a) { return P.yontemler.list.index.call(this, t.a, a); }, count: function (t, a) { return P.yontemler.list.count.call(this, t.a, a); } },
    dict: {
      keys: function (d) { return Array.from(d.m.values(), function (e) { return e[0]; }); }, values: function (d) { return Array.from(d.m.values(), function (e) { return e[1]; }); },
      items: function (d) { return Array.from(d.m.values(), function (e) { return new Demet([e[0], e[1]]); }); }, get: function (d, a) { var v = d.al(a[0]); return v === undefined ? (a.length > 1 ? a[1] : null) : v; },
      pop: function (d, a) { var v = d.al(a[0]); if (v === undefined) { if (a.length > 1) return a[1]; this.alt(d, a[0]); } d.m.delete(anahtar(a[0])); return v; },
      update: function (d, a, kw) { if (a[0] instanceof Sozluk) a[0].m.forEach(function (e) { d.koy(e[0], e[1]); }); if (kw) for (var k in kw) d.koy(k, kw[k]); return null; },
      setdefault: function (d, a) { var v = d.al(a[0]); if (v === undefined) { v = a.length > 1 ? a[1] : null; d.koy(a[0], v); } return v; }, clear: function (d) { d.m.clear(); return null; }, copy: function (d) { var s = new Sozluk(); d.m.forEach(function (e) { s.koy(e[0], e[1]); }); return s; }
    },
    set: {
      add: function (k, a) { k.ekle(a[0]); return null; }, discard: function (k, a) { k.m.delete(anahtar(a[0])); return null; }, clear: function (k) { k.m.clear(); return null; },
      remove: function (k, a) { if (!k.m.delete(anahtar(a[0]))) throw hata('KeyError', this.repr(a[0]), this.repr(a[0]) + ' kümede yok.'); return null; },
      union: function (k, a) { return this.yabit(k, this.kume(this.dizi(a[0]))); }, intersection: function (k, a) { return this.vebit(k, this.kume(this.dizi(a[0]))); }, difference: function (k, a) { return this.cikar(k, this.kume(this.dizi(a[0]))); }, copy: function (k) { return this.kume(this.dizi(k)); }
    },
    float: { is_integer: function (x) { return Number.isInteger(x.v); } }, int: { bit_length: function (x) { return x === 0 ? 0 : x.toString(2).replace('-', '').length; } }, range: {}
  };
  function soy(s, k, son) { var h = Array.from(s), t = function (c) { return k === undefined || k === null ? /\s/.test(c) : k.indexOf(c) >= 0; }; if (son) { while (h.length && t(h[h.length - 1])) h.pop(); } else { var i = 0; while (i < h.length && t(h[i])) i++; h = h.slice(i); } return h.join(''); }
  P.sirala = function (d, kw) {
    var ben = this, k = kw && kw.key, r = d.map(function (x) { return [k ? ben.cagirEsz(k, [x]) : x, x]; }), ters = kw && ben.dogru(kw.reverse === undefined ? false : kw.reverse);
    r.sort(function (a, b) { if (ters) { return ben.kucuk(b[0], a[0]) ? -1 : ben.kucuk(a[0], b[0]) ? 1 : 0; } return ben.kucuk(a[0], b[0]) ? -1 : ben.kucuk(b[0], a[0]) ? 1 : 0; });
    return r.map(function (x) { return x[1]; });
  };

  /* ---------- yerleşik komutlar ---------- */
  function yerlesikKur() {
    var Y = Object.create(null);
    function ek(ad, fn, sec) { Y[ad] = new Yerlesik(ad, fn, sec); }
    P.yerlesik = Y;
    CK.yerlesikEkle = ek;
    var T = { tip: true };
    /* bu işlevler "this" yerine etkin ortamı kullanır */
    function R() { return CK.etkin; }
    ek('print', function (a, kw) {
      var r = R(), sep = ' ', end = '\n';
      if (kw) { for (var k in kw) if (['sep', 'end', 'flush', 'file'].indexOf(k) < 0) throw hata('TypeError', "print() got an unexpected keyword argument '" + k + "'", 'print komutunun "' + k + '" diye bir ayarı yok; sep ve end var.'); if (kw.sep !== undefined && kw.sep !== null) sep = kw.sep; if (kw.end !== undefined && kw.end !== null) end = kw.end; }
      var s = ''; for (var i = 0; i < a.length; i++) s += (i ? sep : '') + r.metin(a[i]);
      r.konak.yaz && r.konak.yaz(s + end); return null;
    });
    Y.input = new Yerlesik('input', null, { hizli: false, gen: function* (a) { var c = yield { t: 'girdi', ist: a.length ? R().metin(a[0]) : '' }; if (c === null || c === undefined) throw hata('EOFError', 'EOF when reading a line', 'Program bir cevap bekliyordu ama cevap gelmedi.'); return c; } });
    ek('int', function (a, kw) {
      if (!a.length) return 0; var v = a[0], r = R();
      if (typeof v === 'number' || typeof v === 'bigint') return v; if (typeof v === 'boolean') return +v;
      if (v instanceof Ondalik) { if (!isFinite(v.v)) throw hata('OverflowError', 'cannot convert float infinity to integer', 'Sonsuz bir sayı tam sayıya çevrilemez.'); var t = Math.trunc(v.v); return Number.isSafeInteger(t) ? t + 0 : norm(BigInt(t)); }
      if (typeof v === 'string') {
        var b = a.length > 1 ? r.tam(a[1]) : kw && kw.base || 10, s = v.trim().replace(/(\d)_(?=\d)/g, '$1');
        if (b === 10 && /^[+-]?\d+$/.test(s)) { var n = Number(s); return Number.isSafeInteger(n) ? n + 0 : norm(BigInt(s.replace('+', ''))); }
        if (b !== 10) { var z = parseInt(s, b); if (z === z && /^[+-]?[0-9a-zA-Z]+$/.test(s)) return z; }
        throw hata('ValueError', 'invalid literal for int() with base ' + b + ': ' + metinRepr(v), s === '' ? 'Boş bir cevap sayıya çevrilemez.' : /^[+-]?\d*[.,]\d+$/.test(s) ? metinRepr(v) + ' ondalıklı bir sayı. int yerine float(...) kullan' + (s.indexOf(',') >= 0 ? ' ve virgül yerine nokta yaz' : '') + '.' : metinRepr(v) + ' yalnızca rakamlardan oluşmuyor, o yüzden tam sayıya çevrilemedi.');
      }
      throw hata('TypeError', "int() argument must be a string, a bytes-like object or a real number, not '" + tipAdi(v) + "'", v === null ? 'Değer boş (None); soru kutusu kapatılmış olabilir.' : 'Bir ' + turTr(v) + ' sayıya çevrilemez.');
    }, T);
    ek('float', function (a) {
      if (!a.length) return O(0); var v = a[0]; if (sayiMi(v)) return O(js(v));
      if (typeof v === 'string') { var s = v.trim().replace(/(\d)_(?=\d)/g, '$1'); if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) return O(parseFloat(s)); if (/^[+-]?inf(inity)?$/i.test(s)) return O(s[0] === '-' ? -Infinity : Infinity); if (/^nan$/i.test(s)) return O(NaN); throw hata('ValueError', 'could not convert string to float: ' + metinRepr(v), s === '' ? 'Boş bir cevap sayıya çevrilemez.' : s.indexOf(',') >= 0 ? 'Python\'da ondalık işareti virgül değil noktadır: ' + s.replace(',', '.') : metinRepr(v) + ' sayıya çevrilemedi.'); }
      throw hata('TypeError', "float() argument must be a string or a real number, not '" + tipAdi(v) + "'", 'Bir ' + turTr(v) + ' sayıya çevrilemez.');
    }, T);
    ek('str', function (a) { return a.length ? R().metin(a[0]) : ''; }, T); ek('repr', function (a) { return R().repr(a[0]); }); ek('bool', function (a) { return a.length ? R().dogru(a[0]) : false; }, T);
    ek('len', function (a) {
      var v = a[0]; if (typeof v === 'string') return metinUz(v); if (Array.isArray(v)) return v.length; if (v instanceof Demet) return v.a.length; if (v instanceof Sozluk || v instanceof Kume) return v.m.size; if (v instanceof Aralik) return v.n; if (v && v._uzun) return v._uzun();
      if (v instanceof Nesne) { var f = R().bul(v.cls, '__len__'); if (f) return R().cagirEsz(f, [v]); }
      throw hata('TypeError', "object of type '" + tipAdi(v) + "' has no len()", 'Bir ' + turTr(v) + ' için uzunluk olmaz. Kaç basamaklı olduğunu merak ediyorsan len(str(...)) yaz.');
    });
    ek('range', function (a) {
      var r = R(); if (!a.length) throw hata('TypeError', 'range expected at least 1 argument, got 0', 'range kaça kadar sayacağını bilmek ister: range(10)');
      a = a.map(function (x) { return r.tam(x, 'range için'); }); if (a.length > 2 && a[2] === 0) throw hata('ValueError', 'range() arg 3 must not be zero', 'Adım 0 olursa sayma hiç ilerlemez.');
      return a.length === 1 ? new Aralik(0, a[0], 1) : new Aralik(a[0], a[1], a.length > 2 ? a[2] : 1);
    }, T);
    ek('abs', function (a) { var v = a[0]; if (v instanceof Ondalik) return O(Math.abs(v.v)); if (typeof v === 'bigint') return v < 0n ? -v : v; return Math.abs(R().say(v)); });
    function uc(ad, k) {
      ek(ad, function (a, kw) {
        var r = R(), d = a.length === 1 ? r.dizi(a[0]) : a; if (!d.length) { if (kw && kw.default !== undefined) return kw.default; throw hata('ValueError', ad + '() iterable argument is empty', 'Boş bir listenin en ' + (k ? 'büyüğü' : 'küçüğü') + ' olmaz.'); }
        var key = kw && kw.key ? function (x) { return r.cagirEsz(kw.key, [x]); } : function (x) { return x; }, en = d[0], ek2 = key(en);
        for (var i = 1; i < d.length; i++) { var q = key(d[i]); if (k ? r.buyuk(q, ek2) : r.kucuk(q, ek2)) { en = d[i]; ek2 = q; } } return en;
      });
    }
    uc('min', 0); uc('max', 1);
    ek('sum', function (a, kw) { var r = R(), t = a.length > 1 ? a[1] : kw && kw.start || 0; r.dizi(a[0]).forEach(function (x) { t = r.topla(t, x); }); return t; });
    ek('round', function (a, kw) { var r = R(), n = a.length > 1 ? a[1] : kw && kw.ndigits; if (n === undefined || n === null) { if (typeof a[0] === 'number') return a[0]; var y = yuvarla(r.say(a[0]), 0); return Number.isSafeInteger(y) ? y + 0 : norm(BigInt(y)); } if (a[0] instanceof Ondalik) return O(yuvarla(a[0].v, r.tam(n))); return yuvarla(r.say(a[0]), r.tam(n)); });
    ek('sorted', function (a, kw) { return R().sirala(R().dizi(a[0]).slice(), kw); });
    function yin(ad, d) { var y = new Yineleyici(d[Symbol.iterator]()); y.ad = ad; return y; }
    ek('reversed', function (a) { return yin('reversed', R().dizi(a[0]).slice().reverse()); }, T);
    ek('enumerate', function (a, kw) { var b = a.length > 1 ? a[1] : kw && kw.start || 0; return yin('enumerate', R().dizi(a[0]).map(function (x, i) { return new Demet([b + i, x]); })); }, T);
    ek('zip', function (a) { var r = R(), d = a.map(function (x) { return r.dizi(x); }), n = d.length ? Math.min.apply(null, d.map(function (x) { return x.length; })) : 0, s = []; for (var i = 0; i < n; i++) s.push(new Demet(d.map(function (x) { return x[i]; }))); return yin('zip', s); }, T);
    ek('map', function (a) { var r = R(), d = a.slice(1).map(function (x) { return r.dizi(x); }), s = []; for (var i = 0; i < Math.min.apply(null, d.map(function (x) { return x.length; })); i++) s.push(r.cagirEsz(a[0], d.map(function (x) { return x[i]; }))); return yin('map', s); }, T);
    ek('filter', function (a) { var r = R(); return yin('filter', r.dizi(a[1]).filter(function (x) { return r.dogru(a[0] === null ? x : r.cagirEsz(a[0], [x])); })); }, T);
    ek('any', function (a) { var r = R(); return r.dizi(a[0]).some(function (x) { return r.dogru(x); }); }); ek('all', function (a) { var r = R(); return r.dizi(a[0]).every(function (x) { return r.dogru(x); }); });
    ek('list', function (a) { return a.length ? R().dizi(a[0]).slice() : []; }, T); ek('tuple', function (a) { return new Demet(a.length ? R().dizi(a[0]).slice() : []); }, T); ek('set', function (a) { return R().kume(a.length ? R().dizi(a[0]) : []); }, T);
    ek('dict', function (a, kw) { var r = R(), s = new Sozluk(); if (a[0] instanceof Sozluk) a[0].m.forEach(function (e) { s.koy(e[0], e[1]); }); else if (a.length) r.dizi(a[0]).forEach(function (p) { var q = r.ac(p, 2, -1); s.koy(q[0], q[1]); }); if (kw) for (var k in kw) s.koy(k, kw[k]); return s; }, T);
    ek('type', function (a) { var v = a[0]; if (v instanceof Nesne) return v.cls; return Y[tipAdi(v)] || new Yerlesik(tipAdi(v), null, T); }, T); ek('object', function () { return new Nesne(new Sinif('object', [], Object.create(null))); }, T);
    ek('isinstance', function (a) {
      var r = R(); function bir(c) { if (c instanceof Demet) return c.a.some(bir); if (c instanceof Sinif) return a[0] instanceof Nesne && r.altSinif(a[0].cls, c); if (c === Y.object) return true; var t = tipAdi(a[0]); return c.ad === t || c.ad === 'int' && t === 'bool'; } return bir(a[1]);
    });
    ek('ord', function (a) { var s = mt(a[0], 'ord'); if (metinUz(s) !== 1) throw hata('TypeError', 'ord() expected a character, but string of length ' + metinUz(s) + ' found', 'ord tek bir harf ister; sen ' + metinUz(s) + ' harflik metin verdin.'); return s.codePointAt(0); });
    ek('chr', function (a) { var n = R().tam(a[0], 'chr için'); if (n < 0 || n > 0x10ffff) throw hata('ValueError', 'chr() arg not in range(0x110000)', 'Bu numarada bir karakter yok.'); return String.fromCodePoint(n); });
    ek('divmod', function (a) { var r = R(); return new Demet([r.tbol(a[0], a[1]), r.mod(a[0], a[1])]); }); ek('pow', function (a) { var r = R(); return a.length > 2 ? r.mod(r.us(a[0], a[1]), a[2]) : r.us(a[0], a[1]); });
    ek('hex', function (a) { var n = R().tam(a[0]); return (n < 0 ? '-' : '') + '0x' + Math.abs(n).toString(16); }); ek('bin', function (a) { var n = R().tam(a[0]); return (n < 0 ? '-' : '') + '0b' + Math.abs(n).toString(2); }); ek('oct', function (a) { var n = R().tam(a[0]); return (n < 0 ? '-' : '') + '0o' + Math.abs(n).toString(8); });
    ek('id', function (a) { return a[0] && typeof a[0] === 'object' ? 1000 + kimlik(a[0]) : 1; }); ek('callable', function (a) { var f = a[0]; return f instanceof Fonk || f instanceof Yerlesik || f instanceof Bagli || f instanceof Sinif; });
    ek('getattr', function (a) { try { return R().ozn(a[0], a[1]); } catch (h) { if (a.length > 2 && h instanceof PyHata) return a[2]; throw h; } }); ek('hasattr', function (a) { try { R().ozn(a[0], a[1]); return true; } catch (h) { return false; } }); ek('setattr', function (a) { R().oznKoy(a[0], a[1], a[2]); return null; });
    ek('iter', function (a) { var d = R().yinele(a[0]); return new Yineleyici(d[Symbol.iterator]()); });
    ek('next', function (a) { if (!(a[0] instanceof Yineleyici)) throw hata('TypeError', "'" + tipAdi(a[0]) + "' object is not an iterator", 'next yalnızca iter(...) ile hazırlanan şeylerde çalışır.'); var r = a[0].it.next(); if (r.done) { if (a.length > 1) return a[1]; throw hata('StopIteration', '', 'Sırada başka eleman kalmadı.'); } return r.value; });
    ek('format', function (a) { return R().bicimle(a[0], null, a[1] || ''); }); ek('dir', function (a) { return a.length ? R().oznAdlari(a[0]).sort() : Object.keys(R().G).sort(); });
    ek('exit', function () { throw hata('SystemExit', '', ''); }); ek('quit', function () { throw hata('SystemExit', '', ''); });
    Y.eval = new Yerlesik('eval', null, { hizli: false, gen: function* (a) { var c, r = R(); if (typeof a[0] !== 'string') throw hata('TypeError', 'eval() arg 1 must be a string, bytes or code object', 'eval bir metni işlem gibi hesaplar; tırnaklı bir metin ver.'); try { c = CK.derleIfade(CK.ayristirIfade(a[0])); } catch (h) { if (h instanceof CK.SozdizimiHatasi) throw hata('SyntaxError', h.en, 'eval, ' + metinRepr(a[0]) + ' metnini bir işlem olarak anlayamadı.'); throw h; } return yield* c.calis(r, r.G, c.sabit); } });
    ek('open', function () { throw hata('OSError', 'files are not available in the browser', 'Tarayıcının içindeki Python dosya açamaz. Bunu bilgisayarına kurduğun Python\'da dene.'); });
    Object.keys(IST).forEach(function (k) { Y[k] = IST[k]; });
  }
  yerlesikKur();
  CK.yardim = { js: js, sayiMi: sayiMi, O: O, turTr: turTr, metinUz: metinUz, anahtar: anahtar, yuvarla: yuvarla, sayi: function (x) { return Number.isInteger(x) ? x : O(x); } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
