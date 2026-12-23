/* ÇizgiKod — Python ağacını, istenen yerde durabilen JavaScript üreteçlerine çevirir. */
(function (kok) {
  'use strict';
  var CK = kok.CK = kok.CK || {};
  function id(ad) { return '$' + ad.replace(/[^A-Za-z0-9_]/g, function (c) { return '$' + c.codePointAt(0).toString(16) + '$'; }); }
  var J = JSON.stringify;

  function Kapsam(tur, ust) { this.tur = tur; this.ust = ust; this.yerel = {}; this.genel = {}; this.disari = {}; this.n = 0; this.gecici = []; }
  Kapsam.prototype.gec = function () { var a = '_t' + (++this.n); this.gecici.push(a); return a; };

  function topla(g, k) {
    function hedef(h) { if (h.t === 'Ad') k.yerel[h.ad] = 1; else if (h.t === 'Demet' || h.t === 'Liste') h.o.forEach(hedef); else if (h.t === 'Yildiz') hedef(h.e); }
    function ifd(e) {
      if (!e || typeof e !== 'object') return;
      if (Array.isArray(e)) { e.forEach(ifd); return; }
      if (e.t === 'Mors') k.yerel[e.ad] = 1;
      if (e.t === 'Lambda') return;
      for (var a in e) if (a !== 'g' && a !== 'y' && typeof e[a] === 'object') ifd(e[a]);
    }
    function dey(s) {
      switch (s.t) {
        case 'Ata': s.h.forEach(hedef); ifd(s.d); break;
        case 'ArtAta': hedef(s.h); break;
        case 'For': hedef(s.h); s.g.forEach(dey); (s.d || []).forEach(dey); break;
        case 'While': ifd(s.k); s.g.forEach(dey); (s.d || []).forEach(dey); break;
        case 'If': ifd(s.k); s.g.forEach(dey); (s.d || []).forEach(dey); break;
        case 'Def': case 'Class': k.yerel[s.ad] = 1; break;
        case 'Import': s.a.forEach(function (m) { k.yerel[m.as || m.ad.split('.')[0]] = 1; }); break;
        case 'From': if (s.a !== '*') s.a.forEach(function (m) { k.yerel[m.as || m.ad] = 1; }); break;
        case 'Try': s.g.forEach(dey); s.y.forEach(function (y) { if (y.ad) k.yerel[y.ad] = 1; y.g.forEach(dey); }); (s.d || []).forEach(dey); (s.f || []).forEach(dey); break;
        case 'Global': s.a.forEach(function (a) { k.genel[a] = 1; }); break;
        case 'Nonlocal': s.a.forEach(function (a) { k.disari[a] = 1; }); break;
        case 'Del': s.h.forEach(hedef); break;
        case 'Ifade': ifd(s.e); break;
      }
    }
    g.forEach(dey);
    Object.keys(k.genel).concat(Object.keys(k.disari)).forEach(function (a) { delete k.yerel[a]; });
  }

  function Derleyici() { this.sabit = []; this.k = new Kapsam('modul', null); this.dongu = 0; }
  var D = Derleyici.prototype;
  D.hata = function (en, tr, l, tur) { throw new CK.SozdizimiHatasi(tur || 'SyntaxError', en, tr, l, 0); };

  /* ad nerede yaşıyor? 'y' yerel (JS let), 's' sınıf gövdesi, 'g' genel */
  D.nerede = function (ad) {
    var k = this.k;
    if (k.genel[ad]) return 'g';
    if (k.tur === 'sinif' && k.yerel[ad]) return 's';
    if (k.yerel[ad] && k.tur !== 'modul') return 'y';
    for (var u = k.ust; u && u.tur !== 'modul'; u = u.ust) {
      if (u.tur === 'sinif') continue;
      if (u.genel[ad]) return 'g';
      if (u.yerel[ad]) return 'y';
    }
    return 'g';
  };
  D.oku = function (ad) {
    var n = this.nerede(ad), i;
    if (n === 'y') { i = id(ad); return '(' + i + '!==undefined?' + i + ':R.yerelYok(' + J(ad) + '))'; }
    if (n === 's') return '(_D[' + J(ad) + ']!==undefined?_D[' + J(ad) + ']:R.ad(G,' + J(ad) + '))';
    return '(G[' + J(ad) + ']!==undefined?G[' + J(ad) + ']:R.ad(G,' + J(ad) + '))';
  };
  D.yazAd = function (ad, d) {
    var n = this.nerede(ad);
    if (n === 'y') return id(ad) + '=' + d;
    if (n === 's') return '_D[' + J(ad) + ']=' + d;
    return 'G[' + J(ad) + ']=' + d;
  };
  D.sab = function (v) { this.sabit.push(v); return 'K[' + (this.sabit.length - 1) + ']'; };

  D.liste = function (o) {
    var b = this;
    if (o.some(function (x) { return x.t === 'Yildiz'; }))
      return '[].concat(' + o.map(function (x) { return x.t === 'Yildiz' ? 'R.dizi(' + b.e(x.e) + ')' : '[' + b.e(x) + ']'; }).join(',') + ')';
    return '[' + o.map(function (x) { return b.e(x); }).join(',') + ']';
  };
  var IKILI = { '+': 'topla', '-': 'cikar', '*': 'carp', '/': 'bol', '//': 'tbol', '%': 'mod', '**': 'us', '&': 'vebit', '|': 'yabit', '^': 'xor', '<<': 'sola', '>>': 'saga', '@': 'matcarp' };
  var KARS = { '==': 'esit', '!=': 'farkli', '<': 'kucuk', '>': 'buyuk', '<=': 'kesit', '>=': 'besit', 'in': 'icinde', 'not in': 'disinda', 'is': 'ayni', 'is not': 'baska' };

  D.e = function (e) {
    var b = this, x, y;
    switch (e.t) {
      case 'Sabit':
        if (e.tur === 'metin') return J(e.v);
        if (e.tur === 'bool') return e.v ? 'true' : 'false';
        if (e.tur === 'yok') return 'null';
        if (e.tur === 'ond') return this.sab(new CK.Ondalik(parseFloat(e.v)));
        x = Number(e.v);
        if (Number.isSafeInteger(x)) return '(' + x + ')';
        return this.sab(BigInt(e.v));
      case 'FMetin':
        return '(' + e.p.map(function (p) { return typeof p === 'string' ? J(p) : b.fparca(p); }).join('+') + '+"")';
      case 'Ad': return this.oku(e.ad);
      case 'Demet': return 'new R.Demet(' + this.liste(e.o) + ')';
      case 'Liste': return this.liste(e.o);
      case 'Sozluk': return 'R.sozluk([' + e.o.map(function (p) { return '[' + b.e(p[0]) + ',' + b.e(p[1]) + ']'; }).join(',') + '])';
      case 'Kume': return 'R.kume(' + this.liste(e.o) + ')';
      case 'Ikili': return 'R.' + IKILI[e.o] + '(' + this.e(e.a) + ',' + this.e(e.b) + ')';
      case 'Tekli': 
        if (e.o === '-' && e.e.t === 'Sabit' && e.e.tur === 'tam' && Number.isSafeInteger(Number(e.e.v)) && Number(e.e.v) !== 0) return '(-' + Number(e.e.v) + ')';
        return 'R.' + (e.o === '-' ? 'eksi' : e.o === '+' ? 'arti' : 'tersbit') + '(' + this.e(e.e) + ')';
      case 'Not': return '(!R.dogru(' + this.e(e.e) + '))';
      case 'And': x = this.k.gec(); return '(R.dogru(' + x + '=' + this.e(e.a) + ')?' + this.e(e.b) + ':' + x + ')';
      case 'Or': x = this.k.gec(); return '(R.dogru(' + x + '=' + this.e(e.a) + ')?' + x + ':' + this.e(e.b) + ')';
      case 'Uclu': return '(R.dogru(' + this.e(e.k) + ')?' + this.e(e.a) + ':' + this.e(e.b) + ')';
      case 'Kars':
        if (e.o.length === 1) return 'R.' + KARS[e.o[0]] + '(' + this.e(e.e[0]) + ',' + this.e(e.e[1]) + ')';
        {
          var s = '', onc = this.k.gec(); s = '((' + onc + '=' + this.e(e.e[0]) + '),';
          for (var i = 0; i < e.o.length; i++) {
            var yeni = this.k.gec();
            s += (i ? '&&' : '') + 'R.' + KARS[e.o[i]] + '(' + onc + ',' + yeni + '=' + this.e(e.e[i + 1]) + ')'; onc = yeni;
          }
          return s + ')';
        }
      case 'Mors': return '(' + this.yazAd(e.ad, this.e(e.d)) + ')';
      case 'Ozn': return 'R.ozn(' + this.e(e.e) + ',' + J(e.ad) + ')';
      case 'Alt': return 'R.alt(' + this.e(e.e) + ',' + this.dilim(e.i) + ')';
      case 'Lambda': return this.fonk('<lambda>', e.p, null, e.e, e.l);
      case 'Cagri': return this.cagri(e);
      case 'LUretec': return this.uretec(e, 'l');
      case 'Uretec': return 'R.uretec(' + this.uretec(e, 'l') + ')';
      case 'KUretec': return 'R.kume(' + this.uretec(e, 'l') + ')';
      case 'SUretec': return 'R.sozluk(' + this.uretec(e, 's') + ')';
      case 'Yildiz': this.hata("can't use starred expression here", '* işareti burada kullanılamaz.', e.l);
    }
    throw new Error('ifade? ' + e.t);
  };
  D.fparca = function (p) {
    var b = this, bic = p.bicim;
    if (Array.isArray(bic)) bic = bic.map(function (q) { return typeof q === 'string' ? J(q) : b.fparca(q); }).join('+'); else bic = J(bic || '');
    return (p.bas ? J(p.bas) + '+' : '') + 'R.bicimle(' + this.e(p.ifade) + ',' + J(p.cevir) + ',' + bic + ')';
  };
  D.dilim = function (i) {
    if (i.t === 'Dilim') return 'new R.Dilim(' + [i.a, i.b, i.c].map(function (x) { return x ? this.e(x) : 'null'; }, this).join(',') + ')';
    return this.e(i);
  };
  D.cagri = function (e) {
    var b = this;
    if (e.f.t === 'Ad' && e.f.ad === 'super' && !e.a.length && this.k.sinifta) {
      return 'R.ust(_C,' + id(this.k.ilk || 'self') + ')';
    }
    var f = this.k.gec(), a = this.k.gec(), kw = 'null';
    if (e.kw.length || e.cy) kw = 'R.adli({' + e.kw.map(function (k) { return J(k.ad) + ':' + b.e(k.d); }).join(',') + '}' + (e.cy ? ',' + this.e(e.cy) : '') + ')';
    var kv = 'R.bos';
    if (kw !== 'null') { kv = this.k.gec(); }
    return '(' + f + '=' + this.e(e.f) + ',' + a + '=' + this.liste(e.a) + (kv !== 'R.bos' ? ',' + kv + '=' + kw : '') + ',R.l=' + e.l + ',' + f + '!==null&&' + f + '.hizli===true?' + f + '.fn(' + a + ',' + kv + '):yield* R.cagir(' + f + ',' + a + ',' + kv + '))';
  };
  D.uretec = function (e, tur) {
    var ust = this.k, k = new Kapsam('uretec', ust), ilk = this.e(e.f[0].k), b = this;
    k.sinifta = ust.sinifta; k.ilk = ust.ilk;
    e.f.forEach(function (f) { topla([{ t: 'For', h: f.h, g: [], d: null }], k); });
    this.k = k;
    var s = '', kap = '';
    e.f.forEach(function (f, i) {
      s += 'for(const _v' + i + ' of R.yinele(' + (i ? b.e(f.k) : '_ilk') + ')){if(--R.n<0)yield* R.mola();' + b.ata(f.h, '_v' + i) + ';'; kap += '}';
      f.s.forEach(function (x) { s += 'if(R.dogru(' + b.e(x) + ')){'; kap += '}'; });
    });
    s += tur === 's' ? '_s.push([' + this.e(e.x) + ',' + this.e(e.d) + ']);' : '_s.push(' + this.e(e.x) + ');';
    this.k = ust;
    var ad = Object.keys(k.yerel).map(id).concat(k.gecici);
    return '(yield* (function*(_ilk){' + (ad.length ? 'let ' + ad.join(',') + ';' : '') + 'const _s=[];' + s + kap + 'return _s;})(' + ilk + '))';
  };
  D.fonk = function (ad, p, govde, ifade, l) {
    var ust = this.k, k = new Kapsam('fonk', ust), b = this, dg = this.dongu;
    var vars = p.p.map(function (x) { return x.v ? b.e(x.v) : 'undefined'; });
    k.sinifta = ust.tur === 'sinif' || ust.sinifta; k.ilk = ust.tur === 'sinif' ? (p.p[0] && p.p[0].ad) : ust.ilk;
    if (govde) topla(govde, k);
    var pa = p.p.map(function (x) { return x.ad; }); if (p.yildiz) pa.push(p.yildiz); if (p.cift) pa.push(p.cift);
    var gor = {}; pa.forEach(function (a) {
      if (gor[a]) b.hata("duplicate parameter '" + a + "' in function definition", '"' + a + '" parametresi iki kez yazılmış.', l); gor[a] = 1;
      if (k.genel[a]) b.hata("name '" + a + "' is parameter and global", '"' + a + '" hem parametre hem global olamaz.', l); k.yerel[a] = 1;
    });
    this.k = k; this.dongu = 0;
    var ic = govde ? this.blok(govde) : 'return ' + this.e(ifade) + ';';
    this.k = ust; this.dongu = dg;
    var ye = Object.keys(k.yerel).filter(function (a) { return !gor[a]; }).map(id).concat(k.gecici);
    var goster = '{' + Object.keys(k.yerel).map(function (a) { return J(a) + ':' + id(a); }).join(',') + '}';
    return 'R.fonk(' + J(ad) + ',' + J(p.p.map(function (x) { return x.ad; })) + ',[' + vars.join(',') + '],' + J(p.yildiz) + ',' + J(p.cift) + ',' + l + ',' + p.np + ',function*(' + pa.map(id).join(',') + '){' +
      (ye.length ? 'let ' + ye.join(',') + ';' : '') +
      'R.gir(' + J(ad) + ',()=>(' + goster + '));try{' + ic + '}finally{R.cik();}return null;})';
  };

  D.ata = function (h, d) {
    var b = this;
    switch (h.t) {
      case 'Ad': return this.yazAd(h.ad, d);
      case 'Ozn': return 'R.oznKoy(' + this.e(h.e) + ',' + J(h.ad) + ',' + d + ')';
      case 'Alt': return 'R.altKoy(' + this.e(h.e) + ',' + this.dilim(h.i) + ',' + d + ')';
      case 'Demet': case 'Liste': {
        var t = this.k.gec(), y = -1; h.o.forEach(function (x, i) { if (x.t === 'Yildiz') y = i; });
        return t + '=R.ac(' + d + ',' + h.o.length + ',' + y + ');' + h.o.map(function (x, i) { return b.ata(x.t === 'Yildiz' ? x.e : x, t + '[' + i + ']'); }).join(';');
      }
    }
    throw new Error('hedef? ' + h.t);
  };
  D.blok = function (g) { return g.map(this.d, this).join('\n'); };
  D.isaret = function (l) { return 'R.l=' + l + ';if(--R.n<0)yield* R.mola(1);'; };
  D.d = function (s) {
    var b = this, m = this.isaret(s.l), x, y;
    switch (s.t) {
      case 'Pass': case 'Global': case 'Nonlocal': return s.t === 'Pass' ? m : '';
      case 'Ifade': return m + this.e(s.e) + ';';
      case 'Ata':
        if (s.h.length === 1 && s.h[0].t === 'Ad') return m + this.ata(s.h[0], this.e(s.d)) + ';';
        x = this.k.gec(); return m + x + '=' + this.e(s.d) + ';' + s.h.map(function (h) { return b.ata(h, x); }).join(';') + ';';
      case 'ArtAta': {
        var op = 'R.' + IKILI[s.o];
        if (s.h.t === 'Ad') return m + this.yazAd(s.h.ad, 'R.yerinde(' + J(s.o) + ',' + this.oku(s.h.ad) + ',' + this.e(s.d) + ')') + ';';
        x = this.k.gec(); y = this.k.gec();
        if (s.h.t === 'Ozn') return m + x + '=' + this.e(s.h.e) + ';R.oznKoy(' + x + ',' + J(s.h.ad) + ',R.yerinde(' + J(s.o) + ',R.ozn(' + x + ',' + J(s.h.ad) + '),' + this.e(s.d) + '));';
        if (s.h.t === 'Alt') return m + x + '=' + this.e(s.h.e) + ';' + y + '=' + this.dilim(s.h.i) + ';R.altKoy(' + x + ',' + y + ',R.yerinde(' + J(s.o) + ',R.alt(' + x + ',' + y + '),' + this.e(s.d) + '));';
        this.hata("illegal expression for augmented assignment", s.o + '= işaretinin solunda tek bir değişken olmalı.', s.l); break;
      }
      case 'If': return m + 'if(R.dogru(' + this.e(s.k) + ')){' + this.blok(s.g) + '}' + (s.d ? 'else{' + this.blok(s.d) + '}' : '');
      case 'While': {
        this.dongu++; var g = this.blok(s.g).replace(/\/\*py\*\//g, ''); this.dongu--;
        var w = 'while(true){' + m + 'if(!R.dogru(' + this.e(s.k) + ')){' + (s.d ? this.blok(s.d) : '') + 'break;}' + g + '}'; return w;
      }
      case 'For': {
        x = '_i' + (++this.k.n); var h = this.ata(s.h, x);
        this.dongu++; var fg = this.blok(s.g); this.dongu--;
        var bay = s.d ? '_b' + (++this.k.n) : null;
        var son = s.d ? 'if(!' + bay + '){' + this.blok(s.d) + '}' : '';
        fg = bay ? fg.replace(/\bbreak;\/\*py\*\//g, bay + '=true;break;') : fg.replace(/\/\*py\*\//g, '');
        return m + (bay ? 'let ' + bay + '=false;' : '') + 'for(const ' + x + ' of R.yinele(' + this.e(s.k) + ')){' + 'R.l=' + s.l + ';if(R.adim)yield* R.mola(1);' + h + ';' + fg + '}' + son;
      }
      case 'Break': if (!this.dongu) this.hata("'break' outside loop", 'break yalnızca bir döngünün içinde çalışır. Girintisi döngünün dışına kaymış olabilir.', s.l); return m + 'break;/*py*/';
      case 'Continue': if (!this.dongu) this.hata("'continue' not properly in loop", 'continue yalnızca bir döngünün içinde çalışır.', s.l); return m + 'continue;';
      case 'Return': {
        var fk = this.k; if (fk.tur !== 'fonk') this.hata("'return' outside function", 'return yalnızca def ile başlayan bir fonksiyonun içinde olur. Girintiyi kontrol et.', s.l);
        return m + 'return ' + (s.e ? this.e(s.e) : 'null') + ';';
      }
      case 'Def': return 'R.l=' + s.l + ';if(R.adim)yield* R.mola(1);' + this.yazAd(s.ad, this.fonk(s.ad, s.p, s.g, null, s.l)) + ';';
      case 'Class': {
        var ust = this.k, k = new Kapsam('sinif', ust), dg = this.dongu; topla(s.g, k);
        var u = '[' + s.u.map(function (q) { return b.e(q); }).join(',') + ']';
        this.k = k; this.dongu = 0; var ic = this.blok(s.g); this.k = ust; this.dongu = dg;
        return m + this.yazAd(s.ad, '(yield* (function*(_u){const _D=Object.create(null);let _C' + (k.gecici.length ? ',' + k.gecici.join(',') : '') + ';' + ic + ';_C=R.sinif(' + J(s.ad) + ',_u,_D);return _C;})(' + u + '))') + ';';
      }
      case 'Import': return m + s.a.map(function (a) {
        var kokAd = a.ad.split('.')[0];
        return b.yazAd(a.as || kokAd, 'yield* R.getir(' + J(a.as ? a.ad : kokAd) + ',' + J(a.ad) + ')');
      }).join(';') + ';';
      case 'From': {
        x = this.k.gec(); var on = m + x + '=yield* R.getir(' + J(s.m) + ',' + J(s.m) + ');';
        if (s.a === '*') { if (this.k.tur !== 'modul') this.hata('import * only allowed at module level', 'from ... import * yalnızca programın en üst düzeyinde yazılır.', s.l); return on + 'R.hepsi(G,' + x + ');'; }
        return on + s.a.map(function (a) { return b.yazAd(a.as || a.ad, 'R.modulden(' + x + ',' + J(a.ad) + ')'); }).join(';') + ';';
      }
      case 'Raise': return m + 'R.firlat(' + (s.e ? this.e(s.e) : 'null') + ');';
      case 'Assert': return m + 'if(!R.dogru(' + this.e(s.k) + '))R.iddia(' + (s.m ? this.e(s.m) : 'null') + ');';
      case 'Del': return m + s.h.map(function (h) {
        if (h.t === 'Alt') return 'R.altSil(' + b.e(h.e) + ',' + b.dilim(h.i) + ')';
        if (h.t === 'Ozn') return 'R.oznSil(' + b.e(h.e) + ',' + J(h.ad) + ')';
        return b.oku(h.ad) + ';' + (b.nerede(h.ad) === 'g' ? 'delete G[' + J(h.ad) + ']' : b.yazAd(h.ad, 'undefined'));
      }).join(';') + ';';
      case 'Try': {
        var d = '_d' + (++this.k.n), kod = m;
        if (s.d) kod += 'let ' + d + '=false;';
        kod += 'try{';
        if (s.y.length) {
          kod += 'try{' + this.blok(s.g) + (s.d ? d + '=true;' : '') + '}catch(_h){const _x=R.yakala(_h);';
          s.y.forEach(function (yy, i) {
            kod += (i ? 'else ' : '') + 'if(' + (yy.tur ? 'R.tutar(_x,' + b.e(yy.tur) + ')' : 'true') + '){R.sonHata.push(_x);try{' + (yy.ad ? b.yazAd(yy.ad, '_x.nesne') + ';' : '') + b.blok(yy.g) + '}finally{R.sonHata.pop();}}';
          });
          kod += (s.y.some(function (q) { return !q.tur; }) ? '' : 'else throw _h;') + '}';
          if (s.d) kod += 'if(' + d + '){' + this.blok(s.d) + '}';
        } else kod += this.blok(s.g);
        kod += '}finally{' + (s.f ? this.blok(s.f) : '') + '}';
        return kod;
      }
    }
    throw new Error('deyim? ' + s.t);
  };

  CK.derle = function (agac) {
    var d = new Derleyici(); topla(agac.g, d.k);
    var g = d.blok(agac.g);
    var js = (d.k.gecici.length ? 'let ' + d.k.gecici.join(',') + ';' : '') + g;
    var F = Object.getPrototypeOf(function* () { }).constructor;
    return { calis: new F('R', 'G', 'K', '"use strict";' + js), sabit: d.sabit, js: js };
  };
  CK.derleIfade = function (agac) {
    var d = new Derleyici(), e = d.e(agac);
    var F = Object.getPrototypeOf(function* () { }).constructor;
    return { calis: new F('R', 'G', 'K', '"use strict";' + (d.k.gecici.length ? 'let ' + d.k.gecici.join(',') + ';' : '') + 'return ' + e + ';'), sabit: d.sabit };
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
