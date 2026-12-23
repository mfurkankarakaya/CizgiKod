/* ÇizgiKod — tezgâh: düzenleyici + sahne + konsol + değişken etiketleri. */
(function () {
  'use strict';
  var CK = window.CK, el = CK.el, S = CK.cizim.simge;
  var TUR_AD = { SyntaxError: 'Yazım hatası', IndentationError: 'Girinti hatası', NameError: 'Tanımadığım bir ad', UnboundLocalError: 'Değer almamış ad', TypeError: 'Tür karışıklığı', ValueError: 'Uygun olmayan değer', IndexError: 'Sınır dışı sıra', KeyError: 'Olmayan anahtar', ZeroDivisionError: 'Sıfıra bölme', AttributeError: 'Olmayan komut ya da özellik', ModuleNotFoundError: 'Bulunamayan modül', ImportError: 'Modülde olmayan ad', FileNotFoundError: 'Bulunamayan dosya', RecursionError: 'Kendini durmadan çağırma', RuntimeError: 'Çalışırken takıldı', TurtleGraphicsError: 'Kaplumbağa anlamadı', EOFError: 'Cevap gelmedi', AssertionError: 'Beklenti tutmadı' };
  var TUS_AD = { Up: ['↑', 'ArrowUp', 'Yukarı ok'], Down: ['↓', 'ArrowDown', 'Aşağı ok'], Left: ['←', 'ArrowLeft', 'Sol ok'], Right: ['→', 'ArrowRight', 'Sağ ok'], UP: ['↑', 'ArrowUp', 'Yukarı ok'], DOWN: ['↓', 'ArrowDown', 'Aşağı ok'], LEFT: ['←', 'ArrowLeft', 'Sol ok'], RIGHT: ['→', 'ArrowRight', 'Sağ ok'], space: ['boşluk', ' ', 'Boşluk'], SPACE: ['boşluk', ' ', 'Boşluk'], Return: ['Enter', 'Enter', 'Enter'], RETURN: ['Enter', 'Enter', 'Enter'], plus: ['+', '+', 'Artı'], minus: ['−', '-', 'Eksi'], greater: ['>', '>', 'Büyüktür'], less: ['<', '<', 'Küçüktür'], ESCAPE: ['Esc', 'Escape', 'Escape'], Escape: ['Esc', 'Escape', 'Escape'] };
  var sesOrtam = null, sesDepo = {};
  function sesCal(ad, guc) {
    try {
      if (!sesOrtam) sesOrtam = new (window.AudioContext || window.webkitAudioContext)(); if (sesOrtam.state === 'suspended') sesOrtam.resume();
      if (!sesDepo[ad]) { var v = CK.sesVerisi(ad, 22050), b = sesOrtam.createBuffer(1, v.length, 22050); b.getChannelData(0).set(v); sesDepo[ad] = b; }
      var k = sesOrtam.createBufferSource(), g = sesOrtam.createGain(); g.gain.value = guc; k.buffer = sesDepo[ad]; k.connect(g); g.connect(sesOrtam.destination); k.start();
    } catch (e) { /* ses yoksa oyun yine sürer */ }
  }
  var olcC = null; function olc(m, px, ad, stil) { if (!olcC) olcC = document.createElement('canvas').getContext('2d'); olcC.font = (/bold/.test(stil || '') ? '700 ' : '') + px + 'px "' + ad + '", Arial, sans-serif'; return olcC.measureText(m).width; }
  CK.olcMetin = olc;
  CK.indir = function (ad, blob) { var u = URL.createObjectURL(blob), a = el('a', { href: u, download: ad }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); };

  function Tezgah(sec) {
    var b = this; sec = sec || {}; this.sec = sec; this.dosyalar = {}; this.hiz = CK.durum.al('hiz') || 'normal';
    this.duz = new CK.Duzenleyici({ degisti: function (v) { b.degisti(v); }, calistir: function () { b.calistir(); } });
    this.k = new CK.Kosucu({ yaz: function (s) { b.yaz(s); }, ipucu: function (s) { b.not_(s); }, girdi: function (v, c) { b.girdi(v, c); }, durum: function (d) { b.durumKoy(d); }, ciz: function (R, son) { b.ciz(R, son); }, adim: function (l, c) { b.adimGoster(l, c); }, hata: function (h) { b.hataGoster(h); }, bitti: function (h) { b.bitti(h); }, ses: sesCal, olc: olc });
    /* kod tarafı */
    this.sekmeler = el('div', { sinif: 'tz-sekme', role: 'group', 'aria-label': 'Dosyalar' });
    this.dugCal = el('button', { type: 'button', sinif: 'dugme ana', onclick: function () { if (b.adimModu) b.ileriAdim(); else if (b.k.calisiyor) b.dur(); else b.calistir(); } });
    this.dugAdim = el('button', { type: 'button', sinif: 'dugme', html: S('adim') + '<span>Adım adım</span>', onclick: function () { if (b.adimModu) { b.adimModu = false; b.duz.isikla(null); b.k.akit(); b.durumKoy('calisiyor'); } else b.calistir({ adim: true }); } });
    this.dugGeri = el('button', { type: 'button', sinif: 'dugme sade', html: S('geri') + '<span>Başa al</span>', title: 'Kodun ilk hâline dön', onclick: function () { b.basaAl(); } });
    this.dugParca = el('button', { type: 'button', sinif: 'dugme sade', 'aria-expanded': 'false', html: S('parca') + '<span>Hazır satırlar</span>', onclick: function () { var a = b.parcaKap.hidden; b.parcaKap.hidden = !a; b.dugParca.setAttribute('aria-expanded', a ? 'true' : 'false'); } });
    this.dugIndir = el('button', { type: 'button', sinif: 'dugme sade', html: S('indir') + '<span>İndir</span>', title: 'Kodu .py dosyası olarak indir', onclick: function () { b.indir(); } });
    this.parcaKap = el('div', { sinif: 'tz-parca', hidden: true });
    var im = [['Tab', '    '], [':', ':'], ['( )', '()', 1], ['" "', '""', 1], ['[ ]', '[]', 1], ['=', '='], ['#', '# '], ['+', '+'], ['*', '*'], ['_', '_']];
    this.isaretler = el('div', { sinif: 'tz-isaret', role: 'group', 'aria-label': 'Kod işaretleri' }, im.map(function (x) { return el('button', { type: 'button', metin: x[0], 'aria-label': x[0] === 'Tab' ? 'Girinti: 4 boşluk' : x[0], onpointerdown: function (e) { e.preventDefault(); }, onclick: function () { b.duz.yaz(x[1], x[2]); } }); }));
    this.kodKap = el('section', { sinif: 'tz-kod', 'aria-label': 'Kod' }, this.sekmeler, this.duz.kok, this.isaretler, this.parcaKap, el('div', { sinif: 'tz-arac' }, this.dugCal, this.dugAdim, this.dugGeri, this.dugParca, this.dugIndir));
    if (sec.atolye) this.kodKap.querySelector('.tz-arac').appendChild(el('button', { type: 'button', sinif: 'dugme sade', html: S('atolye') + '<span>Atölyeye gönder</span>', onclick: function () { sec.atolye(b.duz.deger()); } }));
    /* sahne tarafı */
    this.tuval = el('canvas', { tabindex: '0', role: 'img', 'aria-label': 'Çizim sahnesi' }); this.sahneci = new CK.Sahneci(this.tuval);
    this.ustKutu = el('div', { sinif: 'tz-kutu', hidden: true }); this.perde = el('button', { type: 'button', sinif: 'tz-perde', onclick: function () { b.calistir(); }, html: '<span class="tz-perde-kap">' + CK.cizim.kaplumbaga() + '</span><span class="tz-perde-yazi">' + S('calistir') + 'Çalıştır</span>' });
    this.cerceve = el('div', { sinif: 'tz-cerceve' }, this.tuval, this.perde, this.ustKutu);
    this.tuslar = el('div', { sinif: 'tz-tuslar', role: 'group', 'aria-label': 'Oyun tuşları', hidden: true });
    this.hizKap = el('div', { sinif: 'tz-hiz', role: 'group', 'aria-label': 'Kaplumbağanın hızı' }, [['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı'], ['aninda', 'Anında']].map(function (x) { return el('button', { type: 'button', 'data-hiz': x[0], metin: x[1], onclick: function () { b.hizKoy(x[0]); } }); }));
    this.dugResim = el('button', { type: 'button', sinif: 'dugme sade kucuk', html: S('resim') + '<span>Kaydet</span>', title: 'Resmi PNG olarak kaydet', 'aria-label': 'Resmi kaydet', onclick: function () { b.resimKaydet(); } });
    this.sahneArac = el('div', { sinif: 'tz-sahne-arac' }, this.hizKap, this.dugResim);
    this.durumYazi = el('p', { sinif: 'tz-durum', role: 'status' });
    this.degisken = el('div', { sinif: 'tz-degisken', hidden: true });
    this.cikti = el('div', { sinif: 'tz-cikti', role: 'log', 'aria-label': 'Programın çıktısı', tabindex: '0' });
    this.sahneKap = el('section', { sinif: 'tz-sahne', 'aria-label': 'Sonuç' }, this.cerceve, this.tuslar, this.sahneArac, this.durumYazi, this.degisken, this.cikti);
    this.kok = el('div', { sinif: 'tezgah' }, this.kodKap, this.sahneKap);
    this.olayBagla(); this.durumKoy('bos'); this.hizKoy(this.hiz, true);
    if (window.ResizeObserver) { this.goz = new ResizeObserver(function () { b.boyutla(); }); this.goz.observe(this.cerceve); }
  }
  CK.Tezgah = Tezgah; var P = Tezgah.prototype;

  /* ---------- içerik ---------- */
  P.koy = function (o) {
    this.dur(true); this.ad = o.ad || 'program.py'; this.ilk = o.ilk !== undefined ? o.ilk : o.kod; this.kayit = o.kayit || null; this.dosyalar = o.dosyalar || {}; this.duz.isikla(null); this.duz.koy(o.kod); this.temizle(); this.sekmeKur(); this.parcaKur(o.parca || []); this.turBak(); this.perdeKoy(true); this.dugGeri.hidden = o.ilk === null; this.dugGeri.disabled = o.kod === this.ilk; this.durumKoy('bos');
  };
  P.sekmeKur = function () {
    var b = this, ad = Object.keys(this.dosyalar); this.sekmeler.innerHTML = ''; this.sekmeler.appendChild(el('span', { sinif: 'tz-ad', metin: this.ad }));
    if (this.sec.dosyaGoster === false) return; ad.forEach(function (a) { b.sekmeler.appendChild(el('button', { type: 'button', sinif: 'tz-ek', html: a + '.py', title: 'Modülün içini göster', onclick: function () { CK.kutuAc(a + '.py', el('div', {}, el('p', { metin: 'Bu dosya programla aynı klasörde duruyor gibi düşün. import ' + a + ' satırı onu çağırıyor.' }), CK.kodKutusu(b.dosyalar[a]))); } })); });
  };
  P.parcaKur = function (l) { var b = this; this.parcaKap.innerHTML = ''; l.forEach(function (p) { b.parcaKap.appendChild(el('button', { type: 'button', html: CK.renklendir(p), onclick: function () { b.duz.parcaKoy(p); } })); }); this.dugParca.hidden = !l.length; };
  P.degisti = function (v) { var b = this; this.dugGeri.disabled = v === this.ilk; if (this.kayit) this.kayit(v); if (this.k.calisiyor && this.adimModu) this.dur(); clearTimeout(this.zt); this.zt = setTimeout(function () { b.turBak(); }, 250); };
  P.basaAl = function () { this.duz.koy(this.ilk); this.degisti(this.ilk); this.dur(true); this.temizle(); this.perdeKoy(true); this.durumKoy('bos'); };
  P.turBak = function () { var k = this.duz.deger().replace(/#[^\n]*/g, ''), t = /^\s*(import|from)\s+[^\n]*\bpygame\b/m.test(k) ? 'oyun' : /^\s*(import|from)\s+[^\n]*\bturtle\b/m.test(k) || Object.keys(this.dosyalar).some(function (a) { return new RegExp('^\\s*(import|from)\\s+[^\\n]*\\b' + a + '\\b', 'm').test(k) && /turtle/.test(this.dosyalar[a]); }, this) ? 'cizim' : 'yazi'; if (t !== this.tur) { this.tur = t; this.kok.setAttribute('data-tur', t); this.hizKap.hidden = t !== 'cizim'; if (!this.k.calisiyor) { this.oranKoy(t === 'oyun' ? 600 : 600, t === 'oyun' ? 450 : 600); this.bosSahne(); } this.boyutla(); } };
  P.oranKoy = function (w, h) { if (this.ow === w && this.oh === h) return; this.ow = w; this.oh = h; this.cerceve.style.setProperty('--oran', w / h); this.cerceve.style.setProperty('--ters', h / w * 100 + '%'); this.boyutla(); };
  P.bosSahne = function () { this.S0 = new CK.Sahne(); if (this.tur === 'oyun') { this.S0.bg = { css: '#281a3c' }; this.S0.h = 450; } this.sonR = null; this.boyutla(); this.sahneci.S = null; this.sahneci.ciz(this.S0); };
  P.boyutla = function () { var w = this.cerceve.clientWidth, h = this.cerceve.clientHeight; if (!w || !h) return; var S1 = this.sonR ? this.sonR.sahne : this.S0; this.sahneci.boyutla(w, h, S1); if (this.sonR) this.ciz(this.sonR, true); else if (this.S0) { this.sahneci.S = null; this.sahneci.ciz(this.S0); } };
  P.perdeKoy = function (a) { this.perde.hidden = !a; };

  /* ---------- çalıştırma ---------- */
  P.calistir = function (o) {
    o = o || {}; var kod = this.duz.deger(); this.dur(true); this.temizle(); this.duz.isikla(null); this.perdeKoy(false); this.turBak(); this.adimModu = !!o.adim; this.degisken.hidden = !o.adim; if (o.adim) this.degisken.innerHTML = '';
    this.bosSahne(); if (CK.etkinTezgah && CK.etkinTezgah !== this) CK.etkinTezgah.dur(true); CK.etkinTezgah = this;
    this.k.carpan = o.hizli ? Infinity : { yavas: 0.3, normal: 1, hizli: 4, aninda: Infinity }[this.hiz]; this.tusKur(kod); this.kareSayi = 0;
    var ok = this.k.baslat(kod, { dosyalar: this.dosyalar, adim: o.adim }); if (ok && this.tur !== 'yazi' && !o.adim && !o.hizli) try { this.tuval.focus({ preventScroll: true }); } catch (e) { /* odak şart değil */ }
    if (this.sec.calisti) this.sec.calisti(kod);
  };
  P.dur = function (s) { if (this.k.calisiyor) this.k.dur(s); this.adimModu = false; this.girdiSil(); this.kutuSil(); this.tuslar.hidden = true; this.cerceve.classList.remove('canli'); if (s) this.durumKoy('bos'); };
  P.ileriAdim = function () { this.k.sonrakiAdim(); };
  P.hizKoy = function (h, ilk) { this.hiz = h; if (!ilk) CK.durum.koy('hiz', h); [].forEach.call(this.hizKap.children, function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-hiz') === h ? 'true' : 'false'); }); this.k.carpan = { yavas: 0.3, normal: 1, hizli: 4, aninda: Infinity }[h]; };
  P.durumKoy = function (d) {
    this.durum = d; var c = d === 'calisiyor' || d === 'dinliyor' || d === 'girdi', a = this.adimModu;
    this.dugCal.innerHTML = a ? S('adim') + '<span>Sonraki satır</span>' : c ? S('dur') + '<span>Durdur</span>' : S('calistir') + '<span>Çalıştır</span>'; this.dugCal.classList.toggle('duruyor', c && !a);
    this.dugAdim.innerHTML = a ? S('calistir') + '<span>Sonuna kadar</span>' : S('adim') + '<span>Adım adım</span>'; this.dugAdim.disabled = c && !a;
    var y = { bos: '', calisiyor: a ? '' : '', dinliyor: 'Program seni bekliyor: sahneye dokun ya da tuşları kullan.', girdi: 'Program bir cevap bekliyor.', bitti: 'Program bitti.', durdu: 'Program durduruldu.', hata: '' }[d]; this.durumYazi.textContent = y || ''; this.kok.setAttribute('data-durum', d);
  };
  P.bitti = function (h) { this.adimModu = false; this.duzIsik(h); this.girdiSil(); this.kutuSil(); this.tuslar.hidden = true; this.cerceve.classList.remove('canli'); this.durumKoy(h && h.durdu ? 'durdu' : h && h.tur ? 'hata' : 'bitti'); if (!this.cikti.textContent && this.tur === 'yazi' && !(h && h.tur) && !(h && h.durdu)) this.not_('Program çalıştı ama ekrana bir şey yazmadı. print(...) kullandın mı?'); if (this.sec.bitti) this.sec.bitti(h || {}); };
  P.duzIsik = function (h) { if (!(h && h.tur)) this.duz.isikla(null); };

  P.ciz = function (R, son) {
    this.sonR = R; var o = R.oyun;
    if (o && o.ekran) { if (this.ow !== o.ekran.w || this.oh !== o.ekran.h) this.oranKoy(o.ekran.w, o.ekran.h); if (o.goster || son) { o.goster = false; var c = this.sahneci.c; if (!this.sahneci.W) return; c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(o.ekran.el, 0, 0, this.sahneci.W, this.sahneci.H); } this.cerceve.classList.toggle('canli', this.k.calisiyor); return; }
    var S1 = R.sahne; if (!S1) return; if (this.ow !== S1.w || this.oh !== S1.h) this.oranKoy(S1.w, S1.h);
    if (S1.iz === 0 && !S1.guncelle && !son) return; var hr = S1.kaplar.some(function (k) { return k.cx !== null || k.ca !== null; });
    if (!son && !hr && !this.hareket && this.surum === S1.surum && !S1.yeniden && !S1.guncelle) return; this.hareket = hr; S1.guncelle = false; this.surum = S1.surum; this.sahneci.ciz(S1); this.cerceve.classList.toggle('canli', S1.canli());
  };

  /* ---------- konsol ---------- */
  P.temizle = function () { this.cikti.innerHTML = ''; this.uz = 0; this.sonDugum = null; };
  P.yaz = function (s) { if (!this.sonDugum) { this.sonDugum = document.createTextNode(''); this.cikti.appendChild(el('span', {}, this.sonDugum)); } this.sonDugum.appendData(s); this.uz += s.length; if (this.uz > 60000) { var t = this.sonDugum.data; this.sonDugum.data = '…\n' + t.slice(-20000); this.uz = 20000; } this.cikti.scrollTop = this.cikti.scrollHeight; };
  P.not_ = function (s) { this.cikti.appendChild(el('p', { sinif: 'tz-not', html: S('ampul') + '<span>' + CK.kac(s) + '</span>' })); this.sonDugum = null; this.cikti.scrollTop = this.cikti.scrollHeight; };
  P.hataGoster = function (h) {
    var b = this, s = h.dosya ? h.dosya + '.py dosyasının ' + h.satir + '. satırı' : h.satir + '. satır'; if (!h.dosya) this.duz.isikla(h.satir, 'hata');
    this.cikti.appendChild(el('div', { sinif: 'tz-hata', role: 'alert' }, el('p', { sinif: 'tz-hata-bas' }, el('b', { metin: TUR_AD[h.tur] || 'Hata' }), h.dosya ? el('span', { metin: s }) : el('button', { type: 'button', metin: s, onclick: function () { b.duz.isikla(h.satir, 'hata'); b.satiraGit(h.satir); } })), el('p', { metin: h.tr }), el('p', { sinif: 'tz-hata-en', lang: 'en', metin: h.tur + (h.en ? ': ' + h.en : '') }))); this.sonDugum = null; this.cikti.scrollTop = this.cikti.scrollHeight;
  };
  P.satiraGit = function (l) { var t = this.duz.t, y = t.value.split('\n'), a = 0; for (var i = 0; i < l - 1 && i < y.length; i++) a += y[i].length + 1; t.focus(); t.setSelectionRange(a, a + (y[l - 1] || '').length); this.duz.isikla(l, 'hata'); };
  P.girdi = function (v, cevap) {
    var b = this; this.durumKoy('girdi');
    if (v.t === 'kutu') { this.kutu(v, cevap); return; }
    this.yaz(v.ist); var i = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': v.ist || 'Cevabın', enterkeyhint: 'send' }), f = el('form', { sinif: 'tz-girdi', onsubmit: function (e) { e.preventDefault(); var c = i.value; b.girdiSil(); b.yaz(c + '\n'); cevap(c); } }, i, el('button', { type: 'submit', sinif: 'dugme ana kucuk', metin: 'Gönder' })); this.girdiF = f; this.cikti.appendChild(f); this.cikti.scrollTop = this.cikti.scrollHeight; try { i.focus({ preventScroll: false }); } catch (e) { i.focus(); }
  };
  P.girdiSil = function () { if (this.girdiF) { this.girdiF.remove(); this.girdiF = null; } };
  P.kutu = function (v, cevap) {
    var b = this, sayi = v.tur === 'sayi', i = el('input', { type: 'text', inputmode: sayi ? 'decimal' : 'text', autocomplete: 'off', id: 'tz-kutu-g', value: v.vars !== undefined && v.vars !== null ? v.vars : '' }), u = el('p', { sinif: 'tz-kutu-uyari', role: 'alert' });
    function bit(c) { b.kutuSil(); cevap(c); }
    var f = el('form', { onsubmit: function (e) { e.preventDefault(); if (!sayi) { bit(i.value); return; } var x = parseFloat(i.value.replace(',', '.')); if (!/^\s*[+-]?\d*[.,]?\d+\s*$/.test(i.value)) { u.textContent = 'Buraya bir sayı yazmalısın.'; i.focus(); return; } if (v.en !== null && x < v.en) { u.textContent = 'En az ' + v.en + ' olabilir.'; i.focus(); return; } if (v.cok !== null && x > v.cok) { u.textContent = 'En çok ' + v.cok + ' olabilir.'; i.focus(); return; } bit(x); } }, el('b', { metin: v.baslik }), el('label', { for: 'tz-kutu-g', metin: v.soru }), i, u, el('div', { sinif: 'tz-kutu-d' }, el('button', { type: 'submit', sinif: 'dugme ana kucuk', metin: 'Tamam' }), el('button', { type: 'button', sinif: 'dugme sade kucuk', metin: 'Vazgeç', onclick: function () { bit(null); } })));
    this.ustKutu.innerHTML = ''; this.ustKutu.appendChild(f); this.ustKutu.hidden = false; i.focus({ preventScroll: true }); i.select();
  };
  P.kutuSil = function () { this.ustKutu.hidden = true; this.ustKutu.innerHTML = ''; };

  /* ---------- adım adım ---------- */
  P.adimGoster = function (l, c) {
    this.duz.isikla(l, 'adim'); this.durumYazi.textContent = 'Sırada ' + l + '. satır var.'; var k = this.degisken, R = this.k.R, eski = this.eskiD || {}, yeni = {}; k.hidden = false; k.innerHTML = '';
    c.forEach(function (f, i) {
      var s = el('div', { sinif: 'tz-cer' }), n = 0; if (f.ad) s.appendChild(el('span', { sinif: 'tz-cer-ad', metin: f.ad + ' içinde' }));
      Object.keys(f.d).forEach(function (a) { var v = f.d[a]; if (v === undefined || a[0] === '_' || v instanceof CK.Modul || v instanceof CK.Fonk || v instanceof CK.Sinif || v instanceof CK.Yerlesik) return; var m; if (v instanceof CK.Nesne && v.k) m = 'kaplumbağa'; else { try { m = R.repr(v); } catch (e) { m = '…'; } } if (m.length > 60) m = m.slice(0, 57) + '…'; yeni[i + a] = m; n++; s.appendChild(el('span', { sinif: 'tz-et' + (eski[i + a] !== m ? ' yeni' : '') }, el('i', { metin: a }), el('b', { metin: m }))); });
      if (n || f.ad) k.appendChild(s);
    });
    if (!k.children.length) k.appendChild(el('p', { metin: 'Henüz hiçbir ad değer almadı.' })); this.eskiD = yeni;
  };

  /* ---------- fare, dokunma, klavye ---------- */
  P.yerAl = function (e) { var r = this.tuval.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, R = this.k.R; if (R && R.oyun && R.oyun.ekran) return { x: Math.max(0, Math.min(R.oyun.ekran.w - 1, x * R.oyun.ekran.w)), y: Math.max(0, Math.min(R.oyun.ekran.h - 1, y * R.oyun.ekran.h)) }; var S1 = R && R.sahne || { w: 600, h: 600 }; return { x: Math.round((x - 0.5) * S1.w), y: Math.round((0.5 - y) * S1.h) }; };
  P.olayBagla = function () {
    var b = this, t = this.tuval;
    t.addEventListener('pointerdown', function (e) { if (!b.k.calisiyor) return; var p = b.yerAl(e); p.dugme = e.button + 1; if (b.k.R.oyun) CK.oyunOlay(b.k.R, 'oynat', p); b.k.olay('bas', p); try { t.setPointerCapture(e.pointerId); } catch (x) { } t.focus({ preventScroll: true }); if (b.cerceve.classList.contains('canli') && e.pointerType !== 'touch') e.preventDefault(); });
    t.addEventListener('pointermove', function (e) { if (b.k.calisiyor) b.k.olay('oynat', b.yerAl(e)); });
    ['pointerup', 'pointercancel'].forEach(function (a) { t.addEventListener(a, function (e) { if (!b.k.calisiyor) return; var p = b.yerAl(e); p.dugme = Math.max(1, e.button + 1); b.k.olay('kaldir', p); }); });
    t.addEventListener('contextmenu', function (e) { if (b.k.calisiyor) e.preventDefault(); });
  };
  function yazilan(e) { var a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable) || e.ctrlKey || e.metaKey || e.altKey; }
  document.addEventListener('keydown', function (e) { var b = CK.etkinTezgah; if (!b || !b.k.calisiyor || yazilan(e)) return; var a = document.activeElement; if ((e.key === ' ' || e.key === 'Enter') && a && a.tagName === 'BUTTON') return; if (e.repeat && b.k.R.oyun) { if (/^Arrow|^ $/.test(e.key)) e.preventDefault(); return; } if (b.k.olay('tus', { tus: e.key }) && /^Arrow|^ $|^Backspace$|^Tab$/.test(e.key) && e.key !== 'Tab') e.preventDefault(); });
  document.addEventListener('keyup', function (e) { var b = CK.etkinTezgah; if (b && b.k.calisiyor) b.k.olay('birak', { tus: e.key }); });
  P.tusKur = function (kod) {
    var b = this, l = [], m, r = this.tur === 'oyun' ? /\bK_(\w+)/g : /\bonkey(?:press|release)?\s*\(\s*[\w.]+\s*,\s*["']([^"']+)["']/g, s = kod.replace(/#[^\n]*/g, ''); if (this.tur === 'yazi') { this.tuslar.hidden = true; return; } while ((m = r.exec(s))) if (l.indexOf(m[1]) < 0) l.push(m[1]); this.tuslar.innerHTML = '';
    var sira = ['Left', 'LEFT', 'Up', 'UP', 'Down', 'DOWN', 'Right', 'RIGHT']; l.sort(function (x, y) { var p = sira.indexOf(x), q = sira.indexOf(y); return (p < 0 ? 99 : p) - (q < 0 ? 99 : q); });
    l.forEach(function (a) { var t = TUS_AD[a] || [a, a, a + ' tuşu'], d = el('button', { type: 'button', metin: t[0], 'aria-label': t[2] }), z = null; function bas(e) { if (e) e.preventDefault(); d.classList.add('basili'); b.k.olay('tus', { tus: t[1] }); clearInterval(z); if (b.tur !== 'oyun') z = setInterval(function () { b.k.olay('tus', { tus: t[1] }); }, 130); } function kal() { clearInterval(z); d.classList.remove('basili'); b.k.olay('birak', { tus: t[1] }); } d.addEventListener('pointerdown', bas); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (x) { d.addEventListener(x, kal); }); d.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { b.k.olay('tus', { tus: t[1] }); } }); d.addEventListener('keyup', kal); d.addEventListener('contextmenu', function (e) { e.preventDefault(); }); b.tuslar.appendChild(d); });
    this.tuslar.hidden = !l.length;
  };

  /* ---------- kaydet ---------- */
  P.indir = function () { CK.indir(this.ad, new Blob([this.duz.deger() + '\n'], { type: 'text/x-python;charset=utf-8' })); var d = this.dosyalar; if (this.sec.dosyaGoster !== false) Object.keys(d).forEach(function (a, i) { setTimeout(function () { CK.indir(a + '.py', new Blob([d[a] + '\n'], { type: 'text/x-python;charset=utf-8' })); }, 400 * (i + 1)); }); };
  P.resimKaydet = function () { var b = this; this.tuval.toBlob(function (k) { if (k) CK.indir(b.ad.replace(/\.py$/, '') + '.png', k); }); };
  P.yok = function () { this.dur(true); if (this.goz) this.goz.disconnect(); if (CK.etkinTezgah === this) CK.etkinTezgah = null; };

  /* ---------- sürgü ile kodu değiştir ---------- */
  P.ayarYeri = function (a, kod) {
    var v = [], i, m; if (a.bul instanceof RegExp) { m = a.bul.exec(kod); if (m) v.push(m.index + m[0].length); } else { i = -1; while ((i = kod.indexOf(a.bul, i + 1)) >= 0) v.push(i + a.bul.length); }
    if (!v.length) return []; if (a.son) v = [v[v.length - 1]]; else if (!a.hepsi) v = [v[0]];
    var L = a.tur === 'satir' ? /^[^\n]*/ : /^("[^"\n]*"|-?\d+(?:\.\d+)?|[A-Za-z_][\w.]*)/; return v.map(function (p) { var q = L.exec(kod.slice(p)); return q ? { p: p, m: q[0] } : null; }).filter(Boolean);
  };
  P.ayarUygula = function (a, d) { var kod = this.duz.deger(), y = this.ayarYeri(a, kod); if (!y.length) return false; for (var i = y.length - 1; i >= 0; i--) kod = kod.slice(0, y[i].p) + d + kod.slice(y[i].p + y[i].m.length); var u = this.duz.t.scrollTop, x = this.duz.t.scrollLeft; this.duz.t.value = kod; this.duz.tazele(); this.duz.t.scrollTop = u; this.duz.t.scrollLeft = x; this.degisti(kod); this.duz.isikla(kod.slice(0, y[0].p).split('\n').length, 'deg'); return true; };
})();
