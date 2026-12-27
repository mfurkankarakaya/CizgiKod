/* Modül 6 — Rastgele Sayılar ve Oyunlar */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 6, ad: 'Rastgelelik ve Oyunlar', renk: '#FFCBA0', kisa: 'Zar, tahmin, kart, kaleydoskop', rozet: 'Şans Mühendisi',
    ozet: 'Her çalıştırmada başka bir şey olsun istiyorsan zarı Python\'a attırırsın. Oyunların tadı da buradan geliyor.',
    parca: ['import random', 'random.randint(1, 6)', 'random.choice(liste)', 'random.shuffle(liste)', 'liste.append(...)', 'liste.sort()', 'while tahmin != sayi:', 't.goto(x, y)'],
    dersler: [
      {
        ad: 'Python\'a zar attır',
        fikir: ['<code>random</code> modülü şans işlerine bakar. <code>random.randint(1, 6)</code> 1 ile 6 arasından bir sayı seçer; burada <b>iki uç da dahildir</b>, range\'in tersine.', 'Rastgele "dengeli" demek değildir. Üç kez üst üste 6 gelebilir, bu zarın bozuk olduğunu göstermez. Denge ancak çok atışta ortaya çıkar.'],
        model: { tur: 'zar' },
        kod: R`import random

toplam = 0
for atis in range(5):
    zar = random.randint(1, 6)
    toplam = toplam + zar
    print("Zar:", zar, "*" * zar)

print("Toplam:", toplam)`,
        tahmin: { soru: 'Programı iki kez çalıştırsan aynı sonuç çıkar mı?', secenek: ['Evet, kod aynı', 'Çok büyük olasılıkla hayır', 'Yalnızca toplam aynı çıkar'], dogru: 1, yanlis: ['Kod "6 gelsin" demiyor, "zar at" diyor. Aynı zarı iki kez atmak aynı sonucu vermek zorunda değil.', '', 'Toplam, zarlardan hesaplanıyor. Zarlar değişince onun aynı kalması ancak rastlantı olur.'], neden: 'Kod aynı ama her çalıştırmada zarlar yeniden atılır.' },
        satirlar: [[1, 1, 'Modülü çağır.'], [3, 3, 'Toplam 0\'dan başlar, her turda üstüne eklenir.'], [5, 5, '1, 2, 3, 4, 5 ya da 6.'], [7, 7, 'Zar kadar yıldız: küçük bir çubuk grafik.']],
        ayar: [{ ad: 'Atış', bul: 'range(', tur: 'aralik', min: 1, max: 20 }, { ad: 'Zarın yüzü', bul: 'randint(1, ', tur: 'aralik', min: 2, max: 20 }],
        dene: ['İki zar atıp toplamlarını yazdır, 20 kez. En sık hangi sayı geliyor? Neden 2 ile 12 nadir?' + C('Çok denersen en sık 7 gelir. 7\'yi yapmanın altı yolu var (1+6, 2+5, 3+4 ve tersleri); 2\'nin tek yolu 1+1, 12\'nin tek yolu 6+6. 20 atış az olduğundan senin listende başka bir sayı öne geçebilir.'), '<code>randint(6, 1)</code> yaz. Python neye itiraz ediyor?' + C('Sıraya. Önce küçük sayı yazılır; 6\'dan başlayıp 1\'e varan bir aralık onun için boştur.'), '<code>random.seed(42)</code> satırını import\'un altına koy ve birkaç kez çalıştır. Şans nereye gitti?' + C('Bir yere gitmedi, sabitlendi: aynı tohum her seferinde aynı zarları getirir. Hata ararken işe yarar, çünkü sorun her çalıştırmada aynı yerde çıkar.')],
        dikkat: '<code>import random</code> satırını unutursan "name \'random\' is not defined" hatası alırsın. Ayrıca dosyana <code>random.py</code> adını verme; Python senin dosyanı modül sanar.',
        gorev: {
          metin: 'Beş zar: 5 zarı at, hepsini <code>zarlar</code> adlı listede topla, listeyi küçükten büyüğe sırala ve yazdır. Beşi de aynıysa <code>Beşi de aynı!</code>, değilse zarların toplamını yazsın.',
          baslangic: R`import random

zarlar = []
for x in range(3):
    zar = random.randint(1, 6)

print(zarlar)`,
          ipucu: ['Atılan zar listeye girmiyor: <code>zarlar.append(zar)</code>', 'Sıralı listede ilk ve son aynıysa ortadakiler de aynıdır: <code>zarlar[0] == zarlar[4]</code>', 'Toplam için <code>sum(zarlar)</code>.'],
          cozum: R`import random

zarlar = []
for x in range(5):
    zar = random.randint(1, 6)
    zarlar.append(zar)

zarlar.sort()
print(zarlar)

if zarlar[0] == zarlar[4]:
    print("Beşi de aynı!")
else:
    print("Toplam:", sum(zarlar))`,
          kontrol: function (d, y) { var l = y.deger('zarlar'), t = Array.isArray(l) ? l.reduce(function (a, b) { return a + b; }, 0) : 0, z = d.calistir({}, d.kod.replace(/randint\(\s*1\s*,\s*6\s*\)/, 'randint(4, 4)')); return [[Array.isArray(l) && l.length === 5 && l.every(function (x) { return x >= 1 && x <= 6; }), 'Listede 5 zar var.', 'zarlar listesinde 1-6 arası tam 5 sayı olmalı.'], [Array.isArray(l) && l.length > 1 && l.every(function (x, i) { return !i || l[i - 1] <= x; }), 'Zarlar sıralı.', 'Listeyi yazdırmadan önce .sort() ile sırala.'], [y.cikti.replace(/\[.*\]/, '').indexOf(String(t)) >= 0 && !/aynı/i.test(y.cikti), 'Toplam doğru: ' + t + '.', 'Zarlar farklıyken toplamları (' + t + ') yazmalı.'], [/aynı/i.test(z.cikti) && !/\b20\b/.test(z.cikti), 'Beşi aynı gelince fark ediyor.', 'Zarları hileli yapıp hepsini 4 getirdim; "Beşi de aynı!" yazmadı ya da toplamı da yazdı.']]; }
        }
      },
      {
        ad: 'Tuttuğum sayıyı bul',
        fikir: ['Bir oyunun iskeleti şudur: <b>gizle</b>, <b>sor</b>, <b>karşılaştır</b>, bitmediyse tekrar et. while, if ve random burada ilk kez aynı odada.', 'Kazanmanın bir yöntemi var: her seferinde kalan aralığın ortasını söyle. 100 sayı için en fazla 7 tahmin yeter.'],
        model: { tur: 'tahmin' },
        kod: R`import random

sayi = random.randint(1, 100)
hak = 1
tahmin = int(input("1-100 arası bir sayı tuttum: "))

while tahmin != sayi:
    if tahmin < sayi:
        print("Daha büyük.")
    else:
        print("Daha küçük.")
    tahmin = int(input("Tekrar dene: "))
    hak = hak + 1

print(f"Buldun! Sayı {sayi}, {hak} tahminde.")`,
        girdi: ['50', '25', '12', '6', '3', '1', '2', '4', '5', '7', '8', '9', '10', '11', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '51', '52', '53', '54', '55', '56', '57', '58', '59', '60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '70', '71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99', '100'],
        tahmin: { soru: 'İlk tahminde bilirsen döngü kaç tur döner?', secenek: ['0', '1', 'Sonsuza kadar'], dogru: 0, yanlis: ['', 'Bir tur dönmesi için koşulun en az bir kez doğru çıkması gerekir. İki sayı aynıysa "farklı mı?" sorusunun cevabı hayır.', 'Sonsuza kadar dönmesi için tahminin hep yanlış kalması gerekirdi.'], neden: 'Koşul en başta "farklı mı?" diye soruyor. Farklı değilse gövdeye hiç girilmez.' },
        satirlar: [[3, 3, 'Gizli sayı. Ekrana yazdırmıyoruz tabii.'], [5, 5, 'İlk tahmin döngüden önce; koşulun bakacağı bir değer lazım.'], [7, 7, 'Yanlış olduğu sürece.'], [8, 11, 'İpucu ver.'], [12, 13, 'Yeni tahmin al, sayacı artır. Bu satır olmasa döngü bitmezdi.'], [15, 15, 'Buraya ancak doğru bilince gelinir.']],
        ayar: [{ ad: 'En büyük sayı', bul: 'randint(1, ', tur: 'aralik', min: 5, max: 1000, adim: 5 }],
        dene: ['Rolleri değiştir: sen sayı tut, bir arkadaşın ortadan bölerek 7 soruda bulsun.', 'Tahmin 5\'ten az yaklaştıysa "Çok sıcak!" de. <code>abs(tahmin - sayi) < 5</code> aradaki farkın büyüklüğüne bakar.', 'Sayıyı test ederken 5. satırın üstüne <code>print(sayi)</code> koy, bitince sil. Programcılar da böyle hile yapar.'],
        dikkat: 'Karşılaştırmada iki taraf da sayı olmalı. <code>int(...)</code> unutulursa "50" ile 50 eşit çıkmaz ve oyun hiç bitmez.',
        gorev: {
          metin: 'Oyunu zorlaştır: oyuncunun en çok <b>7 hakkı</b> olsun. 7 yanlış tahminden sonra oyun bitsin ve gizli sayıyı söylesin. Bilirse <code>Buldun</code> yazsın.',
          baslangic: R`import random

sayi = random.randint(1, 100)
hak = 0
tahmin = 0

while tahmin != sayi:
    tahmin = int(input("Tahminin: "))
    hak = hak + 1
    if tahmin < sayi:
        print("Daha büyük.")
    elif tahmin > sayi:
        print("Daha küçük.")

print("Buldun!")`,
          ipucu: ['Döngü iki koşulla sürmeli: sayı bulunmadı <b>ve</b> hak bitmedi.', '<code>while tahmin != sayi and hak < 7:</code>', 'Döngüden iki nedenle çıkılabilir. Hangisi olduğunu <code>if tahmin == sayi:</code> ile sor.'],
          cozum: R`import random

sayi = random.randint(1, 100)
hak = 0
tahmin = 0

while tahmin != sayi and hak < 7:
    tahmin = int(input("Tahminin: "))
    hak = hak + 1
    if tahmin < sayi:
        print("Daha büyük.")
    elif tahmin > sayi:
        print("Daha küçük.")

if tahmin == sayi:
    print("Buldun!")
else:
    print("Hakkın bitti. Sayı", sayi, "idi.")`,
          deneme: { girdi: ['1', '1', '1', '1', '1', '1', '1', '1', '1'], tohum: 3 },
          kontrol: function (d, y) { var h = d.kod.replace(/randint\([^)]*\)/, 'randint(64, 64)'), a = d.calistir({ girdi: ['1', '2', '3', '4', '5', '6', '7', '64', '64'] }, h), b = d.calistir({ girdi: ['50', '64', '1', '1'] }, h), c = d.calistir({ girdi: ['1', '1', '1', '1', '1', '1', '64', '1'] }, h); return [[a.istek.length === 7, '7 yanlıştan sonra durdu.', '7 yanlış tahmin verdim, program ' + a.istek.length + ' kez sordu.'], [/64/.test(a.cikti.split('\n').slice(-3).join(' ')) && !/buldun/i.test(a.cikti), 'Bitince sayıyı söyledi.', 'Hak bitince gizli sayıyı yazmalı ve "Buldun" dememeli.'], [b.istek.length === 2 && /buldun/i.test(b.cikti), '2. tahminde bilince kutladı.', '2. tahminde bildim; hemen durup "Buldun" yazmalıydı.'], [c.istek.length === 7 && /buldun/i.test(c.cikti), 'Son hakta bilmek de sayılıyor.', 'Tam 7. hakta bildim ama "Buldun" yazmadı.']]; }
        }
      },
      {
        ad: 'Ekranın her yerine',
        fikir: ['Rastgele yalnızca oyun değil, resim de yapar. Yeri, rengi, boyu şansa bırakırsan her çalıştırmada kimsenin görmediği bir tablo çıkar.', 'Rastgele bir yer için iki sayı gerekir: x ve y. Ekranın genişliğini <code>turtle.window_width()</code> söyler; ortası 0 olduğu için yarısını sola, yarısını sağa sayarız.'],
        model: { tur: 'koordinat' },
        kod: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]
en = turtle.window_width() // 2
boy = turtle.window_height() // 2

for n in range(40):
    t.pencolor(random.choice(renkler))
    buyukluk = random.randint(10, 32)
    x = random.randrange(-en, en)
    y = random.randrange(-boy, boy)

    t.penup()
    t.goto(x, y)
    t.pendown()
    for m in range(buyukluk):
        t.forward(m * 2)
        t.left(91)`,
        tahmin: { soru: '<code>random.choice(renkler)</code> ne yapar?', secenek: ['Listeyi karıştırır', 'Listeden bir eleman seçer', 'Yeni bir renk uydurur'], dogru: 1, yanlis: ['Karıştıran komut <code>random.shuffle</code>. <code>choice</code> listenin sırasına dokunmaz.', '', '<code>choice</code> yalnızca listede olanlardan seçer; orada olmayan bir rengi bilemez.'], neden: 'Seçer ama listeden çıkarmaz; aynı renk yine gelebilir.' },
        satirlar: [[7, 8, 'Ekranın yarı eni ve yarı boyu. <code>//</code> tam sayı verir.'], [11, 14, 'Dört zar: renk, büyüklük, x, y. <code>randrange</code> bitişi içermez.'], [16, 18, 'Kalemi kaldır, git, indir.'], [19, 21, 'Bildiğin spiral.']],
        ayar: [{ ad: 'Spiral sayısı', bul: 'for n in range(', tur: 'aralik', min: 1, max: 80 }, { ad: 'En büyük boy', bul: 'randint(10, ', tur: 'aralik', min: 10, max: 60 }, { ad: 'Açı', bul: 't.left(', tur: 'aralik', min: 20, max: 170 }],
        dene: ['Açıyı da şansa bırak: döngünün başında <code>aci = random.choice([61, 73, 91, 121, 144])</code>', 'Yalnızca ekranın sağ yarısına çizdir. Hangi sayı 0 olmalı?' + C('x satırındaki <code>-en</code>. Yerine 0 yazınca x hiç eksi olmaz, yani ortanın soluna geçilmez.'), 'Beğendiğin resmi "Resmi kaydet" ile sakla; bir daha aynısı çıkmayacak.'],
        dikkat: 'Rastgele sayıyı döngünün <b>içinde</b> çek. Dışarıda bir kez çekersen 40 spiral de aynı yere, üst üste çizilir.',
        gorev: {
          metin: 'Yıldızlı gece: koyu bir arka plana rastgele yerlerde, rastgele büyüklüklerde <b>en az 50 nokta</b> serp. Aralarında çizgi kalmasın.',
          baslangic: R`import turtle
import random
t = turtle.Pen()
t.speed(0)

x = random.randrange(-290, 290)
y = random.randrange(-290, 290)
t.goto(x, y)
t.dot(8, "gold")`,
          ipucu: ['Son dört satır döngünün içine girmeli.', 'Büyüklük için de zar at: <code>random.randint(2, 12)</code>', 'Kalem başta kalksın, bir daha inmesin.'],
          cozum: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("midnightblue")
t.penup()

for n in range(80):
    x = random.randrange(-290, 290)
    y = random.randrange(-290, 290)
    t.goto(x, y)
    t.dot(random.randint(2, 12), "gold")`,
          kontrol: function (d, y) { var o = d.olc, n = o.nokta(y), c = [0, 0, 0, 0]; n.forEach(function (e) { c[(e.x > 0 ? 1 : 0) + (e.y > 0 ? 2 : 0)]++; }); return [[n.length >= 50 && o.farkli(n.map(function (e) { return e.x + ',' + e.y; })) >= 45, n.length + ' yıldız serpildi.', 'Farklı yerlerde en az 50 nokta olmalı, şu an ' + n.length + '.'], [c.every(function (q) { return q >= 3; }), 'Gökyüzünün her yerine dağıldılar.', 'Yıldızlar ekranın bir bölümünde toplanmış; x ve y eksi de olabilmeli.'], [o.farkli(n.map(function (e) { return e.d; })) >= 5, 'Büyüklükler çeşitli.', 'Noktaların büyüklüğü de rastgele olsun.'], [y.S.bgDegisti && y.S.bg.css !== 'white' && y.yollar.length === 0, 'Koyu gökyüzü, çizgi yok.', y.yollar.length ? 'Yıldızlar arasında çizgi kalmış; kalemi kaldır.' : 'Arka planı koyu bir renk yap.']]; }
        }
      },
      {
        ad: 'Kart çek, kim kazandı?',
        fikir: ['"vale" mi büyük, "9" mu? Python bilemez; ikisi de metin. Ama kartları <b>küçükten büyüğe</b> dizdiğin bir liste varsa, listedeki sıra numarası gücü söyler.', '<code>yuzler.index("vale")</code> bir elemanın kaçıncı sırada olduğunu bulur. Kelimeleri karşılaştırma işi böylece sayıları karşılaştırmaya döner.'],
        model: { tur: 'kart', o: { yuz: ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'vale', 'kız', 'papaz', 'as'] } },
        kod: R`import random

turler = ["maça", "kupa", "karo", "sinek"]
yuzler = ["2", "3", "4", "5", "6", "7", "8", "9",
          "10", "vale", "kız", "papaz", "as"]

benim = random.choice(yuzler)
senin = random.choice(yuzler)
print("Benim kartım:", random.choice(turler), benim)
print("Senin kartın:", random.choice(turler), senin)

if yuzler.index(senin) > yuzler.index(benim):
    print("Sen kazandın.")
elif yuzler.index(senin) < yuzler.index(benim):
    print("Ben kazandım.")
else:
    print("Berabere!")`,
        tahmin: { soru: '<code>if senin > benim:</code> yazsaydık "10" ile "9" karşılaşmasını kim alırdı?', secenek: ['"10"', '"9"', 'Hata olurdu'], dogru: 1, yanlis: ['Bunlar sayı değil, tırnaklı metin. Python önce ilk işaretlere bakar: "1" ile "9".', '', 'İki metin karşılaştırılabilir, Python hata vermez. Sorun da bu: yanlış sonuç sessizce çıkar.'], neden: 'Metinler harf harf karşılaştırılır; "9" işareti "1" işaretinden sonra gelir. İndeks kullanmamızın sebebi bu.' },
        satirlar: [[4, 5, 'Sıralama bizim elimizde: en güçsüz başta, as sonda. Uzun liste parantez kapanana kadar alt satıra taşabilir.'], [7, 10, 'İki yüz, iki tür.'], [12, 17, 'Üç durum: büyük, küçük, eşit.']],
        ayar: [{ ad: 'Hileli kart', bul: 'senin = ', tur: 'satir', secenek: [['şansa', 'random.choice(yuzler)'], ['hep as', '"as"'], ['hep 2', '"2"']] }],
        dene: ['Programı <code>while</code> içine al, her elden sonra "Devam mı?" diye sor.', 'Kazananın puanını tutan iki değişken ekle; 10\'a ilk ulaşan kazansın.', 'Listenin sırasını değiştir: papaz en güçsüz olsun.'],
        dikkat: '<code>index</code> listede olmayan bir şey sorulursa hata verir. "Vale" ile "vale" aynı değildir.',
        gorev: {
          metin: 'Taş kâğıt makas. Oyuncu <code>taş</code>, <code>kağıt</code> ya da <code>makas</code> yazsın; sonuç <code>Berabere</code>, <code>Kazandın</code> ya da <code>Kaybettin</code> olsun. Şu an yalnızca beraberlik çalışıyor.',
          baslangic: R`import random

bilgisayar = random.choice(["taş", "kağıt", "makas"])
sen = input("taş, kağıt, makas? ")
print("Bilgisayar:", bilgisayar)

if sen == bilgisayar:
    print("Berabere")
else:
    print("Kaybettin")`,
          ipucu: ['Kazandığın yalnızca üç durum var: taş-makas, kağıt-taş, makas-kağıt.', '<code>elif sen == "taş" and bilgisayar == "makas":</code>', 'Üçünü tek koşulda da birleştirebilirsin: <code>(... and ...) or (... and ...) or ...</code>'],
          cozum: R`import random

bilgisayar = random.choice(["taş", "kağıt", "makas"])
sen = input("taş, kağıt, makas? ")
print("Bilgisayar:", bilgisayar)

if sen == bilgisayar:
    print("Berabere")
elif sen == "taş" and bilgisayar == "makas":
    print("Kazandın")
elif sen == "kağıt" and bilgisayar == "taş":
    print("Kazandın")
elif sen == "makas" and bilgisayar == "kağıt":
    print("Kazandın")
else:
    print("Kaybettin")`,
          deneme: { girdi: ['taş'] },
          kontrol: function (d, y) { var s = ['taş', 'kağıt', 'makas'], kotu = { b: 0, k: 0, y: 0 }; s.forEach(function (sen, i) { s.forEach(function (pc, j) { var z = d.calistir({ girdi: [sen] }, d.kod.replace(/^bilgisayar\s*=.*$/m, 'bilgisayar = "' + pc + '"')), c = z.cikti.toLocaleLowerCase('tr'), g = [/berabere/.test(c), /kazandın/.test(c), /kaybettin/.test(c)].map(Number).join(''), f = (i - j + 3) % 3; if (g !== ['100', '010', '001'][f]) kotu[['b', 'k', 'y'][f]]++; }); }); return [[!kotu.b, 'Beraberlikler doğru.', 'Aynı seçimlerde yalnızca "Berabere" yazmalı.'], [!kotu.k, 'Kazandığın üç durum doğru.', 'Kazanman gereken 3 durumun ' + kotu.k + ' tanesi yanlış.'], [!kotu.y, 'Kaybettiğin üç durum doğru.', 'Kaybetmen gereken 3 durumun ' + kotu.y + ' tanesi yanlış.']]; }
        }
      },
      {
        ad: 'Kaleydoskop',
        fikir: ['Kaleydoskopun içinde birkaç renkli parça ve aynalar vardır; göz her şeyi çoğalmış görür. Aynayı kodla yapmak kolay: x\'in işaretini değiştirince sağ-sol, y\'ninkini değiştirince üst-alt yansıma çıkar.', 'Yani bir (x, y) noktasının dört kardeşi: (x, y), (-x, y), (-x, -y), (x, -y).'],
        model: { tur: 'koordinat', o: { ayna: true, ac: 'Dokun ve gezdir: dört yansımanın adresleri nasıl değişiyor?' } },
        kod: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
t.hideturtle()
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet", "white"]

for n in range(30):
    t.pencolor(random.choice(renkler))
    buyukluk = random.randint(8, 34)
    x = random.randrange(0, 290)
    y = random.randrange(0, 290)

    for a, b in [(x, y), (-x, y), (-x, -y), (x, -y)]:
        t.penup()
        t.goto(a, b)
        t.pendown()
        for m in range(buyukluk):
            t.forward(m * 2)
            t.left(91)`,
        tahmin: { soru: 'x ve y neden 0\'dan başlıyor, eksiden değil?', secenek: ['Zaten dört köşeye yansıtıyoruz', 'Python eksiyi sevmiyor', 'Daha hızlı olsun diye'], dogru: 0, yanlis: ['', 'Eksi sayılar Python için olağan. Birkaç satır aşağıda -x ve -y kullanılıyor.', 'Sayının nereden başladığı hızı değiştirmez. Aşağıdaki dört adrese bak.'], neden: 'Bir çeyreği doldurmak yeter; öteki üçünü aynalar hallediyor.' },
        satirlar: [[9, 13, 'Her tur için bir renk, bir büyüklük ve bir yer.'], [15, 15, 'Dört adreslik liste. Her adresin iki parçası <code>a</code> ve <code>b</code> adlarına dağılıyor.'], [16, 21, 'Aynı spiral dört yerde birden.']],
        ayar: [{ ad: 'Tur', bul: 'for n in range(', tur: 'aralik', min: 1, max: 60 }, { ad: 'Açı', bul: 't.left(', tur: 'aralik', min: 20, max: 170 }],
        dene: ['Listeden iki adresi sil. Hangi aynalar kaldı?' + C('Hangi ikisini bıraktığına bağlı. (x, y) ile (-x, y) kalırsa yalnız sağ-sol aynası, (x, y) ile (x, -y) kalırsa yalnız üst-alt aynası çalışır.'), 'Adreslere <code>(y, x)</code> ve <code>(-y, -x)</code> gibi dört kardeş daha ekle: sekiz aynalı kaleydoskop.', 'Spiral yerine <code>t.dot(buyukluk)</code> koy.'],
        dikkat: 'Renk ve büyüklük yansıma döngüsünün <b>dışında</b> seçilmeli. İçeride seçersen dört köşe birbirine benzemez, ayna kırılır.',
        gorev: {
          metin: 'Kaleydoskopa iki zar daha ekle: her turda rastgele <b>kenar</b> sayısı (3-6) ve rastgele çizgi <b>kalınlığı</b> (1-6). Dönüş açısı <code>360 / kenar + 1</code> olsun. Yansımalar bozulmasın.',
          baslangic: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

for n in range(20):
    t.pencolor(random.choice(renkler))
    buyukluk = random.randint(8, 30)
    x = random.randrange(0, 280)
    y = random.randrange(0, 280)

    for a, b in [(x, y), (-x, y), (-x, -y), (x, -y)]:
        t.penup()
        t.goto(a, b)
        t.pendown()
        for m in range(buyukluk):
            t.forward(m * 2)
            t.left(91)`,
          ipucu: ['İki yeni satır, rengin seçildiği yerin yanına.', '<code>t.width(random.randint(1, 6))</code>', '<code>t.left(91)</code> yerine kenar\'ı kullanan hesap gelecek.'],
          cozum: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

for n in range(20):
    t.pencolor(random.choice(renkler))
    t.width(random.randint(1, 6))
    kenar = random.randint(3, 6)
    buyukluk = random.randint(8, 30)
    x = random.randrange(0, 280)
    y = random.randrange(0, 280)

    for a, b in [(x, y), (-x, y), (-x, -y), (x, -y)]:
        t.penup()
        t.goto(a, b)
        t.pendown()
        for m in range(buyukluk):
            t.forward(m * 2)
            t.left(360 / kenar + 1)`,
          kontrol: function (d, y) {
            var o = d.olc, k = o.duz(y), g = [], b = null; k.forEach(function (e, i) { var s = i && k[i - 1].p[1]; if (!s || Math.hypot(s[0] - e.p[0][0], s[1] - e.p[0][1]) > 0.01) { b = []; g.push(b); } b.push(e); });
            var aci = o.farkli(g.filter(function (q) { return q.length > 3; }).map(function (q) { return Math.round(Math.abs(o.donus(q.slice(0, 3))[0])); })), kal = o.farkli(k.map(function (e) { return e.k; })), bas = g.map(function (q) { return [Math.round(q[0].p[0][0]), Math.round(q[0].p[0][1]), q[0].r, q[0].k, q.length]; }), ay = 0;
            for (var i = 0; i + 3 < bas.length; i += 4) { var q = bas.slice(i, i + 4); if (q.every(function (z) { return Math.abs(Math.abs(z[0]) - Math.abs(q[0][0])) <= 3 && Math.abs(Math.abs(z[1]) - Math.abs(q[0][1])) <= 3 && z[2] === q[0][2] && z[3] === q[0][3] && z[4] === q[0][4]; })) ay++; }
            return [[kal >= 3, 'Kalınlık her turda değişiyor.', 'Çizgi kalınlığı değişmiyor; t.width ile rastgele yap.'], [aci >= 3, 'Farklı köşeli spiraller var.', 'Bütün spiraller aynı köşede; açıyı 360 / kenar + 1 yap ve kenarı rastgele seç.'], [g.length >= 40 && ay >= g.length / 4 * 0.8, 'Dört yansıma birbirinin aynı.', 'Yansımalar birbirine uymuyor. Renk, kalınlık ve kenar, yansıma döngüsünden önce seçilmeli.']];
          }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
