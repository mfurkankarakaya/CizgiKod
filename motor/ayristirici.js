/* ÇizgiKod — Python ayrıştırıcısı: metni önce sözcüklere, sonra ağaca çevirir.
   Sözdizimi hataları gerçek Python iletisi + Türkçe açıklama ile fırlatılır. */
(function (kok) {
  'use strict';
  var CK = kok.CK = kok.CK || {};

  function SozdizimiHatasi(tur, en, tr, satir, sutun) {
    this.tur = tur; this.en = en; this.tr = tr; this.satir = satir; this.sutun = sutun || 0;
  }
  CK.SozdizimiHatasi = SozdizimiHatasi;
  function at(en, tr, satir, sutun, tur) { throw new SozdizimiHatasi(tur || 'SyntaxError', en, tr, satir, sutun); }

  var ANAHTAR = {};
  ('False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield async await')
    .split(' ').forEach(function (k) { ANAHTAR[k] = 1; });
  CK.PY_ANAHTAR = ANAHTAR;

  var OPS3 = ['**=', '//=', '>>=', '<<=', '...'];
  var OPS2 = ['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->', ':=', '<<', '>>', '&=', '|=', '^='];
  var OPS1 = '+-*/%=<>()[]{},:.;@&|^~';
  var AD_BAS = /[\p{L}_]/u, AD_DEVAM = /[\p{L}\p{N}\p{M}_]/u;
  var EGIK = '\u201c\u201d\u2018\u2019\u201e\u00ab\u00bb\u201a';

  function sozcukle(kaynak) {
    var s = kaynak.replace(/\r\n?/g, '\n').replace(/\ufeff/g, '').replace(/\u00a0/g, ' ');
    var out = [], girinti = [0], parantez = [], i = 0, satir = 1, basi = 0, satirBasi = true;
    function ekle(t, v, sut, ek) { var k = { t: t, v: v, l: satir, c: sut }; if (ek) for (var a in ek) k[a] = ek[a]; out.push(k); return k; }
    while (i < s.length) {
      if (satirBasi && !parantez.length) {
        var g = 0, b = i;
        while (s[i] === ' ' || s[i] === '\t') { g += s[i] === '\t' ? 4 - (g % 4) : 1; i++; }
        if (i >= s.length) break;
        if (s[i] === '\n') { i++; satir++; basi = i; continue; }
        if (s[i] === '#') { while (i < s.length && s[i] !== '\n') i++; continue; }
        satirBasi = false;
        var ust = girinti[girinti.length - 1];
        if (g > ust) { girinti.push(g); ekle('girinti', g, i - basi); }
        else if (g < ust) {
          while (g < girinti[girinti.length - 1]) { girinti.pop(); ekle('cikinti', g, i - basi); }
          if (g !== girinti[girinti.length - 1])
            at('unindent does not match any outer indentation level', 'Bu satırın başındaki boşluk, yukarıdaki hiçbir satırla hizalı değil. Aynı gruptaki satırlar aynı hizada başlamalı.', satir, g, 'IndentationError');
        }
        continue;
      }
      var c = s[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      if (c === '#') { while (i < s.length && s[i] !== '\n') i++; continue; }
      if (c === '\\' && s[i + 1] === '\n') { i += 2; satir++; basi = i; continue; }
      if (c === '\n') {
        if (!parantez.length) { ekle('yeni', '\n', i - basi); satirBasi = true; }
        i++; satir++; basi = i; continue;
      }
      var sut = i - basi, m;
      /* metinler */
      m = /^([rRbBuUfF]{0,2})("""|'''|"|')/.exec(s.substr(i, 5));
      if (m) {
        var on = m[1].toLowerCase(), tir = m[2], ham = on.indexOf('r') >= 0, j = i + m[0].length, val = '', bsatir = satir;
        var parcalar = on.indexOf('f') >= 0 ? [] : null, kapandi = false;
        while (j < s.length) {
          if (s.substr(j, tir.length) === tir) { kapandi = true; j += tir.length; break; }
          var h = s[j];
          if (h === '\n') { if (tir.length === 1) break; satir++; basi = j + 1; val += h; j++; continue; }
          if (h === '\\') {
            if (ham) { val += h + (s[j + 1] || ''); j += 2; continue; }
            var n = s[j + 1];
            if (n === '\n') { j += 2; satir++; basi = j; continue; }
            var esc = { n: '\n', t: '\t', r: '\r', '\\': '\\', "'": "'", '"': '"', a: '\x07', b: '\b', '0': '\0' };
            if (n === 'u' && /^[0-9a-fA-F]{4}/.test(s.substr(j + 2, 4))) { val += String.fromCharCode(parseInt(s.substr(j + 2, 4), 16)); j += 6; continue; }
            if (n === 'U' && /^[0-9a-fA-F]{8}/.test(s.substr(j + 2, 8))) { val += String.fromCodePoint(parseInt(s.substr(j + 2, 8), 16)); j += 10; continue; }
            if (n === 'x' && /^[0-9a-fA-F]{2}/.test(s.substr(j + 2, 2))) { val += String.fromCharCode(parseInt(s.substr(j + 2, 2), 16)); j += 4; continue; }
            if (n in esc) val += esc[n]; else val += '\\' + (n || '');
            j += 2; continue;
          }
          if (parcalar && h === '{') {
            if (s[j + 1] === '{') { val += '{'; j += 2; continue; }
            var d = 1, k = j + 1, ic = null;
            while (k < s.length && d > 0) {
              var z = s[k];
              if (ic) { if (z === ic) ic = null; }
              else if (z === '"' || z === "'") { if (z === tir[0] && tir.length === 1 && s.slice(k).indexOf('}') < 0) break; ic = z; }
              else if (z === '{' || z === '[' || z === '(') d++;
              else if (z === '}' || z === ']' || z === ')') d--;
              else if (z === '\n' && tir.length === 1) break;
              k++;
            }
            if (d > 0) at("f-string: expecting '}'", 'f-metninin içinde açtığın { işaretini } ile kapatmamışsın.', satir, j - basi);
            var icerik = s.slice(j + 1, k - 1);
            if (!icerik.trim()) at("f-string: valid expression required before '}'", 'Süslü parantezin içi boş kalmış. İçine bir değişken ya da işlem yaz.', satir, j - basi);
            if (val) { parcalar.push(val); val = ''; }
            parcalar.push(fIfade(icerik, satir)); j = k; continue;
          }
          if (parcalar && h === '}') {
            if (s[j + 1] === '}') { val += '}'; j += 2; continue; }
            at("f-string: single '}' is not allowed", 'f-metninde tek başına } kalmış. Önünde bir { olmalı.', satir, j - basi);
          }
          val += h; j++;
        }
        if (!kapandi) {
          if (tir.length === 3) at('unterminated triple-quoted string literal (detected at line ' + satir + ')', 'Üç tırnakla açtığın metin kapanmamış. Sonuna yine üç tırnak koy.', bsatir, sut);
          at('unterminated string literal (detected at line ' + bsatir + ')', 'Açtığın tırnak bu satırda kapanmamış. Metnin sonuna da aynı tırnaktan koy: ' + tir + '...' + tir, bsatir, sut);
        }
        i = j;
        if (parcalar) { if (val) parcalar.push(val); out.push({ t: 'fmetin', v: parcalar, l: bsatir, c: sut }); }
        else out.push({ t: 'metin', v: val, l: bsatir, c: sut });
        continue;
      }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(s[i + 1] || ''))) {
        m = /^(0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(\d[\d_]*)?\.?\d*([eE][+-]?\d+)?)/.exec(s.slice(i, i + 400));
        var ham2 = m[0];
        /* "3.": noktayla biten ondalık */
        var sonra = s[i + ham2.length] || '';
        if (AD_BAS.test(sonra)) {
          at('invalid decimal literal', 'Ad rakamla başlayamaz. "' + ham2 + sonra + '…" yerine önce harf, sonra rakam yaz (örnek: ' + sonra + ham2 + ').', satir, sut);
        }
        var temiz = ham2.replace(/_/g, '');
        if (/^0[0-9]+$/.test(temiz) && !/^0+$/.test(temiz)) at('leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers', 'Sayının başına 0 koyamazsın. ' + temiz + ' yerine ' + String(parseInt(temiz, 10)) + ' yaz.', satir, sut);
        ekle('sayi', temiz, sut, { ond: /^0[xXbBoO]/.test(temiz) ? false : /[.eE]/.test(temiz) });
        i += ham2.length; continue;
      }
      if (EGIK.indexOf(c) >= 0)
        at("invalid character '" + c + "' (U+" + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0') + ')', 'Bu süslü tırnağı Python tanımıyor. Büyük olasılıkla başka yerden kopyalandı; klavyedeki düz " tırnağını kullan.', satir, sut);
      if (AD_BAS.test(c)) {
        var e = i; while (e < s.length && AD_DEVAM.test(s[e])) e++;
        var ad = s.slice(i, e);
        ekle(ANAHTAR[ad] ? 'anahtar' : 'ad', ad, sut); i = e; continue;
      }
      var op = OPS3.indexOf(s.substr(i, 3)) >= 0 ? s.substr(i, 3) : OPS2.indexOf(s.substr(i, 2)) >= 0 ? s.substr(i, 2) : OPS1.indexOf(c) >= 0 ? c : null;
      if (!op) {
        if (c === '!') at('invalid syntax', '! işareti tek başına Python\'da yok. "eşit değil" için != , "değil" için not kullanılır.', satir, sut);
        if (c === '?') at('invalid syntax', '? işareti Python komutu değil. Soru metninin içindeyse tırnak içinde olmalı.', satir, sut);
        c = String.fromCodePoint(s.codePointAt(i));
        at("invalid character '" + c + "'", '"' + c + '" karakteri burada Python için bir şey ifade etmiyor.', satir, sut);
      }
      if (op === '(' || op === '[' || op === '{') parantez.push({ v: op, l: satir, c: sut });
      if (op === ')' || op === ']' || op === '}') {
        var a = parantez.pop(), es = { ')': '(', ']': '[', '}': '{' }[op];
        if (!a) at("unmatched '" + op + "'", 'Fazladan bir ' + op + ' var; hiç açılmamış bir parantezi kapatıyorsun.', satir, sut);
        if (a.v !== es) at("closing parenthesis '" + op + "' does not match opening parenthesis '" + a.v + "'", a.v + ' ile açtığın parantezi ' + op + ' ile kapatmaya çalışıyorsun.', satir, sut);
      }
      ekle('op', op, sut); i += op.length;
    }
    if (parantez.length) {
      var p = parantez[parantez.length - 1];
      at("'" + p.v + "' was never closed", p.v + ' işaretini açmışsın ama kapatmamışsın. Bu satırdaki açılan ve kapanan parantezleri say.', p.l, p.c);
    }
    if (out.length && out[out.length - 1].t !== 'yeni') ekle('yeni', '\n', 0);
    while (girinti.length > 1) { girinti.pop(); ekle('cikinti', 0, 0); }
    ekle('son', '', 0);
    return out;
  }

  /* f-metnindeki {ifade!r:biçim} parçası */
  function fIfade(metin, satir) {
    var d = 0, ic = null, bicim = null, cevir = null, esit = false, son = metin.length;
    for (var i = 0; i < metin.length; i++) {
      var c = metin[i];
      if (ic) { if (c === ic) ic = null; continue; }
      if (c === '"' || c === "'") ic = c;
      else if ('([{'.indexOf(c) >= 0) d++;
      else if (')]}'.indexOf(c) >= 0) d--;
      else if (d === 0 && c === '!' && metin[i + 1] !== '=') { cevir = metin[i + 1]; son = i; if (metin[i + 2] === ':') bicim = metin.slice(i + 3); break; }
      else if (d === 0 && c === ':') { son = i; bicim = metin.slice(i + 1); break; }
    }
    var ifade = metin.slice(0, son), bas = '';
    if (/[^=!<>]=\s*$/.test(ifade)) { esit = true; bas = ifade; ifade = ifade.replace(/=\s*$/, ''); if (!cevir && bicim === null) cevir = 'r'; }
    var t = sozcukle(ifade.trim());
    t.forEach(function (k) { k.l = satir; });
    var a = new Ayristirici(t).tekIfade();
    var bparca = null;
    if (bicim !== null && bicim.indexOf('{') >= 0) {
      bparca = []; bicim.split(/(\{[^{}]*\})/).forEach(function (p) { if (p) bparca.push(p[0] === '{' ? fIfade(p.slice(1, -1), satir) : p); });
    }
    return { ifade: a, cevir: cevir, bicim: bparca || bicim, bas: esit ? bas : '' };
  }

  function Ayristirici(tok) { this.k = tok; this.i = 0; }
  var A = Ayristirici.prototype;
  A.bak = function () { return this.k[this.i]; };
  A.ileri = function () { return this.k[this.i++]; };
  A.op = function (v) { var t = this.k[this.i]; return t.t === 'op' && t.v === v; };
  A.an = function (v) { var t = this.k[this.i]; return t.t === 'anahtar' && t.v === v; };
  A.al = function (v) { var t = this.k[this.i]; if ((t.t === 'op' || t.t === 'anahtar') && t.v === v) { this.i++; return t; } return null; };
  A.iste = function (v, tr, en) {
    var t = this.al(v); if (t) return t;
    var b = this.bak(); at(en || "invalid syntax", tr || 'Burada ' + v + ' bekliyordum.', b.t === 'yeni' || b.t === 'son' ? this.k[Math.max(0, this.i - 1)].l : b.l, b.c);
  };
  A.adIste = function (ne) {
    var t = this.bak();
    if (t.t === 'ad') { this.i++; return t.v; }
    if (t.t === 'anahtar') at('invalid syntax', '"' + t.v + '" Python\'ın kendi sözcüğü; ' + ne + ' olarak kullanamazsın. Başka bir ad seç.', t.l, t.c);
    at('invalid syntax', 'Burada bir ad bekliyordum (' + ne + ').', t.l, t.c);
  };

  A.program = function () {
    var g = [];
    while (this.bak().t !== 'son') {
      var t = this.bak();
      if (t.t === 'yeni') { this.i++; continue; }
      if (t.t === 'girinti') at('unexpected indent', 'Bu satırın başında fazladan boşluk var. Yukarıda : ile biten bir satır yoksa kod en soldan başlar.', t.l, t.c, 'IndentationError');
      this.deyimler(g);
    }
    return { t: 'Program', g: g };
  };
  A.deyimler = function (g) {
    var t = this.bak();
    if (t.t === 'anahtar') {
      switch (t.v) {
        case 'if': g.push(this.eger()); return;
        case 'while': this.i++; { var k = this.kosul('while'); var b = this.blok('while', t.l); var d = null; if (this.an('else')) { this.i++; d = this.blok('else', t.l); } g.push({ t: 'While', k: k, g: b, d: d, l: t.l }); } return;
        case 'for': g.push(this.forr()); return;
        case 'def': g.push(this.def()); return;
        case 'class': g.push(this.sinif()); return;
        case 'try': g.push(this.dene()); return;
        case 'elif': case 'else':
          at('invalid syntax', '"' + t.v + '" tek başına duramaz: hemen üstünde, aynı hizada bir if bloğu olmalı. Araya girintisiz bir satır girmiş olabilir.', t.l, t.c);
          break;
        case 'except': case 'finally': at('invalid syntax', '"' + t.v + '" için üstte bir try bloğu gerekir.', t.l, t.c); break;
        case 'with': case 'async': case 'await': case 'yield':
          at('invalid syntax', 'ÇizgiKod\'un içindeki Python "' + t.v + '" komutunu bilmiyor. Bunu bilgisayarına kurduğun Python\'da deneyebilirsin.', t.l, t.c);
      }
    }
    if (t.t === 'op' && t.v === '@') at('invalid syntax', 'ÇizgiKod\'un içindeki Python süsleyicileri (@) desteklemiyor.', t.l, t.c);
    g.push(this.basit());
    while (this.al(';')) { if (this.bak().t === 'yeni') break; g.push(this.basit()); }
    this.satirSonu();
  };
  A.satirSonu = function () {
    var t = this.bak();
    if (t.t === 'yeni') { this.i++; return; }
    if (t.t === 'son') return;
    var o = this.k[this.i - 1];
    if (t.t === 'op' && t.v === '=') at("cannot assign to expression here. Maybe you meant '==' instead of '='?", '= işaretinin solunda yalnızca bir değişken adı olabilir.', t.l, t.c);
    if (t.t === 'op' && t.v === ':') at('invalid syntax', 'Buradaki : fazla görünüyor. : yalnızca if, for, while, def gibi satırların sonunda olur.', t.l, t.c);
    if (o && o.l === t.l && (t.t === 'metin' || t.t === 'fmetin' || t.t === 'sayi' || t.t === 'ad')) {
      if (this.printAdi(t.l)) at("Missing parentheses in call to 'print'. Did you mean print(...)?", 'print komutunun parantezi eksik. print("...") biçiminde yaz.', t.l, t.c);
      at('invalid syntax', '"' + this.yaz(o) + '" ile "' + this.yaz(t) + '" yan yana kalmış; aralarında virgül ya da bir işlem işareti eksik olabilir.', t.l, t.c);
    }
    at('invalid syntax', 'Python bu satırı "' + this.yaz(t) + '" yazan yerde anlayamadı. Hemen öncesine bak.', t.l, t.c);
  };
  A.yaz = function (t) { return t.t === 'metin' ? '"' + (t.v.length > 12 ? t.v.slice(0, 12) + '…' : t.v) + '"' : t.t === 'fmetin' ? 'f"…"' : String(t.v).replace('\n', 'satır sonu'); };
  A.printAdi = function (l) { for (var j = this.i - 1; j >= 0 && this.k[j].l === l; j--) if (this.k[j].t === 'ad' && this.k[j].v === 'print' && !(this.k[j + 1].t === 'op' && this.k[j + 1].v === '(')) return true; return false; };

  A.kosul = function (ne) {
    var b = this.bak();
    if (b.t === 'op' && b.v === ':' || b.t === 'yeni') at('invalid syntax', ne + ' sözcüğünden sonra bir koşul yazmalısın.', b.l, b.c);
    var e = this.tekIfade2();
    var t = this.bak();
    if (t.t === 'op' && t.v === '=') at("invalid syntax. Maybe you meant '==' or ':=' instead of '='?", 'Karşılaştırırken iki eşittir gerekir: == . Tek = değişkene değer koyar.', t.l, t.c);
    return e;
  };
  A.blok = function (ne, l) {
    var t = this.bak();
    if (!this.al(':')) {
      if (t.t === 'yeni' || t.t === 'son') at("expected ':'", '"' + ne + '" satırının sonunda : eksik.', l, t.c);
      at('invalid syntax', '"' + ne + '" satırını "' + this.yaz(t) + '" yazan yerde anlayamadım. Satırın sonunda : olmalı; öncesinde eksik ya da fazla bir şey olabilir.', t.l, t.c);
    }
    var g = [];
    if (this.bak().t !== 'yeni') { g.push(this.basit()); while (this.al(';')) { if (this.bak().t === 'yeni') break; g.push(this.basit()); } this.satirSonu(); return g; }
    while (this.bak().t === 'yeni') this.i++;
    t = this.bak();
    if (t.t !== 'girinti') at("expected an indented block after '" + ne + "' statement on line " + l, l + '. satır : ile bitiyor; altındaki satır içeriden başlamalı. Başına 4 boşluk koy (Tab tuşu da olur).', t.t === 'son' ? l : t.l, t.c, 'IndentationError');
    this.i++;
    while (this.bak().t !== 'cikinti' && this.bak().t !== 'son') {
      t = this.bak();
      if (t.t === 'yeni') { this.i++; continue; }
      if (t.t === 'girinti') at('unexpected indent', 'Bu satır, üstündeki komşularından daha içeride başlıyor. Aynı gruptaki satırların boşluğu eşit olmalı.', t.l, t.c, 'IndentationError');
      this.deyimler(g);
    }
    if (this.bak().t === 'cikinti') this.i++;
    return g;
  };
  A.eger = function () {
    var t = this.ileri(), k = this.kosul(t.v), g = this.blok(t.v, t.l), d = null, n = this.bak();
    if (this.an('elif')) d = [this.eger()];
    else if (this.an('else')) {
      this.i++;
      if (this.an('if')) at("expected ':'", 'Python\'da "else if" yerine elif yazılır.', n.l, n.c);
      if (!this.op(':') && this.bak().t !== 'yeni') at("expected ':'", 'else satırına koşul yazılmaz; "geri kalan her durum" demektir. Koşul gerekiyorsa elif kullan.', n.l, n.c);
      d = this.blok('else', n.l);
    }
    return { t: 'If', k: k, g: g, d: d, l: t.l };
  };
  A.hedefListe = function () {
    var l = [], t = this.bak(); l.push(this.birincil());
    var dem = false; while (this.al(',')) { dem = true; if (this.an('in')) break; l.push(this.birincil()); }
    var h = dem ? { t: 'Demet', o: l, l: t.l } : l[0]; this.hedefMi(h); return h;
  };
  A.forr = function () {
    var t = this.ileri(), h = this.hedefListe();
    if (!this.al('in')) at('invalid syntax', 'for satırının kalıbı şöyle: for ad in range(10): — buradaki "in" eksik.', t.l, this.bak().c);
    var k = this.ifadeler(), g = this.blok('for', t.l), d = null;
    if (this.an('else')) { this.i++; d = this.blok('else', t.l); }
    return { t: 'For', h: h, k: k, g: g, d: d, l: t.l };
  };
  A.parametreler = function (son) {
    var p = [], yildiz = null, cift = null, vVar = false, t, np = -1;
    while (!this.op(son)) {
      t = this.bak();
      if (this.al('**')) { cift = this.adIste('parametre'); }
      else if (this.al('*')) { np = p.length; if (!this.op(',')) yildiz = this.adIste('parametre'); }
      else if (this.al('/')) { /* yalnızca konumsal işareti: yok say */ }
      else {
        if (t.t === 'metin' || t.t === 'sayi') at('invalid syntax', 'Parametre bir addır; tanımlarken değer yazılmaz. Değeri fonksiyonu çağırırken verirsin.', t.l, t.c);
        var ad = this.adIste('parametre'), v = null;
        if (son === ')' && this.al(':')) this.tekIfade();
        if (this.al('=')) { v = this.tekIfade(); vVar = true; }
        else if (vVar && np < 0) at('parameter without a default follows parameter with a default', 'Varsayılan değeri olan parametreler en sona yazılır.', t.l, t.c);
        p.push({ ad: ad, v: v });
      }
      if (!this.al(',')) break;
    }
    return { p: p, yildiz: yildiz, cift: cift, np: np < 0 ? p.length : np };
  };
  A.def = function () {
    var t = this.ileri(), ad = this.adIste('fonksiyon adı');
    if (!this.op('(')) at("expected '('", 'Fonksiyon adından sonra parantez gerekir, içi boş olsa bile: def ' + ad + '():', t.l, this.bak().c);
    this.i++;
    var p = this.parametreler(')'); this.iste(')', 'Parametrelerin ardından ) gerekir.');
    if (this.al('->')) this.tekIfade();
    return { t: 'Def', ad: ad, p: p, g: this.blok('def', t.l), l: t.l };
  };
  A.sinif = function () {
    var t = this.ileri(), ad = this.adIste('sınıf adı'), ust = [];
    if (this.al('(')) { while (!this.op(')')) { ust.push(this.tekIfade()); if (!this.al(',')) break; } this.iste(')'); }
    return { t: 'Class', ad: ad, u: ust, g: this.blok('class', t.l), l: t.l };
  };
  A.dene = function () {
    var t = this.ileri(), g = this.blok('try', t.l), y = [], d = null, f = null, n;
    while (this.an('except')) {
      n = this.ileri(); var tur = null, ad = null;
      if (!this.op(':')) { tur = this.tekIfade(); if (this.al('as')) ad = this.adIste('hata adı'); }
      y.push({ tur: tur, ad: ad, g: this.blok('except', n.l) });
    }
    if (this.an('else')) { this.i++; d = this.blok('else', t.l); }
    if (this.an('finally')) { this.i++; f = this.blok('finally', t.l); }
    if (!y.length && !f) at("expected 'except' or 'finally' block", 'try bloğunun altında aynı hizada bir except olmalı.', t.l, 0);
    return { t: 'Try', g: g, y: y, d: d, f: f, l: t.l };
  };
  A.hedefMi = function (h) {
    var t = h.t;
    if (t === 'Ad' || t === 'Ozn' || t === 'Alt') return;
    if (t === 'Demet' || t === 'Liste') { h.o.forEach(this.hedefMi, this); return; }
    if (t === 'Yildiz') { this.hedefMi(h.e); return; }
    if (t === 'Sabit') {
      if (h.tur === 'metin') at("cannot assign to literal here. Maybe you meant '==' instead of '='?", '= işaretinin solunda tırnaklı bir metin var. Değişken adları tırnaksız yazılır.', h.l, 0);
      at('cannot assign to literal', 'Bir sayının ya da sabit değerin içine başka değer koyamazsın. Solda ad, sağda değer olur: puan = 5', h.l, 0);
    }
    if (t === 'Cagri') at("cannot assign to function call here. Maybe you meant '==' instead of '='?", 'Solda bir komut çağrısı var. = işaretinin soluna yalnızca değişken adı yazılır.', h.l, 0);
    at("cannot assign to expression here. Maybe you meant '==' instead of '='?", '= işaretinin solunda bir işlem var. Python sağdakini hesaplar, soldaki ada koyar: toplam = 3 + 4', h.l, 0);
  };
  A.basit = function () {
    var t = this.bak(), e;
    if (t.t === 'anahtar') switch (t.v) {
      case 'pass': this.i++; return { t: 'Pass', l: t.l };
      case 'break': this.i++; return { t: 'Break', l: t.l };
      case 'continue': this.i++; return { t: 'Continue', l: t.l };
      case 'return': this.i++; e = null; if (this.bak().t !== 'yeni' && !this.op(';')) e = this.ifadeler(); return { t: 'Return', e: e, l: t.l };
      case 'global': case 'nonlocal': this.i++; { var a = [this.adIste('değişken')]; while (this.al(',')) a.push(this.adIste('değişken')); return { t: t.v === 'global' ? 'Global' : 'Nonlocal', a: a, l: t.l }; }
      case 'del': this.i++; e = this.ifadeler(); return { t: 'Del', h: e.t === 'Demet' ? e.o : [e], l: t.l };
      case 'assert': this.i++; { var k = this.tekIfade(), m = null; if (this.al(',')) m = this.tekIfade(); return { t: 'Assert', k: k, m: m, l: t.l }; }
      case 'raise': this.i++; e = null; if (this.bak().t !== 'yeni') { e = this.tekIfade(); if (this.al('from')) this.tekIfade(); } return { t: 'Raise', e: e, l: t.l };
      case 'import': this.i++; {
        var l = []; do { var ad = this.adIste('modül adı'), tam = ad; while (this.al('.')) tam += '.' + this.adIste('modül adı'); var as = null; if (this.al('as')) as = this.adIste('kısa ad'); l.push({ ad: tam, as: as }); } while (this.al(','));
        return { t: 'Import', a: l, l: t.l };
      }
      case 'from': this.i++; {
        var mod = this.adIste('modül adı'); while (this.al('.')) mod += '.' + this.adIste('modül adı');
        this.iste('import', 'from ' + mod + ' ifadesinden sonra import gelir.');
        if (this.al('*')) return { t: 'From', m: mod, a: '*', l: t.l };
        var par = this.al('('), l2 = [];
        do { var ad2 = this.adIste('ad'), as2 = null; if (this.al('as')) as2 = this.adIste('kısa ad'); l2.push({ ad: ad2, as: as2 }); } while (this.al(',') && !this.op(')'));
        if (par) this.iste(')');
        return { t: 'From', m: mod, a: l2, l: t.l };
      }
    }
    e = this.ifadeler();
    var n = this.bak();
    if (n.t === 'op') {
      if (n.v === '=') {
        var h = [e], d;
        while (this.al('=')) {
          var b = this.bak(); if (b.t === 'yeni' || b.t === 'son') at('invalid syntax', '= işaretinin sağı boş kalmış. Hangi değeri koymak istediğini yaz.', n.l, n.c);
          d = this.ifadeler(); h.push(d);
        }
        d = h.pop(); h.forEach(this.hedefMi, this);
        return { t: 'Ata', h: h, d: d, l: t.l };
      }
      if (n.v === ':' && (e.t === 'Ad' || e.t === 'Ozn') && this.k[this.i + 1].t !== 'yeni') {
        this.i++; this.tekIfade(); if (this.al('=')) return { t: 'Ata', h: [e], d: this.ifadeler(), l: t.l };
        return { t: 'Pass', l: t.l };
      }
      if (/^(\+|-|\*|\/|%|\*\*|\/\/|&|\||\^|<<|>>)=$/.test(n.v)) {
        this.i++; this.hedefMi(e); return { t: 'ArtAta', h: e, o: n.v.slice(0, -1), d: this.ifadeler(), l: t.l };
      }
      if ((n.v === '+' || n.v === '-') && 0) return null;
    }
    return { t: 'Ifade', e: e, l: t.l };
  };
  /* virgüllü ifade listesi → demet olabilir */
  A.ifadeler = function () {
    var t = this.bak(), e = this.yildizli();
    if (!this.op(',')) return e;
    var o = [e];
    while (this.al(',')) { var b = this.bak(); if (b.t === 'yeni' || b.t === 'son' || b.t === 'op' && (b.v === '=' || b.v === ':' || b.v === ')')) break; o.push(this.yildizli()); }
    return { t: 'Demet', o: o, l: t.l };
  };
  A.yildizli = function () { var t = this.bak(); if (this.al('*')) return { t: 'Yildiz', e: this.ikili(4), l: t.l }; return this.tekIfade2(); };
  A.tekIfade2 = function () {
    var e = this.tekIfade();
    if (e.t === 'Ad' && this.op(':=')) { this.i++; return { t: 'Mors', ad: e.ad, d: this.tekIfade(), l: e.l }; }
    return e;
  };
  A.tekIfade = function () {
    var t = this.bak();
    if (this.an('lambda')) { this.i++; var p = this.parametreler(':'); this.iste(':', 'lambda parametrelerinden sonra : gelir.'); return { t: 'Lambda', p: p, e: this.tekIfade(), l: t.l }; }
    var a = this.veya();
    if (this.an('if')) {
      this.i++; var k = this.veya();
      if (!this.al('else')) at("expected 'else' after 'if' expression", 'Tek satırda "A if koşul" yazınca devamına else de gerekir: "büyük" if x > 5 else "küçük"', t.l, this.bak().c);
      return { t: 'Uclu', k: k, a: a, b: this.tekIfade(), l: t.l };
    }
    return a;
  };
  A.veya = function () { var a = this.ve(); while (this.an('or')) { var l = this.ileri().l; a = { t: 'Or', a: a, b: this.ve(), l: l }; } return a; };
  A.ve = function () { var a = this.degil(); while (this.an('and')) { var l = this.ileri().l; a = { t: 'And', a: a, b: this.degil(), l: l }; } return a; };
  A.degil = function () { if (this.an('not')) { var l = this.ileri().l; return { t: 'Not', e: this.degil(), l: l }; } return this.karsilastir(); };
  A.karsilastir = function () {
    var a = this.ikili(0), o = [], e = [a], t;
    for (;;) {
      t = this.bak(); var v = null;
      if (t.t === 'op' && /^(==|!=|<|>|<=|>=)$/.test(t.v)) { v = t.v; this.i++;
        var b = this.bak(); if (b.t === 'op' && b.v === '=') at('invalid syntax', 'Karşılaştırma işaretleri bitişik ve şu sırayla yazılır: <= ya da >=', b.l, b.c); }
      else if (this.an('in')) { v = 'in'; this.i++; }
      else if (this.an('is')) { this.i++; v = this.al('not') ? 'is not' : 'is'; }
      else if (this.an('not') && this.k[this.i + 1].t === 'anahtar' && this.k[this.i + 1].v === 'in') { this.i += 2; v = 'not in'; }
      if (!v) break;
      o.push(v); e.push(this.ikili(0));
    }
    return o.length ? { t: 'Kars', e: e, o: o, l: a.l } : a;
  };
  var ONCELIK = [['|'], ['^'], ['&'], ['<<', '>>'], ['+', '-'], ['*', '/', '//', '%', '@']];
  A.ikili = function (n) {
    if (n >= ONCELIK.length) return this.tekli();
    var a = this.ikili(n + 1);
    for (;;) {
      var t = this.bak();
      if (t.t !== 'op' || ONCELIK[n].indexOf(t.v) < 0) return a;
      this.i++; a = { t: 'Ikili', o: t.v, a: a, b: this.ikili(n + 1), l: t.l };
    }
  };
  A.tekli = function () {
    var t = this.bak();
    if (t.t === 'op' && (t.v === '-' || t.v === '+' || t.v === '~')) { this.i++; return { t: 'Tekli', o: t.v, e: this.tekli(), l: t.l }; }
    var a = this.birincil();
    if (this.op('**')) { this.i++; return { t: 'Ikili', o: '**', a: a, b: this.tekli(), l: t.l }; }
    return a;
  };
  A.birincil = function () {
    var e = this.atom(), t;
    for (;;) {
      t = this.bak();
      if (t.t !== 'op') return e;
      if (t.v === '(') {
        this.i++; var a = [], kw = [], cy = null;
        while (!this.op(')')) {
          var b = this.bak();
          if (this.al('**')) { cy = this.tekIfade(); }
          else if (this.al('*')) a.push({ t: 'Yildiz', e: this.tekIfade(), l: b.l });
          else if (b.t === 'ad' && this.k[this.i + 1].t === 'op' && this.k[this.i + 1].v === '=') { this.i += 2; kw.push({ ad: b.v, d: this.tekIfade() }); }
          else {
            var x = this.tekIfade2();
            if (this.an('for')) x = this.uretec('Uretec', x, null, b.l);
            if (kw.length) at('positional argument follows keyword argument', 'ad=değer biçimindeki bilgilerden sonra adsız bilgi yazılamaz; adsızları öne al.', b.l, b.c);
            a.push(x);
          }
          if (this.al(',')) continue;
          if (!this.op(')')) {
            var z = this.bak();
            if (z.t === 'op' && z.v === '=') at('expression cannot contain assignment, perhaps you meant "=="?', 'Parantezin içinde karşılaştırma için == kullan.', z.l, z.c);
            at('invalid syntax. Perhaps you forgot a comma?', '"' + this.yaz(this.k[this.i - 1]) + '" ile "' + this.yaz(z) + '" arasında virgül eksik olabilir. Metinse tırnaklarını da kontrol et.', z.l, z.c);
          }
        }
        this.i++; e = { t: 'Cagri', f: e, a: a, kw: kw, cy: cy, l: t.l };
      } else if (t.v === '[') {
        this.i++; var i = this.altindis(); this.iste(']', 'Köşeli parantez kapanmamış.');
        e = { t: 'Alt', e: e, i: i, l: t.l };
      } else if (t.v === '.') {
        this.i++; var n = this.bak(); if (n.t !== 'ad') at('invalid syntax', 'Noktadan sonra bir komut ya da özellik adı gelmeli.', n.t === 'yeni' ? t.l : n.l, n.c);
        this.i++; e = { t: 'Ozn', e: e, ad: n.v, l: n.l };
      } else return e;
    }
  };
  A.altindis = function () {
    var ben = this, t = this.bak();
    function bir() {
      var a = null, b = null, c = null;
      if (!ben.op(':')) { a = ben.tekIfade(); if (!ben.op(':')) return a; }
      ben.i++;
      if (!ben.op(']') && !ben.op(':') && !ben.op(',')) b = ben.tekIfade();
      if (ben.al(':')) { if (!ben.op(']') && !ben.op(',')) c = ben.tekIfade(); }
      return { t: 'Dilim', a: a, b: b, c: c };
    }
    if (this.op(']')) at('invalid syntax', 'Köşeli parantezin içi boş. Kaçıncı elemanı istediğini yaz: liste[0]', t.l, t.c);
    var x = bir(); if (!this.op(',')) return x;
    var o = [x]; while (this.al(',')) { if (this.op(']')) break; o.push(bir()); } return { t: 'Demet', o: o, l: t.l };
  };
  A.uretec = function (tur, x, d, l) {
    var f = [];
    while (this.an('for') || this.an('if')) {
      if (this.al('for')) { var h = this.hedefListe(); this.iste('in', 'for … in … kalıbında "in" eksik.'); f.push({ h: h, k: this.veya(), s: [] }); }
      else { this.i++; f[f.length - 1].s.push(this.veya()); }
    }
    return { t: tur, x: x, d: d, f: f, l: l };
  };
  A.atom = function () {
    var t = this.ileri(), e, o;
    switch (t.t) {
      case 'sayi': return { t: 'Sabit', tur: t.ond ? 'ond' : 'tam', v: t.v, l: t.l };
      case 'ad': return { t: 'Ad', ad: t.v, l: t.l };
      case 'metin': case 'fmetin': {
        var p = t.t === 'metin' ? [t.v] : t.v, f = t.t === 'fmetin', n;
        while ((n = this.bak()).t === 'metin' || n.t === 'fmetin') { this.i++; if (n.t === 'fmetin') f = true; p = p.concat(n.t === 'metin' ? [n.v] : n.v); }
        return f ? { t: 'FMetin', p: p, l: t.l } : { t: 'Sabit', tur: 'metin', v: p.join(''), l: t.l };
      }
      case 'anahtar':
        if (t.v === 'True') return { t: 'Sabit', tur: 'bool', v: true, l: t.l };
        if (t.v === 'False') return { t: 'Sabit', tur: 'bool', v: false, l: t.l };
        if (t.v === 'None') return { t: 'Sabit', tur: 'yok', v: null, l: t.l };
        at('invalid syntax', '"' + t.v + '" sözcüğü burada olamaz; önünde bir şey eksik görünüyor.', t.l, t.c);
        break;
      case 'op':
        if (t.v === '(') {
          if (this.al(')')) return { t: 'Demet', o: [], l: t.l };
          e = this.yildizli();
          if (this.an('for')) { e = this.uretec('Uretec', e, null, t.l); this.iste(')'); return e; }
          if (this.op(',')) { o = [e]; while (this.al(',')) { if (this.op(')')) break; o.push(this.yildizli()); } this.kapat(')'); return { t: 'Demet', o: o, l: t.l }; }
          this.kapat(')'); return e.t === 'Ad' ? e : Object.assign({}, e, { par: 1 });
        }
        if (t.v === '[') {
          if (this.al(']')) return { t: 'Liste', o: [], l: t.l };
          e = this.yildizli();
          if (this.an('for')) { e = this.uretec('LUretec', e, null, t.l); this.iste(']'); return e; }
          o = [e]; while (this.al(',')) { if (this.op(']')) break; o.push(this.yildizli()); } this.kapat(']');
          return { t: 'Liste', o: o, l: t.l };
        }
        if (t.v === '{') {
          if (this.al('}')) return { t: 'Sozluk', o: [], l: t.l };
          e = this.tekIfade();
          if (this.al(':')) {
            var d = this.tekIfade();
            if (this.an('for')) { e = this.uretec('SUretec', e, d, t.l); this.iste('}'); return e; }
            o = [[e, d]]; while (this.al(',')) { if (this.op('}')) break; var k = this.tekIfade(); this.iste(':', 'Sözlükte her anahtarın yanında : ve değeri olur: {"elma": 3}'); o.push([k, this.tekIfade()]); }
            this.kapat('}'); return { t: 'Sozluk', o: o, l: t.l };
          }
          if (this.an('for')) { e = this.uretec('KUretec', e, null, t.l); this.iste('}'); return e; }
          o = [e]; while (this.al(',')) { if (this.op('}')) break; o.push(this.tekIfade()); } this.kapat('}');
          return { t: 'Kume', o: o, l: t.l };
        }
        if (t.v === '...') return { t: 'Sabit', tur: 'yok', v: null, l: t.l };
        if (t.v === '=') at('invalid syntax', 'Burada fazladan bir = var. Karşılaştırma ==, atama tek = ile yazılır.', t.l, t.c);
        if (t.v === ',') at('invalid syntax', 'Virgülün önünde bir değer eksik.', t.l, t.c);
        at('invalid syntax', '"' + t.v + '" işaretinin önünde ya da arkasında bir değer eksik.', t.l, t.c);
        break;
      case 'yeni': case 'son': {
        var o2 = this.k[Math.max(0, this.i - 2)];
        at('invalid syntax', 'Satır yarım kalmış: "' + this.yaz(o2) + '" işaretinden sonra bir şey gelmeliydi.', o2.l, o2.c);
      }
    }
    at('invalid syntax', 'Python bu satırı anlayamadı.', t.l, t.c, t.t === 'girinti' ? 'IndentationError' : null);
  };
  A.kapat = function (v) {
    if (this.al(v)) return; var z = this.bak();
    at('invalid syntax. Perhaps you forgot a comma?', '"' + this.yaz(this.k[this.i - 1]) + '" ile "' + this.yaz(z) + '" arasında virgül eksik olabilir.', z.l, z.c);
  };

  CK.sozcukle = sozcukle;
  CK.ayristir = function (kaynak) { return new Ayristirici(sozcukle(kaynak)).program(); };
  CK.ayristirIfade = function (kaynak) {
    var a = new Ayristirici(sozcukle(kaynak.trim())), e = a.ifadeler();
    if (a.bak().t !== 'yeni' && a.bak().t !== 'son') a.satirSonu();
    return e;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
