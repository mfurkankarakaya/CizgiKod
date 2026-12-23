/* ÇizgiKod — özgün satır içi SVG çizimler: logo, kaplumbağa, modül topları, simgeler. */
(function () {
  'use strict';
  var CK = window.CK, C = CK.cizim = {};
  function svg(kutu, ic, ek) { return '<svg viewBox="' + kutu + '" ' + (ek || 'aria-hidden="true"') + ' xmlns="http://www.w3.org/2000/svg">' + ic + '</svg>'; }
  /* tek çizgiyle yazılmış logo; çizgi sonunda kaplumbağa */
  C.logo = function () {
    var h = ['M46 30C38 15 8 14 8 49c0 36 31 35 40 20', 'M28 82c9 1 9 13-3 12', 'M64 41v39', 'M64 22v.1', 'M80 41h27L79 80h29', 'M148 47c-7-13-30-10-30 12 0 23 25 24 30 9', 'M148 41v44c0 18-22 20-29 9', 'M166 41v39', 'M166 22v.1', 'M188 18v62', 'M219 20l-31 32 33 28', 'M253 41c-27 0-27 39 0 39s27-39 0-39z', 'M318 61c0-27-31-27-31 0s31 27 31 0', 'M318 16v55c0 7 4 9 10 9h26'];
    return svg('0 6 396 100', '<g class="logo-c" fill="none" stroke="currentColor" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round">' + h.map(function (d) { return '<path pathLength="100" d="' + d + '"/>'; }).join('') + '</g><g transform="translate(372 74) scale(1.35)">' + kap('#1F8A5B') + '</g>', 'role="img" aria-label="ÇizgiKod"');
  };
  /* yandan kaplumbağa (merkez kabuk ortası) */
  function kap(r) { return '<g stroke="#35214A" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M-9 6v5h5V7M3 7v4h5V6" fill="#8FD19E"/><path d="M10 2c2-6 10-6 10 0 0 4-4 5-9 4" fill="#8FD19E"/><path d="M-13 5l-4 2 4 1" fill="#8FD19E"/><path d="M-13 7C-13-13 11-13 11 7z" fill="' + r + '"/><path d="M-5-7l-3 7 7 6 7-6-3-7" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"/></g><circle cx="16.4" cy="0" r="1.3" fill="#35214A"/>'; }
  C.kaplumbaga = function (r) { return svg('-19 -13 41 26', kap(r || '#1F8A5B')); };

  var K = 'fill="none" stroke="#35214A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  C.modul = {
    1: '<path ' + K + ' d="M24 34h52a6 6 0 016 6v22a6 6 0 01-6 6H48L36 78V68H24a6 6 0 01-6-6V40a6 6 0 016-6z"/><path ' + K + ' d="M31 45l7 6-7 6M47 57h16"/>',
    2: '<g transform="translate(46 58) scale(2)">' + kap('#1F8A5B') + '</g>',
    3: '<path ' + K + ' d="M22 40l12-10h42a5 5 0 015 5v30a5 5 0 01-5 5H34L22 60z"/><circle cx="34" cy="50" r="3.4" fill="#35214A"/><path ' + K + ' d="M47 44h22M47 56h22"/>',
    4: '<path ' + K + ' d="M50 50c0-4 7-3 7 2 0 7-13 8-15-1-2-12 13-18 22-10 11 10 5 29-12 30-19 1-29-17-22-32"/>',
    5: '<path ' + K + ' d="M50 78V56M50 56L30 40V28M50 56l20-16V28M23 34l7-7 7 7M63 34l7-7 7 7"/>',
    6: '<rect ' + K + ' x="27" y="29" width="46" height="46" rx="9"/><g fill="#35214A"><circle cx="39" cy="41" r="4"/><circle cx="61" cy="41" r="4"/><circle cx="50" cy="52" r="4"/><circle cx="39" cy="63" r="4"/><circle cx="61" cy="63" r="4"/></g>',
    7: '<path ' + K + ' d="M34 44h32v28H34zM40 44l-6-14h32l-6 14M66 58h12M22 58h12M50 52v12M44 58h12"/>',
    8: '<circle ' + K + ' cx="70" cy="37" r="10"/><path ' + K + ' stroke-dasharray="1 9" d="M18 50c8-16 16-6 20 24M38 74c4-26 14-36 22-36"/><path ' + K + ' d="M20 80h60"/>',
    9: '<ellipse ' + K + ' cx="50" cy="56" rx="15" ry="19"/><path ' + K + ' d="M50 40v34M35 52l-12-6M35 60H21M37 68l-11 8M65 52l12-6M65 60h14M63 68l11 8M43 38l-6-9M57 38l6-9"/>'
  };
  /* dondurma topu: içinde modül çizimi, üstünde biten ders kadar şeker çizgisi */
  C.top = function (n, renk, biten) {
    var yer = [[30, 11, -24], [50, 9, 12], [69, 13, -30], [84, 27, 38], [88, 47, -20]], s = '', r = ['#C2255C', '#1F8A5B', '#4C6EF5', '#E8590C', '#7048E8'];
    yer.forEach(function (y, i) { s += '<path class="seker' + (i < biten ? ' var' : '') + '" d="M-5 0h10" transform="translate(' + y[0] + ' ' + y[1] + ') rotate(' + y[2] + ')" stroke="' + (i < biten ? r[i] : '#35214A') + '" stroke-opacity="' + (i < biten ? 1 : 0.16) + '" stroke-width="5" stroke-linecap="round" fill="none"/>'; });
    return svg('0 0 100 128', '<path d="M20 70h60L55 122q-5 7-10 0z" fill="#EDBE7C" stroke="#C48A3F" stroke-width="2" stroke-linejoin="round"/><path d="M34 74l27 38M49 74l19 26M64 74l11 14M66 74L39 112M51 74L32 100M36 74L25 88" stroke="#C48A3F" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '<path d="M50 4c27 0 45 18 45 42 0 9-2 15-1 21 1 10-10 13-14 4-3-5-8-4-10 2-3 9-14 9-17 1-2-6-7-7-10 0-3 10-14 9-17 0-2-6-7-7-10-2-5 7-13 2-12-6 1-6 1-12 1-20C5 22 23 4 50 4z" fill="' + renk + '"/><path d="M20 34c3-9 9-15 17-18" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>' + '<g transform="translate(12 3) scale(.76)">' + C.modul[n] + '</g>' + s);
  };
  C.rozet = function (n, renk, var_) { return svg('0 0 100 122', '<path d="M34 78l-8 38 24-13 24 13-8-38z" fill="' + (var_ ? '#C2255C' : 'none') + '" stroke="#35214A" stroke-width="4" stroke-linejoin="round"' + (var_ ? '' : ' stroke-opacity=".3" stroke-dasharray="6 7"') + '/><circle cx="50" cy="50" r="44" fill="' + (var_ ? renk : 'none') + '" stroke="#35214A" stroke-width="4"' + (var_ ? '' : ' stroke-opacity=".3" stroke-dasharray="6 7"') + '/><g' + (var_ ? '' : ' opacity=".28"') + ' transform="translate(6 -1) scale(.88)">' + C.modul[n] + '</g>'); };

  var S = {
    calistir: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke-width="2.4"/>', dur: '<rect x="6.5" y="6.5" width="11" height="11" rx="1.6" fill="currentColor"/>', adim: '<path d="M4 18h5v-5h5V8h6"/><path d="M17 5l3 3-3 3"/>', geri: '<path d="M5 10a7.5 7.5 0 111 7"/><path d="M4 4.5V10h5.5"/>', indir: '<path d="M12 4v10M8 10.5l4 4 4-4M5 19h14"/>', yol: '<path d="M5 19c8 0 1-9 7-9s-1-6 7-6"/><circle cx="5" cy="19" r="1.6" fill="currentColor"/>', atolye: '<path d="M4 20l1-4L16 5l3 3L8 19zM13.5 7.5l3 3"/>', rehber: '<path d="M12 6.5C9 4.500 6 4.500 4 5v13c2-.5 5-.5 8 1.500 3-2 6-2 8-1.500V5c-2-.5-5-.5-8 1.500zM12 6.500V19"/>', sozluk: '<path d="M4 6h10M4 11h7M4 16h5"/><circle cx="16" cy="14" r="4"/><path d="M19 17l2.500 2.500"/>', rozet: '<circle cx="12" cy="9" r="5"/><path d="M9 13.500L7.500 20l4.500-2.500 4.500 2.500-1.500-6.500"/>', gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>', ay: '<path d="M19 14.500A7.500 7.500 0 019.500 5 7.500 7.500 0 1019 14.500z"/>', tamam: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', carpi: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>', sag: '<path d="M9 5l7 7-7 7"/>', sol: '<path d="M15 5l-7 7 7 7"/>', yukari: '<path d="M5 15l7-7 7 7"/>', asagi: '<path d="M5 9l7 7 7-7"/>', ampul: '<path d="M9 17h6M10 20h4M8.500 14.500C6 12.500 6 5 12 5s6 7.500 3.500 9.500L15 17H9z"/>', resim: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 16l5-5 4 4 2-2 5 4"/>', arti: '<path d="M12 5v14M5 12h14"/>', cop: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>', parca: '<path d="M4 7h16M4 12h10M4 17h13"/>', bilgi: '<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8v.1"/>'
  };
  C.simge = function (ad) { return '<svg class="simge" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + S[ad] + '</svg>'; };
})();
