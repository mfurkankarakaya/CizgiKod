/* Modül 7 — Fonksiyonlar */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 7, ad: 'Fonksiyonlar', renk: '#DCC8FF', kisa: 'Kendi komutlarını icat et', rozet: 'Komut Mucidi',
    ozet: 'print, forward, randint… Hepsini birileri yazdı. Artık listeye kendi komutlarını ekleme sırası sende.',
    parca: ['def komut():', 'def komut(x, y):', 'return sonuc', 'komut()', 'turtle.onscreenclick(komut)', 'turtle.onkeypress(komut, "Up")', 'turtle.listen()', 'turtle.mainloop()'],
    dersler: [
      {
        ad: 'Komut icat etmek',
        fikir: ['Python\'da <code>yildiz</code> diye bir komut yok. Tarifini sen yazarsan olur: <code>def yildiz():</code> satırı "yildiz deyince şunları yap" demektir.', 'Tarif yazmak yemek pişirmez. <code>def</code> bloğu çalıştığında ekranda hiçbir şey olmaz; Python tarifi ezberler. Pişirme, <code>yildiz()</code> diye <b>çağırınca</b> başlar.'],
        model: { tur: 'tanim' },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)

def yildiz():
    t.pendown()
    for x in range(5):
        t.forward(80)
        t.right(144)
    t.penup()

t.penup()
yildiz()
t.goto(-200, 120)
yildiz()
t.goto(90, -80)
yildiz()`,
        tahmin: { soru: 'Son üç <code>yildiz()</code> satırını silersen ne çizilir?', secenek: ['Bir yıldız', 'Hiçbir şey', 'Üç yıldız'], dogru: 1, yanlis: ['<code>def</code> satırları çizmez, yalnızca nasıl çizileceğini anlatır. Çizim çağrıyla başlar.', '', 'Üç yıldız, üç çağrıdan geliyordu. Onları sildin.'], neden: 'Tarif duruyor ama kimse onu istemiyor.' },
        satirlar: [[5, 5, '<code>def</code>, komutun adı, parantez ve iki nokta.'], [6, 10, 'Gövde: komut çağrılınca yapılacaklar. Kalemi kendisi indirip kaldırıyor; komutu çağırırken bunu düşünmen gerekmiyor.'], [13, 13, 'Çağrı. Parantezler "şimdi yap" demek.'], [14, 17, 'Yer değiştir, yeniden çağır. Yıldızın nasıl çizildiğini düşünmene gerek kalmadı.']],
        ayar: [{ ad: 'Kol boyu', bul: 't.forward(', tur: 'aralik', min: 20, max: 160, adim: 5 }],
        dene: ['Tarifte kol boyunu değiştir; üç yıldız birden değişiyor. Kopyala-yapıştır yapsaydın?' + C('Aynı sayıyı üç yerde ayrı ayrı değiştirecektin. Birini atlarsan yıldızlardan biri farklı kalır ve sebebini ararsın.'), 'Parantezsiz yalnızca <code>yildiz</code> yaz. Hata da yok, yıldız da.', 'Son üç çağrıyı bir <code>for</code> döngüsüne ve rastgele yerlere çevir.'],
        dikkat: 'Tanım, çağrıdan yukarıda olmalı. Python kodu yukarıdan okur; henüz ezberlemediği komutu tanımaz.',
        gorev: {
          metin: '<code>ev</code> adında bir komut icat et: bir kare gövde ve üstünde üçgen bir çatı çizsin. Sonra onu <b>en az üç farklı yerde</b> çağırıp küçük bir sokak kur.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)

def ev():
    t.pendown()
    for x in range(4):
        t.forward(80)
        t.left(90)
    t.penup()

t.penup()
t.goto(-250, 0)
ev()`,
          ipucu: ['Kare bitince kaplumbağa sol alt köşede, sağa bakıyor. Çatı için önce sol üst köşeye çık: <code>t.left(90)</code>, <code>t.forward(80)</code>', 'Sonra sağa dön ve üç kez "80 ileri, 120 derece sola". ', 'Komutun sonunda kaplumbağa yine sağa bakmalı ki ikinci ev yamulmasın: <code>t.setheading(0)</code>'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)

def ev():
    t.pendown()
    for x in range(4):
        t.forward(80)
        t.left(90)
    t.left(90)
    t.forward(80)
    t.right(90)
    for x in range(3):
        t.forward(80)
        t.left(120)
    t.setheading(0)
    t.penup()

t.penup()
t.goto(-250, 0)
ev()
t.goto(-60, -60)
ev()
t.goto(130, 30)
ev()`,
          kontrol: function (d, y) { var o = d.olc, k = o.duz(y), c = d.say(/^\s*ev\s*\(\s*\)/gm), z = d.calistir({}, d.kod.replace(/^ev\s*\(\s*\).*$/gm, 'pass')), her = c ? Math.round((k.length - o.duz(z).length) / c) : 0, e = k.map(o.yon).filter(function (a) { a = Math.abs(((a % 90) + 90) % 90); return a > 10 && a < 80; }).length; return [[d.var(/def\s+ev\s*\(\s*\)\s*:/), 'ev komutu tanımlı.', 'def ev(): ile başlayan bir tanım olmalı.'], [her >= 6 && e >= c, 'Evin gövdesi ve çatısı var.', 'Bir ev kare gövde ve eğik çatı çizgilerinden oluşmalı. Çatıyı tarifin içine ekle.'], [c >= 3, c + ' kez çağırdın.', 'ev() komutunu en az 3 kez çağır, şu an ' + c + '.'], [e >= 6 && o.farkli(k.map(function (q) { return Math.round(q.p[0][0] / 20); })) >= 6, 'Evler farklı yerlerde.', 'Her çağrıdan önce goto ile başka bir yere git.']]; }
        }
      },
      {
        ad: 'Parametre: tarife boşluk bırak',
        fikir: ['Hep aynı boyda yıldız çizen komut çabuk sıkar. Tarifte boşluk bırakabilirsin: <code>def yuz(x, y, boy, renk):</code>. Bu adlara <b>parametre</b> denir.', 'Çağırırken boşlukları sen doldurursun: <code>yuz(-120, 60, 70, "gold")</code>. Değerler <b>sırayla</b> yerine oturur: ilki x\'e, ikincisi y\'ye…'],
        model: { tur: 'makine', o: { ac: 'Sürgüler parametreleri dolduruyor. Tarif aynı, sonuç farklı.', ad: 'cokgen(kenar, boy)', govde: 'kenar kez: boy ileri, 360/kenar dön', par: [{ ad: 'kenar', min: 3, max: 10, v: 5 }, { ad: 'boy', min: 10, max: 34, v: 24 }], yap: function (k, b) { var r = b / (2 * Math.sin(Math.PI / k)), p = []; for (var i = 0; i < k; i++) { var a = Math.PI / 2 + Math.PI / k + i * 2 * Math.PI / k; p.push((60 + Math.cos(a) * r).toFixed(1) + ',' + (60 + Math.sin(a) * r).toFixed(1)); } return '<svg viewBox="0 0 120 120" class="md-svg" aria-hidden="true"><polygon points="' + p.join(' ') + '" fill="none" stroke="#7048E8" stroke-width="4" stroke-linejoin="round"/></svg>'; } } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)

def yuz(x, y, boy, renk):
    t.penup()
    t.goto(x, y - boy)
    t.fillcolor(renk)
    t.begin_fill()
    t.circle(boy)
    t.end_fill()
    for yon in [-1, 1]:
        t.goto(x + yon * boy / 3, y + boy / 4)
        t.dot(boy / 4)
    t.goto(x - boy / 2, y - boy / 4)
    t.setheading(-60)
    t.pendown()
    t.width(3)
    t.circle(boy * 0.58, 120)
    t.setheading(0)

yuz(-130, 90, 90, "gold")
yuz(130, 130, 55, "tomato")
yuz(60, -110, 120, "skyblue")`,
        tahmin: { soru: '<code>yuz("gold", 90, -130, 90)</code> yazsan?', secenek: ['Python doğru yerlerine koyar', 'x yerine "gold" gider, hata çıkar', 'Aynı yüzü çizer'], dogru: 1, yanlis: ['Python "gold" yazısının renk olduğunu anlamaz; ilk değeri ilk boşluğa koyar.', '', 'Aynı yüz için değerlerin aynı sırada gelmesi gerekir. Burada renk en öne geçti.'], neden: 'Python anlamına değil sırasına bakar. Adlarını yazarsan sıra önemsizleşir: <code>yuz(renk="gold", x=-130, y=90, boy=90)</code>' },
        satirlar: [[5, 5, 'Dört boşluk: nereye, ne kadar, ne renk.'], [7, 7, 'Merkez (x, y) olsun diye boy kadar aşağıdan başla.'], [12, 14, 'Gözler: biri solda (-1), biri sağda (1). Uzaklıklar boy\'a göre hesaplandığı için yüz büyüyünce gözler de büyür.'], [19, 19, 'Dairenin yalnızca 120 derecelik parçası: gülümseme.'], [22, 24, 'Aynı tarif, üç ayrı yüz.']],
        ayar: [{ ad: 'Ortadaki yüzün boyu', bul: 'yuz(60, -110, ', tur: 'aralik', min: 20, max: 170, adim: 5 }, { ad: 'Gülümseme', bul: 'boy * 0.58, ', tur: 'aralik', min: 20, max: 360, adim: 10 }],
        dene: ['Rastgele yer, boy ve renkle 15 yüz çizdir. Gereken tek şey bir döngü ve <code>yuz(...)</code>.', 'Varsayılan değer ver: <code>def yuz(x, y, boy=60, renk="gold"):</code>. Artık <code>yuz(0, 0)</code> yeter.', 'Üzgün yüz için bir parametre daha ekle.'],
        dikkat: 'Parametreler yalnızca fonksiyonun içinde yaşar. Dışarıda <code>print(boy)</code> dersen Python öyle bir ad bilmediğini söyler.',
        gorev: {
          metin: '<code>cokgen(kenar, boy, renk)</code> komutunu yaz: istenen kenar sayısında, istenen kenar boyunda, istenen kalem renginde düzgün bir çokgen çizsin. En az üç farklı çokgen için çağır.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)

def cokgen(kenar, boy, renk):
    for x in range(4):
        t.forward(100)
        t.left(90)

cokgen(5, 60, "tomato")`,
          ipucu: ['Gövde hâlâ sabit sayılar kullanıyor. Hangi sayı hangi parametre olacak?', 'Dönüş açısı kenara bağlı: <code>360 / kenar</code>', 'Rengi <code>t.pencolor(renk)</code> ile kaleme ver; tırnaksız.'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)

def cokgen(kenar, boy, renk):
    t.pencolor(renk)
    for x in range(kenar):
        t.forward(boy)
        t.left(360 / kenar)

cokgen(5, 60, "tomato")
cokgen(8, 50, "teal")
cokgen(3, 120, "orchid")`,
          kontrol: function (d, y) { var o = d.olc; function b(k, u, r) { var n = y.ops.length; y.islev('cokgen', [k, u, r]); var e = y.ops.slice(n).filter(function (q) { return q.t === 'yol' && q.p.length === 2; }); return [e.length === k && e.every(function (q) { return o.yakin(o.uz(q), u); }) && o.kapali(e), e.length > 0 && e.every(function (q) { return q.r === r; })]; } var c = d.say(/^\s*cokgen\s*\(/gm), p = b(7, 45, 'red'), q = b(3, 90, 'blue'); return [[p[0] && q[0], '7 ve 3 kenarlıyı doğru çizdi.', 'cokgen(7, 45, "red") ve cokgen(3, 90, "blue") ile denedim; kenar sayısı, boy ya da kapanma tutmadı.'], [p[1] && q[1], 'Renk parametresi çalışıyor.', 'Çokgen istenen renkte çizilmedi.'], [c >= 3, c + ' kez çağırdın.', 'Komutu en az 3 farklı çokgen için çağır, şu an ' + c + '.']]; }
        }
      },
      {
        ad: 'return: iş bitince bir şey getir',
        fikir: ['Bazı komutlar iş yapar (<code>yildiz()</code>), bazıları sana bir <b>değer getirir</b> (<code>len(...)</code> gibi). Değer getiren fonksiyonda <code>return</code> vardır.', '<code>print</code> değeri ekrana gösterir ve unutur. <code>return</code> değeri çağırana teslim eder; sen de onunla hesap yapar, bir ada takar, başka fonksiyona verirsin.'],
        model: { tur: 'makine', o: { ac: 'Soldan sayı girer, sağdan sonuç çıkar. Çıkan şey ekrana değil, sana gelir.', ad: 'inc_cm(inc)', govde: 'return inc * 2.54', par: [{ ad: 'inc', min: 1, max: 100, v: 55 }], yap: function (i) { return '<b>' + Math.round(i * 254) / 100 + '</b><small>santimetre</small>'; } } },
        kod: R`def inc_cm(inc):
    return inc * 2.54

ekran = float(input("Ekran kaç inç? "))
cm = inc_cm(ekran)
print(f"{ekran} inç = {cm:.1f} cm")

iki_ekran = inc_cm(ekran) + inc_cm(ekran)
print(f"İki tanesi yan yana: {iki_ekran:.1f} cm")`,
        girdi: ['24'],
        tahmin: { soru: '<code>return</code> yerine <code>print</code> yazılsaydı 8. satır ne yapardı?', secenek: ['Aynı çalışırdı', 'Hata verirdi: toplanacak değer yok', '0 bulurdu'], dogru: 1, yanlis: ['Fonksiyonun içindeki <code>print</code> sayıyı ekrana yazar ama sana teslim etmez. Toplanacak bir şey kalmaz.', '', '<code>return</code> yoksa gelen 0 değil <code>None</code> olur, yani "hiçbir şey". Onunla hesap yapılamaz.'], neden: 'return yoksa fonksiyon boş el, yani <code>None</code> döndürür. None + None toplanmaz. Program aslında oraya bile varamaz: 6. satır da None\'ı ondalıklı yazmaya çalışırken durur.' },
        satirlar: [[1, 2, 'Girdi: inç. Çıktı: santimetre. Bir inç 2,54 cm.'], [5, 5, 'Dönen değere cm adı takılıyor.'], [6, 6, '<code>:.1f</code> virgülden sonra tek basamak göster demek.'], [8, 8, 'Fonksiyon çağrısı, değeriyle işlemin tam ortasında durabilir.']],
        ayar: [{ ad: 'Basamak', bul: '{cm:.', tur: 'aralik', min: 0, max: 5 }],
        dene: ['<code>return</code>\'ün altına bir <code>print("buradayım")</code> koy. Neden hiç yazmıyor?' + C('<code>return</code> fonksiyondan çıkış kapısıdır. Değeri teslim eden Python dışarı çıkar, altındaki satıra hiç uğramaz.'), '<code>def buyugu(a, b):</code> yaz; if ile büyük olanı return etsin.', 'Fonksiyonu fonksiyona ver: <code>round(inc_cm(24))</code>'],
        dikkat: '<code>return</code> fonksiyonu o anda bitirir. Altında kalan satırlara sıra gelmez.',
        gorev: {
          metin: '<code>santigrat(f)</code> fonksiyonu Fahrenhayt dereceyi santigrata çevirip <b>döndürsün</b>: 32 çıkar, 5 ile çarp, 9\'a böl. Sonra onu kullanarak 212 derecenin karşılığını yazdır.',
          baslangic: R`def santigrat(f):
    print(f - 32)

santigrat(212)`,
          ipucu: ['İşlem önceliği: çıkarma önce olsun diye parantez şart. <code>(f - 32) * 5 / 9</code>', 'print yerine return, sonra çağrıyı print\'in içine al.'],
          cozum: R`def santigrat(f):
    return (f - 32) * 5 / 9

print(santigrat(212))`,
          kontrol: function (d, y) { var a = y.islev('santigrat', [212]), b = y.islev('santigrat', [32]), c = y.islev('santigrat', [50]); return [[a !== null && a !== undefined, 'Fonksiyon değer döndürüyor.', 'santigrat(212) None döndürdü. return kullan.'], [Math.abs(a - 100) < 0.01 && Math.abs(b) < 0.01 && Math.abs(c - 10) < 0.01, '212 → 100, 32 → 0, 50 → 10.', 'Hesap tutmadı: 212 için 100, 32 için 0, 50 için 10 bekliyordum.'], [/\b100(\.0)?\b/.test(y.cikti), 'Sonuç ekranda.', 'Dönen değeri print ile yazdır; ekranda 100.0 görünmeli.'], [!/print/.test((/def santigrat[\s\S]*?(?=\n\S|$)/.exec(d.sade) || [''])[0]), 'Fonksiyon sessizce hesaplıyor.', 'Fonksiyonun içinde print olmasın; yazdırma işi dışarıda.']]; }
        }
      },
      {
        ad: 'Tıklayınca çalışan komut',
        fikir: ['Şimdiye kadar programın akışını hep kod belirledi. <b>Olay</b> ile sıra kullanıcıya geçiyor: "ekrana tıklanırsa şu komutu çalıştır" deyip beklemeye geçiyorsun.', '<code>turtle.onscreenclick(spiral)</code> yazarken parantez koymuyoruz: komutu <b>çalıştırmıyor</b>, adını veriyoruz. Tıklama olunca turtle onu kendisi çağırır ve tıklanan yeri (x, y) olarak eline verir.'],
        model: { tur: 'olay', o: { ac: 'Alana dokun; hangi komutun hangi değerlerle çağrıldığını izle.', f: 'spiral' } },
        kod: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

def spiral(x, y):
    t.pencolor(random.choice(renkler))
    t.penup()
    t.goto(x, y)
    t.pendown()
    for m in range(random.randint(10, 35)):
        t.forward(m * 2)
        t.left(91)

turtle.onscreenclick(spiral)
turtle.mainloop()`,
        canli: true,
        tahmin: { soru: 'Programı çalıştırıp hiç dokunmazsan ne çizilir?', secenek: ['Bir spiral', 'Hiçbir şey, bekler', 'Program kapanır'], dogru: 1, yanlis: ['<code>onscreenclick</code> spirali çizmez, yalnızca "tıklanınca bunu çağır" diye not alır.', '', '<code>mainloop</code> pencereyi açık tutar ve olay bekler; kapatmak sana kalır.'], neden: 'Komut hazır ama onu tetikleyecek olay henüz yaşanmadı.' },
        satirlar: [[8, 8, 'Tıklama olayına bağlanacak komut mutlaka iki parametre alır: x ve y.'], [17, 17, 'Bağlama satırı. <code>spiral</code> parantezsiz.'], [18, 18, '"Pencereyi açık tut, olayları dinle." Kendi bilgisayarında bu satır şart.']],
        ayar: [{ ad: 'Açı', bul: 't.left(', tur: 'aralik', min: 20, max: 170 }],
        dene: ['Çalıştırıp sahneye dokun, dokun, dokun.', '<code>onscreenclick(t.goto)</code> yaz: turtle\'ın kendi komutu da bağlanabilir. Bağlantı oyunu gibi olur.', 'Bağlama satırında bilerek <code>spiral(0, 0)</code> yaz ve ne olduğunu gör.' + C('Daha kimse dokunmadan ortaya bir spiral çizilir, sonra dokunuşların işe yaramaz. Parantez "şimdi yap" dedi; bağlanacak bir komut kalmadı.')],
        dikkat: 'Bağlarken parantez koyarsan komut o anda çalışır, geriye bağlanacak bir şey kalmaz. ÇizgiKod bunu görürse seni uyarır.',
        gorev: {
          metin: 'Aynalı damga: ekranda bir yere dokununca <b>dört yansımanın</b> dördüne de birer nokta bassın. Noktaların arasında çizgi kalmasın.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)

def damga(x, y):
    t.goto(x, y)
    t.dot(30, "tomato")

turtle.onscreenclick(damga)
turtle.mainloop()`,
          ipucu: ['Kaleydoskop dersindeki dört adres: <code>(x, y), (-x, y), (-x, -y), (x, -y)</code>', 'Komutun içinde <code>for a, b in [...]:</code> döngüsü kur.', 'Kalemi baştan kaldır.'],
          cozum: R`import turtle
t = turtle.Pen()
t.speed(0)
t.penup()

def damga(x, y):
    for a, b in [(x, y), (-x, y), (-x, -y), (x, -y)]:
        t.goto(a, b)
        t.dot(30, "tomato")

turtle.onscreenclick(damga)
turtle.mainloop()`,
          canli: true,
          deneme: { olay: [{ ad: 'tik', x: 80, y: 50 }, { ad: 'tik', x: -120, y: 170 }] },
          kontrol: function (d, y) { var n = d.olc.nokta(y), z = d.calistir({}); function v(a, b) { return [[a, b], [-a, b], [-a, -b], [a, -b]].every(function (p) { return n.some(function (e) { return Math.abs(e.x - p[0]) < 1 && Math.abs(e.y - p[1]) < 1; }); }); } return [[d.olc.nokta(z).length === 0, 'Dokunmadan önce ekran boş.', 'Kimse dokunmadan nokta basılmış. Bağlarken parantez koymuş olabilirsin.'], [v(80, 50), '(80, 50) dört köşeye yansıdı.', '(80, 50) noktasına dokundum; dört yansımanın hepsi basılmadı.'], [v(-120, 170), 'İkinci dokunuş da çalıştı.', 'İkinci bir yere dokundum, dört nokta çıkmadı.'], [y.yollar.length === 0, 'Arada çizgi yok.', 'Noktaların arasında çizgi kalmış.']]; }
        }
      },
      {
        ad: 'Klavyeyle yönet',
        fikir: ['Tuşlar da olaydır. Her tuş için küçük bir komut yazar, <code>onkeypress</code> ile tuşa bağlarsın. Tuş adları tırnak içinde ve İngilizce: <code>"Up"</code>, <code>"Left"</code>, <code>"space"</code>, <code>"a"</code>.', 'En sonda <code>turtle.listen()</code> gerekir: pencereye "tuşlara kulak ver" der. Tuş komutları parametre almaz, çünkü bir tuşun x\'i y\'si olmaz.'],
        model: { tur: 'olay', o: { ac: 'Tuşlara dokun; hangi komut çağrılıyor?', tus: [['↑', 'Up', 'ileri'], ['←', 'Left', 'sola'], ['→', 'Right', 'saga'], ['boşluk', 'space', 'kalem']] } },
        kod: R`import turtle
t = turtle.Pen()
t.speed(0)
t.width(4)
t.pencolor("teal")

def ileri():
    t.forward(20)

def sola():
    t.left(15)

def saga():
    t.right(15)

turtle.onkeypress(ileri, "Up")
turtle.onkeypress(sola, "Left")
turtle.onkeypress(saga, "Right")
turtle.listen()
turtle.mainloop()`,
        canli: true,
        tahmin: { soru: '<code>turtle.listen()</code> satırını silersen?', secenek: ['Hata verir', 'Tuşlara basarsın, hiçbir şey olmaz', 'Yalnız yukarı ok çalışır'], dogru: 1, yanlis: ['Eksik bir <code>listen</code> satırı yazım yanlışı değildir, Python şikâyet etmez.', '', 'Üç tuş da aynı yolla bağlandı. Biri çalışıyorsa üçü de çalışır, çalışmıyorsa hiçbiri çalışmaz.'], neden: 'Bağlantılar kurulu ama kimse dinlemiyor. Hata da çıkmadığı için bulması zor bir eksiktir.' },
        satirlar: [[7, 14, 'Üç küçük komut. Hepsi tek satırlık olsa bile adları işlerini anlatıyor.'], [16, 18, 'Önce komut, sonra tuşun adı.'], [19, 19, 'Dinlemeye başla.']],
        ayar: [{ ad: 'Adım', bul: 't.forward(', tur: 'aralik', min: 2, max: 80, adim: 2 }, { ad: 'Dönüş', bul: 't.left(', tur: 'aralik', min: 5, max: 90, adim: 5 }],
        dene: ['Sahnenin altındaki tuşları ya da klavyeyi kullanıp adının ilk harfini çiz.', 'Geri giden bir tuş ekle: <code>"Down"</code>', '<code>t.undo()</code> çağıran bir komutu <code>"z"</code> tuşuna bağla: geri al tuşun oldu.'],
        dikkat: 'Tuş adında büyük-küçük harf önemli: <code>"up"</code> çalışmaz, <code>"Up"</code> çalışır. Harf tuşları ise küçük yazılır.',
        gorev: {
          metin: 'Çizim programını geliştir: <code>"w"</code> tuşu kalemi <b>kalınlaştırsın</b> (her basışta biraz daha), <code>"r"</code> tuşu rengi <b>değiştirsin</b>, <code>"Down"</code> tuşu geri götürsün. Yukarı ok çalışmaya devam etsin.',
          baslangic: R`import turtle
t = turtle.Pen()
t.speed(0)

def ileri():
    t.forward(20)

turtle.onkeypress(ileri, "Up")
turtle.listen()
turtle.mainloop()`,
          ipucu: ['Şimdiki kalınlığı <code>t.width()</code> söyler. Bir fazlası: <code>t.width(t.width() + 1)</code>', 'Renk için <code>random.choice(renkler)</code> kullan; <code>import random</code> ve bir liste gerekecek.', 'Üç yeni komut, üç yeni <code>onkeypress</code> satırı. Hepsi <code>listen</code>\'dan önce.'],
          cozum: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
renkler = ["tomato", "teal", "orchid", "gold", "navy"]

def ileri():
    t.forward(20)

def geri():
    t.backward(20)

def kalin():
    t.width(t.width() + 1)

def renk():
    t.pencolor(random.choice(renkler))

turtle.onkeypress(ileri, "Up")
turtle.onkeypress(geri, "Down")
turtle.onkeypress(kalin, "w")
turtle.onkeypress(renk, "r")
turtle.listen()
turtle.mainloop()`,
          canli: true,
          deneme: { olay: [{ ad: 'tus', tus: 'ArrowUp' }] },
          kontrol: function (d, y) { function k(l) { return d.calistir({ olay: l.map(function (t) { return { ad: 'tus', tus: t }; }) }); } var a = k(['ArrowUp', 'ArrowUp']), b = k(['ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowDown']), c = k(['w', 'w', 'w', 'ArrowUp']), e = k(['ArrowUp', 'r', 'ArrowUp', 'r', 'ArrowUp', 'r', 'ArrowUp', 'r', 'ArrowUp', 'r', 'ArrowUp']); return [[a.kap && a.kap.x > 1, 'Yukarı ok ileri götürüyor.', 'Yukarı ok kaplumbağayı ilerletmiyor.'], [b.kap && b.kap.x > 0 && b.kap.x < a.kap.x * 1.5 - 0.5, 'Aşağı ok geri götürüyor.', 'Aşağı ok ("Down") kaplumbağayı geri götürmeli.'], [c.kap && c.kap.k >= 3, 'w kalemi kalınlaştırıyor.', '"w" tuşuna 3 kez bastım, kalınlık ' + (c.kap ? c.kap.k : '?') + ' kaldı. Her basışta artmalı.'], [e.renkler.length >= 2, 'r rengi değiştiriyor.', '"r" tuşuna bastıkça çizgi rengi değişmeli.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
