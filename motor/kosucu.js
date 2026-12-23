/* ÇizgiKod — programı kare kare yürüten koşucu ve görev denetçisinin sessiz koşucusu. */
(function (kok) {
  'use strict';
  var CK = kok.CK;
  function hazirla(R, kod) { return CK.derle(CK.ayristir(kod)); }
  function hataBilgi(R, e) {
    if (e instanceof CK.Durdu) return { durdu: true };
    if (e instanceof CK.SozdizimiHatasi) return { tur: e.tur, en: e.en, tr: e.tr, satir: e.satir, dosya: e.dosya || '', sozdizimi: true };
    var h; try { h = R.yakala(e); } catch (x) { if (kok.console) console.error(x); return { tur: 'ÇizgiKod', en: String(x && x.message || x), tr: 'Bu, senin kodunun değil ÇizgiKod\'un bir sorunu olabilir. Kodu biraz değiştirip yeniden dene.', satir: R.l, dosya: '' }; }
    if (h.tur === 'SystemExit') return { cikis: true };
    return { tur: h.tur, en: h.en, tr: h.tr, satir: h.satir || R.l, dosya: h.dosya || '', sonsuz: h.sonsuz };
  }
  CK.hataBilgi = hataBilgi;

  /* ================= canlı koşucu =================
     konak: yaz, ipucu, girdi(istek, cevapla), durum(ad, bilgi), ciz(R), adim(satir, cerceveler), hata(bilgi), bitti() */
  function Kosucu(konak) { this.k = konak; this.carpan = 1; this.calisiyor = false; }
  CK.Kosucu = Kosucu;
  Kosucu.prototype.baslat = function (kod, sec) {
    this.dur(true); sec = sec || {}; var ben = this, R = new CK.Ortam({ yaz: this.k.yaz, ipucu: this.k.ipucu, ses: this.k.ses, olc: this.k.olc, simdi: function () { return ben.sanal; } });
    this.R = R; CK.etkin = R; this.sanal = 0; this.biriken = 0; this.anim = null; this.bekle = null; this.kuyruk = []; this.ana = true; this.adimda = false; this.son = 0; this.kareSon = 0; this.calisiyor = true; this.R.dosyalar = sec.dosyalar || {}; R.adim = !!sec.adim;
    if (sec.tohum !== undefined) R.rast = CK.tohumlu(sec.tohum);
    var c; try { c = hazirla(R, kod); } catch (e) { this.kapat(hataBilgi(R, e)); return false; }
    this.g = c.calis(R, R.G, c.sabit); this.cevap = undefined; this.k.durum('calisiyor');
    this.istekKare(); return true;
  };
  Kosucu.prototype.istekKare = function () { var b = this; if (this.raf) return; this.raf = requestAnimationFrame(function (t) { b.raf = 0; b.kare(t); }); };
  Kosucu.prototype.dur = function (sessiz) { if (!this.calisiyor) return; this.R.dur = true; this.calisiyor = false; if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; } this.g = null; this.kuyruk = []; this.anim = null; this.k.ciz(this.R, true); if (!sessiz) this.k.bitti({ durdu: true }); };
  Kosucu.prototype.kapat = function (h) { this.calisiyor = false; this.g = null; if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; } this.k.ciz(this.R, true); if (h && !h.cikis && !h.durdu) this.k.hata(h); this.k.bitti(h || {}); };
  Kosucu.prototype.sonrakiAdim = function () { if (this.adimda) { this.adimda = false; this.istekKare(); } };
  Kosucu.prototype.akit = function () { this.R.adim = false; this.sonrakiAdim(); };

  Kosucu.prototype.kare = function (t) {
    if (!this.calisiyor) return; var R = this.R; CK.etkin = R; var gec = this.son ? Math.min(100, t - this.son) : 16; this.son = t; R.sonMola = performance.now(); var basla = R.sonMola;
    var sonsuz = this.carpan === Infinity;
    if (!this.girdiBekler && !this.adimda) { this.sanal += gec; this.biriken = Math.min(this.biriken + gec * (sonsuz ? 1 : this.carpan), sonsuz ? 1e9 : 400 * this.carpan); if (sonsuz) this.biriken = 1e9; }
    var S = R.sahne, bitir = false;
    while (this.calisiyor && !bitir) {
      if (performance.now() - basla > 13) break;
      if (this.girdiBekler || this.adimda) break;
      if (this.anim) { var kal = this.anim.ms - this.anim.gec; if (this.biriken < kal) { this.anim.gec += this.biriken; this.biriken = 0; this.anim.f(this.anim.gec / this.anim.ms); break; } this.biriken -= kal; this.anim = null; }
      if (this.bekle !== null) { if (this.sanal < this.bekle) break; this.bekle = null; }
      if (!this.g && !this.olayAl()) { if (!this.canli()) { this.kapat(); return; } this.biriken = 0; break; }
      var r; try { r = this.g.next(this.cevap); } catch (e) { this.kapat(hataBilgi(R, e)); return; }
      this.cevap = undefined;
      if (r.done) { this.g = null; if (this.ana) { this.ana = false; R.adim = false; S = R.sahne; if (S) { S.guncelle = true; if (S.canli()) this.k.durum('dinliyor'); } if (!this.canli()) { this.kapat(); return; } } continue; }
      var v = r.value;
      switch (v.t) {
        case 'mola': bitir = true; break;
        case 'anim': this.anim = { ms: v.ms, f: v.f, gec: 0 }; break;
        case 'bekle': this.bekle = this.sanal + v.ms; if (R.sahne) R.sahne.guncelle = true; break;
        case 'kare': if (v.ms < 0) break; if (v.ms > 0) { this.kareSon = Math.max(this.kareSon + v.ms, this.sanal - 50); if (this.kareSon > this.sanal + 4) this.bekle = this.kareSon - 4; else if (this.kareSon <= this.sanal) this.kareSon = this.sanal; if (this.kareSon + 40 < this.sanal) this.kareSon = this.sanal; } bitir = true; break;
        case 'bitti': this.g = null; this.ana = false; R.adim = false; if (R.sahne) R.sahne.guncelle = true; if (!this.canli()) { this.kapat(); return; } this.k.durum('dinliyor'); break;
        case 'girdi': case 'kutu': this.girdiIste(v); if (R.sahne) R.sahne.guncelle = true; break;
        case 'adim': this.adimda = true; this.k.adim(v.l, this.cerceveler()); break;
      }
    }
    this.k.ciz(R); this.istekKare();
  };
  Kosucu.prototype.canli = function () { return this.kuyruk.length > 0 || !!(this.R.sahne && this.R.sahne.canli()); };
  Kosucu.prototype.girdiIste = function (v) { var b = this, bu = this.R; this.girdiBekler = true; this.k.girdi(v, function (c) { if (b.R !== bu || !b.calisiyor) return; b.girdiBekler = false; b.cevap = c; b.k.durum('calisiyor'); }); };
  Kosucu.prototype.olayAl = function () {
    var S = this.R.sahne, i; if (this.ana) return false;
    if (S) for (i = 0; i < S.zaman.length; i++) if (S.zaman[i].z <= this.sanal) { this.kuyruk.push([S.zaman[i].f, []]); S.zaman.splice(i--, 1); }
    var o = this.kuyruk.shift(); if (!o) return false; this.R.cerceve.length = 0; this.R.derin = 0; this.g = this.R.cagir(o[0], o[1], null); return true;
  };
  Kosucu.prototype.cerceveler = function () { var R = this.R, l = [{ ad: '', d: R.G }]; R.cerceve.forEach(function (c) { l.push({ ad: c.ad, d: c.f() }); }); return l; };
  /* dışarıdan gelen olaylar: ad = tik | tus | birak | bas | kaldir | oynat */
  Kosucu.prototype.olay = function (ad, o) {
    if (!this.calisiyor) return false; var S = this.R.sahne, b = this;
    if (this.R.oyun && this.R.oyun.ekran) { CK.oyunOlay(this.R, ad, o); return true; }
    if (!S) return false; function koy(f, a) { if (b.kuyruk.length < 24) b.kuyruk.push([f, a]); }
    if (ad === 'tus' || ad === 'birak') { if (!S.dinle) return false; var k = CK.tkTus(o.tus), T = ad === 'tus' ? S.tus : S.birak, f = T[k]; if (f) koy(f, []); else if (ad === 'tus' && S.herTus) koy(S.herTus, []); return !!f || !!S.tus[k] || !!S.birak[k]; }
    var x = CK.yardim.O(o.x), y = CK.yardim.O(o.y), i, q;
    if (ad === 'bas') { for (i = S.kaplar.length - 1; i >= 0; i--) { q = S.kaplar[i]; if (Math.hypot(q.x - o.x, q.y - o.y) < 22 * Math.max(q.olcek[0], q.olcek[1])) { if (q.surukle) this.tutulan = q; if (q.tik) { koy(q.tik, [x, y]); } break; } } (S.tik[o.dugme] || []).forEach(function (f) { koy(f, [x, y]); }); return true; }
    if (ad === 'oynat' && this.tutulan) { if (this.kuyruk.length < 3) koy(this.tutulan.surukle, [x, y]); return true; }
    if (ad === 'kaldir') { if (this.tutulan && this.tutulan.birak) koy(this.tutulan.birak, [x, y]); this.tutulan = null; }
    return false;
  };
  var TK = { ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', ' ': 'space', Enter: 'Return', Escape: 'Escape', Backspace: 'BackSpace', Tab: 'Tab', '<': 'less', '>': 'greater', '+': 'plus', '-': 'minus', '.': 'period', ',': 'comma' };
  CK.tkTus = function (k) { return TK[k] || k; }; CK.TK_TUS = TK;

  /* ================= sessiz koşucu =================
     sec: girdi[], tohum, dosyalar, olay[ {kare|sira, ad, ...} ], kareSayisi, sinir */
  CK.sessiz = function (kod, sec) {
    sec = sec || {}; var cikti = '', zaman = 0, ipucu = [], R = new CK.Ortam({ yaz: function (s) { if (cikti.length < 2e5) cikti += s; }, ipucu: function (s) { ipucu.push(s); }, simdi: function () { return zaman; }, bos: true });
    var onceki = CK.etkin; CK.etkin = R; R.dosyalar = sec.dosyalar || {}; R.rast = CK.tohumlu(sec.tohum === undefined ? 7 : sec.tohum); R.sinir = sec.sinir || 2.5e6;
    var g = (sec.girdi || []).slice(), h = null, istek = [], olay = (sec.olay || []).slice(), kare = 0, maks = sec.kare || 240, sonuc, cizimler = [], t0 = Date.now();
    function* kos(it) {
      var r = it.next(), v, c;
      while (!r.done) {
        v = r.value; c = undefined; if (Date.now() - t0 > (sec.sure || 4000)) return 'sure';
        if (v.t === 'anim' || v.t === 'bekle') zaman += v.ms;
        else if (v.t === 'bitti') return 'bitti';
        else if (v.t === 'girdi') { istek.push(v.ist); cikti += v.ist; c = g.length ? String(g.shift()) : null; if (c === null) { sonuc = 'girdi'; } else cikti += c + '\n'; }
        else if (v.t === 'kutu') { istek.push(v.soru); c = g.length ? g.shift() : (v.vars !== undefined && v.vars !== null ? v.vars : null); if (v.tur === 'metin' && c !== null) c = String(c); }
        else if (v.t === 'kare' && v.ms >= 0) {
          zaman += v.ms || 16; kare++; if (R.oyun) { cizimler.push({ c: R.oyun.cizim.slice(), z: R.oyun.zemin }); if (cizimler.length > 400) cizimler.shift(); }
          while (olay.length && olay[0].kare !== undefined && olay[0].kare <= kare) { var o = olay.shift(); CK.oyunOlay(R, o.ad, o); }
          if (kare >= maks) return 'kare';
        }
        r = it.next(c);
      }
      return 'son';
    }
    function yurut(it) { var k = kos(it), r = k.next(); return r.value; }
    try {
      var c = hazirla(R, kod); sonuc = yurut(c.calis(R, R.G, c.sabit)) || sonuc;
      /* turtle olayları: ana program bittikten sonra */
      if (R.sahne && !R.oyun) {
        var S = R.sahne, n = 0; function olayKos(f, a) { R.cerceve.length = 0; R.derin = 0; yurut(R.cagir(f, a, null)); }
        function sayaclar(ms) { var bit = zaman + ms, m = 0; while (S.zaman.length && m++ < 600) { S.zaman.sort(function (p, q) { return p.z - q.z; }); if (S.zaman[0].z > bit) break; var z = S.zaman.shift(); zaman = Math.max(zaman, z.z); olayKos(z.f, []); } zaman = Math.max(zaman, bit); }
        olay.forEach(function (o) {
          if (o.ad === 'gecir') { sayaclar(o.ms); return; }
          if (o.ad === 'tik') { (S.tik[o.dugme || 1] || []).forEach(function (f) { olayKos(f, [CK.yardim.O(o.x), CK.yardim.O(o.y)]); }); S.kaplar.forEach(function (q) { if (q.tik && Math.hypot(q.x - o.x, q.y - o.y) < 22) olayKos(q.tik, [CK.yardim.O(o.x), CK.yardim.O(o.y)]); }); }
          if (o.ad === 'tus' && S.dinle) { var k = CK.tkTus(o.tus); if (S.tus[k]) olayKos(S.tus[k], []); if (S.birak[k]) olayKos(S.birak[k], []); }
        });
      }
    } catch (e) { h = hataBilgi(R, e); if (h.cikis || h.durdu) h = null; }
    CK.etkin = onceki;
    var y = { cikti: cikti, satirlar: cikti.split('\n').filter(function (s, i, a) { return i < a.length - 1 || s !== ''; }), hata: h, istek: istek, kalanGirdi: g.length, son: sonuc, ipucu: ipucu, R: R, G: R.G, S: R.sahne, ops: R.sahne ? R.sahne.ops : [], kap: R.sahne ? R.sahne.kaplar[0] : null, oyun: R.oyun, kareler: cizimler, kare: kare, zaman: zaman };
    y.yollar = y.ops.filter(function (o) { return o.t === 'yol'; }); y.renkler = y.yollar.map(function (o) { return o.r; }).filter(function (r, i, a) { return a.indexOf(r) === i; });
    y.deger = function (ad) { var v = R.G[ad]; return v instanceof CK.Ondalik ? v.v : v; };
    y.islev = function (ad, a) { var o = CK.etkin; CK.etkin = R; try { var v = R.cagirEsz(R.G[ad], a); return v instanceof CK.Ondalik ? v.v : v; } catch (e) { return undefined; } finally { CK.etkin = o; } };
    return y;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
