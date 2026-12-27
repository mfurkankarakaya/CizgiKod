/* Modül 4 — Döngüler */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 4, ad: 'Döngüler', renk: '#BCD0FF', kisa: 'for, while ve iç içe tekrar', rozet: 'Tekrar Tekrar',
    ozet: 'Bilgisayarın en iyi yaptığı iş sıkılmadan tekrar etmektir. Sana düşen, neyin kaç kez tekrarlanacağını söylemek.',
    parca: ['for x in range(10):', 'for oge in liste:', 'while kosul:', 'print(x)', 'sayac = sayac + 1', 'break', 't.forward(x)', 't.left(90)'],
    dersler: [
      {
        ad: 'Aynı işi yazma, tekrar ettir',
        fikir: ['Kodda aynı satırları alt alta kopyaladığını fark ettiğin an, döngü zamanı gelmiştir. Tekrar eden parçayı bul, bir kez yaz, başına kaç kez olacağını koy.', '<code>for x in range(4):</code> altındaki <b>içeriden başlayan</b> satırları 4 kez çalıştırır. Girinti süs değil: hangi satırın döngüye ait olduğunu yalnızca o gösterir.'],
        model: { tur: 'dongu', o: { n: 4, govde: ['t.circle(90)', 't.left(90)'] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
t.width(2)

for x in range(4):
    t.circle(90)
    t.left(90)

print("Gül hazır!")`,
        tahmin: { soru: '"Gül hazır!" kaç kez yazar?', secenek: ['1', '4', '0'], dogru: 0, yanlis: ['', '4 olması için <code>print</code> satırının da içeriden başlaması gerekirdi.', 'Döngü bitince program bitmez; altındaki satırdan devam eder.'], neden: 'O satır en soldan başlıyor, yani döngünün dışında. Döngü bitince bir kez çalışır.' },
        satirlar: [[6, 6, 'Kaç tur döneceği ve satır sonunda <code>:</code> işareti.'], [7, 8, 'Döngünün gövdesi: 4 boşluk içeride. Daire çiz, biraz dön.'], [10, 10, 'Girinti bitti, döngü de bitti.']],
        ayar: [{ ad: 'Tur', bul: 'range(', tur: 'aralik', min: 1, max: 36 }, { ad: 'Dönüş', bul: 't.left(', tur: 'aralik', min: 5, max: 180, adim: 5 }],
        dene: ['Altı yapraklı gül için iki sayıyı birden değiştirmelisin. Hangi ikisi? (360\'ı hatırla.)' + C('<code>range(6)</code> ve <code>t.left(60)</code>. Altı yaprak bir tam turu paylaşır: 360 / 6 = 60. Yalnız birini değiştirirsen yapraklar üst üste biner ya da çiçek yarım kalır.'), '<code>print</code> satırının başına 4 boşluk koy, çıktıyı say.' + C('4 kez yazar. Satır artık döngünün gövdesinde, her turda yeniden çalışıyor.'), '<code>t.left(360 / 12)</code> ve <code>range(12)</code> yap; 12\'yi tek yerde tutmak için bir değişken kullan.'],
        dikkat: 'Girintisi kayan satır döngüden düşer. Program hata vermez, yalnızca beklediğinden farklı davranır; bu yüzden fark etmesi zordur.',
        gorev: {
          metin: 'Bu kod doğru çiziyor ama 14 satır. Çizim <b>aynı kalsın</b>, kodu en çok 6 satıra indir (boş satırlar sayılmaz).',
          baslangic: R`import turtle
t = turtle.Pen()
t.circle(60)
t.left(60)
t.circle(60)
t.left(60)
t.circle(60)
t.left(60)
t.circle(60)
t.left(60)
t.circle(60)
t.left(60)
t.circle(60)
t.left(60)`,
          ipucu: ['Tekrar eden parça hangi iki satır? Kaç kez tekrar ediyor?', 'İki satırı bir kez bırak, üstlerine <code>for</code> satırını koy, ikisini de 4 boşluk içeri al.'],
          cozum: R`import turtle
t = turtle.Pen()
for x in range(6):
    t.circle(60)
    t.left(60)`,
          kontrol: function (d, y) { var o = d.olc, k = o.daire(y), a = k.map(function (e) { return Math.round((Math.atan2(e.p[1][1], e.p[1][0]) * 180 / Math.PI + 360) % 360); }); return [[k.length === 6 && k.every(function (e) { return Math.abs(Math.max.apply(null, e.p.map(function (q) { return Math.hypot(q[0], q[1]); })) - 120) < 1.5; }), 'Altı daire, aynı boy.', '6 tane 60 yarıçaplı daire olmalı.'], [o.farkli(a) === 6, 'Daireler çepeçevre dizili.', 'Dairelerin arasında 60 derece dönmelisin.'], [d.satir <= 6, d.satir + ' satır. Gayet kısa.', 'Kod ' + d.satir + ' satır, en çok 6 olmalı.']]; }
        }
      },
      {
        ad: 'range: nereden, nereye, kaçar',
        fikir: ['Döngü değişkeni <code>x</code> yalnızca tur saymaz; gövdede kullanabileceğin canlı bir sayıdır. Her turda biraz değişen bir şey istiyorsan x\'i kullan.', '<code>range(10, 101, 10)</code> üç sayı alır: 10\'dan başla, 101\'e <b>gelmeden</b> dur, onar onar git. Bitiş sayısı listeye girmez.'],
        model: { tur: 'aralik', o: { v: [2, 11, 2] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
t.width(3)

for x in range(10, 131, 10):
    t.pencolor("teal")
    t.circle(x)
    print("Yarıçap:", x)`,
        tahmin: { soru: '131 yerine 130 yazsan son dairenin yarıçapı kaç olur?', secenek: ['130', '120', '129'], dogru: 1, yanlis: ['range bitiş sayısını vermez. 130 bitiş olunca listeye giremez.', '', 'x 10, 20, 30 diye onar onar büyür. 129 bu basamakların hiçbirine denk gelmez.'], neden: 'range bitiş sayısına gelmeden durur. 130\'u istiyorsan bitişi 131 yaparsın.' },
        satirlar: [[6, 6, '10, 20, 30 … 130.'], [8, 8, 'x her turda büyüdüğü için daireler de büyür. Hepsi aynı noktadan başlar.'], [9, 9, 'Çizerken yazdırmak, x\'in ne olduğunu görmenin en kolay yolu.']],
        ayar: [{ ad: 'Başlangıç', bul: 'range(', tur: 'aralik', min: 0, max: 60, adim: 5 }, { ad: 'Adım', bul: /range\(-?\d+, -?\d+, /, tur: 'aralik', min: 5, max: 40, adim: 5 }],
        dene: ['Beş renkli bir <code>renkler</code> listesi yapıp <code>renkler[x % 5]</code> dene. Neden hep aynı renk geliyor? x\'leri 5\'e böl.' + C('10, 20, 30… hepsi 5\'in katı; 5\'e bölününce kalan hep 0 olur ve liste her turda ilk rengi verir. <code>renkler[x // 10 % 5]</code> yazarsan x önce 1, 2, 3… olur, renkler de sırayla değişir.'), '<code>range(130, 0, -10)</code> yaz: sayılar geriye gider.', '<code>for harf in "PYTHON":</code> yaz ve harfi yazdır. for yalnızca sayılarda dolaşmaz.'],
        dikkat: '<code>range(5)</code> 5\'i içermez: 0, 1, 2, 3, 4. Beş sayı vardır ama sonuncusu 4\'tür.',
        gorev: {
          metin: 'Roket için geri sayımı döngüyle yap: 10\'dan 1\'e kadar <b>her sayı ayrı satırda</b>, en sonda bir kez <code>Ateş!</code> yazsın. Tek bir <code>for</code> kullan.',
          baslangic: R`for x in range(10):
    print(x)
    print("Ateş!")`,
          ipucu: ['Üç sayılı range: nereden başlayacak, nerede duracak, adım kaç?', 'Geriye gitmek için adım -1. 1\'i de yazdırmak için duracağın yer 0.', '"Ateş!" döngünün içinde mi, dışında mı olmalı?'],
          cozum: R`for x in range(10, 0, -1):
    print(x)
print("Ateş!")`,
          kontrol: function (d, y) { var s = y.satirlar.map(function (x) { return x.trim(); }), n = s.filter(function (x) { return /^\d+$/.test(x); }); return [[n.join() === '10,9,8,7,6,5,4,3,2,1', '10\'dan 1\'e eksiksiz.', 'Sayılar 10, 9, 8 … 1 olmalı. Şu an: ' + n.join(', ')], [s.filter(function (x) { return /ateş/i.test(x); }).length === 1 && /ateş/i.test(s[s.length - 1] || ''), 'Ateş! yalnızca en sonda.', 'Ateş! bir kez ve en sonda yazmalı. Girintisine bak.'], [d.say(/\bfor\b/g) === 1 && d.say(/\bprint\b/g) <= 2, 'İşi döngü yaptı.', 'Tek for ve en çok iki print yeter.']]; }
        }
      },
      {
        ad: 'while: koşul doğru oldukça',
        fikir: ['Kaç tur döneceğini baştan bilmiyorsan <code>for</code> işine yaramaz. "Kumbarada 100 lira olana kadar" ya da "oyuncu çıkana kadar" gibi durumlar <code>while</code> ister.', 'while her turun <b>başında</b> koşula bakar. Koşul yanlışsa durur. Bu yüzden gövdede bir şeyin değişmesi gerekir; hiçbir şey değişmezse döngü sonsuza kadar sürer.'],
        model: { tur: 'suredek', o: { ad: 'kumbara', bas: 0, tepe: 120, kosul: function (v) { return v < 100; }, kosulMetin: '# < 100', govde: 'kumbara + 30', yap: function (v) { return v + 30; } } },
        kod: R`kumbara = 0
hafta = 0

while kumbara < 100:
    hafta = hafta + 1
    kumbara = kumbara + 15
    print(f"{hafta}. hafta: {kumbara} TL")

print("Hedefe", hafta, "haftada ulaştın.")`,
        tahmin: { soru: 'Kumbara tam 100\'e denk gelmiyor. Ne zaman durur?', secenek: ['90\'da, 100\'ü geçmemek için', '105\'te', 'Hiç durmaz'], dogru: 1, yanlis: ['Program 100\'ü geçmemeye çalışmaz, yalnızca "100\'den küçük mü?" diye sorar. 90 için cevap evet.', '', 'Hiç durmaması için kumbaranın hep 100\'den küçük kalması gerekirdi. Oysa her turda 15 artıyor.'], neden: '90 hâlâ 100\'den küçük, bir tur daha döner. 105 olunca bir sonraki kontrolde koşul yanlış çıkar.' },
        satirlar: [[1, 2, 'Döngüden önce başlangıç değerleri.'], [4, 4, '"Kumbara 100\'den küçük oldukça tekrarla."'], [5, 6, 'Her turda ikisi de değişiyor. Koşulu bir gün yanlış yapacak olan 6. satır.'], [9, 9, 'Döngüden çıkınca bir kez.']],
        ayar: [{ ad: 'Haftalık', bul: 'kumbara + ', tur: 'aralik', min: 1, max: 60 }, { ad: 'Hedef', bul: 'kumbara < ', tur: 'aralik', min: 10, max: 300, adim: 10 }],
        dene: ['Haftalık para 15 yerine kumbaradaki kadar olsun: <code>kumbara = kumbara * 2</code>. Başlangıç 0 ise ne olur? Durdur düğmesi hazır.' + C('Program hiç durmaz: 0\'ın iki katı yine 0\'dır, kumbara 100\'e yaklaşmaz bile. Başlangıcı 1 yaparsan 7 haftada biter.'), 'Hedefi 0 yap. Gövde kaç kez çalıştı?' + C('0 kez. <code>while</code> daha ilk turdan önce sorar: 0 &lt; 0 yanlış, gövdeye hiç girilmez.'), '"Adım adım" ile çalıştır; koşul satırına kaç kez dönüldüğünü say.' + C('8 kez. 7 turun her birinden önce bir kez, bir de "hayır" cevabını aldığı son kontrol.')],
        dikkat: 'Program susup kalırsa sonsuz döngüye girmiş olabilir. Durdur\'a bas, sonra koşuldaki değişkenin gövdede gerçekten değişip değişmediğine bak.',
        gorev: {
          metin: 'Kapıda karşılama programı: isim sorsun, <code>Hoş geldin</code> desin, tekrar sorsun. Boş bırakıp Enter\'a basılınca dursun ve <b>kaç kişinin</b> geldiğini yazsın.',
          baslangic: R`sayac = 0
isim = input("Adın (bitirmek için Enter): ")

while isim != "":
    print("Hoş geldin", isim)
    isim = ""

print("Gelen kişi:", sayac)`,
          ipucu: ['Döngünün içinde isim yeniden sorulmuyor. <code>isim = ""</code> satırı neyle değişmeli?', 'Her karşılamada sayacı bir artır: <code>sayac = sayac + 1</code>'],
          cozum: R`sayac = 0
isim = input("Adın (bitirmek için Enter): ")

while isim != "":
    print("Hoş geldin", isim)
    sayac = sayac + 1
    isim = input("Adın (bitirmek için Enter): ")

print("Gelen kişi:", sayac)`,
          deneme: { girdi: ['Ada', 'Can', 'Ece', ''] },
          kontrol: function (d, y) { var z = d.calistir({ girdi: [''] }), h = function (q, a) { return q.cikti.split('\n').some(function (s) { return /hoş geldin/i.test(s) && s.indexOf(a) >= 0; }); }; return [[h(y, 'Ada') && h(y, 'Can') && h(y, 'Ece'), 'Üç kişiyi de karşıladı.', 'Ada, Can ve Ece girdi; üçüne de "Hoş geldin" denmeli.'], [/3\D*$/.test(y.cikti.trim()), 'Sayaç 3 gösteriyor.', 'Üç kişi geldi, son satırda 3 yazmalı. Şu an: ' + (y.satirlar[y.satirlar.length - 1] || '')], [!z.hata && /0\D*$/.test(z.cikti.trim()) && !/hoş geldin/i.test(z.cikti), 'Kimse gelmezse 0 yazıyor.', 'Hemen Enter\'a basınca kimseyi karşılamadan 0 yazmalı.']]; }
        }
      },
      {
        ad: 'Döngünün içinde döngü',
        fikir: ['Saatte yelkovan bir tur atar, akrep bir adım ilerler. İç içe döngü de böyledir: dış döngünün <b>her</b> turunda iç döngü baştan sona döner.', 'Satır ve sütun olan her yerde işe yarar: çarpım tablosu, satranç tahtası, sinema koltukları, piksel resimler.'],
        model: { tur: 'icice' },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()

renkler = ["tomato", "gold", "teal"]
for satir in range(6):
    for sutun in range(7):
        t.goto(-210 + sutun * 70, 175 - satir * 70)
        t.dot(50, renkler[(satir + sutun) % 3])`,
        tahmin: { soru: 'Toplam kaç nokta basılır?', secenek: ['13', '42', '7'], dogru: 1, yanlis: ['13, 6 ile 7\'nin toplamı. Oysa iç döngü bir kez değil, her satırda baştan dönüyor.', '', '7 yalnızca bir satırdaki nokta sayısı. Dış döngü bunu altı kez yaptırıyor.'], neden: '6 satırın her birinde 7 sütun: 6 × 7 = 42.' },
        satirlar: [[7, 7, 'Dış döngü: hangi satırdayız?'], [8, 8, 'İç döngü: o satırda soldan sağa. 4 boşluk içeride.'], [9, 9, 'Adres hesaplanıyor. Sütun arttıkça sağa, satır arttıkça <b>aşağı</b>.'], [10, 10, '8 boşluk içeride: iç döngünün gövdesi. Satır + sütun, çapraz desen veriyor.']],
        ayar: [{ ad: 'Satır', bul: 'for satir in range(', tur: 'aralik', min: 1, max: 7 }, { ad: 'Sütun', bul: 'for sutun in range(', tur: 'aralik', min: 1, max: 7 }, { ad: 'Nokta', bul: 't.dot(', tur: 'aralik', min: 10, max: 100, adim: 5 }],
        dene: ['<code>(satir + sutun)</code> yerine yalnız <code>satir</code>, sonra yalnız <code>sutun</code>, sonra <code>satir * sutun</code> yaz.', 'Noktanın boyunu sütuna bağla: <code>10 + sutun * 7</code>', 'İki <code>for</code>\'un yerini değiştir. Resim aynı ama çizim sırası farklı.'],
        dikkat: 'İki döngüye aynı değişken adını verme. İçteki, dıştakinin sayısını ezer ve desen karışır.',
        gorev: {
          metin: 'Dama tahtası yap: 8 satır, 8 sütun, tam 64 nokta. Yalnızca <b>iki renk</b> olsun ve yan yana ya da alt alta gelen hiçbir nokta aynı renkte olmasın.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()

renkler = ["black", "orange"]
for sutun in range(8):
    t.goto(-210 + sutun * 60, 210)
    t.dot(44, renkler[0])`,
          ipucu: ['Dışına <code>for satir in range(8):</code> koy ve altındakileri 4 boşluk daha içeri al.', 'Aşağı inmek için: <code>210 - satir * 60</code>', 'Satır + sütun tek mi çift mi? <code>(satir + sutun) % 2</code> hep 0 ya da 1 verir.'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()

renkler = ["black", "orange"]
for satir in range(8):
    for sutun in range(8):
        t.goto(-210 + sutun * 60, 210 - satir * 60)
        t.dot(44, renkler[(satir + sutun) % 2])`,
          kontrol: function (d, y) {
            var o = d.olc, n = o.nokta(y), X = [], Y = [], m = {}; n.forEach(function (e) { var a = Math.round(e.x), b = Math.round(e.y); if (X.indexOf(a) < 0) X.push(a); if (Y.indexOf(b) < 0) Y.push(b); m[a + ',' + b] = e.r; }); X.sort(function (a, b) { return a - b; }); Y.sort(function (a, b) { return a - b; });
            var tam = Object.keys(m).length === 64 && X.length === 8 && Y.length === 8, iyi = tam; if (tam) for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) { var c = m[X[i] + ',' + Y[j]]; if (i < 7 && m[X[i + 1] + ',' + Y[j]] === c || j < 7 && m[X[i] + ',' + Y[j + 1]] === c) iyi = false; }
            return [[tam, '8 × 8 = 64 nokta, düzgün ızgara.', 'Farklı yerlerde 64 nokta olmalı (8 satır, 8 sütun). Şu an ' + Object.keys(m).length + '.'], [o.farkli(n.map(function (e) { return e.r; })) === 2, 'İki renk.', 'Tam 2 renk kullanılmalı.'], [iyi, 'Komşular hep farklı renkte.', 'Yan yana ya da alt alta aynı renkler var.'], [d.say(/\bfor\b/g) >= 2, 'İç içe döngüyle yaptın.', 'İki for kullan; 64 satır yazmaya gerek yok.']];
          }
        }
      },
      {
        ad: 'Spirallerden bir spiral',
        fikir: ['Büyük spiralin her köşesine küçük bir spiral konduralım. Zorluk şurada: küçük spirali çizen kaplumbağa, başladığı yerden ve yönden sapar.', 'Çözüm yolculuk defteri: çizime dalmadan önce <code>t.position()</code> ve <code>t.heading()</code> ile yerini ve yönünü not al, bitince oraya geri dön.'],
        model: { tur: 'iz', o: { ac: 'Büyük spiralin bir köşesinde olup biteni izle.', kod: ['yer = t.position()', 'yon = t.heading()', '# küçük spirali çiz', 't.goto(yer)', 't.setheading(yon)'], ad: ['yer', 'yon', 'kaplumbağa nerede?'], adim: [[1, ['(90, 0)', '–', '(90, 0)'], 'Yer not edildi.'], [2, ['(90, 0)', '72', '(90, 0)'], 'Baktığı yön de.'], [3, ['(90, 0)', '72', '(113, -8)'], 'Çizim kaplumbağayı sürükledi.'], [4, ['(90, 0)', '72', '(90, 0)'], 'Nottaki yere döndü.'], [5, ['(90, 0)', '72', '(90, 0), yönü 72'], 'Yönü de düzeldi. Büyük spiral hiç bozulmadan sürüyor.']] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()
turtle.bgcolor("black")

kenar = 5
renkler = ["red", "yellow", "cyan", "orange", "lime"]
for m in range(30):
    t.forward(m * 9)
    yer = t.position()
    yon = t.heading()

    for n in range(m // 2):
        t.pendown()
        t.pencolor(renkler[n % kenar])
        t.forward(n * 2)
        t.left(360 / kenar - 2)
        t.penup()

    t.goto(yer)
    t.setheading(yon)
    t.left(360 / kenar + 2)`,
        tahmin: { soru: '<code>t.goto(yer)</code> satırından önce kalem havada olmasaydı?', secenek: ['Fark etmezdi', 'Her küçük spiralden köşeye bir çizgi giderdi', 'Hata verirdi'], dogru: 1, yanlis: ['<code>goto</code> kaplumbağayı ışınlamaz, yürütür. Kalem kâğıttaysa ne olur?', '', 'Kalemin kâğıtta olması yazım yanlışı değil. Program çalışır, yalnızca resim değişir.'], neden: 'goto da yürümektir. Kalem kâğıttaysa iz bırakır.' },
        satirlar: [[9, 10, 'Büyük spiral: kalem havada, köşeden köşeye.'], [11, 12, 'Not defteri: neredeydim, nereye bakıyordum?'], [14, 19, 'Küçük spiral. <code>m // 2</code> yüzünden dışarıdakiler daha uzun.'], [21, 23, 'Notlara dön, sonra büyük spiralin kendi dönüşünü yap.']],
        ayar: [{ ad: 'Kenar', bul: 'kenar = ', tur: 'aralik', min: 2, max: 5 }, { ad: 'Köşe sayısı', bul: 'for m in range(', tur: 'aralik', min: 5, max: 34 }, { ad: 'Aralık', bul: 'm * ', tur: 'aralik', min: 3, max: 12 }],
        dene: ['21. ve 22. satırların başına <code>#</code> koy, çalıştır, sonra geri al. Not defterinin değerini görürsün.', 'Küçük spiral yerine <code>t.write(m)</code> yaz: köşeler numaralansın.', 'İç döngüde <code>t.width(n / 8 + 1)</code> kullan.'],
        dikkat: 'Notu <b>çizimden önce</b> almalısın. Sonra alırsan kaybolduğun yeri not etmiş olursun.',
        gorev: {
          metin: 'Köşelere spiral yerine <b>gül</b> kondur: her köşede en az 4 küçük daireden oluşan bir rozet olsun. En az 6 farklı köşede çiz.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()

for m in range(1, 12):
    t.forward(m * 20)
    yer = t.position()
    yon = t.heading()

    t.dot(m * 2)

    t.goto(yer)
    t.setheading(yon)
    t.left(72)`,
          ipucu: ['<code>t.dot</code> satırının yerine bir iç döngü gelecek: <code>for n in range(4):</code>', 'Gövdesi 1. dersteki gül: <code>t.circle(m * 2)</code> ve <code>t.left(90)</code>', 'Çizmeden önce <code>pendown</code>, bitince <code>penup</code>.'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()

for m in range(1, 12):
    t.forward(m * 20)
    yer = t.position()
    yon = t.heading()

    t.pendown()
    for n in range(4):
        t.circle(m * 2)
        t.left(90)
    t.penup()

    t.goto(yer)
    t.setheading(yon)
    t.left(72)`,
          kontrol: function (d, y) { var o = d.olc, k = o.daire(y), m = {}; k.forEach(function (e) { var a = Math.round(e.p[0][0]) + ',' + Math.round(e.p[0][1]); m[a] = (m[a] || 0) + 1; }); var g = Object.keys(m).filter(function (a) { return m[a] >= 4; }).length; return [[k.length >= 24, k.length + ' daire çizildi.', 'Rozetler için daire gerekiyor (t.circle). Şu an ' + k.length + ' daire var, en az 24 olmalı.'], [g >= 6, g + ' köşede gül açtı.', 'Aynı noktadan çıkan en az 4 daireli köşe sayısı ' + g + ', en az 6 olmalı.'], [o.duz(y).length === 0, 'Güllerin arasında çizgi yok.', 'Köşeler arasında çizgi kalmış; daireler bitince kalemi kaldır.'], [d.say(/\bfor\b/g) >= 2, 'İç içe döngü kullandın.', 'Gülü iç döngüyle çiz.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
