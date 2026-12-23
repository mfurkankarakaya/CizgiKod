/* ÇizgiKod — kavram modelleri: her fikrin elle oynanan küçük maketi.
   CK.model[tur](secenekler) → DOM öğesi */
(function () {
  'use strict';
  var CK = window.CK, el = CK.el, M = CK.model = {}, NS = 'http://www.w3.org/2000/svg';
  function s(ad, oz) { var e = document.createElementNS(NS, ad), i; for (i in oz || {}) e.setAttribute(i, oz[i]); for (i = 2; i < arguments.length; i++) if (arguments[i]) e.appendChild(arguments[i]); return e; }
  function kutu(acik) { return el('div', { sinif: 'model' }, el('p', { sinif: 'model-ac', metin: acik })); }
  function dugme(m, f, sinif) { return el('button', { type: 'button', sinif: 'md ' + (sinif || ''), onclick: f, html: m }); }
  function grup(ad) { var d = el('div', { sinif: 'md-grup', role: 'group', 'aria-label': ad }); for (var i = 1; i < arguments.length; i++) d.appendChild(arguments[i]); return d; }
  function surgu(ad, min, max, v, f, adim) {
    var o = el('output', { metin: v }), i = el('input', { type: 'range', min: min, max: max, value: v, step: adim || 1, 'aria-label': ad }); i.addEventListener('input', function () { o.textContent = i.value; f(+i.value); });
    var l = el('label', { sinif: 'md-surgu' }, el('span', { metin: ad }), i, o); l.koy = function (x) { i.value = x; o.textContent = x; }; return l;
  }
  function sayac(ad, min, max, v, f, adim) {
    adim = adim || 1; var o = el('output', { metin: v }), g; function d(k) { var y = Math.max(min, Math.min(max, v + k)); if (y !== v) { v = y; o.textContent = v; f(v); } }
    g = el('div', { sinif: 'md-sayac', role: 'group', 'aria-label': ad }, el('span', { metin: ad }), el('button', { type: 'button', 'aria-label': ad + ' azalt', onclick: function () { d(-adim); }, metin: '−' }), o, el('button', { type: 'button', 'aria-label': ad + ' artır', onclick: function () { d(adim); }, metin: '+' })); return g;
  }
  function cip(ad, l, f, ilk) { var g = el('div', { sinif: 'md-cipler', role: 'group', 'aria-label': ad }), b = l.map(function (x, i) { var q = el('button', { type: 'button', sinif: 'md-cip', 'aria-pressed': 'false', html: x, onclick: function () { sec(i); } }); g.appendChild(q); return q; }); function sec(i) { b.forEach(function (x, j) { x.setAttribute('aria-pressed', i === j ? 'true' : 'false'); }); f(i); } g.sec = sec; if (ilk !== undefined && ilk !== null) sec(ilk); return g; }
  function sonuc() { return el('p', { sinif: 'model-son', 'aria-live': 'polite' }); }
  function kod(m) { return '<code>' + CK.renklendir(m) + '</code>'; }
  function sakin() { return CK.sakin && CK.sakin(); }
  var RK = ['#C2255C', '#F08C00', '#1F8A5B', '#4C6EF5', '#7048E8', '#E8590C'];
  M._ = { kutu: kutu, dugme: dugme };

  /* satırları sırala, çıktıyı gör */
  M.sira = function (o) {
    var k = kutu(o.ac || 'Oklarla satırların yerini değiştir. Çıktı hep yukarıdan aşağıya oluşur.'), l = o.satir.slice(), li = el('ol', { sinif: 'md-sira' }), c = el('pre', { sinif: 'md-cikti', 'aria-live': 'polite' });
    function ciz(od) {
      li.innerHTML = ''; l.forEach(function (x, i) { li.appendChild(el('li', {}, el('span', { html: kod(x[0]) }), el('button', { type: 'button', 'aria-label': 'Yukarı taşı', disabled: i === 0, onclick: function () { tas(i, -1); }, html: CK.cizim.simge('yukari') }), el('button', { type: 'button', 'aria-label': 'Aşağı taşı', disabled: i === l.length - 1, onclick: function () { tas(i, 1); }, html: CK.cizim.simge('asagi') }))); });
      c.textContent = l.map(function (x) { return x[1]; }).join('\n'); if (od !== undefined) { var b = li.children[od].querySelectorAll('button:not([disabled])')[0]; b && b.focus(); }
    }
    function tas(i, d) { var t = l[i]; l[i] = l[i + d]; l[i + d] = t; ciz(i + d); } ciz(); k.append(li, c); return k;
  };
  /* bir ifadeye dokun: Python ne der, neden? */
  M.bak = function (o) {
    var k = kutu(o.ac || 'Bir ifadeye dokun, Python\'ın ne diyeceğine bak.'), c = el('pre', { sinif: 'md-cikti' }), n = sonuc();
    var g = cip('İfadeler', o.cift.map(function (x) { return kod(x[0]); }), function (i) { c.textContent = o.cift[i][1]; c.classList.toggle('hatali', !!o.cift[i][3]); n.textContent = o.cift[i][2]; }, 0); k.append(g, c, n); return k;
  };
  /* karakter ızgarası → print satırları */
  M.izgara = function (o) {
    var k = kutu('Karelere dokun, resmini yap. Alttaki satırlar ona göre yazılır.'), g = el('div', { sinif: 'md-izgara' }), c = el('pre', { sinif: 'kod-kutu' }), d = o.d.map(function (r) { return r.split(''); }); g.style.setProperty('--s', d[0].length);
    function yaz() { c.innerHTML = CK.renklendir(d.map(function (r) { return 'print("' + r.join('').replace(/ +$/, '') + '")'; }).join('\n')); }
    d.forEach(function (r, y) { r.forEach(function (v, x) { var b = el('button', { type: 'button', 'aria-label': 'Satır ' + (y + 1) + ', sütun ' + (x + 1), 'aria-pressed': v !== ' ' ? 'true' : 'false', metin: v, onclick: function () { d[y][x] = d[y][x] === ' ' ? '*' : ' '; b.textContent = d[y][x]; b.setAttribute('aria-pressed', d[y][x] !== ' ' ? 'true' : 'false'); yaz(); } }); g.appendChild(b); }); });
    yaz(); k.append(g, c); return k;
  };
  /* cümle kalıbı: kutulara yaz, cümle oluşsun */
  M.kalip = function (o) {
    var k = kutu(o.ac), f = el('div', { sinif: 'md-form' }), c = el('p', { sinif: 'md-cumle', 'aria-live': 'polite' }), d = {};
    function yaz() { c.innerHTML = o.cumle.replace(/\{(\w+)\}/g, function (h, a) { return '<mark data-ad="' + a + '">' + (CK.kac(d[a]) || '…') + '</mark>'; }); }
    o.alan.forEach(function (a) { d[a[0]] = a[2]; var i = el('input', { type: 'text', value: a[2], maxlength: 18, autocomplete: 'off', oninput: function () { d[a[0]] = i.value; yaz(); } }); f.appendChild(el('label', {}, el('span', { html: kod(a[0]) + ' ' + a[1] }), i)); }); yaz(); k.append(f, c); return k;
  };
  /* açı kadranı */
  M.aci = function (o) {
    var k = kutu('Sürgüyle kaplumbağayı döndür. left sola, yani saat yönünün tersine döner.'), v = s('svg', { viewBox: '-110 -110 220 220', 'class': 'md-svg', role: 'img', 'aria-label': 'Açı kadranı' }), y = s('path', { fill: 'none', stroke: '#C2255C', 'stroke-width': 5, 'stroke-linecap': 'round' }), t = s('g'), n = sonuc();
    v.append(s('circle', { r: 84, fill: 'none', 'class': 'c-ince', 'stroke-width': 2 })); for (var i = 0; i < 24; i++) { var a = i * 15 * Math.PI / 180, b = i % 6 === 0 ? 14 : 6; v.append(s('line', { x1: Math.cos(a) * 84, y1: Math.sin(a) * 84, x2: Math.cos(a) * (84 - b), y2: Math.sin(a) * (84 - b), 'class': 'c-ince', 'stroke-width': 2 })); }
    v.append(s('line', { x1: 0, y1: 0, x2: 78, y2: 0, 'class': 'c-ince', 'stroke-width': 2, 'stroke-dasharray': '4 6' }), y, t); t.innerHTML = '<g transform="scale(2.200)">' + KUS + '</g>';
    function ciz(d) { var r = d * Math.PI / 180; t.setAttribute('transform', 'rotate(' + -d + ')'); y.setAttribute('d', d >= 360 ? 'M58 0A58 58 0 11-58 0A58 58 0 1158 0' : 'M58 0A58 58 0 ' + (d > 180 ? 1 : 0) + ' 0 ' + Math.cos(r) * 58 + ' ' + -Math.sin(r) * 58); var e = { 0: 'Dönmedi, sağa bakıyor.', 45: 'Çeyrek dönüşün yarısı.', 90: 'Çeyrek tur: karenin köşesi.', 180: 'Yarım tur: geldiği yöne bakıyor.', 270: 'Üç çeyrek tur. right(90) ile aynı yöne bakar.', 360: 'Tam tur: başladığı yöne döndü.' }[d]; n.innerHTML = kod('t.left(' + d + ')') + ' ' + (e || ''); }
    k.append(v, surgu('Açı', 0, 360, 90, ciz, 15), n); ciz(90); return k;
  };
  /* üstten kaplumbağa (kadranda) */
  var KUS = '<g stroke="#35214A" stroke-width="1.4"><g fill="#8FD19E"><ellipse cx="6" cy="8" rx="4.600" ry="2.900" transform="rotate(40 6 8)"/><ellipse cx="6" cy="-8" rx="4.600" ry="2.900" transform="rotate(-40 6 -8)"/><ellipse cx="-7" cy="8" rx="4.600" ry="2.900" transform="rotate(137 -7 8)"/><ellipse cx="-7" cy="-8" rx="4.600" ry="2.900" transform="rotate(-137 -7 -8)"/><ellipse cx="13" cy="0" rx="5.400" ry="4.600"/></g><ellipse rx="10.600" ry="9.200" fill="#1F8A5B"/></g><circle cx="14.600" cy="2.200" r="1.100" fill="#35214A"/><circle cx="14.600" cy="-2.200" r="1.100" fill="#35214A"/>';
  /* çokgen: kaç köşe, kaç derece */
  M.cokgen = function () {
    var k = kutu('Köşe sayısını değiştir. Kaplumbağa her şekilde toplam 360 derece döner.'), v = s('svg', { viewBox: '-110 -105 220 210', 'class': 'md-svg', role: 'img', 'aria-label': 'Çokgen' }), n = sonuc();
    function ciz(a) {
      v.innerHTML = ''; var p = [], i; for (i = 0; i < a; i++) { var r = -Math.PI / 2 + Math.PI / a + i * 2 * Math.PI / a; p.push([Math.cos(r) * 82, -Math.sin(r) * 82]); }
      v.append(s('polygon', { points: p.join(' '), fill: 'none', stroke: '#1F8A5B', 'stroke-width': 5, 'stroke-linejoin': 'round' })); p.forEach(function (q, j) { v.append(s('circle', { cx: q[0], cy: q[1], r: a > 14 ? 4 : 7, fill: RK[j % 6] })); });
      n.innerHTML = kod('360 / ' + a) + ' = ' + (Math.round(3600 / a) / 10).toLocaleString('tr') + '° her köşede. ' + (a >= 20 ? 'Köşeler çoğalınca şekil daireye benziyor.' : '');
    } ciz(5); k.append(v, surgu('Köşe', 3, 36, 5, ciz), n); return k;
  };
  /* kalem: renk + kalınlık */
  M.kalem = function () {
    var k = kutu('Bir renk ve bir kalınlık seç; satırlar kendini yazsın.'), v = s('svg', { viewBox: '0 0 260 90', 'class': 'md-svg yatik', role: 'img', 'aria-label': 'Kalem önizlemesi' }), y = s('path', { d: 'M22 62C60 6 96 6 118 46s66 34 118-14', fill: 'none', 'stroke-linecap': 'round' }), n = sonuc(), r = ['red', 'orange', 'gold', 'green', 'blue', 'purple', 'hotpink', 'black'], a = 'red', w = 6; v.append(y);
    function ciz() { y.setAttribute('stroke', a); y.setAttribute('stroke-width', w); n.innerHTML = kod('t.pencolor("' + a + '")') + ' ' + kod('t.width(' + w + ')'); }
    k.append(v, cip('Renk', r.map(function (x) { return '<i class="benek" style="background:' + x + '"></i>' + x; }), function (i) { a = r[i]; ciz(); }, 0), surgu('Kalınlık', 1, 30, 6, function (x) { w = x; ciz(); }), n); ciz(); return k;
  };
  /* kalem havada / kağıtta */
  M.havada = function () {
    var k = kutu('Kalemi kaldırıp indir, sonra ilerlet. İz ne zaman kalıyor?'), v = s('svg', { viewBox: '0 0 300 70', 'class': 'md-svg yatik', role: 'img', 'aria-label': 'Kaplumbağanın yolu' }), t = s('g'), x = 30, in_ = true, n = sonuc(), b; t.innerHTML = '<g transform="scale(1.300)">' + KUS + '</g>'; var izler = s('g'); v.append(izler, t);
    function yer() { t.setAttribute('transform', 'translate(' + (x - 16) + ' ' + (in_ ? 40 : 28) + ')'); n.innerHTML = in_ ? 'Kalem kâğıtta: yürürken çizer.' : 'Kalem havada: yürür ama iz bırakmaz.'; b.innerHTML = in_ ? 't.penup()' : 't.pendown()'; }
    b = dugme('', function () { in_ = !in_; yer(); }); var i = dugme('t.forward(30)', function () { if (x > 280) return; if (in_) izler.append(s('line', { x1: x, y1: 40, x2: x + 30, y2: 40, stroke: '#C2255C', 'stroke-width': 5, 'stroke-linecap': 'round' })); x += 30; yer(); }), z = dugme('Baştan', function () { x = 30; in_ = true; izler.innerHTML = ''; yer(); }, 'sade'); k.append(v, grup('Komutlar', b, i, z), n); yer(); return k;
  };
  /* koordinat düzlemi; ters: pygame yönü, ayna: dört yansıma */
  M.koordinat = function (o) {
    o = o || {}; var ters = o.ters, k = kutu(o.ac || 'Tuvale dokun ya da parmağını gezdir; adresi (x, y) olarak okunur.'), w = 300, h = ters ? 225 : 240, v = s('svg', { viewBox: '0 0 ' + w + ' ' + h, 'class': 'md-svg yatik dokun', role: 'img', 'aria-label': 'Koordinat düzlemi' }), n = sonuc(), g = s('g'), i;
    v.append(s('rect', { x: 1, y: 1, width: w - 2, height: h - 2, rx: 12, 'class': 'c-kagit' })); for (i = 30; i < w; i += 30) v.append(s('line', { x1: i, y1: 4, x2: i, y2: h - 4, 'class': 'c-ince', 'stroke-width': 1 })); for (i = ters ? 30 : 30; i < h; i += 30) v.append(s('line', { x1: 4, y1: i, x2: w - 4, y2: i, 'class': 'c-ince', 'stroke-width': 1 }));
    if (!ters) v.append(s('line', { x1: w / 2, y1: 6, x2: w / 2, y2: h - 6, 'class': 'c-koyu', 'stroke-width': 2.5 }), s('line', { x1: 6, y1: h / 2, x2: w - 6, y2: h / 2, 'class': 'c-koyu', 'stroke-width': 2.5 })); else v.append(s('path', { d: 'M4 4H' + (w - 8) + 'M4 4V' + (h - 8), 'class': 'c-koyu', 'stroke-width': 4, fill: 'none' }));
    v.append(g);
    function koy(px, py) {
      px = Math.max(6, Math.min(w - 6, px)); py = Math.max(6, Math.min(h - 6, py)); var x = Math.round(ters ? px * 2 : (px - w / 2) * 2), y = Math.round(ters ? py * 2 : (h / 2 - py) * 2); g.innerHTML = '';
      var q = [[px, py]]; if (o.ayna) q = [[px, py], [w - px, py], [w - px, h - py], [px, h - py]]; else { g.append(s('path', { d: ters ? 'M' + px + ' 4V' + py + 'H4' : 'M' + px + ' ' + h / 2 + 'V' + py + 'H' + w / 2, fill: 'none', stroke: '#C2255C', 'stroke-width': 2, 'stroke-dasharray': '4 5' })); }
      q.forEach(function (p, j) { g.append(s('circle', { cx: p[0], cy: p[1], r: 9, fill: RK[j], stroke: '#fff', 'stroke-width': 2 })); });
      n.innerHTML = o.ayna ? [[x, y], [-x, y], [-x, -y], [x, -y]].map(function (p, j) { return '<b class="benekli" style="--r:' + RK[j] + '">(' + p.join(', ') + ')</b>'; }).join(' ') : kod('(' + x + ', ' + y + ')') + ' ' + (ters ? 'Soldan ' + x + ', <b>yukarıdan</b> ' + y + ' adım.' : (x === 0 && y === 0 ? 'Tam ortası.' : (x < 0 ? 'Ortadan sola ' : 'Ortadan sağa ') + Math.abs(x) + ', ' + (y < 0 ? 'aşağı ' : 'yukarı ') + Math.abs(y) + '.'));
    }
    var bas = false; function ol(e) { var r = v.getBoundingClientRect(); koy((e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.height * h); }
    v.addEventListener('pointerdown', function (e) { bas = true; try { v.setPointerCapture(e.pointerId); } catch (x) { } ol(e); }); v.addEventListener('pointermove', function (e) { if (bas || e.pointerType === 'mouse') ol(e); }); ['pointerup', 'pointercancel'].forEach(function (a) { v.addEventListener(a, function () { bas = false; }); });
    var kx = ters ? 90 : 210, ky = 60; v.setAttribute('tabindex', '0'); v.setAttribute('aria-label', 'Koordinat düzlemi. Ok tuşlarıyla da gezebilirsin.');
    v.addEventListener('keydown', function (e) { var a = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (!a) return; e.preventDefault(); kx = Math.max(6, Math.min(w - 6, kx + a[0])); ky = Math.max(6, Math.min(h - 6, ky + a[1])); koy(kx, ky); });
    k.append(v, n); koy(kx, ky); return k;
  };
  /* değişken etiketleri: satır satır ilerle */
  M.etiket = function (o) {
    var k = kutu(o.ac || 'Satır satır ilerle. Etiketin hangi değere takılı olduğuna bak.'), l = el('ol', { sinif: 'md-satirlar' }), a = el('div', { sinif: 'md-etiketler', 'aria-live': 'polite' }), n = sonuc(), i = -1;
    o.adim.forEach(function (x) { l.appendChild(el('li', { html: kod(x[0]) })); });
    function ciz() { [].forEach.call(l.children, function (e, j) { e.className = j === i ? 'simdi' : j < i ? 'gecti' : ''; }); a.innerHTML = ''; var d = i < 0 ? {} : o.adim[i][1], say = {}; Object.keys(d).forEach(function (q) { (say[d[q]] = say[d[q]] || []).push(q); }); Object.keys(say).forEach(function (v) { a.appendChild(el('div', { sinif: 'md-deger' }, el('div', {}, say[v].map(function (q) { return el('span', { sinif: 'etk', metin: q }); })), el('b', { metin: v }))); }); n.textContent = i < 0 ? 'Henüz hiçbir satır çalışmadı.' : o.adim[i][2] || ''; ile.disabled = i >= o.adim.length - 1; }
    var ile = dugme('Sonraki satır', function () { i++; ciz(); }); k.append(l, a, n, grup('İlerleme', ile, dugme('Baştan', function () { i = -1; ciz(); }, 'sade'))); ciz(); return k;
  };
  /* bölme: şeker paylaştırma */
  M.bolme = function () {
    var k = kutu('Şekerleri paylaştır: kişi başı tam kaç tane, elde kaç tane kalıyor?'), g = el('div', { sinif: 'md-paylas', 'aria-hidden': 'true' }), n = sonuc(), a = 17, b = 5;
    function ciz() { var q = Math.floor(a / b), r = a % b, i, j; g.innerHTML = ''; for (i = 0; i < b; i++) { var d = el('div', {}); for (j = 0; j < q; j++) d.appendChild(el('i', { style: 'background:' + RK[i % 6] })); g.appendChild(d); } if (r) { d = el('div', { sinif: 'kalan' }); for (j = 0; j < r; j++) d.appendChild(el('i')); g.appendChild(d); } n.innerHTML = kod(a + ' // ' + b) + ' → <b>' + q + '</b>  ' + kod(a + ' % ' + b) + ' → <b>' + r + '</b> kalan  ' + kod(a + ' / ' + b) + ' → <b>' + (a % b ? String(Math.round(a / b * 1000) / 1000) : a / b + '.0') + '</b>'; }
    k.append(grup('Sayılar', sayac('Şeker', 1, 30, a, function (v) { a = v; ciz(); }), sayac('Kişi', 1, 8, b, function (v) { b = v; ciz(); })), g, n); ciz(); return k;
  };
  /* metnin harfleri ve sıra numaraları */
  M.metin = function () {
    var k = kutu('Bir kelime yaz, sonra bir harfe dokun.'), d = el('div', { sinif: 'md-kutucuk' }), n = sonuc(), w = 'KAPLUMBAĞA', i = el('input', { type: 'text', value: w, maxlength: 12, 'aria-label': 'Kelime', autocomplete: 'off', oninput: function () { w = i.value || ' '; ciz(0); } });
    function ciz(sec) { d.innerHTML = ''; var h = Array.from(w); h.forEach(function (c, j) { d.appendChild(el('button', { type: 'button', 'aria-pressed': j === sec ? 'true' : 'false', onclick: function () { ciz(j); d.children[j].focus(); } }, el('b', { metin: c === ' ' ? '␣' : c }), el('small', { metin: j }))); }); n.innerHTML = kod('kelime[' + sec + ']') + ' → <b>' + CK.kac(h[sec]) + '</b>  ' + kod('len(kelime)') + ' → <b>' + h.length + '</b>  ' + kod('kelime[-1]') + ' → <b>' + CK.kac(h[h.length - 1]) + '</b>'; }
    k.append(i, d, n); ciz(0); return k;
  };
  /* liste + kalanla dönme */
  M.liste = function (o) {
    var r = o.oge, x = 0, k = kutu('x büyüdükçe hangi renge sıra geliyor? İleri dokun.'), d = el('div', { sinif: 'md-kutucuk' }), n = sonuc();
    function ciz() { d.innerHTML = ''; r.forEach(function (c, i) { d.appendChild(el('span', { sinif: 'oge' + (i === x % r.length ? ' var' : '') }, el('b', { metin: '"' + c + '"', style: '--r:' + c }), el('small', { metin: i }))); }); n.innerHTML = 'x = <b>' + x + '</b>  ' + kod('x % ' + r.length) + ' → <b>' + x % r.length + '</b>  ' + kod('renkler[x % ' + r.length + ']') + ' → <b>"' + r[x % r.length] + '"</b>'; }
    k.append(d, n, grup('x değeri', dugme('x bir artsın', function () { x++; ciz(); }), dugme('Baştan', function () { x = 0; ciz(); }, 'sade'))); ciz(); return k;
  };
  /* range */
  M.aralik = function (o) {
    var a = o.v.slice(), k = kutu('Üç sayıyla oyna: range nereden başlıyor, nerede duruyor, kaçar kaçar gidiyor?'), n = sonuc(), d = el('div', { sinif: 'md-dizi', 'aria-live': 'polite' });
    function ciz() { var l = [], x; if (a[2] !== 0) for (x = a[0]; a[2] > 0 ? x < a[1] : x > a[1]; x += a[2]) { l.push(x); if (l.length > 40) break; } d.innerHTML = ''; l.forEach(function (v) { d.appendChild(el('span', { metin: v })); }); d.appendChild(el('span', { sinif: 'yok', metin: a[1], title: 'buraya gelmeden durur' })); n.innerHTML = kod('range(' + a.join(', ') + ')') + (a[2] === 0 ? ' Adım 0 olamaz; sayma ilerlemez.' : ' ' + l.length + ' değer. ' + a[1] + ' listeye girmez.'); }
    k.append(grup('range sayıları', sayac('Başla', -5, 20, a[0], function (v) { a[0] = v; ciz(); }), sayac('Dur', -5, 20, a[1], function (v) { a[1] = v; ciz(); }), sayac('Adım', -5, 5, a[2], function (v) { a[2] = v; ciz(); })), d, n); ciz(); return k;
  };
  /* döngüyü aç: tekrar eden satırlar */
  M.dongu = function (o) {
    var n = o.n, i = -1, k = kutu('Döngünün içini tur tur izle. x her turda yeni bir değer alıyor.'), a = el('div', { sinif: 'md-tur' }), s0 = sonuc();
    function ciz() { a.innerHTML = ''; for (var j = 0; j < n; j++) a.appendChild(el('div', { sinif: j === i ? 'simdi' : j < i ? 'gecti' : '' }, el('small', { metin: 'x = ' + j }), el('span', { html: o.govde.map(function (g) { return kod(g.replace(/\bx\b/g, j)); }).join('<br>') }))); s0.textContent = i < 0 ? n + ' tur dönecek; sayma 0\'dan başlar.' : i >= n ? 'range bitti, program döngünün altından devam eder.' : (i + 1) + '. tur.'; }
    k.append(el('div', { html: kod('for x in range(') + '' }), a, s0, grup('Döngü', dugme('Bir tur', function () { i = i >= n ? 0 : i + 1; ciz(); }), sayac('Tur sayısı', 1, 8, n, function (v) { n = v; i = -1; bas(); ciz(); })));
    function bas() { k.children[1].innerHTML = kod('for x in range(' + n + '):'); } bas(); ciz(); return k;
  };
  /* while: her turdan önce kapıdaki soru */
  M.suredek = function (o) {
    var v = o.bas, t = 0, k = kutu('Her turdan önce koşula bakılır. Yanlışsa kapı kapanır.'), g = el('div', { sinif: 'md-kapi' }), n = sonuc(), b;
    function ciz() { var d = o.kosul(v); g.innerHTML = ''; g.append(el('span', { sinif: 'lamba ' + (d ? 'yan' : 'son'), metin: d ? 'True' : 'False' }), el('span', { html: kod(o.kosulMetin.replace('#', v)) }), el('span', { sinif: 'dolu', style: '--o:' + Math.max(0, Math.min(1, v / o.tepe)), metin: o.ad + ' = ' + v })); n.textContent = d ? t + ' tur döndü. Koşul doğru, bir tur daha dönecek.' : 'Koşul yanlış: ' + t + ' turdan sonra döngü bitti.'; b.disabled = !d; }
    b = dugme('Bir tur dön: ' + o.govde, function () { v = o.yap(v); t++; ciz(); }); k.append(g, n, grup('Döngü', b, dugme('Baştan', function () { v = o.bas; t = 0; ciz(); }, 'sade'))); ciz(); return k;
  };
  /* iç içe döngü */
  M.icice = function () {
    var a = 3, b = 5, i = 0, z = null, k = kutu('Dış döngü bir adım atarken iç döngü bütün turlarını bitirir.'), g = el('div', { sinif: 'md-icice' }), n = sonuc();
    function ciz() { g.style.setProperty('--s', b); g.innerHTML = ''; for (var y = 0; y < a; y++) for (var x = 0; x < b; x++) { var no = y * b + x; g.appendChild(el('span', { sinif: no < i ? 'var' : '', style: '--r:' + RK[y % 6], metin: y + ',' + x })); } n.innerHTML = i ? 'satır = <b>' + Math.floor((i - 1) / b) + '</b>, sütun = <b>' + (i - 1) % b + '</b>. Toplam ' + i + ' / ' + a * b + ' tur.' : a + ' × ' + b + ' = ' + a * b + ' tur olacak.'; }
    function dur() { clearInterval(z); z = null; } function oy() { dur(); i = 0; ciz(); z = setInterval(function () { if (!g.isConnected || i >= a * b) { dur(); return; } i++; ciz(); }, 220); }
    k.append(grup('Döngüler', sayac('Dış', 1, 5, a, function (v) { a = v; dur(); i = 0; ciz(); }), sayac('İç', 1, 7, b, function (v) { b = v; dur(); i = 0; ciz(); })), g, n, grup('Oynat', dugme('Bir tur', function () { dur(); i = i >= a * b ? 0 : i + 1; ciz(); }), dugme('Hepsini oynat', oy))); ciz(); return k;
  };
  /* koşul zinciri */
  M.kosul = function (o) {
    var k = kutu(o.ac || 'Sürgüyü gezdir. Yalnızca ilk doğru çıkan dal çalışır.'), d = el('div', { sinif: 'md-dallar' }), n = sonuc();
    var l = o.dal.map(function (x) { var e = el('div', {}, el('span', { html: kod(x[0]) }), el('span', { metin: x[2] })); d.appendChild(e); return e; });
    function ciz(v) { var bul = false; o.dal.forEach(function (x, i) { var t = !bul && x[1](v); l[i].className = t ? 'yan' : bul ? 'bakmadi' : 'gecti'; if (t) { bul = true; n.innerHTML = o.ad + ' = <b>' + v + '</b> → ' + x[2]; } }); if (!bul) n.innerHTML = o.ad + ' = <b>' + v + '</b> → hiçbir dal çalışmadı, program aşağıdan devam eder.'; }
    k.append(surgu(o.ad, o.min, o.max, o.v, ciz), d, n); ciz(o.v); return k;
  };
  /* karşılaştırma terazisi */
  M.karsilastir = function () {
    var a = 7, b = 5, k = kutu('İki sayıyı değiştir. Her karşılaştırmanın cevabı ya True ya False.'), d = el('div', { sinif: 'md-karsi', 'aria-live': 'polite' });
    function ciz() { d.innerHTML = ''; [['>', a > b, 'büyük mü'], ['<', a < b, 'küçük mü'], ['>=', a >= b, 'büyük ya da eşit mi'], ['<=', a <= b, 'küçük ya da eşit mi'], ['==', a === b, 'eşit mi'], ['!=', a !== b, 'farklı mı']].forEach(function (x) { d.appendChild(el('div', {}, el('span', { html: kod(a + ' ' + x[0] + ' ' + b) }), el('small', { metin: x[2] }), el('b', { sinif: 'lamba ' + (x[1] ? 'yan' : 'son'), metin: x[1] ? 'True' : 'False' }))); }); }
    k.append(grup('Sayılar', sayac('a', 0, 10, a, function (v) { a = v; ciz(); }), sayac('b', 0, 10, b, function (v) { b = v; ciz(); })), d); ciz(); return k;
  };
  /* and / or / not */
  M.mantik = function (o) {
    var d = [true, false], k = kutu('İki anahtarı aç kapa, üç lambayı izle.'), g = el('div', { sinif: 'md-karsi', 'aria-live': 'polite' }), b;
    function ciz() { b.forEach(function (x, i) { x.setAttribute('aria-pressed', d[i] ? 'true' : 'false'); x.innerHTML = o.ad[i] + ' = <b>' + (d[i] ? 'True' : 'False') + '</b>'; }); g.innerHTML = ''; [[o.ad[0] + ' and ' + o.ad[1], d[0] && d[1], 'ikisi birden'], [o.ad[0] + ' or ' + o.ad[1], d[0] || d[1], 'en az biri'], ['not ' + o.ad[0], !d[0], 'tersi']].forEach(function (x) { g.appendChild(el('div', {}, el('span', { html: kod(x[0]) }), el('small', { metin: x[2] }), el('b', { sinif: 'lamba ' + (x[1] ? 'yan' : 'son'), metin: x[1] ? 'True' : 'False' }))); }); }
    b = [0, 1].map(function (i) { return dugme('', function () { d[i] = !d[i]; ciz(); }, 'anahtar'); }); k.append(grup('Anahtarlar', b[0], b[1]), g); ciz(); return k;
  };
  /* harf kaydırma */
  M.sifre = function () {
    var A = Array.from('ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'), an = 3, w = 'ÇİZGİ', k = kutu('Bir kelime yaz, anahtarı kaydır. Her harf alfabede o kadar ileri gidiyor.'), d = el('div', { sinif: 'md-sifre', 'aria-live': 'polite' }), n = sonuc(), i = el('input', { type: 'text', value: w, maxlength: 9, 'aria-label': 'Kelime', autocomplete: 'off', oninput: function () { w = i.value.toLocaleUpperCase('tr'); ciz(); } });
    function ciz() { d.innerHTML = ''; Array.from(w).forEach(function (c) { var j = A.indexOf(c), y = j < 0 ? c : A[(j + an) % 29]; d.appendChild(el('span', {}, el('b', { metin: c }), el('small', { metin: j < 0 ? '·' : j + '+' + an }), el('b', { sinif: 'gizli', metin: y }))); }); n.textContent = 'Türk alfabesi 29 harf. Çözmek için 29 − ' + an + ' = ' + (29 - an) + ' kaydırman yeter.'; }
    k.append(i, surgu('Anahtar', 0, 28, an, function (v) { an = v; ciz(); }), d, n); ciz(); return k;
  };
  /* zar istatistiği */
  M.zar = function () {
    var c = [0, 0, 0, 0, 0, 0], t = 0, k = kutu('Az atınca dengesiz, çok atınca birbirine yakın. Dene.'), d = el('div', { sinif: 'md-sutun', 'aria-hidden': 'true' }), n = sonuc();
    function ciz(z) { var m = Math.max.apply(null, c.concat(1)); d.innerHTML = ''; c.forEach(function (x, i) { d.appendChild(el('div', { sinif: z === i ? 'var' : '' }, el('span', { metin: x }), el('i', { style: 'height:' + (6 + x / m * 74) + 'px;background:' + RK[i] }), el('b', { metin: i + 1 }))); }); n.textContent = t ? t + ' atış. ' + (z !== undefined ? 'Son gelen: ' + (z + 1) : '') : 'Henüz atış yok.'; }
    function at(a) { var z; for (var i = 0; i < a; i++) { z = Math.floor(Math.random() * 6); c[z]++; t++; } ciz(z); } k.append(d, n, grup('Zar', dugme('1 kez at', function () { at(1); }), dugme('100 kez at', function () { at(100); }), dugme('Sıfırla', function () { c = [0, 0, 0, 0, 0, 0]; t = 0; ciz(); }, 'sade'))); ciz(); return k;
  };
  /* sayı tahmini: aralığı daralt */
  M.tahmin = function () {
    var g, a, b, t, k = kutu('1 ile 100 arasında bir sayı tuttum. Sürgüyle seç, sor; aralık daralsın.'), d = el('div', { sinif: 'md-cetvel' }), n = sonuc(), v = 50, su;
    function ciz() { d.style.setProperty('--a', (a - 1) / 100); d.style.setProperty('--b', b / 100); d.innerHTML = ''; d.append(el('i'), el('span', { metin: a + ' – ' + b })); }
    function sor() { t++; if (v === g) { n.innerHTML = '<b>Buldun!</b> ' + t + ' tahminde. Ortadan bölerek gidersen en çok 7 tahmin yeter.'; a = b = g; } else if (v < g) { n.textContent = v + ' küçük kaldı.'; a = Math.max(a, v + 1); } else { n.textContent = v + ' büyük geldi.'; b = Math.min(b, v - 1); } ciz(); }
    function bas() { g = 1 + Math.floor(Math.random() * 100); a = 1; b = 100; t = 0; n.textContent = 'Hiç tahmin etmedin.'; ciz(); } su = surgu('Tahminim', 1, 100, 50, function (x) { v = x; }); k.append(d, su, n, grup('Oyun', dugme('Sor', sor), dugme('Yeni sayı', bas, 'sade'))); bas(); return k;
  };
  /* sıralı kart karşılaştırma */
  M.kart = function (o) {
    var y = o.yuz, a = 3, b = 9, k = kutu('Kart adları metin; hangisinin güçlü olduğunu listedeki sırası söylüyor.'), d = el('div', { sinif: 'md-kutucuk sik' }), n = sonuc();
    function ciz() { d.innerHTML = ''; y.forEach(function (c, i) { d.appendChild(el('span', { sinif: 'oge' + (i === a || i === b ? ' var' : ''), style: '--r:' + (i === a ? RK[0] : RK[3]) }, el('b', { metin: c }), el('small', { metin: i }))); }); n.innerHTML = kod('yuzler.index("' + y[a] + '")') + ' → <b>' + a + '</b>  ' + kod('yuzler.index("' + y[b] + '")') + ' → <b>' + b + '</b>  ' + (a === b ? 'Berabere.' : '"' + y[Math.max(a, b)] + '" kazanır.'); }
    k.append(d, n, grup('Kart', dugme('İki kart çek', function () { a = Math.floor(Math.random() * y.length); b = Math.floor(Math.random() * y.length); ciz(); }))); ciz(); return k;
  };
  /* fonksiyon makinesi */
  M.makine = function (o) {
    var k = kutu(o.ac), g = el('div', { sinif: 'md-makine', 'aria-live': 'polite' }), d = o.par.map(function (p) { return p.v; });
    function ciz() { var r = o.yap.apply(null, d); g.innerHTML = ''; g.append(el('span', { sinif: 'gir', html: d.map(function (x, i) { return '<small>' + o.par[i].ad + '</small><b>' + x + '</b>'; }).join('') || '<b>( )</b>' }), el('span', { sinif: 'gov', html: '<b>' + o.ad + '</b><small>' + o.govde + '</small>' }), el('span', { sinif: 'cik', html: r })); }
    k.append.apply(k, o.par.map(function (p, i) { return surgu(p.ad, p.min, p.max, p.v, function (v) { d[i] = v; ciz(); }); })); k.append(g); ciz(); return k;
  };
  /* tarif kartı: tanımla ve çağır */
  M.tanim = function (o) {
    var k = kutu('Tanımlamak hiçbir şey çizmez; adını parantezle yazınca çalışır.'), t = false, c = 0, v = s('svg', { viewBox: '0 0 300 70', 'class': 'md-svg yatik', role: 'img', 'aria-label': 'Çizilen yıldızlar' }), n = sonuc();
    function yil(x) { var p = ''; for (var i = 0; i < 10; i++) { var r = i % 2 ? 9 : 21, a = -Math.PI / 2 + i * Math.PI / 5; p += (i ? 'L' : 'M') + (x + Math.cos(a) * r) + ' ' + (36 + Math.sin(a) * r); } return s('path', { d: p + 'z', fill: RK[c % 6], 'class': 'zipla' }); }
    var b1 = dugme(kod('def yildiz():'), function () { t = true; n.textContent = 'Tarif yazıldı ve saklandı. Ekranda hâlâ bir şey yok.'; b1.setAttribute('aria-pressed', 'true'); }), b2 = dugme(kod('yildiz()'), function () { if (!t) { n.textContent = 'NameError: yildiz diye bir komut henüz yok. Önce tanımla.'; return; } if (c >= 6) { v.innerHTML = ''; c = 0; } v.append(yil(26 + c * 49)); c++; n.textContent = c + '. çağrı: tarif baştan sona bir kez uygulandı.'; }); k.append(v, grup('Komutlar', b1, b2), n); n.textContent = 'İkinci düğmeye önce dokunursan ne olur?'; return k;
  };
  /* olay: dokunulan yer → çağrılan fonksiyon */
  M.olay = function (o) {
    var k = kutu(o.ac), g = el('div', { sinif: 'md-olay' }), l = el('ol', { sinif: 'md-gunluk', 'aria-live': 'polite' });
    function yaz(m) { l.insertBefore(el('li', { html: m }), l.firstChild); while (l.children.length > 4) l.removeChild(l.lastChild); }
    if (o.tus) o.tus.forEach(function (t) { g.appendChild(dugme(t[0], function () { yaz('"' + t[1] + '" tuşuna basıldı → ' + kod(t[2] + '()')); })); });
    else { var a = el('button', { type: 'button', sinif: 'md-alan', metin: 'Buraya dokun' }); a.addEventListener('click', function (e) { var r = a.getBoundingClientRect(), x = e.clientX ? Math.round((e.clientX - r.left - r.width / 2)) : 0, y = e.clientY ? Math.round(r.height / 2 - (e.clientY - r.top)) : 0; yaz('Tıklandı → ' + kod(o.f + '(' + x + ', ' + y + ')')); }); g.appendChild(a); }
    k.append(g, l); yaz('Program bekliyor…'); return k;
  };
  /* defter kenarı animasyonu */
  M.kareler = function () {
    var f = 0, z = null, hiz = 8, sil = true, k = kutu('Her kare duran bir resim. Hızlı değişince göz onu hareket sanıyor.'), v = s('svg', { viewBox: '0 0 300 110', 'class': 'md-svg yatik', role: 'img', 'aria-label': 'Kare kare zıplayan top' }), g = s('g'), n = sonuc();
    v.append(s('rect', { x: 1, y: 1, width: 298, height: 108, rx: 12, 'class': 'c-kagit' }), g);
    function top(i) { var x = 20 + i * 13, y = 92 - Math.abs(Math.sin(i * Math.PI / 7)) * 70; return s('circle', { cx: x, cy: y, r: 9, fill: '#C2255C' }); }
    function ciz() { if (sil) g.innerHTML = ''; g.append(top(f)); n.textContent = 'Kare ' + (f + 1) + ' / 21. Saniyede ' + hiz + ' kare.'; } function ile() { f = (f + 1) % 21; if (!f) g.innerHTML = ''; ciz(); }
    function kur() { clearInterval(z); if (oy) z = setInterval(function () { if (!v.isConnected) { clearInterval(z); return; } ile(); }, 1000 / hiz); } var oy = false, b = dugme('Oynat', function () { oy = !oy; b.innerHTML = oy ? 'Durdur' : 'Oynat'; kur(); }), t = dugme('Kareler silinsin: açık', function () { sil = !sil; t.innerHTML = 'Kareler silinsin: ' + (sil ? 'açık' : 'kapalı'); t.setAttribute('aria-pressed', sil ? 'true' : 'false'); });
    k.append(v, surgu('Kare / saniye', 1, 40, hiz, function (x) { hiz = x; ciz(); kur(); }), n, grup('Film', dugme('Bir kare', ile), b, t)); ciz(); return k;
  };
  /* sekme: hızın işareti */
  M.sekme = function () {
    var x = 60, h = 40, k = kutu('Topu yürüt. Duvara değince hızın işareti dönüyor.'), v = s('svg', { viewBox: '0 0 300 64', 'class': 'md-svg yatik', role: 'img', 'aria-label': 'Duvarlar arasında top' }), c = s('circle', { cy: 32, r: 14, fill: '#F08C00', 'class': 'kay' }), ok = s('path', { fill: 'none', stroke: '#C2255C', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), n = sonuc();
    v.append(s('path', { d: 'M4 4v56M296 4v56', 'class': 'c-koyu', 'stroke-width': 6, 'stroke-linecap': 'round' }), c, ok);
    function ciz(d) { c.setAttribute('cx', x); var y = h > 0 ? 1 : -1; ok.setAttribute('d', 'M' + (x + y * 20) + ' 32h' + y * 18 + 'm' + -y * 7 + ' -7l' + y * 7 + ' 7l' + -y * 7 + ' 7'); n.innerHTML = 'x = <b>' + x + '</b>, hız = <b>' + h + '</b>. ' + (d ? 'Duvar! ' + kod('hiz = -hiz') : ''); }
    k.append(v, n, grup('Top', dugme('x = x + hiz', function () { x += h; var d = false; if (x <= 20 || x >= 280) { x = Math.max(20, Math.min(280, x)); h = -h; d = true; } ciz(d); }), dugme('Baştan', function () { x = 60; h = 40; ciz(); }, 'sade'))); ciz(); return k;
  };
  /* oyun döngüsü çarkı */
  M.oyundongu = function () {
    var A = [['Dinle', 'Tuşa basıldı mı, fare tıklandı mı?', 'for olay in pygame.event.get():'], ['Güncelle', 'Konumları, puanı, hızı değiştir.', 'x = x + hiz'], ['Çiz', 'Ekranı temizle, her şeyi yeni yerine çiz, göster.', 'pygame.display.update()']], i = 0, t = 1, k = kutu('Bütün oyunlar bu üç adımı saniyede onlarca kez tekrarlar.'), g = el('ol', { sinif: 'md-cark' }), n = sonuc();
    function ciz() { g.innerHTML = ''; A.forEach(function (a, j) { g.appendChild(el('li', { sinif: i === j ? 'simdi' : '' }, el('b', { metin: a[0] }), el('span', { metin: a[1] }), el('span', { html: kod(a[2]) }))); }); n.textContent = t + '. kare, ' + A[i][0].toLocaleLowerCase('tr') + ' adımı.'; } k.append(g, n, grup('Döngü', dugme('Sonraki adım', function () { i++; if (i > 2) { i = 0; t++; } ciz(); }))); ciz(); return k;
  };
  /* RGB */
  M.rgb = function () {
    var d = [255, 170, 60], k = kutu('Üç ışığı karıştır. Ekrandaki her renk bu üç sayıdan oluşur.'), b = el('div', { sinif: 'md-rgb' }), n = sonuc(); function ciz() { b.style.background = 'rgb(' + d.join(',') + ')'; n.innerHTML = kod('(' + d.join(', ') + ')') + (d.every(function (x) { return x === 0; }) ? ' Hiç ışık yok: siyah.' : d.every(function (x) { return x === 255; }) ? ' Üçü de tam açık: beyaz.' : ''); } k.append(b); ['Kırmızı', 'Yeşil', 'Mavi'].forEach(function (a, i) { k.append(surgu(a, 0, 255, d[i], function (v) { d[i] = v; ciz(); }, 5)); }); k.append(n); ciz(); return k;
  };
  /* sınıf kalıbı */
  M.sinif = function () {
    var l = [], k = kutu('Kalıp bir tane, üretilen nesne istediğin kadar. Her birinin değerleri kendine ait.'), g = el('div', { sinif: 'md-nesneler', 'aria-live': 'polite' }), n = sonuc();
    function ciz() { g.innerHTML = ''; l.forEach(function (o, i) { g.appendChild(el('div', { style: '--r:' + o.r }, el('b', { metin: 'balon ' + (i + 1) }), el('span', { metin: 'x = ' + o.x }), el('span', { metin: 'y = ' + o.y }), el('span', { metin: 'hiz = ' + o.h }))); }); n.textContent = l.length ? l.length + ' nesne var, hepsi aynı kalıptan.' : 'Kalıp hazır, henüz nesne yok.'; }
    k.append(grup('Komutlar', dugme(kod('Balon()'), function () { if (l.length > 5) l.shift(); l.push({ x: 40 + Math.floor(Math.random() * 500), y: 400, h: 1 + Math.floor(Math.random() * 6), r: RK[Math.floor(Math.random() * 6)] }); ciz(); }), dugme(kod('balonlar.update()'), function () { l.forEach(function (o) { o.y -= o.h; }); ciz(); if (l.length) n.textContent = 'Her nesne kendi hızı kadar yükseldi.'; })), g, n); ciz(); return k;
  };
  /* çarpışma: iki dikdörtgeni sürükle */
  M.carpisma = function () {
    var a = { x: 40, y: 30, w: 70, h: 46 }, b = { x: 170, y: 70, w: 90, h: 30 }, k = kutu('Topu sürükle. Dikdörtgenler üst üste binince çarpışma var demektir.'), v = s('svg', { viewBox: '0 0 300 130', 'class': 'md-svg yatik dokun', role: 'img', 'aria-label': 'Çarpışma alanı' }), n = sonuc(), ra = s('rect', { rx: 4, fill: 'none', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }), to = s('circle', { r: 21, fill: '#F08C00' }), rb = s('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 6 }), bas = null;
    v.append(s('rect', { x: 1, y: 1, width: 298, height: 128, rx: 12, 'class': 'c-kagit' }), rb, to, ra);
    function ciz() { var c = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; ra.setAttribute('x', a.x); ra.setAttribute('y', a.y); ra.setAttribute('width', a.w); ra.setAttribute('height', a.h); to.setAttribute('cx', a.x + a.w / 2); to.setAttribute('cy', a.y + a.h / 2); ra.setAttribute('stroke', c ? '#C2255C' : '#1F8A5B'); rb.setAttribute('fill', c ? '#C2255C' : '#4C6EF5'); n.innerHTML = kod('top.colliderect(raket)') + ' → <b>' + (c ? 'True' : 'False') + '</b>'; }
    v.addEventListener('pointerdown', function (e) { bas = [e.clientX - 0, e.clientY - 0, a.x, a.y]; try { v.setPointerCapture(e.pointerId); } catch (x) { } }); v.addEventListener('pointermove', function (e) { if (!bas) return; var o = 300 / v.getBoundingClientRect().width; a.x = Math.max(2, Math.min(228, bas[2] + (e.clientX - bas[0]) * o)); a.y = Math.max(2, Math.min(82, bas[3] + (e.clientY - bas[1]) * o)); ciz(); }); ['pointerup', 'pointercancel'].forEach(function (x) { v.addEventListener(x, function () { bas = null; }); });
    function it(x, y) { a.x = Math.max(2, Math.min(228, a.x + x)); a.y = Math.max(2, Math.min(82, a.y + y)); ciz(); } k.append(v, n, grup('Topu taşı', dugme('Sola', function () { it(-20, 0); }), dugme('Sağa', function () { it(20, 0); }), dugme('Aşağı', function () { it(0, 12); }), dugme('Yukarı', function () { it(0, -12); }))); ciz(); return k;
  };
  /* hata iletisinin parçaları */
  M.hata = function (o) {
    var k = kutu('İletinin parçalarına dokun. Sondan başlayarak oku.'), p = el('div', { sinif: 'md-hata' }), n = sonuc(); o.parca.forEach(function (x, i) { var b = el('button', { type: 'button', 'aria-pressed': 'false', metin: x[0], onclick: function () { [].forEach.call(p.children, function (q) { q.setAttribute('aria-pressed', q === b ? 'true' : 'false'); }); n.textContent = x[1]; } }); p.appendChild(b); }); k.append(p, n); n.textContent = 'Hangi parça sana satırı söylüyor?'; return k;
  };
  /* iz tablosu */
  M.iz = function (o) {
    var i = -1, ad = o.ad, k = kutu(o.ac || 'Python\'ın yerine geç: satır satır yürü, değerleri tabloya yaz.'), l = el('ol', { sinif: 'md-satirlar' }), t = el('table', { sinif: 'md-tablo' }), n = sonuc(), b;
    o.kod.forEach(function (x) { l.appendChild(el('li', { html: kod(x) })); });
    function ciz() { [].forEach.call(l.children, function (e, j) { e.className = i >= 0 && o.adim[i][0] === j + 1 ? 'simdi' : ''; }); t.innerHTML = '<tr>' + ad.map(function (a) { return '<th>' + a + '</th>'; }).join('') + '</tr>'; for (var j = 0; j <= i; j++) { var d = o.adim[j][1]; if (d) t.insertAdjacentHTML('beforeend', '<tr' + (j === i ? ' class="simdi"' : '') + '>' + d.map(function (x) { return '<td>' + CK.kac(String(x)) + '</td>'; }).join('') + '</tr>'); } n.textContent = i < 0 ? 'Tablo boş.' : o.adim[i][2] || ''; b.disabled = i >= o.adim.length - 1; }
    b = dugme('Sonraki adım', function () { i++; ciz(); }); k.append(l, t, n, grup('İz', b, dugme('Baştan', function () { i = -1; ciz(); }, 'sade'))); ciz(); return k;
  };
  /* modül çekmecesi */
  M.cekmece = function (o) {
    var k = kutu('Çekmecelere dokun. Her modül, önceden yazılmış fonksiyonları saklayan bir dosya.'), n = sonuc(); k.append(cip('Modüller', o.m.map(function (x) { return '<b>' + x[0] + '</b>'; }), function (i) { n.innerHTML = kod('import ' + o.m[i][0]) + '<br>' + o.m[i][1]; }, 0), n); return k;
  };
  /* parça parça büyüyen sürümler */
  M.surum = function (o) {
    var k = kutu(o.ac || 'Bitmiş oyun bir anda yazılmaz. Her sürüm çalışır, sonra tek bir şey eklenir.'), n = sonuc(), g = cip('Sürümler', o.s.map(function (x, i) { return 'Sürüm ' + (i + 1); }), function (i) { n.innerHTML = '<b>' + o.s[i][0] + '</b> ' + o.s[i][1]; }, 0); k.append(g, n); return k;
  };
})();
