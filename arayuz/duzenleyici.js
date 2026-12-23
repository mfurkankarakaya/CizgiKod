/* ÇizgiKod — küçük kod düzenleyici: renklendirme, satır numarası, girinti yardımı. */
(function () {
  'use strict';
  var CK = window.CK;
  var el = CK.el = function (ad, oz) {
    var e = document.createElement(ad), k, i;
    for (k in oz || {}) {
      if (oz[k] === null || oz[k] === undefined || oz[k] === false) continue;
      if (k === 'html') e.innerHTML = oz[k]; else if (k === 'metin') e.textContent = oz[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), oz[k]); else if (k === 'sinif') e.className = oz[k]; else e.setAttribute(k, oz[k] === true ? '' : oz[k]);
    }
    for (i = 2; i < arguments.length; i++) (Array.isArray(arguments[i]) ? arguments[i] : [arguments[i]]).forEach(function (c) { if (c !== null && c !== undefined && c !== false) e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(c) : c); });
    return e;
  };
  function kac(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  CK.kac = kac;
  var RX = /(#[^\n]*)|([rRbBfFuU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*\.?\d*\b)|([\p{L}_][\p{L}\p{N}_]*)|([^\s\p{L}\d_#"']+)/gu;
  CK.renklendir = function (s) {
    var o = '', son = 0, m, onceki = ''; RX.lastIndex = 0;
    while ((m = RX.exec(s))) {
      o += kac(s.slice(son, m.index)); son = m.index + m[0].length; var t = kac(m[0]), c = '';
      if (m[1]) c = 'y'; else if (m[2]) c = 'm'; else if (m[3]) c = 's';
      else if (m[4]) { if (/^(True|False|None)$/.test(m[4])) c = 's'; else if (CK.PY_ANAHTAR[m[4]]) c = 'a'; else if (onceki === 'def' || onceki === 'class') c = 't'; else if (/^\s*\(/.test(s.slice(son))) c = 'f'; onceki = m[4]; }
      else c = 'i';
      o += c ? '<span class="k-' + c + '">' + t + '</span>' : t;
    }
    return o + kac(s.slice(son));
  };

  function Duzenleyici(sec) {
    var b = this; this.degisti = sec.degisti || function () { }; this.calistir = sec.calistir || function () { };
    this.no = el('div', { sinif: 'duz-no', 'aria-hidden': 'true' }); this.on = el('pre', { sinif: 'duz-on', 'aria-hidden': 'true' }); this.isik = el('div', { sinif: 'duz-isik', 'aria-hidden': 'true' });
    this.t = el('textarea', { sinif: 'duz-yazi', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', wrap: 'off', 'aria-label': 'Python kodu. Düzenleyiciden çıkmak için önce Escape, sonra Tab tuşuna bas.', rows: '4' });
    this.kap = el('div', { sinif: 'duz-ic' }, this.isik, this.on, this.t); this.kok = el('div', { sinif: 'duz' }, this.no, this.kap);
    this.t.addEventListener('input', function () { b.tazele(); b.degisti(b.t.value); });
    this.t.addEventListener('scroll', function () { b.kaydir(); }); this.t.addEventListener('keydown', function (e) { b.tus(e); });
    this.t.addEventListener('blur', function () { b.kac = false; });
  }
  CK.Duzenleyici = Duzenleyici; var P = Duzenleyici.prototype;
  P.deger = function () { return this.t.value; };
  P.koy = function (s) { this.t.value = s; this.tazele(); this.t.scrollTop = 0; this.t.scrollLeft = 0; };
  P.tazele = function () {
    var v = this.t.value, n = v.split('\n').length, s = '';
    this.on.innerHTML = CK.renklendir(v) + '\n';
    if (n !== this.n) { for (var i = 1; i <= n; i++) s += '<i data-l="' + i + '">' + i + '</i>'; this.no.innerHTML = s; this.n = n; this.kok.style.setProperty('--gorunen', Math.max(7, Math.min(n + 1, 21))); }
    if (this.isikli) this.isikla(null); this.kaydir();
  };
  P.kaydir = function () { var x = this.t.scrollLeft, y = this.t.scrollTop; this.on.style.transform = 'translate(' + -x + 'px,' + -y + 'px)'; this.no.style.transform = 'translateY(' + -y + 'px)'; this.isik.style.transform = 'translateY(' + -y + 'px)'; };
  /* satırları vurgula: tur = adim | hata | bak | deg */
  P.isikla = function (l, tur, son) { this.isik.innerHTML = ''; this.isikli = !!l; if (!l) return; var s = el('span', { sinif: 'isik-' + (tur || 'bak') }); s.style.setProperty('--b', l - 1); s.style.setProperty('--n', (son || l) - l + 1); this.isik.appendChild(s); this.gorunur(l, son); };
  P.gorunur = function (l, son) { var y = parseFloat(getComputedStyle(this.t).lineHeight) || 24, u = (l - 1) * y, a = (son || l) * y; if (u < this.t.scrollTop) this.t.scrollTop = Math.max(0, u - y); else if (a > this.t.scrollTop + this.t.clientHeight - y) this.t.scrollTop = a - this.t.clientHeight + 2 * y; this.kaydir(); };
  P.yaz = function (m, geri) {
    var t = this.t, a = t.selectionStart, b = t.selectionEnd; t.focus(); t.setSelectionRange(a, b);
    var ok = false; try { ok = document.execCommand('insertText', false, m); } catch (e) { ok = false; }
    if (!ok) { t.value = t.value.slice(0, a) + m + t.value.slice(b); t.selectionStart = t.selectionEnd = a + m.length; this.tazele(); this.degisti(t.value); }
    if (geri) { t.selectionStart = t.selectionEnd = t.selectionStart - geri; }
  };
  /* hazır satırı imlecin altına, aynı girintiyle ekle */
  P.parcaKoy = function (p) {
    var t = this.t, v = t.value, i = t.selectionStart, bas = v.lastIndexOf('\n', i - 1) + 1, sn = v.indexOf('\n', i); if (sn < 0) sn = v.length;
    var satir = v.slice(bas, sn), g = /^ */.exec(satir)[0]; if (/:\s*(#.*)?$/.test(satir)) g += '    ';
    var m = p.split('\n').map(function (x) { return g + x; }).join('\n');
    if (satir.trim() === '') { t.setSelectionRange(bas, sn); this.yaz(m); } else { t.setSelectionRange(sn, sn); this.yaz('\n' + m); }
  };
  P.tus = function (e) {
    var t = this.t, v = t.value, a = t.selectionStart, b = t.selectionEnd, bas = v.lastIndexOf('\n', a - 1) + 1, g;
    if (e.isComposing) return;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.calistir(); return; }
    if (e.key === 'Escape') { this.kac = true; return; }
    if (e.key === 'Tab') {
      if (this.kac) { this.kac = false; return; } e.preventDefault();
      if (a !== b && v.slice(a, b).indexOf('\n') >= 0 || e.shiftKey) {
        var sn = v.indexOf('\n', b > a && v[b - 1] === '\n' ? b - 1 : b); if (sn < 0) sn = v.length;
        var y = v.slice(bas, sn).split('\n').map(function (s) { return e.shiftKey ? s.replace(/^ {1,4}/, '') : s ? '    ' + s : s; }).join('\n'); t.setSelectionRange(bas, sn); this.yaz(y); t.setSelectionRange(bas, bas + y.length);
      } else this.yaz(' '.repeat(4 - (a - bas) % 4)); return;
    }
    if (e.key === 'Enter') { e.preventDefault(); var s = v.slice(bas, a); g = /^ */.exec(s)[0]; if (/:\s*(#.*)?$/.test(s)) g += '    '; else if (/^\s*(return|break|continue|pass)\b/.test(s)) g = g.slice(4); this.yaz('\n' + g); this.gorunur(t.value.slice(0, t.selectionStart).split('\n').length); return; }
    if (e.key === 'Backspace' && a === b && a > bas && /^ +$/.test(v.slice(bas, a))) { var n = (a - bas) % 4 || 4; if (n > 1) { e.preventDefault(); t.setSelectionRange(a - n, a); this.yaz(''); if (t.value.length === v.length) { t.value = v.slice(0, a - n) + v.slice(a); t.selectionStart = t.selectionEnd = a - n; this.tazele(); this.degisti(t.value); } } }
  };

  /* salt okunur renkli kod */
  CK.kodKutusu = function (s) { return el('pre', { sinif: 'kod-kutu', tabindex: '0', html: CK.renklendir(s) }); };
})();
