/* ÇizgiKod — turtle modülü: kaplumbağanın aklı (kaplumbaga.js) ve tuvali (Sahneci). */
(function (kok) {
  'use strict';
  var CK = kok.CK, Yer = CK.Yerlesik, hata = CK.hata, h = CK.yardim, O = h.O, Demet = CK.Demet, Sinif = CK.Sinif, Nesne = CK.Nesne;

  /* ---------- renkler ---------- */
  var ADLAR = 'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen';
  var RENK = {}; ADLAR.split(' ').forEach(function (a) { RENK[a] = 1; });
  var EK = { violetred: '#d02090', navyblue: '#000080', lightgoldenrod: '#eedd82', lightslateblue: '#8470ff' };
  var RENK_TR = { 'kırmızı': 'red', kirmizi: 'red', mavi: 'blue', 'yeşil': 'green', yesil: 'green', 'sarı': 'yellow', sari: 'yellow', turuncu: 'orange', mor: 'purple', pembe: 'pink', siyah: 'black', beyaz: 'white', gri: 'gray', kahverengi: 'brown', lacivert: 'navy', turkuaz: 'turquoise', eflatun: 'orchid', bej: 'beige', 'altın': 'gold', bordo: 'maroon' };
  CK.RENK_TR = RENK_TR; CK.RENKLER = Object.keys(RENK);
  CK.renkCoz = function (ad) { var k = String(ad).toLowerCase().replace(/ /g, ''); if (RENK[k]) return k; if (EK[k]) return EK[k]; if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(k)) return k; return null; };

  function renkAl(R, S, a, ad) {
    var v = a.length === 1 ? a[0] : new Demet(a);
    if (typeof v === 'string') {
      var c = CK.renkCoz(v); if (c) return { css: c, py: v };
      var tr = RENK_TR[v.toLowerCase()] || RENK_TR[v.toLocaleLowerCase('tr')], y = tr || CK.yakin(v.toLowerCase(), CK.RENKLER);
      throw hata('TurtleGraphicsError', 'bad color string: ' + v, '"' + v + '" diye bir renk tanımıyorum. Renk adları İngilizce yazılır' + (y ? '; "' + y + '" dene.' : '. Örnek: "red", "blue", "orange"'));
    }
    if (v instanceof Demet || Array.isArray(v)) {
      var d = R.dizi(v).map(function (x) { return R.say(x, 'Renk'); });
      if (d.length !== 3) throw hata('TurtleGraphicsError', 'bad color arguments: ' + R.repr(v), 'Renk için ya tek bir ad ya da üç sayı (kırmızı, yeşil, mavi) gerekir.');
      if (d.some(function (x) { return x < 0 || x > S.mod; })) throw hata('TurtleGraphicsError', 'bad color sequence: ' + R.repr(v), S.mod === 1 ? 'Turtle başta sayıları 0 ile 1 arasında bekler. 0–255 kullanmak için en üste turtle.colormode(255) yaz.' : 'Renk sayıları 0 ile 255 arasında olmalı.');
      return { css: 'rgb(' + d.map(function (x) { return Math.round(x / S.mod * 255); }).join(',') + ')', py: v instanceof Demet ? v : new Demet(v) };
    }
    throw hata('TurtleGraphicsError', 'bad color arguments: ' + R.repr(v), 'Renk, tırnak içinde bir ad olmalı: "red"');
  }

  /* ---------- sahne ---------- */
  function Sahne() {
    this.w = 600; this.h = 600; this.ops = []; this.kaplar = []; this.bg = { css: 'white', py: 'white' }; this.bgDegisti = false; this.mod = 1; this.iz = 1; this.surum = 0; this.yeniden = false;
    this.tik = {}; this.tus = {}; this.birak = {}; this.herTus = null; this.zaman = []; this.dinle = false; this.guncelle = false; this.baslik = '';
  }
  CK.Sahne = Sahne;
  Sahne.prototype.canli = function () {
    if (this.zaman.length) return true; for (var a in this.tik) if (this.tik[a].length) return true;
    if (this.dinle) { for (a in this.tus) return true; for (a in this.birak) return true; if (this.herTus) return true; }
    return this.kaplar.some(function (k) { return k.tik || k.surukle; });
  };
  CK.sahneAl = function (R) { if (!R.sahne) R.sahne = new Sahne(); return R.sahne; };

  function Kap(S) { this.S = S; this.no = S.kaplar.length; S.kaplar.push(this); this.sifirla(); this.sekil = null; this.olcek = [1, 1, 1]; this.tik = null; this.surukle = null; }
  Kap.prototype.sifirla = function () {
    this.x = 0; this.y = 0; this.tx = 0; this.ty = 0; this.a = 0; this.kalem = true; this.r = { css: 'black', py: 'black' }; this.d = { css: 'black', py: 'black' }; this.renkli = false; this.k = 1; this.hiz = 3; this.gorunur = true; this.dolgu = null; this.gec = []; this.yarim = null; this.cx = this.cy = this.ca = null;
  };
  Kap.prototype.durum = function () { return { x: this.x, y: this.y, a: this.a, kalem: this.kalem, r: this.r, d: this.d, k: this.k, hiz: this.hiz, gorunur: this.gorunur, dolgu: this.dolgu && { b: this.dolgu.b, p: this.dolgu.p.slice() } }; };
  Kap.prototype.kaydet = function (op) { this.gec.push({ d: this.onceki || this.durum(), op: op }); if (this.gec.length > 1200) this.gec.shift(); this.onceki = null; };

  function mod360(a) { a %= 360; return a < 0 ? a + 360 : a; }
  function temiz(v) { var y = Math.round(v * 1e10) / 1e10; return y === 0 ? 0 : v; }

  function ekleOp(k, op) { op.no = k.no; k.S.ops.push(op); if (k.S.ops.length > 60000) { k.S.ops.splice(0, 5000); k.S.yeniden = true; } return op; }

  /* bir yol boyunca ilerle; canlı sahnede aradaki kareler çizilir */
  function* yolGit(R, k, p, ms, acilar) {
    var S = k.S, op = null; k.onceki = k.durum();
    if (S.iz !== 0) {
      var kal = k.kalem ? { t: 'yol', p: p, r: k.r.css, k: k.k } : null; k.yarim = kal;
      yield { t: 'anim', ms: ms, f: function (o) {
        var n = p.length - 1, q = Math.min(n - 1e-9, o * n), i = Math.max(0, Math.floor(q)), z = q - i;
        k.cx = p[i][0] + (p[i + 1][0] - p[i][0]) * z; k.cy = p[i][1] + (p[i + 1][1] - p[i][1]) * z; k.cn = i; if (acilar) k.ca = acilar[0] + (acilar[1] - acilar[0]) * o;
      } };
      k.yarim = null; k.cx = k.cy = k.ca = null;
    }
    var s = p[p.length - 1]; k.x = temiz(s[0]); k.y = temiz(s[1]); if (acilar) k.a = mod360(acilar[1]);
    if (k.dolgu) for (var i = 1; i < p.length; i++) k.dolgu.p.push(p[i]);
    if (k.kalem) op = ekleOp(k, { t: 'yol', p: p, r: k.r.css, k: k.k, renk: k.r.py });
    S.surum++; k.kaydet(op);
  }
  function msYol(k, m) { if (k.hiz === 0) return 1.6; return (1 + Math.floor(Math.sqrt(m * m) / (3 * Math.pow(1.1, k.hiz) * k.hiz))) * 10; }
  function msDon(k, a) { if (k.hiz === 0) return 0; return (1 + Math.floor(Math.abs(a) / (3 * k.hiz))) * 10; }
  function* ileri(R, k, m) { var a = k.a * Math.PI / 180; yield* yolGit(R, k, [[k.x, k.y], [k.x + Math.cos(a) * m, k.y + Math.sin(a) * m]], msYol(k, m)); k.tx = k.ty = 0; return null; }
  function* don(R, k, a) {
    k.onceki = k.durum(); var b = k.a, ms = msDon(k, a);
    if (k.S.iz !== 0 && ms) { yield { t: 'anim', ms: ms, f: function (o) { k.ca = b + a * o; } }; k.ca = null; }
    k.a = mod360(b + a); k.S.surum++; k.kaydet(null); return null;
  }
  function* var_(R, k, x, y, tx, ty) { yield* yolGit(R, k, [[k.x, k.y], [x, y]], msYol(k, Math.hypot(x - k.x, y - k.y))); k.x = x; k.y = y; k.tx = tx; k.ty = ty; return null; }

  function kapOf(R, s) {
    if (!(s instanceof Nesne) || !s.k) throw hata('AttributeError', "'" + CK.tipAdi(s) + "' object has no attribute '_mode'", 'Kaplumbağa henüz hazır değil. Sınıfının __init__ yönteminde önce super().__init__() çağır.');
    return s.k;
  }
  function sayi(R, a, i, kw, ad, ne) {
    var v = i < a.length ? a[i] : kw && kw[ad]; if (v === undefined) throw hata('TypeError', ne + "() missing 1 required positional argument: '" + ad + "'", ne + ' komutunun parantezi boş kalmış. İçine bir sayı yaz: ' + ne + '(' + (ne === 'left' || ne === 'right' ? '90' : '100') + ')');
    return R.say(v, ne);
  }
  function tamMi(v) { return typeof v === 'number' ? 1 : 0; }
  function vec(x, y, tx, ty) { var d = new Demet([tx ? x : O(x), ty ? y : O(y)]); d.vec = true; return d; }
  function xy(R, a, ne) {
    var x = a[0], y = a[1];
    if (a.length === 1) { if (x instanceof Nesne && x.k) return [x.k.x, x.k.y, x.k.tx, x.k.ty]; if (!(x instanceof Demet) && !Array.isArray(x)) throw hata('TypeError', "'" + CK.tipAdi(x) + "' object is not subscriptable", ne + ' iki sayı ister: ' + ne + '(x, y)'); var d = R.dizi(x); x = d[0]; y = d[1]; }
    if (a.length === 0) throw hata('TypeError', ne + "() missing 1 required positional argument: 'x'", ne + ' iki sayı ister: ' + ne + '(x, y)');
    return [R.say(x, ne), R.say(y, ne), tamMi(x), tamMi(y)];
  }

  /* komut tablosu: [işlev, üreteç mi] — her işlev (R, k, a, kw, ben) alır */
  var K = {};
  function kom(adlar, f, g) { adlar.split(' ').forEach(function (ad) { K[ad] = { f: f, g: !!g, ad: adlar.split(' ')[0] }; }); }
  kom('forward fd', function (R, k, a, kw) { return ileri(R, k, sayi(R, a, 0, kw, 'distance', 'forward')); }, 1);
  kom('backward back bk', function (R, k, a, kw) { return ileri(R, k, -sayi(R, a, 0, kw, 'distance', 'backward')); }, 1);
  kom('left lt', function (R, k, a, kw) { return don(R, k, sayi(R, a, 0, kw, 'angle', 'left')); }, 1);
  kom('right rt', function (R, k, a, kw) { return don(R, k, -sayi(R, a, 0, kw, 'angle', 'right')); }, 1);
  kom('goto setpos setposition', function (R, k, a) { var p = xy(R, a, 'goto'); return var_(R, k, p[0], p[1], p[2], p[3]); }, 1);
  kom('teleport', function (R, k, a, kw) { k.onceki = k.durum(); var x = a.length ? a[0] : kw && kw.x, y = a.length > 1 ? a[1] : kw && kw.y; if (x !== undefined && x !== null) { k.x = R.say(x); k.tx = tamMi(x); } if (y !== undefined && y !== null) { k.y = R.say(y); k.ty = tamMi(y); } k.S.surum++; k.kaydet(null); return null; });
  kom('setx', function (R, k, a) { return var_(R, k, sayi(R, a, 0, null, 'x', 'setx'), k.y, tamMi(a[0]), k.ty); }, 1);
  kom('sety', function (R, k, a) { return var_(R, k, k.x, sayi(R, a, 0, null, 'y', 'sety'), k.tx, tamMi(a[0])); }, 1);
  kom('setheading seth', function (R, k, a) { var d = mod360(sayi(R, a, 0, null, 'to_angle', 'setheading') - k.a); if (d > 180) d -= 360; return don(R, k, d); }, 1);
  kom('home', function* (R, k) { yield* var_(R, k, 0, 0, 1, 1); var d = mod360(-k.a); if (d > 180) d -= 360; yield* don(R, k, d); return null; }, 1);
  kom('circle', function (R, k, a, kw) {
    var r = sayi(R, a, 0, kw, 'radius', 'circle'), e = a.length > 1 ? a[1] : kw && kw.extent, s = a.length > 2 ? a[2] : kw && kw.steps; e = e === undefined || e === null ? 360 : R.say(e); s = s === undefined || s === null ? 0 : R.tam(s, 'steps için');
    var n = s || Math.max(4, Math.ceil(Math.min(72, 12 + Math.abs(r) / 3) * Math.abs(e) / 360)), w = e / n, b = k.a, p = [[k.x, k.y]], x = k.x, y = k.y, l = 2 * r * Math.sin(w * Math.PI / 360), q = b + w / 2;
    if (r < 0) { l = -l; q = b - w / 2; } if (r < 0) l = 2 * Math.abs(r) * Math.sin(w * Math.PI / 360);
    for (var i = 0; i < n; i++) { x += Math.cos(q * Math.PI / 180) * l; y += Math.sin(q * Math.PI / 180) * l; q += r < 0 ? -w : w; p.push([x, y]); }
    if (!s && Math.abs(e) === 360) p[p.length - 1] = [k.x, k.y];
    var gn = 1 + Math.floor(Math.min(11 + Math.abs(r) / 6, 59) * Math.abs(e) / 360), ms = k.hiz === 0 ? 3 : gn * 36 / k.hiz;
    return (function* () { yield* yolGit(R, k, p, ms, [b, b + (r < 0 ? -e : e)]); k.tx = k.ty = 0; return null; })();
  }, 1);
  kom('dot', function (R, k, a) {
    var d, r = k.r; if (a.length && !(a[0] === null) && h.sayiMi(a[0])) { d = R.say(a[0]); if (a.length > 1) r = renkAl(R, k.S, a.slice(1)); } else { d = k.k + Math.max(k.k, 4); if (a.length > 1) r = renkAl(R, k.S, a.slice(1)); else if (a.length) r = renkAl(R, k.S, a); }
    k.onceki = k.durum(); k.kaydet(ekleOp(k, { t: 'nokta', x: k.x, y: k.y, d: d, r: r.css, renk: r.py })); k.S.surum++; return null;
  });
  kom('stamp', function (R, k) { k.onceki = k.durum(); var no = (k.S.damga = (k.S.damga || 5) + 1); k.kaydet(ekleOp(k, { t: 'damga', x: k.x, y: k.y, a: k.a, r: k.r.css, d: k.d.css, sekil: k.sekil, olcek: k.olcek, damga: no })); k.S.surum++; return no; });
  kom('clearstamp', function (R, k, a) { k.S.ops = k.S.ops.filter(function (o) { return o.damga !== a[0]; }); k.S.yeniden = true; return null; });
  kom('clearstamps', function (R, k) { k.S.ops = k.S.ops.filter(function (o) { return !(o.t === 'damga' && o.no === k.no); }); k.S.yeniden = true; return null; });
  kom('undo', function (R, k) { var g = k.gec.pop(); if (!g) return null; if (g.op) { var i = k.S.ops.lastIndexOf(g.op); if (i >= 0) k.S.ops.splice(i, 1); } for (var a in g.d) k[a] = g.d[a]; k.S.yeniden = true; k.S.surum++; return null; });
  kom('speed', function (R, k, a) {
    if (!a.length || a[0] === null) return k.hiz; var v = a[0], ad = { fastest: 0, fast: 10, normal: 6, slow: 3, slowest: 1 };
    if (typeof v === 'string') { if (!(v in ad)) throw hata('TypeError', "'<' not supported between instances of 'float' and 'str'", 'speed ya 0–10 arası bir sayı ya da "fastest", "fast", "normal", "slow", "slowest" alır.'); v = ad[v]; } else { v = R.say(v, 'speed'); v = v > 0.5 && v < 10.5 ? Math.round(v) : 0; }
    k.hiz = v; return null;
  });
  kom('position pos', function (R, k) { return vec(k.x, k.y, k.tx, k.ty); }); kom('xcor', function (R, k) { return k.tx ? k.x : O(k.x); }); kom('ycor', function (R, k) { return k.ty ? k.y : O(k.y); }); kom('heading', function (R, k) { return O(k.a); });
  kom('towards', function (R, k, a) { var p = xy(R, a, 'towards'); return O(mod360(Math.round(Math.atan2(p[1] - k.y, p[0] - k.x) * 180 / Math.PI * 1e10) / 1e10)); }); kom('distance', function (R, k, a) { var p = xy(R, a, 'distance'); return O(Math.hypot(p[0] - k.x, p[1] - k.y)); });
  function ayar(f) { return function (R, k, a, kw) { k.onceki = k.durum(); var r = f(R, k, a, kw); k.S.surum++; k.kaydet(null); return r === undefined ? null : r; }; }
  kom('pendown pd down', ayar(function (R, k) { k.kalem = true; })); kom('penup pu up', ayar(function (R, k) { k.kalem = false; })); kom('isdown', function (R, k) { return k.kalem; });
  kom('pensize width', function (R, k, a, kw) { var v = a.length ? a[0] : kw && kw.width; if (v === undefined || v === null) return typeof k.kp === 'object' && k.kp ? k.kp : k.k; k.onceki = k.durum(); k.k = R.say(v, 'width'); k.kp = v; k.kaydet(null); return null; });
  kom('pencolor', function (R, k, a) { if (!a.length) return k.r.py; k.onceki = k.durum(); k.r = renkAl(R, k.S, a); k.renkli = true; k.S.surum++; k.kaydet(null); return null; });
  kom('fillcolor', function (R, k, a) { if (!a.length) return k.d.py; k.onceki = k.durum(); k.d = renkAl(R, k.S, a); k.renkli = true; k.S.surum++; k.kaydet(null); return null; });
  kom('color', function (R, k, a) { if (!a.length) return new Demet([k.r.py, k.d.py]); k.onceki = k.durum(); if (a.length === 2) { k.r = renkAl(R, k.S, [a[0]]); k.d = renkAl(R, k.S, [a[1]]); } else k.r = k.d = renkAl(R, k.S, a); k.renkli = true; k.S.surum++; k.kaydet(null); return null; });
  kom('filling', function (R, k) { return !!k.dolgu; });
  kom('begin_fill', ayar(function (R, k) { k.dolgu = { b: k.S.ops.length, p: [[k.x, k.y]] }; }));
  kom('end_fill', function (R, k) {
    k.onceki = k.durum(); var d = k.dolgu, op = null; k.dolgu = null;
    if (d && d.p.length > 2) { op = { t: 'dolgu', p: d.p, r: k.d.css, no: k.no, renk: k.d.py }; k.S.ops.splice(Math.min(d.b, k.S.ops.length), 0, op); k.S.kaplar.forEach(function (o) { if (o !== k && o.dolgu && o.dolgu.b >= d.b) o.dolgu.b++; }); k.S.yeniden = true; }
    k.S.surum++; k.kaydet(op); return null;
  });
  kom('clear', function (R, k) { k.S.ops = k.S.ops.filter(function (o) { return o.no !== k.no; }); if (k.dolgu) k.dolgu.b = 0; k.S.yeniden = true; k.S.surum++; return null; });
  kom('reset', function (R, k) { K.clear.f(R, k); k.sifirla(); return null; });
  kom('write', function (R, k, a, kw) {
    kw = kw || {}; if (!a.length && kw.arg === undefined) throw hata('TypeError', "write() missing 1 required positional argument: 'arg'", 'write parantezinin içine ne yazılacağını koy: t.write("Merhaba")');
    var v = a.length ? a[0] : kw.arg, hiz = a.length > 2 ? a[2] : kw.align || 'left', f = a.length > 3 ? a[3] : kw.font, ya = 'Arial', b = 8, s = 'normal', tas = a.length > 1 ? a[1] : kw.move;
    if (f !== undefined && f !== null) { f = R.dizi(f); if (typeof f === 'string') f = [f]; ya = R.metin(f[0]); if (f.length > 1) b = R.say(f[1], 'Yazı boyu'); if (f.length > 2) s = R.metin(f[2]); }
    hiz = String(hiz).toLowerCase(); if (['left', 'center', 'right'].indexOf(hiz) < 0) throw hata('KeyError', hiz, 'align yalnızca "left", "center" ya da "right" olabilir.');
    var m = R.metin(v), px = b * 4 / 3; k.onceki = k.durum(); var op = ekleOp(k, { t: 'yazi', m: m, x: k.x, y: k.y, hiz: hiz, f: ya, b: px, s: s, r: k.r.css, renk: k.r.py }); k.S.surum++; k.kaydet(op);
    if (tas !== undefined && R.dogru(tas)) { var w = R.konak.olc ? R.konak.olc(m, px, ya, s) : m.length * px * 0.55; k.x += hiz === 'left' ? w : hiz === 'center' ? w / 2 : 0; k.tx = 0; }
    return null;
  });
  kom('showturtle st', ayar(function (R, k) { k.gorunur = true; })); kom('hideturtle ht', ayar(function (R, k) { k.gorunur = false; })); kom('isvisible', function (R, k) { return k.gorunur; });
  var SEKIL = ['arrow', 'blank', 'circle', 'classic', 'square', 'triangle', 'turtle'];
  kom('shape', function (R, k, a) { if (!a.length || a[0] === null) return k.sekil || 'classic'; var s = a[0]; if (SEKIL.indexOf(s) < 0 && !(k.S.sekiller && k.S.sekiller[s])) throw hata('TurtleGraphicsError', 'There is no shape named ' + R.metin(s), 'Hazır şekiller: ' + SEKIL.join(', ')); k.sekil = s; k.S.surum++; return null; });
  kom('shapesize turtlesize', function (R, k, a, kw) { if (!a.length && !Object.keys(kw).length) return new Demet(k.olcek.map(function (x) { return h.sayi(x); })); var w = a.length ? R.say(a[0]) : kw.stretch_wid ? R.say(kw.stretch_wid) : k.olcek[0], l = a.length > 1 ? R.say(a[1]) : kw && kw.stretch_len ? R.say(kw.stretch_len) : w, o = a.length > 2 ? R.say(a[2]) : kw && kw.outline ? R.say(kw.outline) : k.olcek[2]; k.olcek = [w, l, o]; k.S.surum++; return null; });
  function bagla(alan) { return function (R, k, a) { if (a[0] === null) R.konak.ipucu && R.konak.ipucu('Komutun adını parantezsiz ver: onclick(zipla). Parantez koyunca komut hemen çalışır, geriye bağlanacak bir şey kalmaz.'); k[alan] = a[0]; return null; }; }
  kom('onclick', bagla('tik')); kom('ondrag', bagla('surukle')); kom('onrelease', bagla('birak'));
  kom('clone', function (R, k, a, kw, ben) { var n = new Nesne(ben.cls), y = new Kap(k.S); ['x', 'y', 'tx', 'ty', 'a', 'kalem', 'r', 'd', 'k', 'hiz', 'gorunur', 'sekil', 'olcek', 'renkli'].forEach(function (x) { y[x] = k[x]; }); n.k = y; k.S.surum++; return n; });
  kom('getscreen', function (R) { return R.turtleEkran; }); kom('getturtle getpen', function (R, k, a, kw, ben) { return ben; }); kom('setundobuffer', function () { return null; });
  kom('degrees radians', function () { return null; });

  /* ekran komutları */
  var E = {};
  function ekr(adlar, f, g) { adlar.split(' ').forEach(function (ad) { E[ad] = { f: f, g: !!g }; }); }
  ekr('bgcolor', function (R, S, a) { if (!a.length) return S.bg.py; S.bg = renkAl(R, S, a); S.bgDegisti = true; S.surum++; S.yeniden = true; return null; });
  ekr('title', function (R, S, a) { S.baslik = R.metin(a[0]); return null; }); ekr('bgpic addshape delay getcanvas mode bye onscroll getmethods', function () { return null; });
  ekr('register_shape', function (R, S, a) { S.sekiller = S.sekiller || {}; if (a.length > 1) S.sekiller[a[0]] = R.dizi(a[1]).map(function (p) { return R.dizi(p).map(function (x) { return R.say(x); }); }); return null; });
  ekr('setup', function (R, S, a, kw) { var w = a.length ? a[0] : kw && kw.width, y = a.length > 1 ? a[1] : kw && kw.height; function b(v, d) { if (v === undefined || v === null) return d; v = R.say(v); if (v <= 1) return d; return Math.max(100, Math.min(1200, v)); } S.w = b(w, S.w); S.h = b(y, S.h); S.yeniden = true; S.surum++; return null; });
  ekr('screensize', function (R, S, a) { if (!a.length) return new Demet([400, 300]); return null; }); ekr('window_width', function (R, S) { return S.w; }); ekr('window_height', function (R, S) { return S.h; });
  ekr('colormode', function (R, S, a) { if (!a.length) return h.sayi(S.mod); var m = R.say(a[0]); if (m === 1 || m === 255) S.mod = m; return null; });
  ekr('tracer', function (R, S, a) { if (!a.length) return S.iz; S.iz = R.say(a[0]); if (S.iz) S.guncelle = true; return null; });
  ekr('update', function* (R, S) { S.guncelle = true; S.surum++; yield { t: 'kare', ms: 0 }; return null; }, 1);
  ekr('textinput', function* (R, S, a, kw) { var b = a.length ? a[0] : kw.title, s = a.length > 1 ? a[1] : kw.prompt; if (s === undefined) throw hata('TypeError', "textinput() missing 1 required positional argument: 'prompt'", 'textinput iki metin ister: kutunun başlığı ve sorusu.'); var c = yield { t: 'kutu', tur: 'metin', baslik: R.metin(b), soru: R.metin(s) }; return c === undefined ? null : c; }, 1);
  ekr('numinput', function* (R, S, a, kw) {
    kw = kw || {}; function g(i, ad) { var v = i < a.length ? a[i] : kw[ad]; return v === undefined ? null : v; } var s = g(1, 'prompt'); if (s === null) throw hata('TypeError', "numinput() missing 1 required positional argument: 'prompt'", 'numinput en az iki metin ister: kutunun başlığı ve sorusu.');
    var o = { t: 'kutu', tur: 'sayi', baslik: R.metin(g(0, 'title')), soru: R.metin(s), vars: g(2, 'default'), en: g(3, 'minval'), cok: g(4, 'maxval') }; ['vars', 'en', 'cok'].forEach(function (x) { if (o[x] !== null) o[x] = R.say(o[x]); });
    var c = yield o; return c === null || c === undefined ? null : O(Number(c));
  }, 1);
  ekr('listen', function (R, S) { S.dinle = true; return null; });
  function tusBag(alan) { return function (R, S, a, kw) { var f = a.length ? a[0] : kw && kw.fun, k = a.length > 1 ? a[1] : kw && kw.key; if (f === null) { R.konak.ipucu && R.konak.ipucu('Komutun adını parantezsiz ver: onkeypress(ileri, "Up"). Parantez koyunca komut hemen çalışır ve tuşa hiçbir şey bağlanmaz.'); if (k !== undefined) delete S[alan][k]; return null; } if (k === undefined || k === null) { S.herTus = f; return null; } S[alan][k] = f; return null; }; }
  ekr('onkeypress', tusBag('tus')); ekr('onkey onkeyrelease', tusBag('birak'));
  ekr('onscreenclick', function (R, S, a, kw) { var f = a.length ? a[0] : kw.fun, b = a.length > 1 ? a[1] : kw && kw.btn || 1, ek = a.length > 2 ? a[2] : kw && kw.add; if (f === null) { R.konak.ipucu && R.konak.ipucu('Komutun adını parantezsiz ver: onscreenclick(git). Tıklanınca ÇizgiKod x ve y değerlerini kendisi verir.'); S.tik[b] = []; return null; } if (ek && S.tik[b]) S.tik[b].push(f); else S.tik[b] = [f]; return null; });
  ekr('ontimer', function (R, S, a, kw) { var f = a.length ? a[0] : kw.fun, t = a.length > 1 ? R.say(a[1]) : kw && kw.t !== undefined ? R.say(kw.t) : 0; if (f === null) { R.konak.ipucu && R.konak.ipucu('ontimer için komutun adını parantezsiz ver: ontimer(kay, 50)'); return null; } S.zaman.push({ f: f, z: R.simdi() + Math.max(t, 1) }); return null; });
  ekr('mainloop done exitonclick', function* () { yield { t: 'bitti' }; return null; }, 1);
  ekr('clearscreen resetscreen', function (R, S) { S.ops = []; S.kaplar.length = 1; S.kaplar.forEach(function (k) { k.sifirla(); }); S.bg = { css: 'white', py: 'white' }; S.yeniden = true; S.surum++; S.tik = {}; S.tus = {}; S.birak = {}; S.zaman = []; return null; });
  ekr('turtles', function (R, S) { return S.kaplar.map(function (k) { return k.nesne; }).filter(Boolean); });

  CK.KAPLUMBAGA_KOMUT = Object.keys(K);
  CK.moduller.turtle = function (R) {
    var S = CK.sahneAl(R), d = Object.create(null), cls = new Sinif('Turtle', [], Object.create(null)), ecls = new Sinif('_Screen', [], Object.create(null)), adsiz = null;
    function yontem(tablo, ad, al) {
      var c = tablo[ad];
      return c.g ? new Yer(ad, null, { hizli: false, yontem: true, gen: function (a, kw) { return c.f(R, al(a[0]), a.slice(1), kw, a[0]); } }) : new Yer(ad, function (a, kw) { return c.f(R, al(a[0]), a.slice(1), kw, a[0]); }, { yontem: true });
    }
    Object.keys(K).forEach(function (ad) { cls.d[ad] = yontem(K, ad, function (s) { return kapOf(R, s); }); });
    cls.d.__init__ = new Yer('__init__', function (a, kw) { a[0].k = new Kap(S); a[0].k.nesne = a[0]; var s = a[1] || kw && kw.shape; if (s) K.shape.f(R, a[0].k, [s]); if (kw && kw.visible === false) a[0].k.gorunur = false; S.surum++; return null; }, { yontem: true });
    Object.keys(E).forEach(function (ad) { ecls.d[ad] = yontem(E, ad, function () { return S; }); });
    ecls.d.onclick = ecls.d.onscreenclick; ecls.d.clear = ecls.d.clearscreen; ecls.d.reset = ecls.d.resetscreen;
    R.turtleEkran = new Nesne(ecls);
    function ben() { if (!adsiz) { adsiz = new Nesne(cls); adsiz.k = new Kap(S); adsiz.k.nesne = adsiz; } return adsiz; }
    Object.keys(K).forEach(function (ad) { var c = K[ad]; d[ad] = c.g ? new Yer(ad, null, { hizli: false, gen: function (a, kw) { return c.f(R, ben().k, a, kw, adsiz); } }) : new Yer(ad, function (a, kw) { return c.f(R, ben().k, a, kw, adsiz); }); });
    Object.keys(E).forEach(function (ad) { var c = E[ad]; if (d[ad] && ad !== 'mode') return; d[ad] = c.g ? new Yer(ad, null, { hizli: false, gen: function (a, kw) { return c.f(R, S, a, kw); } }) : new Yer(ad, function (a, kw) { return c.f(R, S, a, kw); }); });
    d.Turtle = d.Pen = d.RawTurtle = d.RawPen = cls; d.Screen = new Yer('Screen', function () { return R.turtleEkran; }); d.__name__ = 'turtle';
    CK.IST.TurtleGraphicsError && (d.TurtleGraphicsError = CK.IST.TurtleGraphicsError);
    return new CK.Modul('turtle', d);
  };
  CK.OZN_IPUCU = Object.assign(CK.OZN_IPUCU || {}, { ileri: 'Komut adı forward.', sag: 'Komut adı right.', 'sağ': 'Komut adı right.', sol: 'Komut adı left.', renk: 'Komut adı pencolor.' });

  /* ================= görüntü ================= */
  function Sahneci(tuval) { this.t = tuval; this.c = tuval.getContext('2d'); this.kagit = document.createElement('canvas'); this.kc = this.kagit.getContext('2d'); this.n = 0; this.o = 1; }
  CK.Sahneci = Sahneci;
  Sahneci.prototype.boyutla = function (w, y, S) {
    var d = Math.min(2, window.devicePixelRatio || 1), W = Math.max(1, Math.round(w * d)), H = Math.max(1, Math.round(y * d));
    if (this.t.width !== W || this.t.height !== H) { this.t.width = this.kagit.width = W; this.t.height = this.kagit.height = H; this.n = 0; if (S) S.yeniden = true; }
    this.W = W; this.H = H; this.d = d;
  };
  Sahneci.prototype.donus = function (c, S) { var o = Math.min(this.W / S.w, this.H / S.h); this.o = o; c.setTransform(o, 0, 0, -o, this.W / 2, this.H / 2); };
  function yolCiz(c, p, n) { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (var i = 1; i < n; i++) c.lineTo(p[i][0], p[i][1]); }
  Sahneci.prototype.op = function (c, o, S) {
    if (o.t === 'yol') { c.strokeStyle = o.r; c.lineWidth = Math.max(o.k, 0.9 / this.o); c.lineCap = c.lineJoin = 'round'; if (o.p.length === 2 && o.p[0][0] === o.p[1][0] && o.p[0][1] === o.p[1][1]) return; yolCiz(c, o.p, o.p.length); c.stroke(); }
    else if (o.t === 'dolgu') { c.fillStyle = o.r; yolCiz(c, o.p, o.p.length); c.closePath(); c.fill('evenodd'); }
    else if (o.t === 'nokta') { c.fillStyle = o.r; c.beginPath(); c.arc(o.x, o.y, Math.max(0.4, o.d / 2), 0, 7); c.fill(); }
    else if (o.t === 'yazi') {
      c.save(); c.translate(o.x, o.y); c.scale(1, -1); c.fillStyle = o.r; c.font = (/italic/.test(o.s) ? 'italic ' : '') + (/bold/.test(o.s) ? '700 ' : '') + o.b + 'px "' + o.f.replace(/"/g, '') + '", Arial, sans-serif'; c.textAlign = o.hiz; c.textBaseline = 'alphabetic';
      var l = o.m.split('\n'); for (var i = 0; i < l.length; i++) c.fillText(l[i], 0, -(l.length - 1 - i) * o.b * 1.25 - o.b * 0.22); c.restore();
    } else if (o.t === 'damga') this.kap(c, o.x, o.y, o.a, o.sekil, o.r, o.d, o.olcek, S);
  };
  Sahneci.prototype.ciz = function (S) {
    if (!this.W) return; var kc = this.kc;
    if (S.yeniden || this.n > S.ops.length || this.S !== S) { kc.setTransform(1, 0, 0, 1, 0, 0); kc.clearRect(0, 0, this.W, this.H); this.n = 0; S.yeniden = false; this.S = S; }
    this.donus(kc, S); for (; this.n < S.ops.length; this.n++) this.op(kc, S.ops[this.n], S);
    var c = this.c; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = S.bg.css; c.fillRect(0, 0, this.W, this.H); c.drawImage(this.kagit, 0, 0); this.donus(c, S);
    for (var i = 0; i < S.kaplar.length; i++) {
      var k = S.kaplar[i];
      if (k.yarim && k.cx !== null) { c.strokeStyle = k.yarim.r; c.lineWidth = Math.max(k.yarim.k, 0.9 / this.o); c.lineCap = c.lineJoin = 'round'; yolCiz(c, k.yarim.p, k.cn + 1); c.lineTo(k.cx, k.cy); c.stroke(); }
    }
    for (i = 0; i < S.kaplar.length; i++) { k = S.kaplar[i]; if (k.gorunur) this.kap(c, k.cx === null ? k.x : k.cx, k.cy === null ? k.y : k.cy, k.ca === null ? k.a : k.ca, k.sekil, k.r.css, k.d.css, k.olcek, S, !k.kalem); }
  };
  var SK = { classic: [[0, 0], [-9, 5], [-7, 0], [-9, -5]], arrow: [[0, 0], [-10, 10], [-10, -10]], square: [[10, 10], [-10, 10], [-10, -10], [10, -10]], triangle: [[11.5, 0], [-5.8, 10], [-5.8, -10]] };
  Sahneci.prototype.kap = function (c, x, y, a, sekil, r, d, olcek, S, havada) {
    if (sekil === 'blank') return; c.save(); c.translate(x, y); c.rotate(a * Math.PI / 180); c.scale(olcek[1], olcek[0]);
    var p = SK[sekil] || (S.sekiller && S.sekiller[sekil] && S.sekiller[sekil].map(function (q) { return [q[1], -q[0]]; }));
    if (sekil === 'circle') { c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fillStyle = d; c.fill(); c.strokeStyle = r; c.lineWidth = 1; c.stroke(); }
    else if (p) { yolCiz(c, p, p.length); c.closePath(); c.fillStyle = d; c.fill(); c.strokeStyle = r; c.lineWidth = 1; c.stroke(); }
    else { c.scale(1.3, 1.3); kaplumbagaCiz(c, r, havada); }
    c.restore();
  };
  /* sevimli imleç: burnu kalem ucunda, sağa bakar */
  function kaplumbagaCiz(c, r, havada) {
    c.translate(havada ? -11 : -13, havada ? 2 : 0); if (havada) c.scale(1.1, 1.1);
    c.lineWidth = 1.4; c.strokeStyle = '#35214A'; c.fillStyle = '#8FD19E';
    [[6, 8, .7], [6, -8, -.7], [-7, 8, 2.4], [-7, -8, -2.4]].forEach(function (b) { c.beginPath(); c.ellipse(b[0], b[1], 4.6, 2.9, b[2], 0, 7); c.fill(); c.stroke(); });
    c.beginPath(); c.moveTo(-10, 0); c.lineTo(-15, 1.6); c.lineTo(-15, -1.6); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(13, 0, 5.4, 4.6, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#35214A'; c.beginPath(); c.arc(14.6, 2.2, 1.05, 0, 7); c.arc(14.6, -2.2, 1.05, 0, 7); c.fill();
    c.fillStyle = r === 'white' || r === '#ffffff' ? '#FFF7DC' : r === 'black' ? '#1F8A5B' : r; c.beginPath(); c.ellipse(0, 0, 10.6, 9.2, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.3; c.beginPath(); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, x = Math.cos(a) * 4.6, y = Math.sin(a) * 4.2; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); c.stroke();
  }
  CK.kaplumbagaCiz = kaplumbagaCiz;
})(typeof globalThis !== 'undefined' ? globalThis : window);
