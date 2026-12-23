/* ÇizgiKod — pygame'in çocuk projelerinde kullanılan bölümünün tarayıcı karşılığı. */
(function (kok) {
  'use strict';
  var CK = kok.CK, Yer = CK.Yerlesik, hata = CK.hata, h = CK.yardim, O = h.O, Demet = CK.Demet, Sinif = CK.Sinif, Nesne = CK.Nesne;
  var HAZIR = { 'gulen.png': 'gülen yüz', 'kaplumbaga.png': 'kaplumbağa', 'yildiz.png': 'yıldız', 'balon.png': 'balon', 'elma.png': 'elma' }, SES = { 'pop.wav': 1, 'bip.wav': 1, 'dit.wav': 1 };
  CK.OYUN_RESIM = HAZIR; CK.OYUN_SES = SES;

  function renk(R, v) {
    if (v && v._tip === 'Color') return v.css;
    if (typeof v === 'string') { var c = CK.renkCoz(v); if (c) return c; var t = CK.RENK_TR[v.toLowerCase()]; throw hata('ValueError', 'invalid color name', '"' + v + '" diye bir renk yok. Renk adları İngilizce yazılır' + (t ? ': "' + t + '"' : '') + ' ya da (kırmızı, yeşil, mavi) biçiminde üç sayı verilir.'); }
    if (v instanceof Demet || Array.isArray(v)) { var d = R.dizi(v).map(function (x) { return R.say(x, 'Renk'); }); if ((d.length !== 3 && d.length !== 4) || d.some(function (x) { return x < 0 || x > 255 || x !== Math.floor(x); })) throw hata('ValueError', 'invalid color argument', 'Renk üç tam sayıdan oluşur ve her biri 0 ile 255 arasındadır: (255, 0, 0)'); return d.length === 4 ? 'rgba(' + d[0] + ',' + d[1] + ',' + d[2] + ',' + d[3] / 255 + ')' : 'rgb(' + d.join(',') + ')'; }
    throw hata('ValueError', 'invalid color argument', 'Burada bir renk gerekiyor: (255, 0, 0) ya da "red"');
  }
  function nokta(R, v, ne) { if (v instanceof Yuzey || !(v instanceof Demet || Array.isArray(v) || v instanceof Dikd)) throw hata('TypeError', 'invalid position argument', (ne || 'Konum') + ' (x, y) biçiminde iki sayı olmalı.'); var d = R.dizi(v); if (d.length < 2) throw hata('TypeError', 'invalid position argument', 'Konum (x, y) biçiminde iki sayı olmalı.'); return [R.say(d[0], 'x'), R.say(d[1], 'y')]; }

  /* ---------- dikdörtgen ---------- */
  function Dikd(x, y, w, b) { this.x = Math.trunc(x); this.y = Math.trunc(y); this.w = Math.trunc(w); this.h = Math.trunc(b); }
  Dikd.prototype._tip = 'pygame.rect.Rect';
  function iki(a, b) { return new Demet([a, b]); }
  var DOKU = {
    x: function (r) { return r.x; }, y: function (r) { return r.y; }, left: function (r) { return r.x; }, top: function (r) { return r.y; }, right: function (r) { return r.x + r.w; }, bottom: function (r) { return r.y + r.h; }, width: function (r) { return r.w; }, height: function (r) { return r.h; }, w: function (r) { return r.w; }, h: function (r) { return r.h; },
    centerx: function (r) { return r.x + Math.floor(r.w / 2); }, centery: function (r) { return r.y + Math.floor(r.h / 2); }, center: function (r) { return iki(DOKU.centerx(r), DOKU.centery(r)); }, topleft: function (r) { return iki(r.x, r.y); }, topright: function (r) { return iki(r.x + r.w, r.y); }, bottomleft: function (r) { return iki(r.x, r.y + r.h); }, bottomright: function (r) { return iki(r.x + r.w, r.y + r.h); },
    midtop: function (r) { return iki(DOKU.centerx(r), r.y); }, midbottom: function (r) { return iki(DOKU.centerx(r), r.y + r.h); }, midleft: function (r) { return iki(r.x, DOKU.centery(r)); }, midright: function (r) { return iki(r.x + r.w, DOKU.centery(r)); }, size: function (r) { return iki(r.w, r.h); }
  };
  var DYAZ = {
    x: function (r, v) { r.x = v; }, y: function (r, v) { r.y = v; }, left: function (r, v) { r.x = v; }, top: function (r, v) { r.y = v; }, right: function (r, v) { r.x = v - r.w; }, bottom: function (r, v) { r.y = v - r.h; }, width: function (r, v) { r.w = v; }, height: function (r, v) { r.h = v; }, w: function (r, v) { r.w = v; }, h: function (r, v) { r.h = v; }, centerx: function (r, v) { r.x = v - Math.floor(r.w / 2); }, centery: function (r, v) { r.y = v - Math.floor(r.h / 2); }
  };
  var DCIFT = { center: ['centerx', 'centery'], topleft: ['x', 'y'], topright: ['right', 'y'], bottomleft: ['x', 'bottom'], bottomright: ['right', 'bottom'], midtop: ['centerx', 'y'], midbottom: ['centerx', 'bottom'], midleft: ['x', 'centery'], midright: ['right', 'centery'], size: ['w', 'h'] };
  function dik(R, v) { if (v instanceof Dikd) return v; if (v instanceof Nesne && v.d.rect instanceof Dikd) return v.d.rect; if (!(v instanceof Demet) && !Array.isArray(v)) throw hata('TypeError', 'Argument must be rect style object', 'Burada bir dikdörtgen gerekiyor: (x, y, genişlik, yükseklik)'); var d = R.dizi(v); if (d.length === 2) { var a = R.dizi(d[0]), b = R.dizi(d[1]); d = [a[0], a[1], b[0], b[1]]; } if (d.length !== 4) throw hata('TypeError', 'Argument must be rect style object', 'Dikdörtgen dört sayıdan oluşur: (x, y, genişlik, yükseklik)'); d = d.map(function (x) { return R.say(x); }); return new Dikd(d[0], d[1], d[2], d[3]); }
  function carp(a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h && a.w > 0 && b.w > 0 && a.h > 0 && b.h > 0; }
  var DKOM = {
    colliderect: function (R, r, a) { return carp(r, dik(R, a.length === 1 ? a[0] : new Demet(a))); }, collidepoint: function (R, r, a) { var p = a.length === 1 ? nokta(R, a[0]) : [R.say(a[0]), R.say(a[1])]; return p[0] >= r.x && p[0] < r.x + r.w && p[1] >= r.y && p[1] < r.y + r.h; },
    move: function (R, r, a) { var p = a.length === 1 ? nokta(R, a[0]) : [R.say(a[0]), R.say(a[1])]; return new Dikd(r.x + p[0], r.y + p[1], r.w, r.h); }, move_ip: function (R, r, a) { var p = a.length === 1 ? nokta(R, a[0]) : [R.say(a[0]), R.say(a[1])]; r.x = Math.trunc(r.x + p[0]); r.y = Math.trunc(r.y + p[1]); return null; },
    copy: function (R, r) { return new Dikd(r.x, r.y, r.w, r.h); }, inflate: function (R, r, a) { var w = R.say(a[0]), b = R.say(a[1]); return new Dikd(r.x - Math.trunc(w / 2), r.y - Math.trunc(b / 2), r.w + w, r.h + b); },
    clamp_ip: function (R, r, a) { var q = dik(R, a[0]); r.x = Math.max(q.x, Math.min(r.x, q.x + q.w - r.w)); r.y = Math.max(q.y, Math.min(r.y, q.y + q.h - r.h)); return null; }, contains: function (R, r, a) { var q = dik(R, a[0]); return q.x >= r.x && q.y >= r.y && q.x + q.w <= r.x + r.w && q.y + q.h <= r.y + r.h; }
  };
  Dikd.prototype._al = function (ad, R) { var r = this; if (DOKU[ad]) return DOKU[ad](r); if (DKOM[ad]) return new Yer(ad, function (a) { return DKOM[ad](R, r, a); }); };
  Dikd.prototype._koy = function (ad, v, R) { if (DYAZ[ad]) { DYAZ[ad](this, Math.trunc(R.say(v, ad))); return true; } if (DCIFT[ad]) { var p = nokta(R, v, ad); DYAZ[DCIFT[ad][0]](this, Math.trunc(p[0])); DYAZ[DCIFT[ad][1]](this, Math.trunc(p[1])); return true; } return false; };
  Dikd.prototype._adlar = function () { return Object.keys(DOKU).concat(Object.keys(DKOM)); }; Dikd.prototype._yinele = function () { return [this.x, this.y, this.w, this.h]; }; Dikd.prototype._alt = function (i) { return [this.x, this.y, this.w, this.h][i]; }; Dikd.prototype._uzun = function () { return 4; };
  Dikd.prototype._repr = function () { return 'Rect(' + [this.x, this.y, this.w, this.h].join(', ') + ')'; }; Dikd.prototype._esit = function (o) { return o instanceof Dikd && o.x === this.x && o.y === this.y && o.w === this.w && o.h === this.h; };

  /* ---------- yüzey ---------- */
  function bosC() { var c = { canvas: null }; ['save', 'restore', 'beginPath', 'closePath', 'moveTo', 'lineTo', 'arc', 'ellipse', 'rect', 'fill', 'stroke', 'fillRect', 'clearRect', 'drawImage', 'fillText', 'translate', 'rotate', 'scale', 'setTransform', 'bezierCurveTo', 'quadraticCurveTo', 'arcTo'].forEach(function (k) { c[k] = function () { }; }); return c; }
  function Yuzey(R, w, b, ekran) { this.R = R; this.w = Math.max(0, Math.round(w)); this.h = Math.max(0, Math.round(b)); this.ekran = !!ekran; this.alfa = 1; if (typeof document !== 'undefined' && !R.konak.bos) { this.el = document.createElement('canvas'); this.el.width = Math.max(1, this.w); this.el.height = Math.max(1, this.h); this.c = this.el.getContext('2d'); } else this.c = bosC(); }
  Yuzey.prototype._tip = 'pygame.surface.Surface';
  CK.Yuzey = Yuzey;
  var YKOM = {
    fill: function (R, y, a) { var r = renk(R, a[0]), q = a[1] ? dik(R, a[1]) : null; y.c.fillStyle = r; if (q) y.c.fillRect(q.x, q.y, q.w, q.h); else { y.c.clearRect(0, 0, y.w, y.h); y.c.fillRect(0, 0, y.w, y.h); } if (y.ekran) { if (!q) { R.oyun.cizim = []; R.oyun.zemin = r; } else R.oyun.cizim.push({ t: 'fill', r: r }); } return new Dikd(0, 0, y.w, y.h); },
    blit: function (R, y, a) { if (!(a[0] instanceof Yuzey)) throw hata('TypeError', 'argument 1 must be pygame.surface.Surface, not ' + CK.tipAdi(a[0]), 'blit bir resim ve onun konumunu ister: ekran.blit(resim, (x, y))'); var s = a[0], p = nokta(R, a[1], 'Resmin konumu'); if (s.el) { y.c.save(); y.c.globalAlpha = s.alfa; y.c.drawImage(s.el, p[0], p[1]); y.c.restore(); } if (y.ekran) R.oyun.cizim.push({ t: 'blit', x: p[0], y: p[1], w: s.w, h: s.h, ne: s.ne, m: s.m }); return new Dikd(p[0], p[1], s.w, s.h); },
    get_width: function (R, y) { return y.w; }, get_height: function (R, y) { return y.h; }, get_size: function (R, y) { return iki(y.w, y.h); }, convert: function (R, y) { return y; }, convert_alpha: function (R, y) { return y; }, set_colorkey: function () { return null; }, set_alpha: function (R, y, a) { y.alfa = a[0] === null ? 1 : R.say(a[0]) / 255; return null; },
    get_rect: function (R, y, a, kw) { var r = new Dikd(0, 0, y.w, y.h); if (kw) for (var k in kw) if (r._koy(k, kw[k], R) === false) throw hata('AttributeError', "'pygame.rect.Rect' object has no attribute '" + k + "'", 'Dikdörtgenin "' + k + '" diye bir özelliği yok.'); return r; },
    get_at: function (R, y, a) { var p = nokta(R, a[0]); if (!y.el) return new Demet([0, 0, 0, 255]); var d = y.c.getImageData(p[0], p[1], 1, 1).data; return new Demet([d[0], d[1], d[2], d[3]]); }, copy: function (R, y) { var n = new Yuzey(R, y.w, y.h); if (y.el) n.c.drawImage(y.el, 0, 0); n.ne = y.ne; return n; }
  };
  Yuzey.prototype._al = function (ad, R) { var y = this; if (YKOM[ad]) return new Yer(ad, function (a, kw) { return YKOM[ad](R, y, a, kw); }); }; Yuzey.prototype._adlar = function () { return Object.keys(YKOM); }; Yuzey.prototype._repr = function () { return '<Surface(' + this.w + 'x' + this.h + ')>'; };

  /* ---------- hazır resimler (özgün çizimler) ---------- */
  CK.resimCiz = function (ad, c, b) {
    c.save(); c.scale(b / 100, b / 100); c.lineWidth = 4; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#35214A';
    function yuz(y) { c.fillStyle = '#35214A'; c.beginPath(); c.ellipse(36, 42 + y, 5, 7, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(64, 42 + y, 5, 7, 0, 0, 7); c.fill(); c.beginPath(); c.arc(50, 52 + y, 17, 0.25, Math.PI - 0.25); c.stroke(); }
    if (ad === 'gulen.png') { c.fillStyle = '#FFC53D'; c.beginPath(); c.arc(50, 50, 46, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#F58CA8'; c.beginPath(); c.arc(22, 58, 7, 0, 7); c.arc(78, 58, 7, 0, 7); c.fill(); yuz(0); }
    else if (ad === 'balon.png') { c.fillStyle = '#C2255C'; c.beginPath(); c.moveTo(50, 84); c.bezierCurveTo(8, 60, 12, 6, 50, 6); c.bezierCurveTo(88, 6, 92, 60, 50, 84); c.fill(); c.stroke(); c.beginPath(); c.moveTo(43, 92); c.lineTo(50, 83); c.lineTo(57, 92); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(42, 34, 17, 3.3, 4.5); c.stroke(); }
    else if (ad === 'yildiz.png') { c.fillStyle = '#FFC53D'; c.beginPath(); for (var i = 0; i < 10; i++) { var r = i % 2 ? 22 : 46, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(50 + Math.cos(a) * r, 53 + Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); }
    else if (ad === 'elma.png') { c.fillStyle = '#E03E52'; c.beginPath(); c.moveTo(50, 34); c.bezierCurveTo(20, 14, -2, 50, 26, 86); c.bezierCurveTo(36, 98, 44, 92, 50, 90); c.bezierCurveTo(56, 92, 64, 98, 74, 86); c.bezierCurveTo(102, 50, 80, 14, 50, 34); c.fill(); c.stroke(); c.beginPath(); c.moveTo(50, 34); c.quadraticCurveTo(49, 18, 58, 8); c.stroke(); c.fillStyle = '#1F8A5B'; c.beginPath(); c.ellipse(70, 16, 13, 6, -0.4, 0, 7); c.fill(); c.stroke(); }
    else if (ad === 'kaplumbaga.png') { c.translate(83, 50); c.scale(2.7, 2.7); CK.kaplumbagaCiz(c, '#1F8A5B'); }
    c.restore();
  };
  /* hazır sesler: dalga verisini hesapla */
  CK.sesVerisi = function (ad, hiz) {
    var s = ad === 'pop.wav' ? 0.13 : ad === 'bip.wav' ? 0.12 : 0.3, n = Math.floor(s * hiz), v = new Float32Array(n), f = 0;
    for (var i = 0; i < n; i++) { var t = i / n, hz = ad === 'pop.wav' ? 900 * Math.pow(0.22, t) : ad === 'bip.wav' ? 660 : 420 * Math.pow(0.45, t); f += 2 * Math.PI * hz / hiz; v[i] = Math.sin(f) * Math.pow(1 - t, ad === 'pop.wav' ? 2 : 1.2) * Math.min(1, i / 60) * 0.5; }
    return v;
  };

  var TUS = { UP: 'ArrowUp', DOWN: 'ArrowDown', LEFT: 'ArrowLeft', RIGHT: 'ArrowRight', SPACE: ' ', RETURN: 'Enter', ESCAPE: 'Escape', BACKSPACE: 'Backspace', TAB: 'Tab', LSHIFT: 'Shift', PLUS: '+', MINUS: '-', PERIOD: '.', COMMA: ',' }, KOD = {}, AD = {};
  Object.keys(TUS).forEach(function (k, i) { KOD[k] = 1000 + i; AD[TUS[k]] = 1000 + i; }); KOD.SPACE = 32; AD[' '] = 32; KOD.RETURN = 13; AD.Enter = 13; KOD.ESCAPE = 27; AD.Escape = 27; KOD.BACKSPACE = 8; AD.Backspace = 8;
  'abcdefghijklmnopqrstuvwxyz0123456789'.split('').forEach(function (c) { KOD[c] = c.charCodeAt(0); AD[c] = c.charCodeAt(0); }); for (var fi = 1; fi < 13; fi++) { KOD['F' + fi] = 1100 + fi; AD['F' + fi] = 1100 + fi; }
  CK.oyunTus = function (k) { return AD[k] !== undefined ? AD[k] : AD[String(k).toLowerCase()]; };

  function Olay(tur, d) { this.d = d; d.type = tur; } Olay.prototype._tip = 'pygame.event.Event'; Olay.prototype._al = function (ad) { return this.d[ad]; }; Olay.prototype._adlar = function () { return Object.keys(this.d); };
  var TUR = { QUIT: 256, KEYDOWN: 768, KEYUP: 769, MOUSEMOTION: 1024, MOUSEBUTTONDOWN: 1025, MOUSEBUTTONUP: 1026 };
  CK.oyunOlay = function (R, ad, o) {
    var y = R.oyun; if (!y) return;
    if (ad === 'tus' || ad === 'birak') { var k = CK.oyunTus(o.tus); if (k === undefined) return; if (ad === 'tus') { if (y.tuslar[k]) return; y.tuslar[k] = true; } else delete y.tuslar[k]; y.olay.push(new Olay(ad === 'tus' ? TUR.KEYDOWN : TUR.KEYUP, { key: k, unicode: o.tus.length === 1 ? o.tus : '', mod: 0 })); }
    else { var x = Math.round(o.x), z = Math.round(o.y), p = y.fare; if (ad === 'oynat') y.olay.push(new Olay(TUR.MOUSEMOTION, { pos: iki(x, z), rel: iki(x - p.x, z - p.y), buttons: new Demet(p.b.slice()) })); p.x = x; p.y = z; if (ad === 'bas' || ad === 'kaldir') { p.b[o.dugme - 1] = ad === 'bas' ? 1 : 0; y.olay.push(new Olay(ad === 'bas' ? TUR.MOUSEBUTTONDOWN : TUR.MOUSEBUTTONUP, { pos: iki(x, z), button: o.dugme })); } }
    if (y.olay.length > 300) y.olay.splice(0, 100);
  };

  CK.moduller.pygame = function (R) {
    var y = R.oyun = { ekran: null, olay: [], tuslar: {}, fare: { x: 0, y: 0, b: [0, 0, 0] }, sonFare: null, saat: false, goster: false, cizim: [], sesler: [], kare: 0, baslik: 'pygame window', bitti: false, zemin: '#000' }, M = CK.modulYap;
    function hazirMi() { if (!y.ekran) throw hata('RuntimeError', 'video system not initialized', 'Önce bir pencere açman gerekiyor: ekran = pygame.display.set_mode((600, 450))'); return y.ekran; }
    function* goster() { hazirMi(); y.goster = true; y.kare++; yield { t: 'kare', ms: y.saat ? -1 : 0 }; return null; }
    function gen(ad, f) { return new Yer(ad, null, { hizli: false, gen: f }); }
    function yuz(v, ne) { if (!(v instanceof Yuzey)) throw hata('TypeError', 'argument 1 must be pygame.surface.Surface, not ' + CK.tipAdi(v), ne + ' için ilk bilgi, çizimin yapılacağı ekrandır.'); return v; }
    function ciz(s, renkV, kal, yol) { var c = s.c; c.beginPath(); yol(c); if (kal > 0) { c.strokeStyle = renkV; c.lineWidth = kal; c.lineJoin = 'miter'; c.stroke(); } else { c.fillStyle = renkV; c.fill(); } }
    function kayit(s, o) { if (s.ekran) y.cizim.push(o); }
    function k(a, kw, i, ad, d) { var v = i < a.length ? a[i] : kw && kw[ad]; return v === undefined ? d : v; }
    function eksik(ad, a, n, ornek) { if (a.length < n) throw hata('TypeError', ad + '() missing required argument', ad + ' için eksik bilgi var. Kalıbı: ' + ornek); }

    var draw = M('pygame.draw', {
      circle: function (a, kw) { eksik('circle', a, 4, 'pygame.draw.circle(ekran, renk, (x, y), yarıçap)'); var s = yuz(a[0], 'circle'), r = renk(R, a[1]), p = nokta(R, a[2], 'Merkez'), q = R.say(a[3], 'Yarıçap'), w = R.say(k(a, kw, 4, 'width', 0)); if (q > 0) ciz(s, r, w, function (c) { c.arc(p[0], p[1], w > 0 ? Math.max(0.5, q - w / 2) : q, 0, Math.PI * 2); }); kayit(s, { t: 'circle', x: p[0], y: p[1], q: q, r: r }); return new Dikd(p[0] - q, p[1] - q, 2 * q, 2 * q); },
      rect: function (a, kw) { eksik('rect', a, 3, 'pygame.draw.rect(ekran, renk, (x, y, genişlik, yükseklik))'); var s = yuz(a[0], 'rect'), r = renk(R, a[1]), d = dik(R, a[2]), w = R.say(k(a, kw, 3, 'width', 0)), b = Math.max(0, Math.min(R.say(k(a, kw, 4, 'border_radius', 0)), d.w / 2, d.h / 2)); ciz(s, r, w, function (c) { var i = w / 2, x = d.x + i, z = d.y + i, g = d.w - w, u = d.h - w; if (!b) c.rect(x, z, g, u); else { c.moveTo(x + b, z); c.arcTo(x + g, z, x + g, z + u, b); c.arcTo(x + g, z + u, x, z + u, b); c.arcTo(x, z + u, x, z, b); c.arcTo(x, z, x + g, z, b); c.closePath(); } }); kayit(s, { t: 'rect', x: d.x, y: d.y, w: d.w, h: d.h, r: r }); return new Dikd(d.x, d.y, d.w, d.h); },
      line: function (a, kw) { eksik('line', a, 4, 'pygame.draw.line(ekran, renk, (x1, y1), (x2, y2), kalınlık)'); var s = yuz(a[0], 'line'), r = renk(R, a[1]), p = nokta(R, a[2]), q = nokta(R, a[3]), w = R.say(k(a, kw, 4, 'width', 1)); ciz(s, r, Math.max(1, w), function (c) { c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); }); kayit(s, { t: 'line', r: r }); return new Dikd(Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])); },
      ellipse: function (a, kw) { var s = yuz(a[0], 'ellipse'), r = renk(R, a[1]), d = dik(R, a[2]), w = R.say(k(a, kw, 3, 'width', 0)); ciz(s, r, w, function (c) { c.ellipse(d.x + d.w / 2, d.y + d.h / 2, d.w / 2, d.h / 2, 0, 0, 7); }); kayit(s, { t: 'ellipse', x: d.x, y: d.y, w: d.w, h: d.h, r: r }); return d; },
      polygon: function (a, kw) { var s = yuz(a[0], 'polygon'), r = renk(R, a[1]), p = R.dizi(a[2]).map(function (q) { return nokta(R, q); }), w = R.say(k(a, kw, 3, 'width', 0)); if (p.length < 3) throw hata('ValueError', 'points argument must contain more than 2 points', 'Çokgen için en az 3 nokta gerekir.'); ciz(s, r, w, function (c) { p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); }); kayit(s, { t: 'polygon', r: r }); return new Dikd(p[0][0], p[0][1], 1, 1); },
      arc: function (a, kw) { var s = yuz(a[0], 'arc'), r = renk(R, a[1]), d = dik(R, a[2]), b = R.say(a[3]), e = R.say(a[4]), w = R.say(k(a, kw, 5, 'width', 1)); ciz(s, r, Math.max(1, w), function (c) { c.ellipse(d.x + d.w / 2, d.y + d.h / 2, Math.max(1, d.w / 2 - w / 2), Math.max(1, d.h / 2 - w / 2), 0, -b, -e, true); }); kayit(s, { t: 'arc', r: r }); return d; }
    });
    draw.d.lines = new Yer('lines', function (a, kw) { var s = yuz(a[0], 'lines'), r = renk(R, a[1]), p = R.dizi(a[3]).map(function (q) { return nokta(R, q); }), w = R.say(k(a, kw, 4, 'width', 1)); ciz(s, r, Math.max(1, w), function (c) { p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); if (R.dogru(a[2])) c.closePath(); }); kayit(s, { t: 'lines', r: r }); return new Dikd(0, 0, 1, 1); });

    var display = M('pygame.display', { set_mode: function (a, kw) { var b = a.length ? a[0] : kw && kw.size, p = b === undefined ? [600, 450] : nokta(R, b, 'Pencere boyu'); if (p[0] > 2000 || p[1] > 2000 || p[0] < 1 || p[1] < 1) throw hata('ValueError', 'Cannot set display size', 'Pencere boyu 1 ile 2000 arasında olmalı.'); y.ekran = new Yuzey(R, p[0], p[1], true); y.ekran.c.fillStyle = '#000'; y.ekran.c.fillRect(0, 0, p[0], p[1]); y.goster = true; return y.ekran; }, set_caption: function (a) { y.baslik = R.metin(a[0]); return null; }, get_surface: function () { return y.ekran; }, set_icon: function () { return null; } });
    display.d.update = gen('update', goster); display.d.flip = gen('flip', goster);

    var event = M('pygame.event', { get: function () { hazirMi(); y.dondu = true; var o = y.olay; y.olay = []; return o; }, pump: function () { y.dondu = true; return null; }, clear: function () { y.olay = []; return null; } });
    function Tuslar() { } Tuslar.prototype._tip = 'pygame.key.ScancodeWrapper'; Tuslar.prototype._alt = function (i) { return !!y.tuslar[i]; };
    var key = M('pygame.key', { get_pressed: function () { return new Tuslar(); }, set_repeat: function () { return null; }, name: function (a) { for (var q in KOD) if (KOD[q] === a[0]) return q.toLowerCase(); return ''; } });
    var mouse = M('pygame.mouse', { get_pos: function () { return iki(y.fare.x, y.fare.y); }, get_pressed: function () { return new Demet(y.fare.b.map(Boolean)); }, set_visible: function () { return true; }, get_rel: function () { var s = y.sonFare || y.fare, r = iki(y.fare.x - s.x, y.fare.y - s.y); y.sonFare = { x: y.fare.x, y: y.fare.y }; return r; } });

    var clk = new Sinif('Clock', [], Object.create(null));
    clk.d.__init__ = new Yer('__init__', function (a) { a[0].son = R.simdi(); a[0].fps = 0; y.saat = true; return null; }, { yontem: true });
    clk.d.tick = new Yer('tick', null, { hizli: false, yontem: true, gen: function* (a) { var f = a.length > 1 ? R.say(a[1], 'tick') : 0, s = a[0]; yield { t: 'kare', ms: f > 0 ? 1000 / f : 0 }; var n = R.simdi(), g = n - s.son; s.son = n; s.fps = s.fps ? s.fps * 0.9 + 0.1 * (1000 / Math.max(1, g)) : f; s.sure = Math.round(g); return Math.round(g); } });
    clk.d.get_fps = new Yer('get_fps', function (a) { return O(a[0].fps); }, { yontem: true }); clk.d.get_time = new Yer('get_time', function (a) { return a[0].sure || 0; }, { yontem: true });
    var time = M('pygame.time', { get_ticks: function () { return Math.round(R.simdi()); } }); time.d.Clock = clk;
    time.d.wait = time.d.delay = gen('delay', function* (a) { y.goster = true; yield { t: 'bekle', ms: R.say(a[0]) }; return Math.round(R.say(a[0])); });

    var image = M('pygame.image', { load: function (a) { var ad = R.metin(a[0]), t = ad.toLowerCase().split('/').pop(); if (!HAZIR[t]) throw hata('FileNotFoundError', "No file '" + ad + "' found in working directory", '"' + ad + '" adlı resim yok. ÇizgiKod\'daki hazır resimler: ' + Object.keys(HAZIR).join(', ')); var s = new Yuzey(R, 100, 100); s.ne = t; if (s.el) CK.resimCiz(t, s.c, 100); return s; } });
    function yeni(s, w, b) { var n = new Yuzey(R, w, b); n.ne = s.ne; n.m = s.m; n.alfa = s.alfa; return n; }
    function olcekle(a) { var s = yuz(a[0], 'scale'), p = nokta(R, a[1], 'Yeni boyut'); if (p[0] < 0 || p[1] < 0) throw hata('ValueError', 'Cannot scale to negative size', 'Resmin boyu eksi olamaz.'); var n = yeni(s, p[0], p[1]); if (s.ne && n.el && Math.round(p[0]) === Math.round(p[1]) && !s.degisti) CK.resimCiz(s.ne, n.c, n.w); else if (n.el && n.w && n.h) n.c.drawImage(s.el, 0, 0, n.w, n.h); return n; }
    var transform = M('pygame.transform', { scale: olcekle, smoothscale: olcekle, flip: function (a) { var s = a[0], n = yeni(s, s.w, s.h); n.degisti = true; if (n.el) { n.c.translate(R.dogru(a[1]) ? s.w : 0, R.dogru(a[2]) ? s.h : 0); n.c.scale(R.dogru(a[1]) ? -1 : 1, R.dogru(a[2]) ? -1 : 1); n.c.drawImage(s.el, 0, 0); } return n; }, rotate: function (a) { var s = a[0], q = -R.say(a[1]) * Math.PI / 180, w = Math.abs(s.w * Math.cos(q)) + Math.abs(s.h * Math.sin(q)), b = Math.abs(s.w * Math.sin(q)) + Math.abs(s.h * Math.cos(q)), n = yeni(s, w, b); n.degisti = true; if (n.el) { n.c.translate(n.w / 2, n.h / 2); n.c.rotate(q); n.c.drawImage(s.el, -s.w / 2, -s.h / 2); } return n; } });

    var fcl = new Sinif('Font', [], Object.create(null));
    function fontOlc(f, m) { var c = R.konak.olc; return c ? c(m, f.b, f.ad, f.kalin ? 'bold' : '') : m.length * f.b * 0.5; }
    fcl.d.__init__ = new Yer('__init__', function (a, kw) { a[0].ad = typeof a[1] === 'string' ? a[1] : 'Arial'; a[0].b = a.length > 2 ? R.say(a[2], 'Yazı boyu') * 0.92 : 20; a[0].kalin = !!(a[3] || kw && kw.bold); return null; }, { yontem: true });
    fcl.d.render = new Yer('render', function (a) { if (a.length < 4) throw hata('TypeError', 'render() missing required argument', 'Kalıbı şöyle: yazi.render("metin", True, renk)'); if (typeof a[1] !== 'string') throw hata('TypeError', 'text must be a unicode or bytes', 'render yalnızca metin alır. Sayıyı str(...) ile çevir ya da f"Puan: {puan}" yaz.'); var f = a[0], m = a[1], s = new Yuzey(R, Math.ceil(fontOlc(f, m)) + 2, Math.ceil(f.b * 1.25)), z = a[4] ? renk(R, a[4]) : null, r = renk(R, a[3]); s.m = m; s.ne = 'yazi'; if (s.el) { if (z) { s.c.fillStyle = z; s.c.fillRect(0, 0, s.w, s.h); } s.c.font = (f.kalin ? '700 ' : '') + f.b + 'px "' + f.ad + '", Arial, sans-serif'; s.c.textBaseline = 'middle'; s.c.fillStyle = r; s.c.fillText(m, 1, s.h / 2); } return s; }, { yontem: true });
    fcl.d.size = new Yer('size', function (a) { return iki(Math.ceil(fontOlc(a[0], a[1])) + 2, Math.ceil(a[0].b * 1.25)); }, { yontem: true });
    var font = M('pygame.font', { init: function () { return null; }, get_init: function () { return true; } }); font.d.Font = font.d.SysFont = fcl;

    var ses = new Sinif('Sound', [], Object.create(null));
    ses.d.__init__ = new Yer('__init__', function (a) { var ad = R.metin(a[1]), t = ad.toLowerCase().split('/').pop(); if (!SES[t]) throw hata('FileNotFoundError', "No file '" + ad + "' found in working directory", '"' + ad + '" adlı ses yok. ÇizgiKod\'daki hazır sesler: ' + Object.keys(SES).join(', ')); a[0].ad = t; a[0].guc = 1; return null; }, { yontem: true });
    ses.d.play = new Yer('play', function (a) { y.sesler.push(a[0].ad); if (y.sesler.length > 500) y.sesler.shift(); R.konak.ses && R.konak.ses(a[0].ad, a[0].guc); return null; }, { yontem: true }); ses.d.set_volume = new Yer('set_volume', function (a) { a[0].guc = Math.max(0, Math.min(1, R.say(a[1]))); return null; }, { yontem: true }); ses.d.stop = new Yer('stop', function () { return null; }, { yontem: true });
    var mixer = M('pygame.mixer', { init: function () { return null; }, pre_init: function () { return null; } }); mixer.d.Sound = ses;

    /* ---------- sprite ---------- */
    var spr = new Sinif('Sprite', [], Object.create(null)), grp = new Sinif('Group', [], Object.create(null));
    function gruplar(s) { return s.gr || (s.gr = []); }
    function ekle(g, s) { if (!(s instanceof Nesne)) { R.dizi(s).slice().forEach(function (x) { ekle(g, x); }); return; } if (s.uye) { s.uye.slice().forEach(function (x) { ekle(g, x); }); return; } if (g.uye.indexOf(s) < 0) { g.uye.push(s); gruplar(s).push(g); } }
    function cikar(g, s) { var i = g.uye.indexOf(s); if (i >= 0) g.uye.splice(i, 1); i = gruplar(s).indexOf(g); if (i >= 0) s.gr.splice(i, 1); }
    function yt(c, ad, f) { c.d[ad] = new Yer(ad, f, { yontem: true }); }
    yt(spr, '__init__', function (a) { gruplar(a[0]); a.slice(1).forEach(function (g) { ekle(g, a[0]); }); return null; }); yt(spr, 'add', function (a) { a.slice(1).forEach(function (g) { ekle(g, a[0]); }); return null; }); yt(spr, 'remove', function (a) { a.slice(1).forEach(function (g) { cikar(g, a[0]); }); return null; }); yt(spr, 'kill', function (a) { gruplar(a[0]).slice().forEach(function (g) { cikar(g, a[0]); }); return null; }); yt(spr, 'alive', function (a) { return gruplar(a[0]).length > 0; }); yt(spr, 'groups', function (a) { return gruplar(a[0]).slice(); }); yt(spr, 'update', function () { return null; });
    yt(grp, '__init__', function (a) { a[0].uye = []; a.slice(1).forEach(function (s) { ekle(a[0], s); }); return null; }); yt(grp, 'add', function (a) { a.slice(1).forEach(function (s) { ekle(a[0], s); }); return null; }); yt(grp, 'remove', function (a) { a.slice(1).forEach(function (s) { (s instanceof Nesne ? [s] : R.dizi(s).slice()).forEach(function (x) { cikar(a[0], x); }); }); return null; }); yt(grp, 'empty', function (a) { a[0].uye.slice().forEach(function (s) { cikar(a[0], s); }); return null; }); yt(grp, 'sprites', function (a) { return a[0].uye.slice(); }); yt(grp, 'has', function (a) { return a[0].uye.indexOf(a[1]) >= 0; }); yt(grp, '__len__', function (a) { return a[0].uye.length; }); yt(grp, '__iter__', function (a) { return a[0].uye.slice(); }); yt(grp, '__contains__', function (a) { return a[0].uye.indexOf(a[1]) >= 0; });
    grp.d.update = new Yer('update', null, { hizli: false, yontem: true, gen: function* (a, kw) { var l = a[0].uye.slice(); for (var i = 0; i < l.length; i++) yield* R.cagir(R.ozn(l[i], 'update'), a.slice(1), kw); return null; } });
    yt(grp, 'draw', function (a) { var s = yuz(a[1], 'draw'); a[0].uye.forEach(function (n) { if (!(n.d.image instanceof Yuzey)) throw hata('AttributeError', "'" + n.cls.ad + "' object has no attribute 'image'", n.cls.ad + ' sınıfındaki nesnenin self.image değeri yok. __init__ içinde ona bir resim ver.'); if (!n.d.rect) throw hata('AttributeError', "'" + n.cls.ad + "' object has no attribute 'rect'", n.cls.ad + ' sınıfındaki nesnenin self.rect değeri yok. self.rect = self.image.get_rect() yaz.'); YKOM.blit(R, s, [n.d.image, n.d.rect]); }); return null; });
    var sprite = M('pygame.sprite', { collide_rect: function (a) { return carp(dik(R, a[0]), dik(R, a[1])); }, collide_circle: function (a) { var p = dik(R, a[0]), q = dik(R, a[1]), u = Math.hypot(p.x + p.w / 2 - q.x - q.w / 2, p.y + p.h / 2 - q.y - q.h / 2); return u < (p.w + q.w) / 2; }, spritecollide: function (a) { var g = a[1], r = g.uye.filter(function (s) { return a[3] ? R.dogru(R.cagirEsz(a[3], [a[0], s])) : carp(dik(R, a[0]), dik(R, s)); }); if (a.length > 2 && R.dogru(a[2])) r.forEach(function (s) { gruplar(s).slice().forEach(function (x) { cikar(x, s); }); }); return r; } }); sprite.d.Sprite = spr; sprite.d.Group = grp;

    var P = { init: function () { return iki(5, 0); }, quit: function () { y.bitti = true; y.ekranSon = y.ekran; return null; }, Rect: function (a) { return dik(R, a.length === 1 ? a[0] : new Demet(a)); }, Surface: function (a) { var p = nokta(R, a[0], 'Yüzey boyu'); return new Yuzey(R, p[0], p[1]); }, Color: function (a) { var c = renk(R, a.length === 1 ? a[0] : new Demet(a)); return { _tip: 'Color', css: c, _al: function () { }, _repr: function () { return c; } }; } };
    for (var t in TUR) P[t] = TUR[t]; for (t in KOD) P['K_' + t] = KOD[t]; P.SRCALPHA = 65536; P.RESIZABLE = 16; P.FULLSCREEN = 0;
    var pg = M('pygame', P); pg.d.draw = draw; pg.d.display = display; pg.d.event = event; pg.d.key = key; pg.d.mouse = mouse; pg.d.time = time; pg.d.image = image; pg.d.transform = transform; pg.d.font = font; pg.d.mixer = mixer; pg.d.sprite = sprite; pg.d.error = CK.IST.RuntimeError;
    return pg;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
