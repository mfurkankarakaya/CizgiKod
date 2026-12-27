/* Modül 3 — Sayılar ve Değişkenler */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 3, ad: 'Sayılar ve Değişkenler', renk: '#FFDD8A', kisa: 'Etiketler, hesap, metin, liste', rozet: 'Etiketçi',
    ozet: 'Program bir şeyi hatırlasın istiyorsan ona ad takarsın. Bu modül adlar, sayılar, metinler ve listelerle ilgili.',
    parca: ['puan = 0', 'puan = puan + 1', 'sayi = int(input("...? "))', 'print(f"... {puan}")', 'liste = []', 'liste.append("...")', 'len(liste)', 'liste[0]'],
    dersler: [
      {
        ad: 'Değişken bir etikettir',
        fikir: ['<code>puan = 10</code> yazınca Python 10 değerine <b>puan</b> yazılı bir etiket takar. Sonra <code>puan = 15</code> dersen etiket oradan sökülür, 15\'e takılır. Bir etiket aynı anda iki yerde duramaz.', '<code>puan = puan + 5</code> matematikte saçma görünür. Python\'da okuma sırası şöyle: önce sağı hesapla (10 + 5), sonra etiketi sonuca tak.'],
        model: { tur: 'etiket', o: { adim: [['puan = 10', { puan: 10 }, 'Etiket 10\'a takıldı.'], ['puan = puan + 5', { puan: 15 }, 'Önce sağ: 10 + 5. Sonra etiket 15\'e geçti; 10 unutuldu.'], ['rekor = puan', { puan: 15, rekor: 15 }, 'İki etiket aynı değerde. Birbirlerine değil, değere bağlılar.'], ['puan = 0', { puan: 0, rekor: 15 }, 'puan yer değiştirdi, rekor yerinde kaldı.']] } },
        kod: R`puan = 10
print("Puan:", puan)

puan = puan + 5
print("Puan:", puan)

rekor = puan
puan = 0
print("Puan:", puan, "Rekor:", rekor)`,
        tahmin: { soru: 'Son satırda rekor kaç yazar?', secenek: ['0, çünkü puan sıfırlandı', '15', '10'], dogru: 1, yanlis: ['Sıfırlanan puan. rekor 7. satırda bir değere takıldı, puanı izlemiyor.', '', '10, 4. satırdan önceki puandı. rekor ondan sonra takıldı.'], neden: '<code>rekor = puan</code> o anki değeri aldı. puan sonradan başka yere gidince rekor onun peşinden gitmez.' },
        satirlar: [[1, 1, 'İlk etiket.'], [4, 4, 'Sağ taraf eski puanı kullanır, sol taraf yeni değeri alır.'], [7, 7, 'Rekor, puanın <b>şimdiki</b> değerine takılır.'], [8, 8, 'Yalnızca puan değişir.']],
        ayar: [{ ad: 'Başlangıç', bul: 'puan = ', tur: 'aralik', min: 0, max: 50, adim: 5 }, { ad: 'Kazanılan', bul: 'puan + ', tur: 'aralik', min: -20, max: 50, adim: 5 }],
        dene: ['<code>puan = puan + 5</code> yerine <code>puan += 5</code> yaz; aynı işin kısa yazılışı.', '"Adım adım" düğmesiyle çalıştır ve değerlerin satır satır değişmesini izle.', '7. ve 8. satırın yerini değiştir. Rekora ne oldu?' + C('Rekor 0 oldu. Puan önce sıfırlandı, rekor da o anki değere, yani 0\'a takıldı. Oyunlarda rekorun kaybolmasının sebebi çoğu zaman böyle bir sıra yanlışıdır.')],
        dikkat: 'Adda boşluk olmaz (<code>en iyi</code> değil <code>en_iyi</code>), ad rakamla başlamaz, büyük-küçük harf fark eder.',
        gorev: {
          metin: 'Bardaklar karıştı: <code>a</code> içinde çay, <code>b</code> içinde süt var. İkisinin yerini değiştir. İlk iki satıra dokunma ve "süt" ya da "çay" kelimesini yeniden yazma.',
          baslangic: R`a = "çay"
b = "süt"

a = b
b = a

print("a:", a)
print("b:", b)`,
          ipucu: ['Bu hâliyle çay kayboluyor: a, süt olunca çayın etiketi kalmıyor.', 'Çayı kaybetmemek için üçüncü bir bardağa ihtiyacın var: <code>bos = a</code>'],
          cozum: R`a = "çay"
b = "süt"

bos = a
a = b
b = bos

print("a:", a)
print("b:", b)`,
          kontrol: function (d, y) { return [[y.deger('a') === 'süt', 'a artık süt.', 'a içinde "' + y.deger('a') + '" var, süt olmalı.'], [y.deger('b') === 'çay', 'b artık çay.', 'b içinde "' + y.deger('b') + '" var, çay olmalı.'], [d.say(/["']çay["']/g) === 1 && d.say(/["']süt["']/g) === 1 && /^a = "çay"\s*\nb = "süt"/.test(d.kod.trim()), 'Kelimeleri yeniden yazmadan yaptın.', '"çay" ve "süt" kodda birer kez, en baştaki iki satırda geçmeli.']]; }
        }
      },
      {
        ad: 'Python hesap yapıyor',
        fikir: ['Bilgisayarın dört işlemi klavyeye göre: <code>+</code> <code>-</code> <code>*</code> <code>/</code>. Yanlarına iki kullanışlı arkadaş daha gelir: <code>//</code> tam bölme, <code>%</code> kalan.', '17 şekeri 5 kişiye bölüştür: herkese <code>17 // 5</code> = 3 tane, tabakta <code>17 % 5</code> = 2 tane. İlkokuldaki bölme işleminin bölümü ve kalanı.'],
        model: { tur: 'bolme' },
        kod: R`pizza = 3
kisi = 5
dilim = pizza * 8

print("Toplam dilim:", dilim)
print("Kişi başı:", dilim // kisi)
print("Artan:", dilim % kisi)
print("Tam bölersek:", dilim / kisi)`,
        tahmin: { soru: '24 dilim 5 kişiye bölününce artan kaç?', secenek: ['4', '4.8', '0'], dogru: 0, yanlis: ['', '4.8, dilimleri kesip tam bölünce kişi başına düşen miktar. <code>%</code> ise tabakta kalanı verir.', 'Artanın 0 olması için 24\'ün 5\'e tam bölünmesi gerekir. 5\'er 5\'er say: 20\'den sonra 25 geliyor.'], neden: '5 × 4 = 20, geriye 4 dilim kalır. O dört dilim için çıkacak tartışmayı Python çözemez.' },
        satirlar: [[1, 2, 'Problemin sayıları en üstte, adlarıyla.'], [3, 3, 'Her pizza 8 dilim.'], [6, 6, '<code>//</code> yalnızca tam kısmı verir.'], [7, 7, '<code>%</code> paylaştırılamayanı verir.'], [8, 8, '<code>/</code> her zaman ondalıklı sayı verir, tam bölünse bile.']],
        ayar: [{ ad: 'Pizza', bul: 'pizza = ', tur: 'aralik', min: 1, max: 12 }, { ad: 'Kişi', bul: 'kisi = ', tur: 'aralik', min: 0, max: 12 }],
        dene: ['Kişi sayısını 0 yap. Python\'ın cevabını oku.' + C('<b>ZeroDivisionError</b>: 0 kişiye paylaştırma diye bir şey olmaz. Python uydurma bir cevap vermek yerine durur.'), '<code>print(2 ** 10)</code> üs almadır. <code>2 ** 200</code> yazınca ne kadar uzun bir sayı çıkıyor?' + C('61 basamaklı. Python tam sayılarda basamak sınırı koymaz.'), '<code>print(2 + 3 * 4)</code> ile <code>print((2 + 3) * 4)</code> neden farklı?' + C('İlki 14, ikincisi 20. Matematikteki gibi çarpma önce yapılır; toplamayı öne almak istersen parantez koyarsın.')],
        dikkat: 'Ondalıkta virgül değil nokta kullanılır: <code>3.5</code>. Virgül yazarsan Python onu iki ayrı sayı sanır.',
        gorev: {
          metin: 'Bir film 5000 saniye. Bunu saat, dakika ve saniyeye çevir. Ekranda <code>1 saat 23 dakika 20 saniye</code> yazsın. Süreyi değiştirince cevap da doğru değişmeli.',
          baslangic: R`sure = 5000

saat = 0
dakika = 0
saniye = 0
print(saat, "saat", dakika, "dakika", saniye, "saniye")`,
          ipucu: ['Bir saat 3600 saniye. <code>sure // 3600</code> kaç tam saat olduğunu verir.', 'Saatler çıkınca kalan: <code>sure % 3600</code>. Dakikayı o kalandan bul.', 'Saniye, 60\'a bölününce en sonda kalandır.'],
          cozum: R`sure = 5000

saat = sure // 3600
kalan = sure % 3600
dakika = kalan // 60
saniye = kalan % 60
print(saat, "saat", dakika, "dakika", saniye, "saniye")`,
          kontrol: function (d, y) { var k = function (n) { return d.calistir({}, d.kod.replace(/sure\s*=\s*5000/, 'sure = ' + n)).cikti; }; return [[/1 saat 23 dakika 20 saniye/.test(y.cikti), '5000 saniye doğru.', '5000 saniye için "1 saat 23 dakika 20 saniye" bekliyordum. Çıkan: ' + (y.satirlar.slice(-1)[0] || 'boş')], [/1 saat 2 dakika 5 saniye/.test(k(3725)), '3725 saniyede de doğru.', 'Süreyi 3725 yapıp denedim, "1 saat 2 dakika 5 saniye" çıkmadı. Sonucu elle yazma, sure değişkeninden hesapla.'], [/0 saat 0 dakika 59 saniye/.test(k(59)), '59 saniyede de doğru.', 'Süre 59 olunca "0 saat 0 dakika 59 saniye" yazmalı.']]; }
        }
      },
      {
        ad: 'Metinlerle oynamak',
        fikir: ['Python için metin, harflerin yan yana dizildiği bir trendir. Her vagonun numarası var ve numaralar <b>0\'dan</b> başlar. <code>isim[0]</code> ilk harf, <code>isim[-1]</code> son harf.', 'Metnin içine değişken yerleştirmenin en rahat yolu f-metni: tırnaktan önce <code>f</code> koy, adları süslü paranteze al: <code>f"Selam {isim}"</code>.'],
        model: { tur: 'metin' },
        kod: R`isim = input("Adın ne? ")

print(isim.upper())
print(len(isim), "harf")
print("İlk harf:", isim[0], " Son harf:", isim[-1])
print(f"{isim} tersten {isim[::-1]} olur.")`,
        girdi: ['Defne'],
        tahmin: { soru: '"Defne" 5 harf. <code>isim[5]</code> ne verir?', secenek: ['e', 'n', 'Hata'], dogru: 2, yanlis: ['e beşinci harf ama numarası 4. Saymaya 0\'dan başla.', 'n dördüncü harf, numarası da 3. D\'den başlayıp 0, 1, 2 diye say.', ''], neden: 'Sıra numaraları 0, 1, 2, 3, 4. Beş numaralı vagon yok: IndexError.' },
        satirlar: [[3, 3, 'Noktadan sonra metnin bildiği bir iş: büyük harfli kopyasını ver.'], [4, 4, '<code>len</code> uzunluğu sayar.'], [5, 5, 'Köşeli parantez içinde sıra numarası. Eksi olanlar sondan sayar.'], [6, 6, '<code>[::-1]</code> metni sondan başa okur. f-metni sonucu cümleye yerleştirir.']],
        ayar: [{ ad: 'İlk seçilen harf', bul: 'isim[', tur: 'aralik', min: 0, max: 4 }],
        dene: ['<code>isim * 3</code>, <code>isim + "ŞKO"</code> ve <code>isim.replace("e", "i")</code> yazdır.', '"ey edip adanada pide ye" cümlesini yaz. Boşlukları <code>.replace(" ", "")</code> ile sil, tersiyle karşılaştır.', 'Emoji yaz. <code>len</code> onu kaç harf sayıyor?' + C('Çoğunu 1 sayar. Aile ya da ten rengi seçilmiş emojiler birkaç parçanın birleşimidir; onlarda 2, 5 gibi sayılar görürsün.')],
        dikkat: 'Python\'ın <code>upper()</code> komutu Türkçe bilmez: <code>"ilik".upper()</code> → <code>ILIK</code>. İ harfi gerekiyorsa önce <code>.replace("i", "İ")</code> yap.',
        gorev: {
          metin: 'Program ad ve soyadı ayrı ayrı sorsun, sonra baş harfleri noktayla yazsın. <code>Ada</code> ve <code>Yıldız</code> için çıktı <code>A. Y.</code> olmalı.',
          baslangic: R`ad = input("Adın: ")
soyad = input("Soyadın: ")
print(ad, soyad)`,
          ipucu: ['İlk harf: <code>ad[0]</code>', 'f-metniyle: süslü parantezin hemen dışına nokta koy.'],
          cozum: R`ad = input("Adın: ")
soyad = input("Soyadın: ")
print(f"{ad[0]}. {soyad[0]}.")`,
          deneme: { girdi: ['Ada', 'Yıldız'] },
          kontrol: function (d, y) { var z = d.calistir({ girdi: ['Çınar', 'Öztürk'] }), s = function (q) { return (q.satirlar[q.satirlar.length - 1] || '').replace(/^.*Soyadın: (Yıldız|Öztürk)/, '').trim(); }; return [[s(y) === 'A. Y.', 'Ada Yıldız → A. Y.', 'Ada Yıldız için "A. Y." bekliyordum, "' + s(y) + '" geldi. Boşluklara da dikkat.'], [s(z) === 'Ç. Ö.', 'Çınar Öztürk → Ç. Ö.', 'Çınar Öztürk ile denedim, "' + s(z) + '" çıktı. Harfleri köşeli parantezle isimden al.']]; }
        }
      },
      {
        ad: 'Listeler: çantaya koy, çantadan al',
        fikir: ['Beş eşya için beş ayrı değişken açmak yorucu. <b>Liste</b>, tek ad altında sıralı bir dizi değer tutar: <code>["defter", "elma"]</code>. Metinlerdeki gibi numaralar yine 0\'dan başlar.', 'Metinden farkı, sonradan değişebilmesi: sona eleman eklenir (<code>append</code>), bir eleman başkasıyla değiştirilir, çıkarılır.'],
        model: { tur: 'liste', o: { oge: ['tomato', 'gold', 'teal', 'orchid', 'navy'] } },
        kod: R`canta = ["defter", "elma", "kulaklık"]

print("İlk eşya:", canta[0])
canta.append("şemsiye")
canta[1] = "muz"

print(canta)
print(len(canta), "eşya var, sonuncusu", canta[-1])
print("Elma duruyor mu?", "elma" in canta)`,
        tahmin: { soru: '5. satırdan sonra elma nerede?', secenek: ['Muzun yanında', 'Listede yok', 'Listenin sonunda'], dogru: 1, yanlis: ['Yanına koymak için araya eklemek gerekirdi. Eşittir, o numaranın üstüne yazar.', '', 'Sona ekleyen komut <code>append</code>. 5. satırda <code>append</code> yok.'], neden: '<code>canta[1] = "muz"</code> eklemez, o sıradakinin yerine geçer. Araya eklemek için <code>insert</code> var.' },
        satirlar: [[1, 1, 'Köşeli parantez, virgülle ayrılmış elemanlar.'], [4, 4, '<code>append</code> sona ekler.'], [5, 5, '1 numaralı sıradakini değiştirir. Yani ikinciyi.'], [9, 9, '<code>in</code> "içinde var mı" diye sorar; cevap True ya da False.']],
        ayar: [{ ad: 'Hangi sıra değişsin', bul: 'canta.append("şemsiye")\ncanta[', tur: 'aralik', min: 0, max: 3 }],
        dene: ['<code>canta.sort()</code> ekleyip yazdır. Neye göre dizdi?' + C('Harflerin bilgisayardaki numarasına göre. Bu sıra alfabeye benzer ama ç, ğ, ı, ö, ş, ü harflerini z\'den sonraya atar: "şemsiye" bu yüzden en sonda.'), '<code>canta.pop()</code> son elemanı çıkarır ve sana verir. Bir değişkene al.', 'Listeye sayı koy, hatta başka bir liste koy. Kabul ediyor mu?' + C('Ediyor. Listenin elemanları aynı türden olmak zorunda değil; içindeki liste de tek eleman sayılır.')],
        dikkat: '3 elemanlı listede son sıra numarası 2\'dir. "Kaç tane var" ile "son numara" hep bir fark eder.',
        gorev: {
          metin: 'Bu çiçeğin yaprakları renk renk olacaktı ama program listenin sonuna gelince çöküyor. Listeye <b>dokunmadan</b>, 24 yaprağın hepsini renkleri sırayla tekrar ederek çizdir. Renk sayısı için <code>len(renkler)</code> kullan.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)
t.width(3)

renkler = ["tomato", "gold", "teal", "orchid", "navy"]
for x in range(24):
    t.pencolor(renkler[x])
    t.circle(70)
    t.left(15)`,
          ipucu: ['x 5 olunca <code>renkler[5]</code> isteniyor ama son numara 4.', 'x\'i 5\'e bölüp kalanını al: hep 0 ile 4 arasında kalır.', '<code>renkler[x % len(renkler)]</code>'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)
t.width(3)

renkler = ["tomato", "gold", "teal", "orchid", "navy"]
for x in range(24):
    t.pencolor(renkler[x % len(renkler)])
    t.circle(70)
    t.left(15)`,
          kontrol: function (d, y) { var k = d.olc.daire(y); return [[k.length === 24, '24 yaprak da çizildi.', '24 yaprak olmalı, şu an ' + k.length + '.'], [y.renkler.length === 5, 'Beş rengin hepsi kullanıldı.', 'Çizimde ' + y.renkler.length + ' renk var, listedeki 5 rengin hepsi görünmeli.'], [k.length > 6 && k[5].r === k[0].r && k[6].r === k[1].r, 'Renkler sırayla başa dönüyor.', 'Altıncı yaprak yeniden ilk renkte olmalı.'], [d.var(/len\s*\(\s*renkler\s*\)/), 'len(renkler) kullandın; listeye renk eklenince kod bozulmaz.', 'Sayıyı elle yazma, len(renkler) kullan.']]; }
        }
      },
      {
        ad: 'Soru soran çizim',
        fikir: ['<code>input</code> ne yazarsan yaz sana <b>metin</b> verir. "12" metniyle hesap yapılmaz; önce <code>int(...)</code> ile sayıya çevirirsin. Ondalıklıysa <code>float(...)</code>.', 'Turtle\'ın kendi soru kutuları da var: <code>textinput</code> yazı, <code>numinput</code> sayı ister. numinput\'a varsayılan, en küçük ve en büyük değeri de söyleyebilirsin.'],
        model: { tur: 'bak', o: { ac: 'Kullanıcı 12 yazmış olsun. Hangi satır işe yarar?', cift: [['input() + 1', 'TypeError: can only concatenate str (not "int") to str', 'input "12" metnini verdi. Metne sayı eklenmez.', 1], ['input() * 2', '1212', 'Metin iki kez tekrarlandı. Hata yok ama sonuç bekleneni vermedi!'], ['int(input()) + 1', '13', 'Önce sayıya çevrildi, sonra toplandı.'], ['int("on iki")', "ValueError: invalid literal for int() with base 10: 'on iki'", 'int yalnızca rakam okur.', 1], ['float("3.5") * 2', '7.0', 'Ondalıklı sayılar için float.']] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

isim = turtle.textinput("Tanışalım", "Adın ne?")
kenar = int(turtle.numinput("Şekil", "Kaç kollu olsun? (2-6)", 4, 2, 6))

for x in range(10, 60):
    t.pencolor(renkler[x % kenar])
    t.penup()
    t.forward(x * 4)
    t.pendown()
    t.write(isim, font=("Arial", x // 4 + 6, "bold"))
    t.left(360 / kenar + 2)`,
        girdi: ['Ece', 4],
        tahmin: { soru: '8. satırda neden <code>int(...)</code> var?', secenek: ['numinput 4 değil 4.0 verdiği için', 'Kutunun başlığı için', 'Gerek yok, süs'], dogru: 0, yanlis: ['', 'Başlık, numinput\'un içindeki ilk tırnaklı yazı. <code>int</code> onunla değil, dönen sayıyla uğraşıyor.', '<code>int(...)</code> kısmını kaldırıp çalıştır: program renk seçerken durur.'], neden: 'numinput hep ondalıklı sayı döndürür. Liste numarası olarak 2.0 kullanılamaz, tam sayı ister.' },
        satirlar: [[7, 7, 'Kutunun başlığı ve sorusu. Cevap metin olarak gelir.'], [8, 8, 'Sırasıyla: başlık, soru, hazır cevap, en küçük, en büyük.'], [12, 14, 'Kalem havada ilerliyor; çizgi yerine yazı görmek istiyoruz.'], [15, 15, 'Kaplumbağa kalemiyle yazı da yazar. Yazı boyu x ile büyür.'], [16, 16, 'Kenar sayısına göre dönüş, üstüne 2 derece kayma.']],
        ayar: [{ ad: 'Kayma', bul: '/ kenar + ', tur: 'aralik', min: 0, max: 12 }, { ad: 'Aralık', bul: 'x * ', tur: 'aralik', min: 1, max: 5 }],
        dene: ['Bir de renk sor, arka planı o yap: <code>turtle.bgcolor(turtle.textinput("Renk", "Arka plan? (İngilizce)"))</code>', 'Soru kutusunda Vazgeç\'e bas. Program neden duruyor?' + C('Vazgeçince cevap gelmez, Python\'ın eline <code>None</code> (hiçbir şey) geçer. İkinci kutuda <code>int(None)</code> yapılamadığı için program durur. İlk kutuda ise durmaz, ekrana "None" yazar.'), '<code>isim</code> yerine ailendeki birkaç kişinin adını listeye koy ve sırayla yazdır.'],
        dikkat: 'En sık yapılan hata sayıyı çevirmeyi unutmaktır. "can only concatenate str" görürsen aklına <code>int(input(...))</code> gelsin.',
        gorev: {
          metin: 'Program <code>input</code> ile önce kenar <b>uzunluğunu</b>, sonra <b>rengi</b> (İngilizce) sorsun; o uzunlukta ve o renkte bir kare çizsin.',
          baslangic: R`import turtle
t = turtle.Pen()

boy = input("Kenar kaç adım? ")
renk = input("Hangi renk? ")

for x in range(4):
    t.forward(100)
    t.left(90)`,
          ipucu: ['<code>t.forward(boy)</code> yazınca Python ne diyor? Hatayı oku.', '<code>boy</code> metin geliyor: <code>int(input(...))</code>', 'Rengi döngüden önce <code>t.pencolor(renk)</code> ile kaleme ver. Tırnak koyma, <code>renk</code> bir değişken.'],
          cozum: R`import turtle
t = turtle.Pen()

boy = int(input("Kenar kaç adım? "))
renk = input("Hangi renk? ")

t.pencolor(renk)
for x in range(4):
    t.forward(boy)
    t.left(90)`,
          deneme: { girdi: ['80', 'red'] },
          kontrol: function (d, y) { var o = d.olc, z = d.calistir({ girdi: ['150', 'blue'] }), f = function (q, b, r) { var k = o.duz(q); return [k.length === 4 && k.every(function (e) { return o.yakin(o.uz(e), b); }) && o.kapali(k), k.length > 0 && k.every(function (e) { return e.r === r; })]; }, a = f(y, 80, 'red'), b = f(z, 150, 'blue'); return [[a[0], '80 yazınca 80 adımlık kare.', '80 cevabını verdim ama 80 adımlık bir kare çıkmadı.'], [a[1], 'Kare istenen renkte.', 'red cevabını verdim, kare kırmızı olmadı.'], [b[0] && b[1], '150 ve blue ile de çalışıyor.', '150 ve blue ile denedim, kare değişmedi.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
