/* Modül 1 — Python'a İlk Adım */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 1, ad: 'Python\'a İlk Adım', renk: '#FFC2D1', kisa: 'Yazı yazdır, soru sor, saçmala', rozet: 'İlk Sözler',
    ozet: 'Bilgisayara cümle kurmayı burada öğreniyorsun: yazdırmak, sormak, cevabı aklında tutmak.',
    parca: ['print("...")', 'print()', 'cevap = input("...? ")', '# not'],
    dersler: [
      {
        ad: 'Satırlar sırayla çalışır',
        fikir: ['Program, bilgisayara bırakılmış bir yapılacaklar listesidir. Python listeyi en üstten okur, bir satırı bitirmeden ötekine geçmez, kendi başına da hiçbir şey eklemez.', '<code>print</code> komutu parantezin içindekini ekrana yazar. Adı "yazdır" demek; yazıcıyla ilgisi yok, kâğıdın boşa gitmez.'],
        model: { tur: 'sira', o: { satir: [['print("Çorabını giy")', 'Çorabını giy'], ['print("Ayakkabını giy")', 'Ayakkabını giy'], ['print("Kapıyı kapat")', 'Kapıyı kapat']] } },
        kod: R`print("Suyu ısıt.")
print("Çayı demle.")
print("Bardağa dök.")
print("Afiyet olsun!")`,
        tahmin: { soru: '3. satırla 2. satırın yerini değiştirsen ne olur?', secenek: ['Hata verir', 'Çay demlenmeden bardağa dökülür', 'Python sırayı düzeltir'], dogru: 1, yanlis: ['Satırların her biri hâlâ doğru yazılmış. Python yazım yanlışında durur, sıra tuhaf diye durmaz.', '', 'Python çayın nasıl demlendiğini bilmez. Listeyi nasıl bıraktıysan öyle uygular.'], neden: 'Python sıranın anlamlı olup olmadığına bakmaz. Ne yazdıysan o sırayla yapar.' },
        satirlar: [[1, 1, '<code>print</code>, parantez ve tırnak: üçü birlikte "bunu ekrana yaz" demek.'], [2, 3, 'Her <code>print</code> yeni bir satırdan başlar.'], [4, 4, 'Son satır bitince program da biter.']],
        ayar: [{ ad: 'İlk satır', bul: 'print(', tur: 'secim', secenek: [['Su', '"Suyu ısıt."'], ['Süt', '"Sütü ısıt."'], ['Lav', '"Lavı ısıt."']] }],
        dene: ['Bir satırı sil. Kalanlar bozulmadan çalışıyor mu?' + C('Evet, bozulmadan çalışır. Her satır kendi başına bir komuttur; Python eksilen adımı fark etmez.'), 'Araya <code>print()</code> koy; içi boş olunca ne yazdığını gör.' + C('Boş bir satır. Yazacak bir şey yok ama <code>print</code> yine de alt satıra geçer.'), 'Kendi tarifini yaz: ayran, tost, uzay gemisi… sana kalmış.'],
        dikkat: 'Açtığın her parantezi ve tırnağı kapat. Biri eksik kalırsa Python o satırda durur ve hangisinin eksik olduğunu söyler.',
        gorev: {
          metin: 'Roket kalkacak ama geri sayım karışmış. Satırları düzelt; ekranda sırayla <code>3</code>, <code>2</code>, <code>1</code> ve <code>Kalkış!</code> yazsın.',
          baslangic: R`print("Kalkış!")
print("1")
print("3")
print("2")`,
          ipucu: ['Ekranda en üstte ne görmek istiyorsan kodda da en üstte o olmalı.', 'Bir satırı kesip (Ctrl+X) başka yere yapıştırabilirsin (Ctrl+V).'],
          cozum: R`print("3")
print("2")
print("1")
print("Kalkış!")`,
          kontrol: function (d, y) { var s = y.satirlar.map(function (x) { return x.trim(); }); return [[s.length === 4, 'Dört satır yazdın.', 'Ekranda tam 4 satır olmalı, şu an ' + s.length + ' satır var.'], [s.slice(0, 3).join() === '3,2,1', 'Geri sayım doğru sırada.', 'Önce 3, sonra 2, sonra 1 yazmalı.'], [/^kalkış!?$/i.test(s[3] || ''), 'Roket en sonda kalktı.', 'Son satırda Kalkış! yazmalı.']]; }
        }
      },
      {
        ad: 'Tırnağın içi, tırnağın dışı',
        fikir: ['Tırnak, Python\'a "bunun anlamını düşünme, olduğu gibi al" demektir. Tırnak yoksa Python içindekini bir işlem ya da ad sayar ve çözmeye çalışır.', 'Tırnaklı şeye <b>metin</b> denir. <code>"7 + 5"</code> bir metin, <code>7 + 5</code> ise hesaplanacak bir işlem.'],
        model: { tur: 'bak', o: { cift: [['print("7 + 5")', '7 + 5', 'Tırnaklı: Python toplamadı, aynen yazdı.'], ['print(7 + 5)', '12', 'Tırnaksız: önce topladı, sonra sonucu yazdı.'], ['print("7" + "5")', '75', 'İki metin toplanınca uç uca eklenir.'], ['print("ha" * 4)', 'hahahaha', 'Metni sayıyla çarpınca o kadar kez tekrar eder.'], ['print(merhaba)', "NameError: name 'merhaba' is not defined", 'Tırnak yok; Python "merhaba" adında bir şey aradı, bulamadı.', 1]] } },
        kod: R`print("7 + 5")
print(7 + 5)
print("Toplam:", 7 + 5)
print("ha" * 4)`,
        tahmin: { soru: 'İlk satır ekrana ne yazar?', secenek: ['12', '7 + 5', 'Hiçbir şey'], dogru: 1, yanlis: ['12, tırnaksız yazılan 2. satırın sonucu. İlk satırda işlem tırnağın içinde duruyor.', '', 'Tırnak yazıyı gizlemez, yalnızca hesaplanmasını önler. <code>print</code> içindekini yine yazar.'], neden: 'Tırnağın içindeki her şey, sayılar bile, düz yazıdır.' },
        satirlar: [[1, 1, 'Tırnaklı: aynen yazılır.'], [2, 2, 'Tırnaksız: hesaplanır, sonucu yazılır.'], [3, 3, 'Virgülle iki şeyi yan yana yazdırırsın; araya boşluğu <code>print</code> kendisi koyar.'], [4, 4, '<code>*</code> çarpma demek. Metinde "o kadar kez" anlamına gelir.']],
        ayar: [{ ad: 'Kaç kez ha', bul: '"ha" * ', tur: 'aralik', min: 0, max: 30 }],
        dene: ['Kahkahanın sonuna <code>+ "!"</code> ekle.', '<code>print(100 / 4)</code> dene. Sonuç neden 25 değil de 25.0 yazıyor?' + C('Çünkü <code>/</code> sonuç tam çıksa bile hep ondalıklı sayı verir. Tam sayı istersen <code>100 // 4</code> yaz.'), 'Tırnak içindeki <code>7 + 5</code> yerine <code>7 + 5 = 1000</code> yaz. Python itiraz edecek mi?' + C('Etmez. Tırnağın içi onun için yalnızca yazıdır, doğru olup olmadığına bakmaz.')],
        dikkat: 'Metnin içinde tırnak kullanacaksan dışına ötekinden koy: <code>\'Dedem "olur mu öyle şey" dedi\'</code>',
        gorev: {
          metin: 'Ekrana <code>Bir günde 1440 dakika var.</code> yazdır. Ama 1440\'ı sen yazma; saat ve dakikayı çarpıp Python\'a hesaplat.',
          baslangic: R`print("Bir günde", "?", "dakika var.")`,
          ipucu: ['Bir günde 24 saat, bir saatte 60 dakika var.', 'Soru işaretinin yerine tırnaksız bir çarpma işlemi gelecek.'],
          cozum: R`print("Bir günde", 24 * 60, "dakika var.")`,
          kontrol: function (d, y) { return [[/Bir günde 1440 dakika var/.test(y.cikti), 'Cümle doğru.', 'Ekrandaki cümle "Bir günde 1440 dakika var." olmalı. Şu an: ' + (y.satirlar[0] || 'boş')], [d.var(/24\s*\*\s*60|60\s*\*\s*24/), 'Hesabı Python yaptı.', 'Çarpmayı kodda göremedim. Tırnağın dışında * kullan.'], [!/1440/.test(d.kod), '1440 hazır yazılmamış.', '1440 kodun içinde yazılı duruyor; onu Python bulsun.']]; }
        }
      },
      {
        ad: 'Harflerden resim',
        fikir: ['Ekranların yalnızca yazı gösterebildiği yıllarda insanlar resimleri klavyedeki işaretlerle yapıyordu. Boşluk da bir işarettir: şekli sağa iten şey odur.', 'Uzun sıraları elle saymak yerine <code>"*" * 7</code> yaz, saymayı Python yapsın.'],
        model: { tur: 'izgara', o: { d: [' *  * ', '******', '* ** *', '******', ' **** '] } },
        kod: R`harf = "*"
print("    " + harf * 1)
print("   " + harf * 3)
print("  " + harf * 5)
print(" " + harf * 7)
print("    " + "|")`,
        tahmin: { soru: 'Her satırdaki boşluk sayısı neden azalıyor?', secenek: ['Ağaç ortada dursun diye', 'Python boşluk sevmediği için', 'Yıldızlar daha hızlı yazılsın diye'], dogru: 0, yanlis: ['', 'Boşluk da öteki işaretler gibi bir işaret. Python onu yıldızdan ayırmaz, kaç tane koyduysan o kadar yazar.', 'Yazma hızı boşluk sayısına bağlı değil. Boşluğun işi, yıldızları sağa itmek.'], neden: 'Yıldızlar 2 artarken boşluk 1 azalıyor; böylece iki yan eşit kalıyor.' },
        satirlar: [[1, 1, '<code>harf</code> artık yıldızın takma adı. Bir yerde değiştirince her yerde değişir.'], [2, 5, 'Boşluklar + yıldızlar. Metinler <code>+</code> ile uç uca eklenir.'], [6, 6, 'Gövde.']],
        ayar: [{ ad: 'Yaprak', bul: 'harf = ', tur: 'secim', secenek: [['*', '"*"'], ['o', '"o"'], ['#', '"#"'], ['♥', '"♥"'], ['^', '"^"']] }, { ad: 'Gövde', bul: '"    " + ', son: 1, tur: 'secim', secenek: [['ince', '"|"'], ['kök', '"W"'], ['saksı', '"U"']] }],
        dene: ['Ağaca <code>harf * 9</code> yapraklı bir kat daha ekle. Kaç boşluk gerekir?' + C('Hiç gerekmez. 7 yıldızda 1 boşluk vardı; yıldız 2 artınca boşluk 1 azalır, geriye 0 kalır.'), 'Aynı ağacı iki kez alt alta yazdır; daha uzun bir çam olur.', '<code>print("-" * 30)</code> ile zemin çiz.'],
        dikkat: 'Şeklin kayıyorsa boşlukları say. Boşluklar da tırnağın içinde olmalı.',
        gorev: {
          metin: 'Bir hediye kutusu çiz: 10 karakter genişliğinde, en az 4 satır. İlk ve son satır <code>+--------+</code>, aradakiler <code>|</code> ile başlayıp <code>|</code> ile bitsin. En az bir yerde <code>*</code> ile tekrar kullan.',
          baslangic: R`print("+" + "-" * 3 + "+")
print("|" + " " * 3 + "|")`,
          ipucu: ['10 karakterin ikisi köşelere gidiyor. Araya kaç çizgi kalır?', 'Kapağın aynısını en alta da yaz. Orta satırdan birkaç tane koyabilirsin.'],
          cozum: R`print("+" + "-" * 8 + "+")
print("|" + " " * 8 + "|")
print("|" + " " * 8 + "|")
print("+" + "-" * 8 + "+")`,
          kontrol: function (d, y) { var s = y.satirlar.map(function (x) { return x.replace(/\s+$/, ''); }), o = s.slice(1, -1); return [[s.length >= 4, 'Kutunun yüksekliği tamam.', 'En az 4 satır olmalı, şu an ' + s.length + '.'], [s[0] === '+--------+' && s[s.length - 1] === '+--------+', 'Kapak ve taban yerinde.', 'İlk ve son satır tam olarak +--------+ olmalı (arada 8 çizgi).'], [o.length > 0 && o.every(function (x) { return /^\|.{8}\|$/.test(x); }), 'Yan duvarlar düzgün.', 'Aradaki her satır | ile başlayıp bitmeli ve 10 karakter olmalı.'], [d.var(/["']\s*\*\s*\d|\d\s*\*\s*["']/), 'Tekrarı Python\'a yaptırdın.', 'En az bir yerde "-" * 8 gibi bir tekrar kullan.']]; }
        }
      },
      {
        ad: 'Cevap bekleyen program',
        fikir: ['<code>input</code> ekrana bir soru yazar ve bekler. Sen cevabı yazıp Enter\'a basana kadar program kıpırdamaz.', 'Gelen cevap havada kalmasın diye ona bir ad takarız: <code>isim = input(...)</code>. Buradaki <code>=</code> "eşittir" değil, "sağdakine soldaki adı tak" demek.'],
        model: { tur: 'etiket', o: { ac: 'Satır satır ilerle; cevabın nasıl bir ada takıldığını gör.', adim: [['isim = input("Adın ne? ")', { isim: '"Ece"' }, 'Kullanıcı Ece yazdı. Cevaba "isim" adı takıldı.'], ['print("Merhaba", isim)', { isim: '"Ece"' }, 'Python isim yazan yere Ece koyar → Merhaba Ece'], ['print(isim, isim)', { isim: '"Ece"' }, 'Ad kullanınca tükenmez, istediğin kadar yaz → Ece Ece']] } },
        kod: R`isim = input("Adın ne? ")
print("Merhaba", isim)
print(isim, isim, isim)
print("Görüşürüz, " + isim + "!")`,
        girdi: ['Ece'],
        tahmin: { soru: '2. satırda <code>isim</code> yerine <code>"isim"</code> yazsan ne görürsün?', secenek: ['Merhaba Ece', 'Merhaba isim', 'Program tekrar sorar'], dogru: 1, yanlis: ['Ece, tırnaksız <code>isim</code> yazınca gelir. Tırnak, Python\'a "bunun anlamını düşünme" der.', '', 'Soruyu yalnızca <code>input</code> sorar, o da 1. satırda kaldı. 2. satırın işi yazmak.'], neden: 'Tırnak koyunca değişken olmaktan çıkar, dört harflik düz yazı olur.' },
        satirlar: [[1, 1, 'Soruyu yazar, cevabı bekler, gelen cevaba <code>isim</code> adını takar.'], [2, 3, 'Tırnaksız <code>isim</code>: cevabın kendisi.'], [4, 4, '<code>+</code> boşluk koymaz. Bu yüzden ünlem isme yapışık.']],
        ayar: [{ ad: 'Soru', bul: 'input(', tur: 'secim', secenek: [['Ad', '"Adın ne? "'], ['Lakap', '"Lakabın ne? "'], ['Kedi', '"Kedinin adı ne? "']] }],
        dene: ['Çalıştırınca hiçbir şey yazmadan Enter\'a bas. Program küstü mü?' + C('Küsmez. Boş bırakmak da bir cevaptır: <code>isim</code> içinde hiç harfi olmayan bir metin durur ve ekranda yalnızca "Merhaba" görünür.'), 'İkinci bir soru ekle: <code>renk = input("En sevdiğin renk? ")</code>', 'Soru metninin sonundaki boşluğu sil; cevabın soruya yapışıyor.'],
        dikkat: '<code>isim</code>, <code>Isim</code> ve <code>ısım</code> Python için üç ayrı ad. Nasıl başladıysan öyle devam et.',
        gorev: {
          metin: 'Program önce kişinin adını, sonra en sevdiği yemeği sorsun. Ardından ikisini <b>aynı cümlede</b> kullansın. Örnek: <code>Ada için kocaman bir tabak mantı!</code>',
          baslangic: R`isim = input("Adın ne? ")
print(isim)`,
          ipucu: ['İkinci cevap için ikinci bir ad gerekir: <code>yemek = input(...)</code>', 'Tek bir <code>print</code> içinde hem <code>isim</code> hem <code>yemek</code> geçmeli.'],
          cozum: R`isim = input("Adın ne? ")
yemek = input("En sevdiğin yemek? ")
print(isim, "için kocaman bir tabak", yemek + "!")`,
          deneme: { girdi: ['Ada', 'mantı'] },
          kontrol: function (d, y) { var z = d.calistir({ girdi: ['Mert', 'karnıyarık'] }), f = function (q, a, b) { return q.cikti.split('\n').some(function (s) { return s.indexOf(a) >= 0 && s.indexOf(b) >= 0; }); }; return [[y.istek.length === 2, 'İki soru soruyor.', 'Program tam 2 soru sormalı, şu an ' + y.istek.length + ' soruyor.'], [f(y, 'Ada', 'mantı'), 'İki cevap aynı cümlede.', 'Ad ve yemek aynı satırda görünmeli.'], [f(z, 'Mert', 'karnıyarık'), 'Başka cevaplarla da çalışıyor.', 'Başka bir ad ve yemekle denedim, cümle değişmedi. Cevapların takma adlarını tırnaksız kullan.']]; }
        }
      },
      {
        ad: 'Saçma hikâye makinesi',
        fikir: ['Bir hikâyeden birkaç kelimeyi çıkarıp yerlerini boş bırak. Boşlukları hikâyeyi bilmeyen biri doldursun. Sonuç genellikle mor bir ahtapotla biter.', '<code>#</code> ile başlayan satırlar sana not. Python onları görmezden gelir; sen üç hafta sonra koda dönünce teşekkür edersin.'],
        model: { tur: 'kalip', o: { ac: 'Kutuları doldur, cümle anında değişsin.', alan: [['hayvan', '(bir hayvan)', 'ahtapot'], ['sifat', '(nasıl biri?)', 'uykulu'], ['yer', '(bir yer)', 'kantin']], cumle: 'Dün {yer} tarafında {sifat} bir {hayvan} gördüm. Bana bakıp "Ödevini yaptın mı?" dedi.' } },
        kod: R`# Saçma hikâye makinesi
# Önce kelimeleri topla, sonra hikâyeye yerleştir.
hayvan = input("Bir hayvan: ")
sifat = input("Nasıl biri (mor, uykulu...): ")
yer = input("Bir yer: ")

print()
print("Dün", yer, "tarafında", sifat, "bir", hayvan, "gördüm.")
print("Bana bakıp 'Ödevini yaptın mı?' dedi.")
print("Haklıydı ama", hayvan, "bunu nereden biliyordu?")`,
        girdi: ['ahtapot', 'uykulu', 'kantin'],
        tahmin: { soru: 'Python 1. ve 2. satırda ne yapar?', secenek: ['Ekrana yazar', 'Hiçbir şey yapmaz, geçer', 'Hikâyenin adını kaydeder'], dogru: 1, yanlis: ['Ekrana yazmak için <code>print</code> gerekir. Bu satırların başında <code>#</code> var, <code>print</code> yok.', '', 'Bir şeyi saklamak için ona <code>=</code> ile ad takarsın. <code>#</code> ile başlayan satırdan Python hiçbir şey saklamaz.'], neden: '# işaretinden satır sonuna kadar her şey insanlar içindir.' },
        satirlar: [[1, 2, 'Yorum satırları: insanlara not.'], [3, 5, 'Üç soru, üç cevap, üç ad.'], [7, 7, 'Sorularla hikâye arasına boş bir satır.'], [8, 10, 'Adlar cümlenin içine dağıtılıyor. Aynı adı iki kez kullanmak serbest.']],
        ayar: [{ ad: 'Hayvanın sorusu', bul: 'print("Bana bakıp ', tur: 'satir', secenek: [['ödev', '\'Ödevini yaptın mı?\' dedi.")'], ['harita', '\'Deniz ne tarafta?\' dedi.")'], ['tost', '\'Tostundan ısırabilir miyim?\' dedi.")']] }],
        dene: ['Soruları değiştirmeden hikâyeyi baştan yaz. Aynı kelimelerle korku hikâyesi çıkar mı?', 'Bir soruyu sil ama hikâyede kullanmaya devam et. Python hangi satırda yakalıyor?' + C('Soruyu sildiğin satırda değil, o adı ilk kullandığın hikâye satırında. Python adı ancak lazım olunca arar ve bulamayınca <b>NameError</b> verir.'), 'Makineyi bir arkadaşına çalıştır, hikâyeyi en son göster.'],
        dikkat: 'Bir adı kullanmadan önce ona değer vermiş olmalısın. Hikâye satırı soruların üstünde olursa Python o adı henüz tanımaz.',
        gorev: {
          metin: 'Kendi hikâye makineni yaz: en az <b>5 kelime</b> sorsun, beşini de hikâyede kullansın. En üste de <code>#</code> ile hikâyenin adını not düş.',
          baslangic: R`# Hikâyemin adı:
esya = input("Bir eşya: ")
sayi = input("Bir sayı: ")

print("Sabah uyandım, yatağımda", sayi, "tane", esya, "vardı.")`,
          ipucu: ['Üç soru daha ekle: bir renk, bir ses, bir yiyecek olabilir.', 'Her cevabın en az bir <code>print</code> içinde tırnaksız geçtiğinden emin ol.'],
          cozum: R`# Hikâyemin adı: Terlik istilası
esya = input("Bir eşya: ")
sayi = input("Bir sayı: ")
renk = input("Bir renk: ")
ses = input("Bir ses: ")
yemek = input("Bir yiyecek: ")

print()
print("Sabah uyandım, yatağımda", sayi, "tane", renk, esya, "vardı.")
print("Hepsi birden", ses, "diye bağırdı.")
print("Onlara", yemek, "verince sustular.")`,
          deneme: { girdi: ['zürafa', 'kırkbir', 'fıstıki', 'gümbür', 'pırasa', 'yıldızlı', 'kavanoz', 'tıkır'] },
          kontrol: function (d, y) { var k = ['zürafa', 'kırkbir', 'fıstıki', 'gümbür', 'pırasa', 'yıldızlı', 'kavanoz', 'tıkır'].slice(0, y.istek.length), son = y.cikti, i = son.lastIndexOf(y.istek[y.istek.length - 1] || ''), h = son.slice(i).split('\n').slice(1).join('\n'), n = k.filter(function (w) { return h.indexOf(w) >= 0; }).length; return [[y.istek.length >= 5, y.istek.length + ' kelime soruyor.', 'En az 5 soru olmalı, şu an ' + y.istek.length + '.'], [n >= 5, 'Cevaplar hikâyenin içinde.', 'Sorduğun kelimelerden yalnızca ' + n + ' tanesi hikâyede geçiyor. Beşini de kullan.'], [/^\s*#\s*\S/m.test(d.kod), 'Not düşmüşsün.', '# ile başlayan bir not satırı ekle.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
