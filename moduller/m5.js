/* Modül 5 — Koşullar */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 5, ad: 'Koşullar', renk: '#AEE8DC', kisa: 'Karar ver, dallara ayrıl, şifrele', rozet: 'Karar Verici',
    ozet: 'Aynı program her seferinde aynı şeyi yapmak zorunda değil. Duruma bakıp yol seçmesini burada öğretiyorsun.',
    parca: ['if kosul:', 'elif kosul:', 'else:', 'a == b', 'a != b', 'x % 2 == 0', 'and', 'or', 'not', 'print("...")'],
    dersler: [
      {
        ad: 'Doğru mu, yanlış mı?',
        fikir: ['<code>yas > 9</code> bir soru cümlesidir. Python bu soruya yalnızca iki cevap verir: <b>True</b> (doğru) ya da <b>False</b> (yanlış). "Belki", "aşağı yukarı" yok.', 'Tek <code>=</code> etiket takar, çift <code>==</code> karşılaştırır. <code>x = 5</code> "x artık 5 olsun", <code>x == 5</code> "x, 5 mi?" demektir.'],
        model: { tur: 'karsilastir' },
        kod: R`yas = 11

print(yas > 9)
print(yas == 12)
print(yas != 12)

cocuk = yas < 18
print("Çocuk mu?", cocuk)

if cocuk:
    print("Öğrenci bileti: 20 TL")`,
        tahmin: { soru: '<code>cocuk</code> değişkeninin içinde ne var?', secenek: ['11', 'True', '"yas < 18" yazısı'], dogru: 1, yanlis: ['11, <code>yas</code> adının değeri. <code>cocuk</code> adına ise bir sorunun cevabı takılıyor.', '', 'Tırnak olsaydı yazı olurdu. Tırnaksız <code>yas &lt; 18</code> bir soru; Python önce cevabını bulur.'], neden: 'Önce sorunun cevabı bulunur, etiket o cevaba takılır.' },
        satirlar: [[3, 5, 'Üç soru: büyük mü, eşit mi, farklı mı?'], [7, 7, 'Sorunun cevabını da bir ada takabilirsin.'], [10, 11, '<code>if</code> "eğer" demek. Koşul True ise içeriden başlayan satır çalışır, değilse atlanır.']],
        ayar: [{ ad: 'Yaş', bul: 'yas = ', tur: 'aralik', min: 1, max: 40 }],
        dene: ['<code>print("elma" == "Elma")</code> ve <code>print("elma" < "muz")</code> dene.' + C('İlki <code>False</code>: büyük ve küçük harf Python için ayrı harflerdir. İkincisi <code>True</code>: metinlerde "küçük", sözlükte önce gelen demektir.'), '<code>print(9 < yas < 13)</code> yaz. Python bunu matematikteki gibi okur.', '<code>if cocuk:</code> yerine <code>if True:</code> ve <code>if False:</code> koy.'],
        dikkat: '<code>if yas = 11:</code> yazarsan Python durur ve "== mi demek istedin?" diye sorar. Karşılaştırma hep iki eşittir.',
        gorev: {
          metin: '<code>buyuk</code> adı "sayi 10\'dan büyük mü" sorusunun, <code>cift</code> adı "sayi çift mi" sorusunun cevabını tutsun. Sayı değişince ikisi de kendiliğinden doğru olmalı.',
          baslangic: R`sayi = 14

buyuk = "evet"
cift = "evet"

print("Büyük mü?", buyuk)
print("Çift mi?", cift)`,
          ipucu: ['<code>buyuk = sayi > ...</code> biçiminde bir soru yaz, tırnaksız.', 'Çift sayı 2\'ye bölününce kalan 0\'dır: <code>sayi % 2 == 0</code>'],
          cozum: R`sayi = 14

buyuk = sayi > 10
cift = sayi % 2 == 0

print("Büyük mü?", buyuk)
print("Çift mi?", cift)`,
          kontrol: function (d, y) { function k(n) { var z = d.calistir({}, d.kod.replace(/^sayi\s*=\s*\d+/m, 'sayi = ' + n)); return [z.deger('buyuk'), z.deger('cift')]; } var a = k(14), b = k(7), c = k(10), e = k(21); return [[a[0] === true && a[1] === true, '14: büyük ve çift.', '14 için ikisi de True olmalı (tırnaksız).'], [b[0] === false && c[0] === false && e[0] === true, 'Büyüklük her sayıda doğru.', '7 ve 10 için buyuk False, 21 için True olmalı. 10, 10\'dan büyük değildir.'], [b[1] === false && c[1] === true && e[1] === false, 'Tek-çift ayrımı doğru.', '7 ve 21 için cift False, 10 için True olmalı.']]; }
        }
      },
      {
        ad: 'if ve else: yol ikiye ayrılıyor',
        fikir: ['<code>else</code> "yoksa" demektir: koşul tutmadığında çalışacak ikinci yol. İkisinden <b>tam olarak biri</b> çalışır, ne ikisi birden ne de hiçbiri.', 'else\'in kendi koşulu olmaz. O, if\'in reddettiği her şeyi alır.'],
        model: { tur: 'kosul', o: { ad: 'boy', min: 90, max: 180, v: 124, dal: [['if boy >= 130:', function (v) { return v >= 130; }, 'Hız trenine bin.'], ['else:', function () { return true; }, 'Biraz daha uza.']] } },
        kod: R`boy = int(input("Boyun kaç cm? "))

if boy >= 130:
    print("Hız treni seni bekliyor.")
    print("Kemerini bağla!")
else:
    eksik = 130 - boy
    print("Biraz daha uzaman gerek:", eksik, "cm")

print("İyi eğlenceler.")`,
        girdi: ['124'],
        tahmin: { soru: 'Boyu tam 130 olan biri biner mi?', secenek: ['Evet', 'Hayır', 'Program karar veremez'], dogru: 0, yanlis: ['', 'Yalnız <code>&gt;</code> olsaydı binemezdi. Buradaki işaretin yanında bir de eşittir var.', 'Koşulun cevabı ya True ya False olur, ortası yok. 130, 130\'a eşit mi?'], neden: '<code>>=</code> "büyük ya da eşit" demek. Yalnız <code>></code> olsaydı kapıda kalırdı.' },
        satirlar: [[3, 5, 'Koşul doğruysa bu iki satır.'], [6, 8, 'Değilse bu iki satır. <code>eksik</code> yalnızca burada hesaplanır.'], [10, 10, 'Girintisiz: her durumda çalışır.']],
        ayar: [{ ad: 'Sınır', bul: 'boy >= ', tur: 'aralik', min: 90, max: 200, adim: 5 }, { ad: 'Hesaptaki sınır', bul: 'eksik = ', tur: 'aralik', min: 90, max: 200, adim: 5 }],
        dene: ['Yalnızca ilk sınırı 150 yap, 140 yaz. Mesajdaki hata nereden geldi? <code>sinir = 130</code> diye tek bir değişkenle düzelt.' + C('Sınır iki yerde yazılıydı, sen yalnız birini değiştirdin. Hesap hâlâ 130 kullandığı için eksik −10 çıktı. Aynı sayıyı iki yerde tutma, bir ada tak.'), 'Boy yerine harf yazınca ne oluyor?' + C('<b>ValueError</b>. <code>int</code> yalnızca rakam okur; "yüz otuz" onun için sayı değildir.'), '129, 130 ve 131 dene. Hatalar en çok sınırda saklanır.'],
        dikkat: '<code>else</code>, <code>if</code> ile aynı hizada olmalı ve satır sonunda <code>:</code> ister. Araya girintisiz bir satır girerse else sahipsiz kalır.',
        gorev: {
          metin: 'Bir sayı sor. Çiftse <code>çift</code>, tekse <code>tek</code> yazsın.',
          baslangic: R`sayi = int(input("Bir sayı: "))

if sayi > 0:
    print("çift")`,
          ipucu: ['Koşulu değiştir: 2\'ye bölümden kalan 0 mı?', 'Diğer durum için <code>else:</code> ekle.'],
          cozum: R`sayi = int(input("Bir sayı: "))

if sayi % 2 == 0:
    print("çift")
else:
    print("tek")`,
          deneme: { girdi: ['8'] },
          kontrol: function (d, y) { function k(n) { var c = d.calistir({ girdi: [n] }); return c.cikti.replace(/^.*\n/, '').toLocaleLowerCase('tr'); } function b(n, ev, ha) { var c = k(n); return c.indexOf(ev) >= 0 && c.indexOf(ha) < 0; } return [[b('8', 'çift', 'tek') && b('120', 'çift', 'tek'), '8 ve 120 çift.', '8 ve 120 için yalnızca "çift" yazmalı.'], [b('7', 'tek', 'çift') && b('33', 'tek', 'çift'), '7 ve 33 tek.', '7 ve 33 için yalnızca "tek" yazmalı.'], [b('0', 'çift', 'tek') && b('-3', 'tek', 'çift'), '0 ve -3 bile doğru.', '0 çift, -3 tektir. Koşulun ikisinde de tutmalı.']]; }
        }
      },
      {
        ad: 'elif: ikiden çok yol',
        fikir: ['İki yol yetmiyorsa araya istediğin kadar <code>elif</code> koyarsın. "Değilse, peki şu mu?" diye okunur.', 'Python yukarıdan aşağı sorar ve <b>ilk doğru</b> cevapta durur; altındakilere bakmaz bile. Bu yüzden sıra önemli.'],
        model: { tur: 'kosul', o: { ad: 'derece', min: -10, max: 42, v: 22, dal: [['if derece >= 30:', function (v) { return v >= 30; }, 'Dondurma havası.'], ['elif derece >= 20:', function (v) { return v >= 20; }, 'Tişört yeter.'], ['elif derece >= 10:', function (v) { return v >= 10; }, 'Hırkanı al.'], ['else:', function () { return true; }, 'Mont, atkı, eldiven.']] } },
        kod: R`derece = int(input("Hava kaç derece? "))

if derece >= 30:
    print("Dondurma havası.")
elif derece >= 20:
    print("Tişört yeter.")
elif derece >= 10:
    print("Hırkanı al.")
else:
    print("Mont, atkı, eldiven.")`,
        girdi: ['22'],
        tahmin: { soru: '35 derece, 20\'den ve 10\'dan da büyük. Kaç mesaj yazılır?', secenek: ['1', '3', '4'], dogru: 0, yanlis: ['', 'Üç koşul da doğru, ama <code>elif</code> ancak üstündekiler tutmazsa sorulur.', '4, bütün dalların sayısı. Bir zincirde en çok bir dal çalışır.'], neden: 'İlk doğru dal çalışınca zincirin geri kalanı atlanır.' },
        satirlar: [[3, 4, 'İlk soru en dar koşul.'], [5, 6, 'Buraya gelindiyse 30\'dan küçük olduğunu zaten biliyoruz; "20 ile 29 arası" diye ayrıca yazmaya gerek yok.'], [9, 10, 'Hiçbiri tutmadıysa.']],
        ayar: [{ ad: 'İlk sınır', bul: 'if derece >= ', tur: 'aralik', min: 0, max: 45 }],
        dene: ['İlk sınırı 5 yap ve 35 yaz. Diğer dallara neden sıra gelmiyor?' + C('35, 5\'ten de büyük; ilk soru "evet" deyince Python alttakileri hiç sormaz. Geniş koşul en üstteyse hepsini yutar.'), 'Bütün <code>elif</code>\'leri <code>if</code> yap, 35 ile dene. Kaç mesaj çıktı?' + C('3 mesaj. Ayrı <code>if</code>\'ler birbirini beklemez, her biri kendi sorusunu sorar ve 35 üçüne de uyar.'), '0\'ın altı için bir dal ekle: "Bugün kartopu günü." Zincirde nereye koymalısın?' + C('<code>else</code>\'ten hemen önce: <code>elif derece &lt; 0:</code>. <code>else</code> kalan her şeyi aldığı için hep en sonda durur.')],
        dikkat: 'Geniş koşulu en üste koyarsan (<code>derece >= 10</code> gibi) altındakiler hiç çalışmaz. En dar olandan başla.',
        gorev: {
          metin: 'İki soruluk mini testin karnesini yaz. 2 doğruda <code>Harika</code>, 1 doğruda <code>Fena değil</code>, 0 doğruda <code>Tekrar dene</code> yazsın. (Cevaplar: 35 ve 8.)',
          baslangic: R`dogru = 0

cevap = input("7 x 5 kaç eder? ")
if cevap == "35":
    dogru = dogru + 1

cevap = input("Örümceğin kaç bacağı var? ")
if cevap == "6":
    dogru = dogru + 1

print("Doğru sayın:", dogru)`,
          ipucu: ['Önce ikinci sorudaki yanlışı düzelt: örümcekler böcek değildir.', 'Sonra <code>dogru</code> değişkenine göre <code>if / elif / else</code> zinciri kur.'],
          cozum: R`dogru = 0

cevap = input("7 x 5 kaç eder? ")
if cevap == "35":
    dogru = dogru + 1

cevap = input("Örümceğin kaç bacağı var? ")
if cevap == "8":
    dogru = dogru + 1

print("Doğru sayın:", dogru)
if dogru == 2:
    print("Harika")
elif dogru == 1:
    print("Fena değil")
else:
    print("Tekrar dene")`,
          deneme: { girdi: ['35', '8'] },
          kontrol: function (d, y) { function k(a, b) { var c = d.calistir({ girdi: [a, b] }).cikti.toLocaleLowerCase('tr'); return [/harika/.test(c), /fena değil/.test(c), /tekrar dene/.test(c)].map(Number).join(''); } return [[k('35', '8') === '100', 'İki doğru: Harika.', '35 ve 8 cevaplarında yalnızca "Harika" yazmalı.'], [k('35', '6') === '010' && k('1', '8') === '010', 'Bir doğru: Fena değil.', 'Tek doğruda yalnızca "Fena değil" yazmalı.'], [k('1', '2') === '001', 'Sıfır doğru: Tekrar dene.', 'Hiç doğru yoksa yalnızca "Tekrar dene" yazmalı.']]; }
        }
      },
      {
        ad: 'and, or, not ile çizim kuralı',
        fikir: ['Bazen tek soru yetmez. <code>and</code> iki koşulun ikisini de ister, <code>or</code> birine razı olur, <code>not</code> cevabı ters çevirir.', 'Döngünün içinde <code>x % 2 == 0</code> gibi bir koşul, "çift turlarda bunu, tek turlarda şunu çiz" demenin yoludur. Desenler böyle zenginleşir.'],
        model: { tur: 'mantik', o: { ad: ['yagmur', 'soguk'] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
t.width(2)

for x in range(5, 30):
    t.penup()
    t.forward(x * 8)
    t.pendown()

    if x % 2 == 0 and x > 12:
        t.pencolor("hotpink")
        t.circle(x)
    elif x % 3 == 0 or x < 9:
        t.dot(x, "orange")
    else:
        t.pencolor("teal")
        for kenar in range(4):
            t.forward(x)
            t.left(90)

    t.penup()
    t.backward(x * 8)
    t.left(31)`,
        tahmin: { soru: 'x = 10 olunca ne çizilir?', secenek: ['Pembe daire', 'Turuncu nokta', 'Yeşil kare'], dogru: 2, yanlis: ['Çift olması tuttu, ama <code>and</code> ikinci koşulu da ister: 10, 12\'den büyük mü?', 'Bunun için 10\'un 3\'e tam bölünmesi ya da 9\'dan küçük olması gerekirdi. İkisi de tutmuyor.', ''], neden: '10 çift ama 12\'den büyük değil, <code>and</code> tutmaz. 3\'e bölünmüyor, 9\'dan küçük de değil. Geriye else kalır.' },
        satirlar: [[11, 13, 'İki koşul birden: çift <b>ve</b> 12\'den büyük.'], [14, 15, 'En az biri: 3\'ün katı <b>ya da</b> 9\'dan küçük.'], [16, 20, 'Geri kalanlar kare. if\'in içinde bir döngü daha.'], [22, 24, 'Merkeze dön, biraz çevril, sıradaki şekle geç.']],
        ayar: [{ ad: 'Eşik', bul: 'x > ', tur: 'aralik', min: 0, max: 30 }, { ad: 'Çevrilme', bul: '    t.left(', son: 1, tur: 'aralik', min: 5, max: 90 }],
        dene: ['<code>and</code> yerine <code>or</code> koy. Daireler neden arttı?' + C('Artık iki koşuldan biri yetiyor: çift olan her tur da, 12\'den büyük olan her tur da daire çiziyor.'), 'İlk koşulun başına <code>not</code> ekle: <code>if not (x % 2 == 0):</code>', 'Dördüncü bir şekil için bir <code>elif</code> daha ekle.'],
        dikkat: '<code>if x == 3 or 5:</code> beklediğin gibi çalışmaz; Python bunu "x 3 mü, yoksa 5 mi (5 hep doğru)" diye okur. Doğrusu: <code>x == 3 or x == 5</code>',
        gorev: {
          metin: 'Şifreli çizim: kullanıcı adı <code>kaptan</code> <b>ve</b> şifre <code>turta42</code> ise kaplumbağa bir şekil çizsin. İkisinden biri bile yanlışsa hiçbir şey çizmesin, <code>Giriş yok</code> yazsın.',
          baslangic: R`import turtle
t = turtle.Pen()

ad = input("Kullanıcı adı: ")
sifre = input("Şifre: ")

if ad == "kaptan":
    t.circle(100)`,
          ipucu: ['Koşula şifre kontrolünü de ekle. İkisi birden gerekiyorsa hangi sözcük?', '<code>else:</code> dalında yalnızca <code>print</code> olsun.'],
          cozum: R`import turtle
t = turtle.Pen()

ad = input("Kullanıcı adı: ")
sifre = input("Şifre: ")

if ad == "kaptan" and sifre == "turta42":
    t.circle(100)
else:
    print("Giriş yok")`,
          deneme: { girdi: ['kaptan', 'turta42'] },
          kontrol: function (d, y) { function k(a, b) { var z = d.calistir({ girdi: [a, b] }); return [z.ops.length > 0, /giriş yok/i.test(z.cikti)]; } var a = k('kaptan', 'turta42'), b = k('kaptan', '1234'), c = k('miço', 'turta42'), e = k('miço', '1'); return [[a[0] && !a[1], 'Doğru bilgiyle çizim açılıyor.', 'kaptan ve turta42 ile şekil çizilmeli, "Giriş yok" yazmamalı.'], [!b[0] && b[1], 'Yanlış şifre geri çevrildi.', 'Ad doğru, şifre yanlışken çizim olmamalı ve "Giriş yok" yazmalı.'], [!c[0] && c[1] && !e[0] && e[1], 'Yanlış ad da geri çevrildi.', 'Ad yanlışsa şifre doğru olsa bile çizim olmamalı.']]; }
        }
      },
      {
        ad: 'Gizli mesaj makinesi',
        fikir: ['Her harfi alfabede birkaç adım ileri kaydırırsan mesaj okunmaz olur. Kaç adım kaydırdığını bilen arkadaşın aynı kadar geri giderek çözer. Bu sayıya <b>anahtar</b> denir; Roma\'da Jül Sezar\'ın da kullandığı anlatılır.', 'Alfabenin sonuna gelince başa sarmak için eski dostumuz <code>%</code> işe yarar: 29 harfli alfabede <code>(27 + 3) % 29</code> → 1.'],
        model: { tur: 'sifre' },
        kod: R`alfabe = "abcçdefgğhıijklmnoöprsştuüvyz"
anahtar = 3

mesaj = input("Mesajın (küçük harf): ")
gizli = ""

for harf in mesaj:
    if harf in alfabe:
        yer = alfabe.index(harf)
        gizli = gizli + alfabe[(yer + anahtar) % 29]
    else:
        gizli = gizli + harf

print("Gizli hâli:", gizli)`,
        girdi: ['parkta buluşalım'],
        tahmin: { soru: 'Mesajdaki boşluklara ne olur?', secenek: ['Bir harfe dönüşür', 'Olduğu gibi kalır', 'Silinir'], dogru: 1, yanlis: ['Dönüşmesi için alfabede bir sırası olmalı. <code>alfabe</code> metninde boşluk var mı, bak.', '', 'Silinmesi için <code>gizli</code> metnine hiç eklenmemesi gerekirdi. <code>else</code> dalı ne yapıyor?'], neden: 'Boşluk alfabede yok; <code>else</code> dalı onu değiştirmeden ekliyor.' },
        satirlar: [[1, 1, 'Türk alfabesi, 29 harf, tek metin hâlinde.'], [5, 5, 'Boş bir metin. Harfler buna birer birer eklenecek.'], [7, 7, 'for, metnin harflerinde tek tek gezer.'], [9, 10, 'Harfin sırasını bul, kaydır, 29\'a göre başa sar, o sıradaki harfi ekle.'], [11, 12, 'Harf değilse dokunma.']],
        ayar: [{ ad: 'Anahtar', bul: 'anahtar = ', tur: 'aralik', min: 0, max: 28 }],
        dene: ['Çıkan gizli yazıyı kopyala, anahtarı 26 yap (29 − 3), yeniden çalıştır.' + C('Açık mesaj geri gelir. 3 ileri, sonra 26 ileri gidince toplam 29 adım olur; 29 harflik alfabede bu tam bir turdur.'), '<code>print(ord("a"), chr(97))</code> yaz. Bilgisayar her harfi aslında bir numarayla saklar: ord harften numaraya, chr numaradan harfe gider.', 'Büyük harf yazınca neden değişmiyor?' + C('<code>alfabe</code> metninde yalnız küçük harfler var. "P" orada bulunmadığı için <code>else</code> dalına düşer ve olduğu gibi kalır.')],
        dikkat: 'Bu şifre oyun içindir. 29 anahtarın hepsi birkaç saniyede denenebilir; gerçek sırlarını, hele parolalarını bununla koruma.',
        gorev: {
          metin: 'Çözücüyü yaz. Program önce gizli mesajı, sonra anahtarı (sayı) sorsun ve mesajın <b>açık hâlini</b> yazsın. Gönderen ileri kaydırdı, sen geri kaydıracaksın.',
          baslangic: R`alfabe = "abcçdefgğhıijklmnoöprsştuüvyz"
gizli = input("Gizli mesaj: ")
anahtar = input("Anahtar: ")
acik = ""

for harf in gizli:
    acik = acik + harf

print("Açık hâli:", acik)`,
          ipucu: ['Anahtar metin geliyor, hesapta kullanmak için çevir.', 'İleri kaydırma <code>yer + anahtar</code> idi. Geri için hangi işlem?', 'Eksiye düşmekten korkma: Python\'da <code>-2 % 29</code> → 27.', 'Alfabede olmayan işaretler için <code>if ... else</code> gerekiyor.'],
          cozum: R`alfabe = "abcçdefgğhıijklmnoöprsştuüvyz"
gizli = input("Gizli mesaj: ")
anahtar = int(input("Anahtar: "))
acik = ""

for harf in gizli:
    if harf in alfabe:
        yer = alfabe.index(harf)
        acik = acik + alfabe[(yer - anahtar) % 29]
    else:
        acik = acik + harf

print("Açık hâli:", acik)`,
          deneme: { girdi: ['ğlen', '5'] },
          kontrol: function (d, y) { var A = Array.from('abcçdefgğhıijklmnoöprsştuüvyz'); function s(m, k) { return Array.from(m).map(function (c) { var i = A.indexOf(c); return i < 0 ? c : A[(i + k) % 29]; }).join(''); } function dene(m, k) { var z = d.calistir({ girdi: [s(m, k), String(k)] }); return (z.satirlar[z.satirlar.length - 1] || '').indexOf(m) >= 0; } return [[dene('kedi', 5), '"kedi" çözüldü.', '5 anahtarıyla gizlenmiş "kedi" (' + s('kedi', 5) + ') açılmadı.'], [dene('çöz bakalım', 11), 'Boşluklu mesaj da çözüldü.', '11 anahtarlı "çöz bakalım" açılmadı. Boşluk alfabede yok, onu ayrıca ele al.'], [dene('zeytin, ağaç!', 28), 'Alfabenin ucunda bile doğru.', '28 anahtarlı bir mesajda takıldı. Başa sarmak için % 29 kullan.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
