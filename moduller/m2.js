/* Modül 2 — Kaplumbağa Grafikleri */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 2, ad: 'Kaplumbağa Grafikleri', renk: '#BFE3B4', kisa: 'Kare, yıldız, renk, spiral', rozet: 'Çizgi Ustası',
    ozet: 'Kaplumbağanın elinde bir kalem var ve yalnızca senin komutunla yürüyor. Nereye giderse çizgisi orada kalıyor.',
    parca: ['t.forward(100)', 't.left(90)', 't.right(90)', 't.pencolor("red")', 't.width(5)', 't.penup()', 't.pendown()', 't.goto(0, 0)', 't.circle(50)', 't.dot(20, "gold")', 'for x in range(4):'],
    dersler: [
      {
        ad: 'İleri git, dön',
        fikir: ['Kaplumbağa ekranın ortasında durur ve sağa bakar. Bildiği iki temel iş var: baktığı yöne yürümek ve olduğu yerde dönmek.', '<code>left</code> ve <code>right</code> onu bir yere götürmez, yalnızca başka yöne baktırır. Kareyi çizerken "Ben kaplumbağa olsam şimdi nereye bakıyorum?" diye düşünmek işe yarar; ayağa kalkıp denemek daha da çok.'],
        model: { tur: 'aci' },
        kod: R`import turtle
t = turtle.Pen()

t.forward(150)
t.left(90)
t.forward(150)
t.left(90)
t.forward(150)
t.left(90)
t.forward(150)`,
        tahmin: { soru: 'Son satırdan sonra kaplumbağa nerede olur?', secenek: ['Başladığı yerde', 'Karenin karşı köşesinde', 'Ekranın dışında'], dogru: 0, yanlis: ['', 'Karşı köşeye iki kenar sonra varılır. Burada dört kenar yürüdü.', 'Ekran 600 adım genişliğinde. Kaplumbağa ortadan sağa ve yukarı en çok 150 adım gidiyor.'], neden: 'Dört eşit kenar ve üç çeyrek dönüşle başladığı köşeye dönüyor. Yalnız başta sağa bakıyordu, şimdi aşağı bakıyor.' },
        satirlar: [[1, 1, 'Python çizim yapmayı doğuştan bilmez; <code>turtle</code> modülünü çağırıyoruz.'], [2, 2, 'Bir kaplumbağa alıyoruz, kısaca <code>t</code> diyoruz. <code>Pen</code> büyük P ile.'], [4, 4, '150 adım ileri. Ekran 600 adım genişliğinde.'], [5, 5, 'Olduğu yerde sola 90 derece, yani çeyrek tur.'], [6, 10, 'Aynı ikili üç kez daha. Bu tekrar canını sıktıysa haklısın, birazdan kısaltacağız.']],
        ayar: [{ ad: 'Kenar boyu', bul: 't.forward(', hepsi: true, tur: 'aralik', min: 20, max: 260, adim: 10 }, { ad: 'Dönüş açısı', bul: 't.left(', hepsi: true, tur: 'aralik', min: 0, max: 180, adim: 5 }],
        dene: ['Yalnızca bir <code>forward</code> sayısını değiştir. Kare nereden açılıyor?' + C('Çizimin bittiği köşeden. Son kenar başlangıç noktasına artık denk gelmez; ya kısa kalır ya da onu geçer.'), '<code>left</code>\'lerin birini <code>right</code> yap ve bir merdiven bul.' + C('Ortadakini, yani 7. satırı değiştir: sola, sağa, sola dönünce basamaklar çıkar.'), '<code>t.backward(50)</code> geri geri yürütür. Kaplumbağa bakış yönünü değiştiriyor mu?' + C('Hayır. Yüzü aynı yöne bakar, yalnızca geri geri yürür. Yönü değiştiren komutlar <code>left</code> ve <code>right</code>.')],
        dikkat: '<code>forward</code> içindeki sayı adım, <code>left</code> içindeki sayı derecedir. İkisini karıştırınca kaplumbağa 150 derece dönüp kalır.',
        gorev: {
          metin: 'Bir <b>dikdörtgen</b> çiz: uzun kenarları kısa kenarlarının tam iki katı olsun ve kaplumbağa başladığı köşeye dönsün.',
          baslangic: R`import turtle
t = turtle.Pen()

t.forward(200)
t.left(90)
t.forward(200)
t.left(90)`,
          ipucu: ['Karşılıklı kenarlar eşit: uzun, kısa, uzun, kısa.', 'Uzun 200 ise kısa 100. Dönüşlerin hepsi 90.'],
          cozum: R`import turtle
t = turtle.Pen()

t.forward(200)
t.left(90)
t.forward(100)
t.left(90)
t.forward(200)
t.left(90)
t.forward(100)`,
          kontrol: function (d, y) { var o = d.olc, k = o.duz(y), u = k.map(o.uz), a = Math.max(u[0], u[1]), b = Math.min(u[0], u[1]); return [[k.length === 4, 'Dört kenar var.', 'Dört kenar çizmelisin, şu an ' + k.length + ' tane var.'], [k.length === 4 && o.yakin(u[0], u[2]) && o.yakin(u[1], u[3]) && o.yakin(a, 2 * b, 2), 'Uzun kenar kısanın iki katı.', 'Karşılıklı kenarlar eşit, uzun kenar da kısanın iki katı olmalı.'], [o.kapali(k), 'Şekil kapandı.', 'Kaplumbağa başladığı köşeye dönmedi; arada boşluk var.']]; }
        }
      },
      {
        ad: 'Köşeler ve yıldızlar',
        fikir: ['Bir şeklin çevresini dolaşıp başladığın yöne bakıyorsan toplam <b>360 derece</b> dönmüşsündür. Beş köşe varsa her köşeye 360 / 5 düşer.', 'Aynı iki satırı beş kez yazmak yerine başına <code>for x in range(5):</code> koyuyoruz. Şimdilik "altındaki içeriden başlayan satırları 5 kez yap" diye oku; içini 4. durakta açacağız.'],
        model: { tur: 'cokgen' },
        kod: R`import turtle
t = turtle.Pen()

kose = 5
for x in range(kose):
    t.forward(120)
    t.left(360 / kose)`,
        tahmin: { soru: '<code>kose = 36</code> yapıp adımı küçültürsen ne görürsün?', secenek: ['Karışık bir yumak', 'Neredeyse bir daire', 'Hata'], dogru: 1, yanlis: ['Yumak, dönüşlerin toplamı tam tura denk gelmeyince çıkar. Burada 36 dönüşün toplamı tam 360 derece.', '', '36 da 5 gibi bir sayı. Döngü bu kez 36 kez döner, o kadar.'], neden: 'Her köşede yalnızca 10 derece dönünce kırıklar göze görünmez olur.' },
        satirlar: [[4, 4, 'Köşe sayısı tek yerde duruyor; değiştirmesi kolay.'], [5, 5, 'Altındaki içeriden başlayan satırları <code>kose</code> kez yap. Satır <code>:</code> ile biter.'], [6, 7, 'Tekrarlanan iki satır. Başlarındaki 4 boşluk, "biz döngünün içindeyiz" demek.']],
        ayar: [{ ad: 'Köşe', bul: 'kose = ', tur: 'aralik', min: 3, max: 36 }, { ad: 'Kenar boyu', bul: 't.forward(', tur: 'aralik', min: 10, max: 150, adim: 5 }],
        dene: ['<code>360 / kose</code> yerine <code>720 / kose</code> yaz, köşeyi 5 yap. Selam ver: yıldız.', '7 köşe ile 720 ve 1080\'i dene.', 'Son satırın başındaki boşlukları sil. Kaplumbağa neden düz gidiyor?' + C('<code>left</code> döngünün dışında kaldı. Kaplumbağa beş kez hiç dönmeden yürüyor, bütün yürüyüş bittikten sonra bir kez dönüyor.')],
        dikkat: 'Şeklin iç açısı ile kaplumbağanın dönüşü aynı şey değil. Üçgenin iç açısı 60 ama kaplumbağa köşede 120 döner.',
        gorev: {
          metin: 'Beş köşeli, kolları birbirini kesen bir <b>yıldız</b> çiz. Kaplumbağa her uçta 144 derece dönecek ve başladığı yere gelecek.',
          baslangic: R`import turtle
t = turtle.Pen()

for x in range(4):
    t.forward(180)
    t.left(90)`,
          ipucu: ['Yıldızın 5 kolu var; döngü kaç kez dönmeli?', '144 = 720 / 5. Kaplumbağa yıldızda iki tam tur dönüyor.'],
          cozum: R`import turtle
t = turtle.Pen()

for x in range(5):
    t.forward(180)
    t.left(144)`,
          kontrol: function (d, y) { var o = d.olc, k = o.duz(y), g = o.donus(k); return [[k.length === 5, 'Beş çizgi.', 'Yıldız 5 çizgiden oluşur, şu an ' + k.length + ' çizgi var.'], [k.length > 1 && g.every(function (a) { return o.yakin(Math.abs(a), 144, 0.6); }), 'Uçlar sivri: 144 derece.', 'Her uçta 144 derece dönmeli.'], [o.kapali(k), 'Yıldız kapandı.', 'Son çizgi ilk noktaya ulaşmıyor.']]; }
        }
      },
      {
        ad: 'Renk, kalınlık, dolgu',
        fikir: ['Kaplumbağa kalemini değiştirebilir: <code>pencolor</code> çizginin rengi, <code>width</code> kalınlığı. Renk adları İngilizce ve tırnak içinde.', 'Bir şeklin içini boyamak için çizmeden önce <code>begin_fill()</code>, bitince <code>end_fill()</code> dersin. Aradaki yol sınır olur, içi <code>fillcolor</code> ile dolar.'],
        model: { tur: 'kalem' },
        kod: R`import turtle
t = turtle.Pen()
turtle.bgcolor("midnightblue")

t.pencolor("gold")
t.fillcolor("orange")
t.width(6)

t.begin_fill()
for x in range(4):
    t.forward(140)
    t.left(90)
t.end_fill()`,
        tahmin: { soru: 'İçi ne zaman turuncuya boyanır?', secenek: ['Her kenar çizilirken azar azar', '<code>end_fill()</code> satırında', '<code>fillcolor</code> satırında'], dogru: 1, yanlis: ['Kenarlar çizilirken şekil daha kapanmadı. Python içinin nerede biteceğini o sırada bilemez.', '', '<code>fillcolor</code> yalnızca boyanın rengini seçer: kovayı eline alırsın ama henüz dökmezsin.'], neden: 'Şekil bitmeden içinin neresi olduğu belli değildir; boya son satırda dökülür.' },
        satirlar: [[3, 3, 'Arka plan bütün ekranın işi; o yüzden <code>t</code> değil <code>turtle</code>.'], [5, 7, 'Kalemin rengi, boyanın rengi, kalemin kalınlığı.'], [9, 9, '"Buradan sonra yürüdüğüm yol sınırdır."'], [13, 13, '"Sınır bitti, içini boya."']],
        ayar: [{ ad: 'Çizgi', bul: 't.pencolor(', tur: 'secim', secenek: [['gold', '"gold"'], ['white', '"white"'], ['hotpink', '"hotpink"'], ['cyan', '"cyan"']] }, { ad: 'Boya', bul: 't.fillcolor(', tur: 'secim', secenek: [['orange', '"orange"'], ['crimson', '"crimson"'], ['limegreen', '"limegreen"'], ['orchid', '"orchid"']] }, { ad: 'Kalınlık', bul: 't.width(', tur: 'aralik', min: 1, max: 40 }],
        dene: ['Karedeki 4 ile 90\'ı 5 ile 144 yap: içi dolu bir yıldız. Ortasına dikkat.' + C('Ortası boş kalır. Yıldızın çizgisi ortadaki beşgenin çevresini iki kez dolanır; boyama kuralı böyle yerleri dışarısı sayar.'), '<code>t.color("red", "yellow")</code> çizgi ve boyayı tek satırda değiştirir.', 'Renk adı yerine Türkçe yaz: "mavi". Python ne öneriyor?' + C('"blue" önerir. Bu Türkçe öneri ÇizgiKod\'a özel; bilgisayarına kurduğun Python yalnızca rengi tanımadığını söyler.')],
        dikkat: 'Renkler çizmeden <b>önce</b> seçilir. Çizdikten sonra kalemi değiştirmek eski çizgiyi boyamaz.',
        gorev: {
          metin: 'Uydurma bir ülkenin bayrağını tasarla: arka plan beyaz olmasın, içi dolu en az <b>iki şekil</b> bulunsun ve boyaları farklı olsun.',
          baslangic: R`import turtle
t = turtle.Pen()

t.fillcolor("tomato")
t.begin_fill()
for x in range(4):
    t.forward(120)
    t.left(90)
t.end_fill()`,
          ipucu: ['<code>turtle.bgcolor("...")</code> satırını başa ekle.', 'İkinci şekil için <code>fillcolor</code>, <code>begin_fill</code>, döngü ve <code>end_fill</code> dörtlüsünü baştan yaz. <code>t.circle(60)</code> da bir şekildir.'],
          cozum: R`import turtle
t = turtle.Pen()
turtle.bgcolor("navy")

t.fillcolor("tomato")
t.begin_fill()
for x in range(4):
    t.forward(120)
    t.left(90)
t.end_fill()

t.fillcolor("gold")
t.begin_fill()
t.circle(-60)
t.end_fill()`,
          kontrol: function (d, y) { var f = d.olc.dolgu(y); return [[y.S && y.S.bgDegisti && ['white', '#ffffff', 'rgb(255,255,255)'].indexOf(y.S.bg.css) < 0, 'Arka plan renkli.', 'turtle.bgcolor ile beyazdan farklı bir arka plan seç.'], [f.length >= 2, f.length + ' dolu şekil var.', 'İçi dolu en az 2 şekil gerekiyor, şu an ' + f.length + '.'], [d.olc.farkli(f.map(function (x) { return x.r; })) >= 2, 'Boyalar farklı.', 'Şekillerin boyası aynı; ikinciden önce fillcolor ile değiştir.']]; }
        }
      },
      {
        ad: 'Kalemi kaldır, yer değiştir',
        fikir: ['Kâğıtta gözü çizdikten sonra ağza geçerken kalemi kaldırırsın. Kaplumbağada bunun adı <code>penup()</code>, yeniden indirmenin adı <code>pendown()</code>.', '<code>goto(x, y)</code> onu doğrudan bir adrese yollar. Ekranın tam ortası (0, 0). İlk sayı sağa-sola, ikinci sayı yukarı-aşağı; eksiler sol ve aşağı.'],
        model: [{ tur: 'havada' }, { tur: 'koordinat' }],
        kod: R`import turtle
t = turtle.Pen()
t.speed(6)

t.penup()
t.goto(0, -130)
t.pendown()
t.circle(130)

t.penup()
t.goto(-45, 40)
t.dot(34, "teal")
t.goto(45, 40)
t.dot(34, "teal")
t.goto(0, -30)
t.dot(60, "tomato")`,
        tahmin: { soru: 'Daireden önce neden (0, -130) adresine gidiyoruz?', secenek: ['Daire, kaplumbağanın durduğu noktadan başlayıp yukarı kıvrılıyor', 'Ekranın altı daha geniş', 'Python eksi sayı istiyor'], dogru: 0, yanlis: ['', 'Ortadan üste de alta da 300 adım var. Dairenin çizilmeye hangi noktadan başladığını düşün.', 'Python artı sayıyı da kabul eder. Eksi burada yalnızca "ortanın altı" demek.'], neden: 'Kaplumbağa dairenin merkezinde değil, kenarında durur. 130 aşağıdan başlayınca merkez tam ortaya gelir.' },
        satirlar: [[3, 3, 'Hız: 1 en yavaş, 10 hızlı, 0 en hızlı.'], [5, 7, 'Kaldır, git, indir. Üçü çoğunlukla birlikte gezer.'], [8, 8, 'Yarıçapı 130 olan daire.'], [11, 12, '<code>dot</code> olduğu yere nokta basar; kalem havadayken de çalışır. Sayı noktanın çapı.']],
        ayar: [{ ad: 'Baş', bul: 't.circle(', tur: 'aralik', min: 40, max: 150, adim: 5 }, { ad: 'Burun', bul: 't.dot(', son: 1, tur: 'aralik', min: 10, max: 160, adim: 5 }],
        dene: ['Gözlerden birini <code>goto(-45, 70)</code> yap; şaşırmış bir yüz çıkar.', 'Gözlerin içine daha küçük beyaz noktalar koy.', '<code>t.write("Selam", font=("Arial", 24, "bold"))</code> ile yüzün altına yazı yaz.'],
        dikkat: '<code>penup()</code> unutulursa her <code>goto</code> yüzün üstüne bir çizgi atar. Tuhaf çizgiler görürsen ilk şüphelin bu.',
        gorev: {
          metin: 'Gökyüzüne kendi <b>takımyıldızını</b> koy: farklı yerlerde en az 5 nokta olsun ve aralarında hiç çizgi görünmesin.',
          baslangic: R`import turtle
t = turtle.Pen()

t.goto(-100, 80)
t.dot(20, "gold")
t.goto(60, 120)
t.dot(12, "orange")`,
          ipucu: ['İlk <code>goto</code>\'dan önce ne eksik?', 'Üç <code>goto</code> + <code>dot</code> ikilisi daha ekle. Adresler -280 ile 280 arasında kalsın.'],
          cozum: R`import turtle
t = turtle.Pen()

t.penup()
t.goto(-100, 80)
t.dot(20, "gold")
t.goto(60, 120)
t.dot(12, "orange")
t.goto(150, -40)
t.dot(16, "gold")
t.goto(-20, -90)
t.dot(10, "orange")
t.goto(-180, -30)
t.dot(14, "gold")`,
          kontrol: function (d, y) { var n = d.olc.nokta(y), f = d.olc.farkli(n.map(function (o) { return Math.round(o.x) + ',' + Math.round(o.y); })); return [[f >= 5, f + ' yıldız farklı yerlerde.', 'Farklı yerlerde en az 5 nokta olmalı, şu an ' + f + '.'], [y.yollar.length === 0, 'Yıldızların arasında çizgi yok.', 'Kaplumbağa yıldızlar arasında ' + y.yollar.length + ' çizgi bırakmış. Kalem havada olmalı.'], [n.every(function (o) { return Math.abs(o.x) < 300 && Math.abs(o.y) < 300; }), 'Hepsi ekranın içinde.', 'Bazı noktalar ekranın dışında kalıyor (-300 ile 300 arası görünür).']]; }
        }
      },
      {
        ad: 'Renkli spiraller',
        fikir: ['Her turda biraz daha uzun yürürse kare kapanmaz, dışarı doğru açılır. Spiral budur. Açıyı 90 yerine 91 yapınca kare her turda bir derece kayar ve ortaya beklenmedik bir şey çıkar.', '<code>x</code> döngünün sayacı: ilk turda 0, sonra 1, 2, 3… <code>renkler[x % 4]</code> ise dört renk arasında sırayla dönüp durmanın kısa yolu.'],
        model: { tur: 'liste', o: { oge: ['red', 'yellow', 'cyan', 'orange'] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")

renkler = ["red", "yellow", "cyan", "orange"]
for x in range(130):
    t.pencolor(renkler[x % 4])
    t.forward(x * 2)
    t.left(91)`,
        tahmin: { soru: 'Açı tam 90 olsaydı?', secenek: ['Düz, köşeleri hizalı bir kare spiral', 'Daire', 'Hiçbir şey çizilmez'], dogru: 0, yanlis: ['', 'Daire için her adımda azıcık dönmek gerekir. 90 derece ise keskin bir köşe.', 'Kaplumbağa yine ilerliyor ve kalemi kâğıtta. Açı değişince yalnızca köşeler değişir.'], neden: 'O bir dereceyi kaldırınca kayma da kalmaz; köşeler üst üste dizilir.' },
        satirlar: [[3, 3, 'En yüksek hız. 130 çizgiyi seyretmek yoksa uzun sürer.'], [6, 6, 'Dört renk, tek bir listede.'], [8, 8, 'x\'in 4\'e bölümünden kalan hep 0, 1, 2 ya da 3 olur: listedeki dört sıra numarası.'], [9, 9, 'x büyüdükçe çizgi uzar. Spirali açan satır bu.'], [10, 10, 'Bir derecelik "hata", bütün desenin sebebi.']],
        ayar: [{ ad: 'Açı', bul: 't.left(', tur: 'aralik', min: 1, max: 179 }, { ad: 'Çizgi sayısı', bul: 'range(', tur: 'aralik', min: 10, max: 200, adim: 5 }, { ad: 'Uzama', bul: 'x * ', tur: 'aralik', min: 0.5, max: 4, adim: 0.5 }],
        dene: ['Açıyı 59, 121, 144, 179 yap. Hangisi sana göre en güzeli?', '<code>t.forward(x * 2)</code> yerine <code>t.circle(x)</code> yaz.', 'Döngünün sonuna <code>t.width(x / 40 + 1)</code> ekle; çizgi dışa doğru kalınlaşır.', 'En alta, döngünün içine bir de <code>t.left(90)</code> koy: lastik bant topu.'],
        dikkat: '<code>renkler[x % 4]</code> içindeki 4, listedeki renk sayısıyla aynı olmalı. Listeye renk ekleyip 4\'ü unutursan yeni renk hiç görünmez.',
        gorev: {
          metin: 'Altıgen bir spiral çiz: en az <b>5 farklı renk</b>, en az 60 çizgi, her köşede 60 dereceye çok yakın (59 ya da 61 gibi) dönüş.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")

renkler = ["red", "yellow", "cyan"]
for x in range(40):
    t.pencolor(renkler[x % 3])
    t.forward(x * 2)
    t.left(91)`,
          ipucu: ['Listeye üç renk daha ekle, <code>%</code> işaretinin yanındaki sayıyı da büyüt.', 'Altıgende dönüş 360 / 6 = 60. Bir derece oynat ki dönerek açılsın.'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")

renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]
for x in range(120):
    t.pencolor(renkler[x % 6])
    t.forward(x * 2)
    t.left(59)`,
          kontrol: function (d, y) { var o = d.olc, k = o.duz(y), g = o.donus(k.slice(2)); return [[y.renkler.length >= 5, y.renkler.length + ' renk sırayla dönüyor.', 'Çizimde ' + y.renkler.length + ' renk görünüyor, en az 5 olmalı. Listeyi uzattıysan % yanındaki sayıyı da büyüt.'], [k.length >= 59, k.length + ' çizgi.', 'En az 60 çizgi gerekiyor, şu an ' + k.length + '.'], [g.length > 0 && g.every(function (a) { return o.yakin(Math.abs(a), 60, 4); }), 'Altıgen dönüş.', 'Dönüş 60 dereceye yakın olmalı.'], [k.length > 5 && o.uz(k[k.length - 1]) > 3 * o.uz(k[1]), 'Spiral dışa açılıyor.', 'Çizgiler uzamıyor; forward içinde x kullan.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
