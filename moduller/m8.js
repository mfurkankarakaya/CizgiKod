/* Modül 8 — Zamanlayıcılar, Animasyon ve Etkileşim */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 8, ad: 'Animasyon ve Etkileşim', renk: '#FFB3B3', kisa: 'Oyun döngüsü, zıplayan top, fare', rozet: 'Canlandırıcı',
    ozet: 'Kaplumbağa güzel çizer ama hızlı oyunlar için ağırdır. Şimdi sahneye pygame çıkıyor: saniyede 60 resim.',
    parca: ['x = x + hiz', 'hiz = -hiz', 'if x > 600:', 'pygame.draw.circle(ekran, "gold", (x, y), 20)', 'pygame.draw.rect(ekran, "teal", (x, y, 80, 20))', 'ekran.fill("black")', 'saat.tick(60)', 'if olay.type == pygame.KEYDOWN:'],
    dersler: [
      {
        ad: 'İlk pencere, ilk nokta',
        fikir: ['Oyun programı işini bitirip kapanmaz; sen kapatana kadar döner durur. Her turda aynı üç işi yapar: olanları <b>dinle</b>, sayıları <b>güncelle</b>, ekranı <b>çiz</b>. Buna oyun döngüsü denir.', 'pygame\'in koordinatları kitap okur gibi: (0, 0) <b>sol üst</b> köşe, x sağa doğru, y <b>aşağı</b> doğru büyür. Turtle\'dan farklı, başta herkes karıştırır.'],
        model: [{ tur: 'oyundongu' }, { tur: 'koordinat', o: { ters: true, ac: 'pygame penceresi 600 × 450. Dokun, adresini oku. Aşağı indikçe y büyüyor.' } }],
        kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
pygame.display.set_caption("İlk pencerem")

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    ekran.fill((40, 25, 60))
    pygame.draw.circle(ekran, (255, 197, 61), (300, 225), 80)
    pygame.display.update()

pygame.quit()`,
        canli: true,
        tahmin: { soru: 'Nokta saniyede kaç kez çiziliyor?', secenek: ['1', 'Onlarca kez', 'Yalnızca tıklayınca'], dogru: 1, yanlis: ['Bir kez çizilmesi için çizim satırının döngünün dışında olması gerekirdi.', '', 'Çizim satırı bir tıklama koşuluna bağlı değil; döngünün her turunda çalışıyor.'], neden: 'Döngü her turda ekranı boyayıp noktayı baştan çiziyor. Hep aynı yere çizdiği için duruyor gibi görünüyor.' },
        satirlar: [[3, 4, 'pygame\'i uyandır, 600 × 450 bir pencere aç.'], [9, 11, 'Dinle: pencere kapatıldı mı? Kapatıldıysa döngü bitsin.'], [13, 13, 'Çiz: önce bütün ekranı boya. Renk üç sayı: kırmızı, yeşil, mavi.'], [14, 14, 'Nereye, ne renk, merkez (x, y), yarıçap.'], [15, 15, 'Hazırladığın resmi göster. Bu satır olmadan ekran değişmez.']],
        ayar: [{ ad: 'Yarıçap', bul: /circle\(ekran, \([^)]*\), \([^)]*\), /, tur: 'aralik', min: 5, max: 220, adim: 5 }, { ad: 'x', bul: /circle\(ekran, \([^)]*\), \(/, tur: 'aralik', min: 0, max: 600, adim: 10 }, { ad: 'Kırmızı ışık', bul: 'circle(ekran, (', tur: 'aralik', min: 0, max: 255, adim: 5 }],
        dene: ['Merkezi (0, 0) yap. Noktanın kaçta kaçı görünüyor?' + C('Dörtte biri. (0, 0) sol üst köşe olduğu için dairenin yalnızca sağ alt çeyreği pencerenin içinde kalır.'), 'Birinci dairenin üstüne iki küçük daire koy: göz. Çizim sırası önemli, sonra gelen üstte kalır.', '<code>pygame.draw.rect(ekran, "teal", (100, 300, 200, 40))</code> dikdörtgen çizer: x, y, genişlik, yükseklik.'],
        dikkat: '<code>pygame.display.update()</code> döngünün <b>içinde</b> olmalı. Girintisi kayarsa siyah bir pencereye bakakalırsın.',
        gorev: {
          metin: 'Trafik lambası çiz: aynı hizada, alt alta <b>kırmızı, sarı, yeşil</b> üç daire. En üstte kırmızı olsun, daireler birbirine değmesin.',
          baslangic: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    ekran.fill((40, 25, 60))
    pygame.draw.circle(ekran, (0, 200, 90), (300, 100), 50)
    pygame.display.update()

pygame.quit()`,
          ipucu: ['x hep 300 kalsın, y değişsin: 100, 225, 350.', 'Kırmızı (255, 0, 0). Sarı ışık kırmızı ile yeşilin karışımı: (255, 220, 0).', 'En üst, y\'nin <b>en küçük</b> olduğu yer.'],
          cozum: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    ekran.fill((40, 25, 60))
    pygame.draw.circle(ekran, (255, 0, 0), (300, 100), 50)
    pygame.draw.circle(ekran, (255, 220, 0), (300, 225), 50)
    pygame.draw.circle(ekran, (0, 200, 90), (300, 350), 50)
    pygame.display.update()

pygame.quit()`,
          canli: true, deneme: { kare: 5 },
          kontrol: function (d, y) {
            var k = y.kareler.length ? y.kareler[y.kareler.length - 1].c.filter(function (c) { return c.t === 'circle'; }) : []; k.sort(function (a, b) { return a.y - b.y; });
            var ad = { red: [255, 0, 0], yellow: [255, 255, 0], green: [0, 128, 0], gold: [255, 215, 0], lime: [0, 255, 0], limegreen: [50, 205, 50], tomato: [255, 99, 71], crimson: [220, 20, 60], orange: [255, 165, 0], firebrick: [178, 34, 34], forestgreen: [34, 139, 34], darkgreen: [0, 100, 0], seagreen: [46, 139, 87], orangered: [255, 69, 0], mediumseagreen: [60, 179, 113], darkred: [139, 0, 0] };
            function rg(r) { return ad[r] || (r.match(/\d+/g) || [0, 0, 0]).map(Number); } function kr(c) { return c[0] > 120 && c[1] < c[0] * 0.5 && c[2] < c[0] * 0.55; } function sr(c) { return c[0] > 170 && c[1] >= c[0] * 0.6 && c[2] < 130; } function ys(c) { return c[1] > 90 && c[0] < c[1] * 0.75 && c[2] < c[1] * 0.85; }
            var uc = k.length === 3; return [[uc, 'Üç ışık var.', 'Her karede tam 3 daire çizilmeli, şu an ' + k.length + '.'], [uc && Math.abs(k[0].x - k[1].x) < 3 && Math.abs(k[1].x - k[2].x) < 3 && k[1].y - k[0].y >= k[0].q + k[1].q && k[2].y - k[1].y >= k[1].q + k[2].q, 'Alt alta ve ayrık.', 'Dairelerin x\'i aynı olmalı ve birbirlerine değmemeliler.'], [uc && kr(rg(k[0].r)) && sr(rg(k[1].r)) && ys(rg(k[2].r)), 'Kırmızı, sarı, yeşil: sıra doğru.', 'Yukarıdan aşağıya kırmızı, sarı, yeşil olmalı. Küçük y yukarıda.']];
          }
        }
      },
      {
        ad: 'Hareket: çok hızlı değişen resimler',
        fikir: ['Defter kenarına çizilen çöp adam sayfaları hızlı çevirince yürür. Oyunda da aynısı olur: her turda x biraz değişir, ekran silinir, şekil yeni yerine çizilir.', '<code>saat.tick(60)</code> "saniyede en çok 60 kare" demek. Böylece oyun hızlı bilgisayarda uçmaz, her yerde aynı tempoda gider.'],
        model: { tur: 'kareler' },
        kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
resim = pygame.image.load("kaplumbaga.png")

x = 0
hiz = 3

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    x = x + hiz
    if x > 600:
        x = -100

    ekran.fill((190, 235, 255))
    pygame.draw.rect(ekran, (120, 200, 120), (0, 330, 600, 120))
    ekran.blit(resim, (x, 250))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
        canli: true,
        tahmin: { soru: '<code>ekran.fill(...)</code> satırı silinirse gökyüzünde ne görürsün?', secenek: ['Kaplumbağanın arkasında uzayan izi', 'Hiçbir fark olmaz', 'Kaplumbağa durur'], dogru: 0, yanlis: ['', 'Fark olur: ekranı her karede temizleyen satır o.', 'Kaplumbağayı yürüten <code>x = x + hiz</code> satırı. O yerinde duruyor.'], neden: 'Eski kareler silinmeyince üst üste birikir.' },
        satirlar: [[5, 5, 'Tempoyu tutan saat.'], [6, 6, 'Hazır bir resim. Kendi bilgisayarında dosyanın yanına koyman gerekir; Rehber\'den indirebilirsin.'], [17, 19, 'Güncelle: biraz ilerle. Sağdan çıktıysa soldan, resmin eni kadar geriden gir.'], [21, 24, 'Çiz: gök, çimen, kaplumbağa, göster. <code>blit</code> "resmi şuraya bas" demek.'], [25, 25, 'Bir sonraki kareye kadar bekle.']],
        ayar: [{ ad: 'Hız', bul: 'hiz = ', tur: 'aralik', min: 0, max: 25 }, { ad: 'Kare / saniye', bul: 'saat.tick(', tur: 'aralik', min: 2, max: 60 }, { ad: 'Resim', bul: 'image.load(', tur: 'secim', secenek: [['kaplumbağa', '"kaplumbaga.png"'], ['yıldız', '"yildiz.png"'], ['elma', '"elma.png"']] }],
        dene: ['Kare sayısını 5 yap. Hareket ne zaman "hareket" olmaktan çıkıyor?' + C('Kişiden kişiye değişir ama çoğumuz saniyede yaklaşık 10-12 karenin altında resimleri tek tek seçmeye başlarız.'), 'y de değişsin: <code>y = 250 - abs((x % 100) - 50)</code> ile zıplayarak yürüt.', 'Geriye doğru yürüt; ekrana nereden girmesi gerekir?' + C('Sağdan. Hızı eksi yap, koşulu da çevir: <code>if x &lt; -100:</code> olunca <code>x = 600</code>.')],
        dikkat: 'Başlangıç değerleri (<code>x = 0</code>) döngünün <b>dışında</b> olmalı. İçeride olursa her karede başa döner ve kaplumbağa yerinde sayar.',
        gorev: {
          metin: 'Bir damla yap: yukarıdan <b>aşağı</b> düşsün, ekranın altından çıkınca yeniden yukarıdan başlasın. Hiç durmasın.',
          baslangic: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()

y = 0

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    ekran.fill((30, 40, 80))
    pygame.draw.circle(ekran, (120, 200, 255), (300, y), 15)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          ipucu: ['Olaylardan sonra, çizimden önce y\'yi biraz artır.', 'Ekranın yüksekliği 450. y bunu geçince 0\'a (ya da biraz üstüne) al.'],
          cozum: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()

y = 0

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    y = y + 4
    if y > 465:
        y = -15

    ekran.fill((30, 40, 80))
    pygame.draw.circle(ekran, (120, 200, 255), (300, y), 15)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          canli: true, deneme: { kare: 400 },
          kontrol: function (d, y) { var l = y.kareler.map(function (k) { var c = k.c.filter(function (e) { return e.t === 'circle'; })[0]; return c ? c.y : null; }).filter(function (v) { return v !== null; }), ar = 0, dus = 0; for (var i = 1; i < l.length; i++) { if (l[i] > l[i - 1]) ar++; else if (l[i] < l[i - 1] - 200) dus++; } return [[ar > l.length * 0.8, 'Damla aşağı iniyor.', 'Damla aşağı doğru hareket etmiyor; y her karede artmalı.'], [Math.max.apply(null, l) >= 420, 'Ekranın dibine ulaşıyor.', 'Damla 400 karede ekranın altına varamadı; biraz hızlandır.'], [dus >= 1 && Math.max.apply(null, l) < 700, 'Alttan çıkınca yukarıdan geliyor.', 'Alttan çıkınca y yeniden başa dönmeli.']]; }
        }
      },
      {
        ad: 'Duvara çarp, geri dön',
        fikir: ['Hareketin yönü hızın işaretinde saklıdır: <code>hizx = 5</code> sağa, <code>hizx = -5</code> sola. Duvara değince işareti ters çevirmek sekmenin ta kendisi.', 'x ve y için iki ayrı hız tut. Yan duvarlar yalnızca <code>hizx</code>\'i, tavan ve taban yalnızca <code>hizy</code>\'yi çevirir. Çapraz sekme bedavaya gelir.'],
        model: { tur: 'sekme' },
        kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
top = pygame.image.load("gulen.png")
en = top.get_width()

x = 40
y = 60
hizx = 5
hizy = 4

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    x = x + hizx
    y = y + hizy
    if x <= 0 or x + en >= 600:
        hizx = -hizx
    if y <= 0 or y + en >= 450:
        hizy = -hizy

    ekran.fill((40, 25, 60))
    ekran.blit(top, (x, y))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
        canli: true,
        tahmin: { soru: 'Sağ duvarda neden <code>x >= 600</code> değil <code>x + en >= 600</code>?', secenek: ['x resmin sol kenarı olduğu için', '600 fazla büyük', 'Süs'], dogru: 0, yanlis: ['', 'Pencerenin eni gerçekten 600. Sorun duvarın yeri değil; x, resmin neresini gösteriyor?', '<code>en</code> eklemesini silip çalıştır: top duvara değince değil, duvarın içinde kaybolunca döner.'], neden: 'Resmin adresi sol üst köşesidir. Sağ kenarı bulmak için genişliğini eklersin.' },
        satirlar: [[7, 7, 'Resmin genişliği (100). Kare olduğu için boyu da aynı.'], [11, 12, 'İki yönün hızı ayrı.'], [22, 23, 'Sol ya da sağ duvar: yatay hız ters döner.'], [24, 25, 'Tavan ya da taban: dikey hız ters döner.']],
        ayar: [{ ad: 'Yatay hız', bul: 'hizx = ', tur: 'aralik', min: -15, max: 15 }, { ad: 'Dikey hız', bul: 'hizy = ', tur: 'aralik', min: -15, max: 15 }],
        dene: ['Yerçekimi: her karede <code>hizy = hizy + 0.4</code> ekle. Top taban altına gömülüyorsa <code>y = 450 - en</code> ile kaldır.', 'Sekerken biraz yavaşlasın: <code>hizx = -hizx * 0.9</code>', 'İki top için kaç değişken gerekir? On top için? (5. derste daha iyi bir yol var.)' + C('Bir top için dört değişken var: x, y, hizx, hizy. İki top 8, on top 40 değişken ister. Sayı bu kadar büyüyünce ayrı ayrı ad vermek yerine başka bir yol gerekir.')],
        dikkat: 'Top duvara yapışıp titriyorsa bir karede duvarın içine girmiş ve her karede yön değiştiriyordur. Sekince x\'i duvarın dibine geri koy.',
        gorev: {
          metin: 'Disko topu: ekranda seken bir <b>daire</b> yap, her duvara çarptığında <b>rengi değişsin</b>. Dört duvardan da seksin, dışarı kaçmasın.',
          baslangic: R`import pygame
import random

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()

x = 300
y = 200
hizx = 6
hizy = 5
r = 25
renk = (255, 200, 60)

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    x = x + hizx
    y = y + hizy
    if x + r >= 600:
        hizx = -hizx

    ekran.fill((20, 15, 40))
    pygame.draw.circle(ekran, renk, (x, y), r)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          ipucu: ['Dairenin (x, y) adresi merkezidir. Sol kenarı <code>x - r</code>, sağ kenarı <code>x + r</code>.', 'Rastgele renk: <code>(random.randint(60, 255), random.randint(60, 255), random.randint(60, 255))</code>', 'Renk değiştirmeyi iki if\'in de gövdesine koy.'],
          cozum: R`import pygame
import random

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()

x = 300
y = 200
hizx = 6
hizy = 5
r = 25
renk = (255, 200, 60)

def yeni_renk():
    return (random.randint(60, 255), random.randint(60, 255), random.randint(60, 255))

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    x = x + hizx
    y = y + hizy
    if x - r <= 0 or x + r >= 600:
        hizx = -hizx
        renk = yeni_renk()
    if y - r <= 0 or y + r >= 450:
        hizy = -hizy
        renk = yeni_renk()

    ekran.fill((20, 15, 40))
    pygame.draw.circle(ekran, renk, (x, y), r)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          canli: true, deneme: { kare: 400 },
          kontrol: function (d, y) { var l = y.kareler.map(function (k) { return k.c.filter(function (e) { return e.t === 'circle'; })[0]; }).filter(Boolean), X = l.map(function (c) { return c.x; }), Y = l.map(function (c) { return c.y; }), mn = Math.min, mx = Math.max; function ap(f, a) { return f.apply(null, a); } var ic = l.length > 50 && ap(mn, X) > -20 && ap(mx, X) < 620 && ap(mn, Y) > -20 && ap(mx, Y) < 470; return [[ic, 'Top 400 kare boyunca içeride kaldı.', 'Top ekrandan kaçtı. Dört duvarı da kontrol et.'], [ic && ap(mx, X) - ap(mn, X) > 380 && ap(mx, Y) - ap(mn, Y) > 250, 'Dört duvara da ulaşıyor.', 'Top ekranın tamamında gezmiyor.'], [d.olc.farkli(l.map(function (c) { return c.r; })) >= 4, 'Her sekmede yeni renk.', 'Çarpınca renk değişmeli.'], [d.olc.farkli(l.map(function (c) { return c.r; })) <= l.length / 8, 'Renk yalnızca çarpınca değişiyor.', 'Renk her karede değişiyor; yalnızca duvara değince değişmeli.']]; }
        }
      },
      {
        ad: 'Fareyle boya',
        fikir: ['pygame olan biteni bir olay listesinde biriktirir. <code>MOUSEBUTTONDOWN</code> "düğmeye basıldı", <code>MOUSEBUTTONUP</code> "bırakıldı". Parmakla dokunmak da fare sayılır.', 'Sürükleyerek boyamak için bir <b>bayrak</b> değişken tutarız: basınca True, bırakınca False. Bayrak kalkıkken her karede farenin olduğu yere bir nokta basılır.'],
        model: { tur: 'rgb' },
        kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
pygame.display.set_caption("Boya")
ekran.fill((255, 250, 240))
renk = (194, 37, 92)
boya = False

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            boya = True
        if olay.type == pygame.MOUSEBUTTONUP:
            boya = False

    if boya:
        yer = pygame.mouse.get_pos()
        pygame.draw.circle(ekran, renk, yer, 12)

    pygame.display.update()

pygame.quit()`,
        canli: true,
        tahmin: { soru: 'Bu programda <code>ekran.fill</code> neden döngünün dışında?', secenek: ['Unutulmuş', 'İçeride olsa her karede resmi silerdi', 'Boyama hızlansın diye'], dogru: 1, yanlis: ['Unutulmuş değil. Ekran döngü başlamadan bir kez boyanıyor; satırı içeri alıp çalıştır, nedenini gör.', '', 'Sebep hız değil. Silinen noktalar bir sonraki karede geri gelir miydi, onu düşün.'], neden: 'Animasyonda silmek isteriz, boyamada istemeyiz. Aynı satır, yerine göre dost ya da düşman.' },
        satirlar: [[6, 6, 'Kâğıdı bir kez boya.'], [8, 8, 'Bayrak: şu an boyuyor muyuz?'], [15, 18, 'Basınca bayrak kalkar, bırakınca iner.'], [20, 22, 'Bayrak kalkıksa farenin yerini sor, oraya nokta bas.']],
        ayar: [{ ad: 'Fırça', bul: 'renk, yer, ', tur: 'aralik', min: 1, max: 60 }],
        dene: ['Çok hızlı sürükle: noktalar ayrılıyor. Neden? Saniyede kaç kare olduğunu düşün.' + C('Her karede yalnızca bir nokta basılır. Elin iki kare arasında uzun bir yol giderse aradaki yere hiç nokta düşmez. Çözüm, eski yer ile yeni yer arasına <code>pygame.draw.line</code> çizmektir.'), 'Rengi her noktada rastgele yap: gökkuşağı fırçası.', 'Boşluk tuşuna basınca <code>ekran.fill</code> ile sayfayı temizlet: <code>olay.key == pygame.K_SPACE</code>'],
        dikkat: 'Olay kontrolleri <code>for olay in ...</code> döngüsünün içinde olmalı. Dışarı kayarsa yalnızca en son olayı görürsün.',
        gorev: {
          metin: 'Boya programına renk tuşları ekle: <code>k</code> kırmızı, <code>m</code> mavi, <code>y</code> yeşil. Tuşa basınca bundan sonraki noktalar o renkte olsun.',
          baslangic: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
ekran.fill((255, 255, 255))
renk = (0, 0, 0)
boya = False

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            boya = True
        if olay.type == pygame.MOUSEBUTTONUP:
            boya = False

    if boya:
        pygame.draw.circle(ekran, renk, pygame.mouse.get_pos(), 12)

    pygame.display.update()

pygame.quit()`,
          ipucu: ['Tuş olayı: <code>if olay.type == pygame.KEYDOWN:</code>', 'Hangi tuş: <code>if olay.key == pygame.K_k:</code> (mavi için <code>K_m</code>, yeşil için <code>K_y</code>)', 'Gövdede yalnızca <code>renk = (...)</code> değişecek.'],
          cozum: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
ekran.fill((255, 255, 255))
renk = (0, 0, 0)
boya = False

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            boya = True
        if olay.type == pygame.MOUSEBUTTONUP:
            boya = False
        if olay.type == pygame.KEYDOWN:
            if olay.key == pygame.K_k:
                renk = (255, 0, 0)
            if olay.key == pygame.K_m:
                renk = (0, 0, 255)
            if olay.key == pygame.K_y:
                renk = (0, 160, 60)

    if boya:
        pygame.draw.circle(ekran, renk, pygame.mouse.get_pos(), 12)

    pygame.display.update()

pygame.quit()`,
          canli: true, deneme: { kare: 10 },
          kontrol: function (d, y) {
            function t(tus) { var o = [{ kare: 3, ad: 'bas', x: 100, y: 100, dugme: 1 }, { kare: 6, ad: 'oynat', x: 130, y: 120 }, { kare: 9, ad: 'kaldir', x: 130, y: 120, dugme: 1 }, { kare: 14, ad: 'oynat', x: 400, y: 300 }]; if (tus) o.unshift({ kare: 1, ad: 'tus', tus: tus }); var z = d.calistir({ kare: 25, olay: o }), son = {}, l = []; z.kareler.forEach(function (k) { k.c.forEach(function (c) { if (c.t === 'circle') l.push(c); }); }); return l; }
            var T = { red: [255, 0, 0], blue: [0, 0, 255], green: [0, 128, 0], lime: [0, 255, 0], navy: [0, 0, 128], crimson: [220, 20, 60], tomato: [255, 99, 71], teal: [0, 128, 128] }; function rg(r) { return T[r] || (r.match(/\d+/g) || []).map(Number); } function en(l, i) { if (!l.length) return false; var c = rg(l[l.length - 1].r); return c[i] > 90 && [0, 1, 2].every(function (j) { return j === i || c[j] < c[i] * 0.8; }); }
            var bos = t(null); return [[bos.length > 0 && !bos.some(function (c) { return c.x > 350; }), 'Basılıyken boyuyor, bırakınca duruyor.', 'Boyama bozulmuş: yalnızca fare basılıyken nokta basılmalı.'], [en(t('k'), 0), 'k kırmızı.', '"k" tuşundan sonra noktalar kırmızı olmalı (K_k).'], [en(t('m'), 2), 'm mavi.', '"m" tuşundan sonra noktalar mavi olmalı (K_m).'], [en(t('y'), 1), 'y yeşil.', '"y" tuşundan sonra noktalar yeşil olmalı (K_y).']];
          }
        }
      },
      {
        ad: 'Sınıf: bir kalıptan yüz nesne',
        fikir: ['Yüz balon için x1, x2, x3… diye yüz değişken açmak çılgınlık olur. <b>Sınıf</b> bir kalıptır: "bir balonun yeri, hızı, resmi olur ve her karede yükselir" diye bir kez tarif edersin, sonra istediğin kadar üretirsin.', '<code>self</code> "ben, bu balon" demek. <code>self.hiz</code> her balonun kendi hızıdır. <code>__init__</code> doğduğu an, <code>update</code> her karede çalışır. <code>Group</code> ise bütün balonların tek emirle yönetildiği sürü.'],
        model: { tur: 'sinif' },
        kod: R`import pygame
import random

class Balon(pygame.sprite.Sprite):
    def __init__(self, yer):
        super().__init__()
        boy = random.randint(30, 90)
        resim = pygame.image.load("balon.png")
        self.image = pygame.transform.scale(resim, (boy, boy))
        self.rect = self.image.get_rect(center=yer)
        self.hiz = random.randint(1, 5)

    def update(self):
        self.rect.y = self.rect.y - self.hiz
        if self.rect.bottom < 0:
            self.kill()

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
balonlar = pygame.sprite.Group()

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            balonlar.add(Balon(olay.pos))

    balonlar.update()
    ekran.fill((190, 235, 255))
    balonlar.draw(ekran)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
        canli: true,
        tahmin: { soru: '<code>balonlar.update()</code> kaç balonu hareket ettirir?', secenek: ['Son ekleneni', 'Sürüdeki hepsini', 'Tıklananı'], dogru: 1, yanlis: ['Bu satırda hangi balon olduğu yazmıyor; emir sürünün tamamına veriliyor.', '', 'Tıklama yalnızca yeni balon doğuruyor. <code>update</code> satırı tıklamayı beklemez, her karede çalışır.'], neden: 'Group, içindeki her nesnenin <code>update</code> yöntemini sırayla çağırır.' },
        satirlar: [[4, 4, 'Kalıbın adı. <code>Sprite</code> üstüne kurulu: pygame\'in hazır oyun nesnesi.'], [5, 11, 'Balon doğarken: boyunu, resmini, yerini ve hızını kendi üstüne (<code>self</code>) yaz.'], [13, 16, 'Her karede: yüksel. Ekranın üstünden çıktıysan sürüden ayrıl.'], [21, 21, 'Boş sürü.'], [29, 29, 'Tıklanan yerde yeni bir balon üret, sürüye kat.'], [31, 33, 'Üç satır, kaç balon olursa olsun yeter.']],
        ayar: [{ ad: 'En hızlı', bul: 'randint(1, ', tur: 'aralik', min: 1, max: 20 }, { ad: 'En büyük', bul: 'randint(30, ', tur: 'aralik', min: 30, max: 200, adim: 5 }],
        dene: ['Sahneye art arda dokun.', '<code>balon.png</code> yerine <code>yildiz.png</code> koy, hızı eksi yap: yıldız yağmuru.', 'Tıklama yerine her karede küçük bir olasılıkla balon doğsun: <code>if random.randint(1, 20) == 1:</code>'],
        dikkat: '<code>self.</code> yazmayı unutursan değer yöntem bitince uçar gider. <code>hiz = 3</code> geçici bir not, <code>self.hiz = 3</code> balonun cebindeki nottur.',
        gorev: {
          metin: 'Dokununca doğan <b>gülen yüzler</b> yap: her yüz rastgele bir hızla <b>yana</b> gitsin ve sağ-sol duvarlardan seksin. Aynı anda birden çok yüz olabilsin.',
          baslangic: R`import pygame
import random

class Yuz(pygame.sprite.Sprite):
    def __init__(self, yer):
        super().__init__()
        resim = pygame.image.load("gulen.png")
        self.image = pygame.transform.scale(resim, (60, 60))
        self.rect = self.image.get_rect(center=yer)

    def update(self):
        self.rect.x = self.rect.x + 1

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yuzler = pygame.sprite.Group()

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            yuzler.add(Yuz(olay.pos))

    yuzler.update()
    ekran.fill((40, 25, 60))
    yuzler.draw(ekran)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          ipucu: ['Doğarken hız ver: <code>self.hiz = random.randint(2, 8)</code>', 'update içinde 1 yerine <code>self.hiz</code> ekle.', 'Sekme: <code>if self.rect.left <= 0 or self.rect.right >= 600:</code> olunca <code>self.hiz = -self.hiz</code>'],
          cozum: R`import pygame
import random

class Yuz(pygame.sprite.Sprite):
    def __init__(self, yer):
        super().__init__()
        resim = pygame.image.load("gulen.png")
        self.image = pygame.transform.scale(resim, (60, 60))
        self.rect = self.image.get_rect(center=yer)
        self.hiz = random.randint(2, 8)

    def update(self):
        self.rect.x = self.rect.x + self.hiz
        if self.rect.left <= 0 or self.rect.right >= 600:
            self.hiz = -self.hiz

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yuzler = pygame.sprite.Group()

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            yuzler.add(Yuz(olay.pos))

    yuzler.update()
    ekran.fill((40, 25, 60))
    yuzler.draw(ekran)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          canli: true, deneme: { kare: 380, olay: [0, 1, 2, 3, 4].map(function (i) { return { kare: 2 + i * 2, ad: 'bas', x: 120 + i * 90, y: 60 + i * 70, dugme: 1 }; }) },
          kontrol: function (d, y) { var K = y.kareler.slice(20).map(function (k) { return k.c.filter(function (c) { return c.t === 'blit'; }); }), n = K.length ? K[K.length - 1].length : 0, iyi = n === 5, hz = [], geri = 0; for (var i = 0; i < n; i++) { var s = K.map(function (k) { return k[i] ? k[i].x : 0; }), w = K[0][i] ? K[0][i].w : 60, g = false; if (Math.min.apply(null, s) < -25 || Math.max.apply(null, s) + w > 625) iyi = false; hz.push(Math.abs(s[1] - s[0])); for (var j = 2; j < s.length; j++) if ((s[j] - s[j - 1]) * (s[j - 1] - s[j - 2]) < 0) g = true; if (g) geri++; } return [[n === 5, 'Beş dokunuş, beş yüz.', '5 kez dokundum, sonunda ekranda ' + n + ' yüz vardı.'], [d.olc.farkli(hz) >= 2, 'Her yüzün hızı kendine ait.', 'Bütün yüzler aynı hızla gidiyor; hızı doğarken self.hiz içine rastgele koy.'], [geri >= 4, 'Duvardan sekiyorlar.', 'Yüzler duvara gelince geri dönmeli.'], [iyi, 'Kimse ekrandan kaçmadı.', 'Bazı yüzler ekranın dışına çıktı.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
