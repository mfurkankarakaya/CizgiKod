/* Modül 9 — Hata Ayıklama ve Mini Proje Atölyesi */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw,
    /* soru soran denemelerin açılır cevabı */
    C = function (m) { return ' <details><summary style="min-height:44px;padding:.6rem 0;box-sizing:border-box;cursor:pointer"><b>Cevabı gör</b></summary><p style="margin:0;padding:0 .8rem .8rem">' + m + '</p></details>'; };
  CK.modulEkle({
    no: 9, ad: 'Hata Avı ve Atölye', renk: '#EFE98A', kisa: 'Böcek yakala, Pong yap, kendi projen', rozet: 'Usta Çırak',
    ozet: 'Hatayı okumayı, yakalamayı ve küçük parçalarla büyük bir oyun kurmayı bilen, istediği projeye başlayabilir.',
    parca: ['print("iz:", x)', 'try:', 'except ValueError:', 'def komut():', 'class Ad(pygame.sprite.Sprite):', 'yazi.render(f"Puan: {puan}", True, "white")', 'ekran.blit(resim, (10, 10))', 'import dosyam'],
    dersler: [
      {
        ad: 'Hata iletisi bir ipucudur',
        fikir: ['Programcıların kodu da ilk seferde çalışmaz; fark, iletiyi okumalarındadır. Python hatayı saklamaz: <b>nerede</b> durduğunu, <b>ne tür</b> bir sorun olduğunu ve <b>ayrıntısını</b> söyler.', 'Bu dersin kodu bilerek bozuk. Çalıştır, iletiyi oku, satıra git. Bir böceği yakalamanın en hızlı yolu iletiyi görmezden gelmemektir.'],
        model: { tur: 'hata', o: { parca: [['File "ders.py", line 5', 'Satır numarası: Python 5. satırda durdu. Sorun bazen bir üst satırdadır, oraya da bak.'], ['print(isimler[3])', 'O satırın kendisi.'], ['IndexError', 'Hatanın türü. Index = sıra numarası; demek ki listede olmayan bir sıra istendi.'], ['list index out of range', 'Ayrıntı: "liste sırası sınırların dışında".']] } },
        kod: R`isimler = ["Ada", "Can", "Ece"]

print("Listenin başı:", isimler[0])
print("Toplam", len(isimler), "kişi")
print("Listenin sonu:", isimler[3])
print("Bitti")`,
        hatali: true,
        tahmin: { soru: 'Program durmadan önce ekrana kaç satır yazar?', secenek: ['0', '2', '4'], dogru: 1, yanlis: ['Yazım yanlışı olsaydı 0 doğru olurdu, program hiç başlamazdı. Buradaki hata çalışırken çıkıyor.', '', '4, bütün <code>print</code> satırlarının sayısı. Python hatalı satırda durur, altına geçmez.'], neden: 'Python hatalı satıra kadar her şeyi yapar. Çıktının nerede kesildiği de bir ipucudur.' },
        satirlar: [[1, 1, 'Üç isim: sıra numaraları 0, 1, 2.'], [5, 5, '3 numaralı sıra yok. Doğrusu <code>isimler[2]</code> ya da <code>isimler[-1]</code>.'], [6, 6, 'Buraya hiç ulaşılmıyor.']],
        ayar: [{ ad: 'Sıra numarası', bul: 'sonu:", isimler[', tur: 'aralik', min: -4, max: 4 }],
        dene: ['Bir tırnağı sil: <b>SyntaxError</b>, cümle yarım kalmış demek. Program hiç başlamaz.', '<code>pirnt</code> yaz: <b>NameError</b>, tanımadığım bir ad.', '<code>"3" + 4</code> yaz: <b>TypeError</b>, bu iki tür birlikte olmaz.', 'Girinti boşluklarını boz: <b>IndentationError</b>.'],
        dikkat: 'Birden çok hata varsa Python yalnızca ilkini gösterir. Birini düzeltince yeni bir hata çıkması kötü haber değil, ilerleme demektir.',
        gorev: {
          metin: 'Bu programda <b>dört böcek</b> var. Birer birer yakala. Sonunda ekranda <code>Ada 10 yaşında</code>, <code>Can 12 yaşında</code> ve <code>Yaşların toplamı: 22</code> yazmalı.',
          baslangic: R`isimler = ["Ada", "Can"]
yaslar = [10, 12]

for x in range(3)
    print(isimler[x], yaslar[x], "yaşında")

toplam = yaslar[0] + yaşlar[1]
print("Yaşların toplamı: " + toplam)`,
          ipucu: ['Çalıştır ve ilk iletiyi oku. 4. satırın sonunda ne eksik?', 'İki kişi var ama döngü üç kez dönüyor.', '<code>yaslar</code> ile <code>yaşlar</code> aynı ad değil.', 'Metin + sayı olmaz: virgül kullan ya da <code>str(toplam)</code>.'],
          cozum: R`isimler = ["Ada", "Can"]
yaslar = [10, 12]

for x in range(2):
    print(isimler[x], yaslar[x], "yaşında")

toplam = yaslar[0] + yaslar[1]
print("Yaşların toplamı:", toplam)`,
          kontrol: function (d, y) { return [[/Ada 10 yaşında/.test(y.cikti) && /Can 12 yaşında/.test(y.cikti), 'İki kişi de doğru yazıldı.', '"Ada 10 yaşında" ve "Can 12 yaşında" satırları görünmeli.'], [/Yaşların toplamı:\s*22/.test(y.cikti), 'Toplam 22.', '"Yaşların toplamı: 22" görünmeli.'], [d.var(/\bfor\b/) && d.var(/yaslar\s*\[|sum\s*\(/) && !/22/.test(d.kod), 'Program hesabı kendisi yapıyor.', 'Döngüyü ve toplamı koru; sonucu elle yazma.']]; }
        }
      },
      {
        ad: 'Hata vermeyen hatalar',
        fikir: ['En sinsi böcek, programı durdurmayandır. Kod çalışır ama sonuç yanlıştır. Python niyetini bilemeyeceği için uyarmaz.', 'İki güçlü araç var. Birincisi <b>iz bırakmak</b>: şüphelendiğin yere <code>print("iz:", ...)</code> koyup değerleri görmek. İkincisi <b>Adım adım</b> düğmesi: satırları yavaşça yürütüp tahminini gerçekle karşılaştırmak.'],
        model: { tur: 'iz', o: { ac: 'Toplam neden yanlış? Adımları izle, tuhaflığı ilk gördüğün yerde dur.', kod: ['toplam = 0', 'for n in [80, 90, 70]:', '    toplam = n', 'ortalama = toplam / 3'], ad: ['n', 'toplam', 'ortalama'], adim: [[1, ['', '0', ''], 'Toplam sıfırdan başlıyor, güzel.'], [3, ['80', '80', ''], '80. Şimdilik normal görünüyor.'], [3, ['90', '90', ''], '170 olmalıydı! Eski toplam ezildi.'], [3, ['70', '70', ''], 'Yalnızca son not kaldı.'], [4, ['70', '70', '23.3'], '70 / 3. Böcek 3. satırda: toplam + n olmalı.']] } },
        kod: R`notlar = [80, 90, 70]
toplam = 0

for n in notlar:
    toplam = n
    print("iz:", n, toplam)

ortalama = toplam / len(notlar)
print("Ortalama:", ortalama)`,
        tahmin: { soru: 'Doğru ortalama kaç olmalıydı?', secenek: ['80', '23.3', '70'], dogru: 0, yanlis: ['', '23.3, böcekli programın bulduğu sayı: yalnızca son notu 3\'e bölüyor.', '70 yalnızca son not. Ortalama için üç notu toplayıp 3\'e bölmek gerekir.'], neden: '(80 + 90 + 70) / 3 = 80. Sonucu kabaca bilmek, yanlışı fark etmenin ilk şartı.' },
        satirlar: [[5, 5, 'Böcek burada: eski toplamın üstüne yazıyor.'], [6, 6, 'İz satırı. İşin bitince silersin.'], [8, 9, 'Bu satırlar suçsuz; ellerine yanlış sayı geliyor.']],
        ayar: [{ ad: '5. satır', bul: '    toplam = ', tur: 'satir', secenek: [['n', 'n'], ['toplam + n', 'toplam + n'], ['toplam * n', 'toplam * n']] }],
        dene: ['Sürgü yerine kendin düzelt: <code>toplam = toplam + n</code>', '"Adım adım" ile çalıştır. Değişkenlere bak ve her satırdan önce ne olacağını sesli söyle.', '<code>toplam = 0</code> satırını döngünün içine al. Yeni böceğin adını sen koy.' + C('Toplam her turda sıfırlanır, geriye yine yalnızca son not kalır: 70. Sayaçlar ve toplamlar döngüden önce bir kez kurulur.')],
        dikkat: 'Rastgele değişiklik yapıp "belki düzelir" demek böceği saklar. Bir tahmin kur, tek şeyi değiştir, yeniden çalıştır.',
        gorev: {
          metin: 'Altıgen çizmesi gereken bu program hata vermeden <b>yanlış</b> çiziyor. İki böcek var. Bul, düzelt; şekil kapansın ve her kenar 100 adım olsun.',
          baslangic: R`import turtle
t = turtle.Pen()

kenar = 6
for x in range(1, kenar):
    t.forward(100)
    t.left(180 / kenar)`,
          ipucu: ['Çizilen kenarları say. <code>range(1, 6)</code> kaç sayı üretiyor?', 'Kaplumbağa çevreyi dolaşınca toplam kaç derece dönmeli?'],
          cozum: R`import turtle
t = turtle.Pen()

kenar = 6
for x in range(kenar):
    t.forward(100)
    t.left(360 / kenar)`,
          kontrol: function (d, y) { var o = d.olc, k = o.duz(y), z = d.calistir({}, d.kod.replace(/kenar\s*=\s*6/, 'kenar = 9')), m = o.duz(z); return [[k.length === 6 && k.every(function (e) { return o.yakin(o.uz(e), 100); }), 'Altı kenar, hepsi 100.', 'Altı kenar bekliyordum, ' + k.length + ' çizildi.'], [o.kapali(k), 'Şekil kapandı.', 'Son kenar başlangıca ulaşmıyor; dönüş açısına bak.'], [m.length === 9 && o.kapali(m), 'kenar = 9 yapınca da çalışıyor.', 'kenar değişkenini 9 yaptım, dokuzgen çıkmadı. Sayıları değişkenden hesapla.']]; }
        }
      },
      {
        ad: 'Pong: baştan sona bir oyun',
        fikir: ['Elinde bütün parçalar var: seken top, fare konumu, koşullar, ekrana yazı. Pong bunların yan yana gelmiş hâli. Raket dikdörtgen, top daire; ikisi üst üste binerse çarpışmışlardır.', 'Oyunlar sürüm sürüm büyür. Önce en küçük çalışan hâlini yap, oyna, sonra <b>tek bir şey</b> ekle. Bozulursa son eklediğin şeye bakarsın.'],
        model: [{ tur: 'carpisma' }, { tur: 'surum', o: { s: [['Top seker.', '8. duraktaki kod.'], ['Raket gelir.', 'Fareyi izleyen bir dikdörtgen; topa değince top yukarı döner.'], ['Puan yazılır.', 'Her vuruşta bir artar.'], ['Can eklenir.', 'Kaçan top can götürür, can bitince oyun da. Bu sürüm senin görevin.']] } }],
        kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 26)

top = pygame.Rect(280, 60, 30, 30)
raket = pygame.Rect(240, 410, 120, 16)
hizx = 4
hizy = 5
puan = 0

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    raket.centerx = pygame.mouse.get_pos()[0]
    top.x = top.x + hizx
    top.y = top.y + hizy

    if top.left <= 0 or top.right >= 600:
        hizx = -hizx
    if top.top <= 0:
        hizy = -hizy
    if top.colliderect(raket) and hizy > 0:
        hizy = -hizy
        puan = puan + 1
    if top.top > 450:
        top.topleft = (280, 60)

    ekran.fill((40, 25, 60))
    pygame.draw.ellipse(ekran, (255, 197, 61), top)
    pygame.draw.rect(ekran, (143, 227, 180), raket)
    ekran.blit(yazi.render(f"Puan: {puan}", True, (255, 255, 255)), (14, 10))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
        canli: true,
        tahmin: { soru: 'Raket koşulundaki <code>hizy > 0</code> ne işe yarıyor?', secenek: ['Topu hızlandırıyor', 'Yalnızca aşağı inerken sektiriyor', 'Puanı artırıyor'], dogru: 1, yanlis: ['Bu satır hizy\'yi değiştirmiyor, ona bir soru soruyor: "Top aşağı mı iniyor?"', '', 'Puanı artıran, altındaki <code>puan = puan + 1</code>. Bu koşul yalnızca o satıra ne zaman gelineceğini seçiyor.'], neden: 'Olmasaydı top raketin içindeyken her karede yön değiştirir, raketin üstünde titrerdi.' },
        satirlar: [[8, 9, 'İki dikdörtgen: x, y, genişlik, yükseklik. Kenarlarını (<code>left</code>, <code>bottom</code>…) kendileri biliyor.'], [20, 20, 'Raketin ortası farenin x\'inde.'], [28, 30, 'Çarpışma: iki dikdörtgen üst üste mi?'], [31, 32, 'Kaçan top yukarıdan yeniden gelir.'], [37, 37, 'Yazıyı önce resme çevir (<code>render</code>), sonra ekrana bas (<code>blit</code>).']],
        ayar: [{ ad: 'Raket eni', bul: 'pygame.Rect(240, 410, ', tur: 'aralik', min: 30, max: 300, adim: 10 }, { ad: 'Topun hızı', bul: 'hizy = ', tur: 'aralik', min: 2, max: 14 }],
        dene: ['Her vuruşta biraz hızlansın: <code>hizy = -hizy - 0.3</code>. Rect tam sayıyla çalışır, küçük değişimler birkaç vuruşta hissedilir.', 'Raket her 5 puanda daralsın: <code>raket.width = max(40, 120 - puan * 4)</code>', 'İkinci bir top ekle. Kopyalamak yerine bir sınıf yazmak daha kolay gelebilir.'],
        dikkat: 'Yeni özelliği eklemeden önce çalışan sürümü sakla. "Atölyeye gönder" düğmesiyle bir kopyasını ayırabilirsin.',
        gorev: {
          metin: 'Pong\'a <b>can</b> ekle. Oyuncu 3 canla başlasın (<code>can = 3</code>), kaçan her top bir can götürsün. Can bitince top dursun ve ekranda <code>Oyun bitti</code> yazsın.',
          baslangic: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 26)

top = pygame.Rect(280, 60, 30, 30)
raket = pygame.Rect(240, 410, 120, 16)
hizx = 4
hizy = 5
puan = 0
can = 3

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    raket.centerx = pygame.mouse.get_pos()[0]
    top.x = top.x + hizx
    top.y = top.y + hizy

    if top.left <= 0 or top.right >= 600:
        hizx = -hizx
    if top.top <= 0:
        hizy = -hizy
    if top.colliderect(raket) and hizy > 0:
        hizy = -hizy
        puan = puan + 1
    if top.top > 450:
        top.topleft = (280, 60)

    ekran.fill((40, 25, 60))
    pygame.draw.ellipse(ekran, (255, 197, 61), top)
    pygame.draw.rect(ekran, (143, 227, 180), raket)
    ekran.blit(yazi.render(f"Puan: {puan}  Can: {can}", True, (255, 255, 255)), (14, 10))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          ipucu: ['Topun kaçtığı yerde canı da azalt.', 'Top yalnızca <code>if can > 0:</code> iken hareket etsin.', 'Çizim bölümünde <code>if can == 0:</code> olunca bir yazı daha <code>blit</code> et.'],
          cozum: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 26)

top = pygame.Rect(280, 60, 30, 30)
raket = pygame.Rect(240, 410, 120, 16)
hizx = 4
hizy = 5
puan = 0
can = 3

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    raket.centerx = pygame.mouse.get_pos()[0]
    if can > 0:
        top.x = top.x + hizx
        top.y = top.y + hizy

    if top.left <= 0 or top.right >= 600:
        hizx = -hizx
    if top.top <= 0:
        hizy = -hizy
    if top.colliderect(raket) and hizy > 0:
        hizy = -hizy
        puan = puan + 1
    if top.top > 450:
        top.topleft = (280, 60)
        can = can - 1

    ekran.fill((40, 25, 60))
    pygame.draw.ellipse(ekran, (255, 197, 61), top)
    pygame.draw.rect(ekran, (143, 227, 180), raket)
    ekran.blit(yazi.render(f"Puan: {puan}  Can: {can}", True, (255, 255, 255)), (14, 10))
    if can == 0:
        ekran.blit(yazi.render("Oyun bitti", True, (255, 255, 255)), (230, 200))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          canli: true, deneme: { kare: 60 },
          kontrol: function (d, y) {
            var z = d.calistir({ kare: 1100, olay: [0, 80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040].map(function (k) { return { kare: k + 1, ad: 'oynat', x: -900, y: 10 }; }) }), can = z.deger('can');
            function met(k) { return k.c.filter(function (c) { return c.m; }).map(function (c) { return c.m; }).join(' '); } function tp(k) { var e = k.c.filter(function (c) { return c.t === 'ellipse' || c.t === 'circle'; })[0]; return e ? Math.round(e.x) + ',' + Math.round(e.y) : ''; }
            var son = z.kareler.slice(-60), sonlu = z.son !== 'kare', bitti = son.length && /bitti/i.test(met(son[son.length - 1])), ilk = d.calistir({ kare: 40 });
            return [[!/bitti/i.test(met(ilk.kareler[ilk.kareler.length - 1])) && ilk.deger('can') === 3, 'Oyun 3 canla başlıyor.', 'Başta can 3 olmalı ve "Oyun bitti" görünmemeli.'], [can !== null && can !== undefined && can <= 0, 'Kaçan top can götürüyor.', 'Raketi kenara çekip topları kaçırdım, can hâlâ ' + can + '.'], [can === 0, 'Can sıfırda duruyor.', 'Can 0\'ın altına iniyor (' + can + '). Can bitince top hareket etmesin.'], [!!bitti, 'Oyun bitti yazısı çıktı.', 'Can bitince ekranda "Oyun bitti" yazmalı.'], [sonlu || d.olc.farkli(son.map(tp)) <= 1, 'Top durdu.', 'Oyun bittikten sonra top hâlâ hareket ediyor.']];
          }
        }
      },
      {
        ad: 'Balon patlat: ses ve skor',
        fikir: ['Sürüdeki bir nesneye tıklanıp tıklanmadığını <code>rect.collidepoint(yer)</code> söyler: nokta dikdörtgenin içinde mi? İçindeyse <code>kill()</code> ile sürüden çıkar, sesi çal, puanı artır.', 'Oyuncu ne kadar iyi gittiğini bilmek ister. İki sayaçtan bir yüzde çıkar: patlayan / çıkan × 100. Küçük bir geri bildirim oyunu oyun yapan şeydir.'],
        model: { tur: 'surum', o: { ac: 'İyi bir oyunun parçaları. Her birini kodda bulabilir misin?', s: [['Hedef:', 'balonları kaçırmadan patlatmak.'], ['Kural:', 'yalnızca dokunduğun balon patlar.'], ['Geri bildirim:', 'ses ve puan yazısı.'], ['Zorluk:', 'balonların hızı ve sıklığı.']] } },
        kod: R`import pygame
import random

class Balon(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        boy = random.randint(50, 100)
        resim = pygame.image.load("balon.png")
        self.image = pygame.transform.scale(resim, (boy, boy))
        self.rect = self.image.get_rect(center=(random.randint(50, 550), 500))
        self.hiz = random.randint(2, 4)

    def update(self):
        self.rect.y = self.rect.y - self.hiz
        if self.rect.bottom < 0:
            self.kill()

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 24)
pop = pygame.mixer.Sound("pop.wav")
balonlar = pygame.sprite.Group()
cikan = 0
patlayan = 0

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            for balon in balonlar:
                if balon.rect.collidepoint(olay.pos):
                    balon.kill()
                    pop.play()
                    patlayan = patlayan + 1

    if random.randint(1, 45) == 1:
        balonlar.add(Balon())
        cikan = cikan + 1

    balonlar.update()
    ekran.fill((190, 235, 255))
    balonlar.draw(ekran)
    if cikan > 0:
        yuzde = round(patlayan / cikan * 100)
        ekran.blit(yazi.render(f"{patlayan} / {cikan}  (%{yuzde})", True, "black"), (14, 10))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
        canli: true,
        tahmin: { soru: '<code>if cikan > 0:</code> kontrolü olmasaydı ilk karede ne olurdu?', secenek: ['Hiçbir şey', 'ZeroDivisionError', 'Yüzde 100 yazardı'], dogru: 1, yanlis: ['Yüzde hesabında cikan\'a bölünüyor ve ilk karede cikan 0. 3. durakta kişi sayısını 0 yapınca ne olmuştu?', '', 'Yüzde 100 için en az bir balonun çıkıp patlaması gerekir. Henüz hiç balon yok.'], neden: 'Henüz hiç balon çıkmadı: 0 / 0. Bölmeden önce sormak iyi alışkanlık.' },
        satirlar: [[22, 22, 'Hazır "pop" sesi.'], [32, 36, 'Dokunulan yer hangi balonların içinde? Bul, patlat, çal, say.'], [39, 41, 'Her karede 45\'te 1 olasılık: saniyede birden biraz fazla balon.'], [46, 48, 'Yüzde hesabı ve yazı.']],
        ayar: [{ ad: 'Seyreklik', bul: 'randint(1, ', tur: 'aralik', min: 5, max: 120, adim: 5 }, { ad: 'En hızlı balon', bul: 'randint(2, ', tur: 'aralik', min: 2, max: 15 }],
        dene: ['Küçük balon daha çok puan getirsin.', 'Puan arttıkça balonlar sıklaşsın: 45 yerine <code>max(10, 45 - patlayan)</code>', '30 saniye sonunda oyunu bitir: <code>pygame.time.get_ticks()</code> geçen milisaniyeyi verir.'],
        dikkat: 'Tarayıcılar ilk dokunuştan önce ses çalmaz. Ses gelmezse bilgisayarın sesine de bak; suçlu her zaman kod değildir.',
        gorev: {
          metin: 'Kaçan balonları da say. Ekranın üstünden patlatılmadan çıkan her balon <code>kacan</code> sayacını bir artırsın ve bu sayı ekranda <code>Kaçan: 3</code> biçiminde görünsün.',
          baslangic: R`import pygame
import random

class Balon(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        resim = pygame.image.load("balon.png")
        self.image = pygame.transform.scale(resim, (70, 70))
        self.rect = self.image.get_rect(center=(random.randint(50, 550), 480))

    def update(self):
        self.rect.y = self.rect.y - 5
        if self.rect.bottom < 0:
            self.kill()

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 24)
balonlar = pygame.sprite.Group()
kacan = 0

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            for balon in balonlar:
                if balon.rect.collidepoint(olay.pos):
                    balon.kill()

    if random.randint(1, 30) == 1:
        balonlar.add(Balon())

    balonlar.update()
    ekran.fill((190, 235, 255))
    balonlar.draw(ekran)
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          ipucu: ['Balonun kaçtığını <code>update</code> yöntemi biliyor. Sayacı orada artır.', 'Dışarıdaki bir değişkeni fonksiyon içinde değiştirmek için ilk satıra <code>global kacan</code> yaz.', 'Yazdırma satırı <code>balonlar.draw</code>\'dan sonra: <code>ekran.blit(yazi.render(f"Kaçan: {kacan}", True, "black"), (14, 10))</code>'],
          cozum: R`import pygame
import random

class Balon(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        resim = pygame.image.load("balon.png")
        self.image = pygame.transform.scale(resim, (70, 70))
        self.rect = self.image.get_rect(center=(random.randint(50, 550), 480))

    def update(self):
        global kacan
        self.rect.y = self.rect.y - 5
        if self.rect.bottom < 0:
            self.kill()
            kacan = kacan + 1

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 24)
balonlar = pygame.sprite.Group()
kacan = 0

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            for balon in balonlar:
                if balon.rect.collidepoint(olay.pos):
                    balon.kill()

    if random.randint(1, 30) == 1:
        balonlar.add(Balon())

    balonlar.update()
    ekran.fill((190, 235, 255))
    balonlar.draw(ekran)
    ekran.blit(yazi.render(f"Kaçan: {kacan}", True, "black"), (14, 10))
    pygame.display.update()
    saat.tick(60)

pygame.quit()`,
          canli: true, deneme: { kare: 30 },
          kontrol: function (d, y) {
            function son(z) { var k = z.kareler[z.kareler.length - 1], m = k ? k.c.filter(function (c) { return c.m; }).map(function (c) { return c.m; }).join(' ') : '', r = /kaçan\D*(\d+)/i.exec(m); return r ? +r[1] : null; }
            var a = d.calistir({ kare: 100 }), b = d.calistir({ kare: 600 }), tik = [], i; for (i = 2; i < 600; i += 2) for (var x = 60; x <= 540; x += 60) tik.push({ kare: i, ad: 'bas', x: x, y: 380, dugme: 1 }, { kare: i, ad: 'kaldir', x: x, y: 380, dugme: 1 }); var c = d.calistir({ kare: 600, olay: tik, sure: 6000 });
            return [[son(a) === 0, 'Başta Kaçan: 0.', 'Ekranda "Kaçan: 0" yazısı görünmeli.'], [b.deger('kacan') > 5 && son(b) !== null && Math.abs(son(b) - b.deger('kacan')) <= 1, 'Hiç dokunmayınca ' + b.deger('kacan') + ' balon kaçtı, hepsi sayıldı.', '600 kare hiç dokunmadım; sayaç ' + b.deger('kacan') + ', ekrandaki yazı ' + son(b) + '.'], [c.deger('kacan') < b.deger('kacan') / 2, 'Patlatılanlar kaçmış sayılmıyor.', 'Patlattığım balonları da kaçan saydın. Sayacı yalnızca üstten çıkınca artır.']];
          }
        }
      },
      {
        ad: 'Kendi modülün, kendi projen',
        fikir: ['<code>turtle</code> ve <code>random</code> aslında birinin yazıp sakladığı Python dosyaları. Sen de komutlarını <code>cizimlerim.py</code> diye bir dosyaya koyup başka programlardan <code>import cizimlerim</code> ile çağırabilirsin.', 'Bu, bilgini biriktirmenin yolu: bir kez güzelce yazdığın çiçeği bir daha hiç yazmazsın. Şimdi sıra, ne yapılacağını kimsenin söylemediği o projede.'],
        model: { tur: 'cekmece', o: { m: [['turtle', 'Kaplumbağa ve tuvali.'], ['random', 'Zar, seçim, karıştırma.'], ['math', 'Karekök, pi, sinüs. <code>math.sqrt(49)</code> → 7.0'], ['time', '<code>time.sleep(1)</code> programı bir saniye bekletir.'], ['pygame', 'Pencere, resim, ses, oyun döngüsü. Python ile gelmez, ayrıca kurulur.'], ['cizimlerim', 'Senin dosyan. İçinde yazdığın <code>cicek</code> ve <code>yildiz</code> komutları var.']] } },
        dosyalar: {
          cizimlerim: R`# cizimlerim.py — kendi çizim komutlarım
import turtle

kalem = turtle.Pen()
kalem.speed(0)
kalem.hideturtle()

def cicek(x, y, boy, renk, yaprak=8):
    kalem.penup()
    kalem.goto(x, y)
    kalem.pendown()
    kalem.color(renk)
    for n in range(yaprak):
        kalem.begin_fill()
        kalem.circle(boy, 60)
        kalem.left(120)
        kalem.circle(boy, 60)
        kalem.left(120)
        kalem.end_fill()
        kalem.left(360 / yaprak)
    kalem.penup()
    kalem.goto(x, y)
    kalem.dot(boy * 0.6, "gold")

def yildiz(x, y, boy, renk):
    kalem.penup()
    kalem.goto(x, y)
    kalem.pendown()
    kalem.pencolor(renk)
    for n in range(5):
        kalem.forward(boy)
        kalem.left(144)`
        },
        kod: R`import turtle
import random
import cizimlerim

turtle.bgcolor("mintcream")

cizimlerim.cicek(-150, 80, 110, "hotpink")
cizimlerim.cicek(120, -60, 140, "orchid", 6)
cizimlerim.cicek(-110, -170, 70, "tomato", 12)

for n in range(8):
    x = random.randint(-260, 200)
    y = random.randint(180, 260)
    cizimlerim.yildiz(x, y, 25, "steelblue")`,
        tahmin: { soru: '<code>cicek(...)</code> neden tek başına değil, <code>cizimlerim.cicek(...)</code> diye çağrılıyor?', secenek: ['Hangi dosyadaki cicek olduğu belli olsun diye', 'Uzun yazmak daha hızlı', 'Türkçe olduğu için'], dogru: 0, yanlis: ['', 'Adın uzunluğu programı hızlandırmaz. Noktadan önceki sözcük ne söylüyor, ona bak.', '<code>turtle.bgcolor</code> da böyle yazılıyor, onun Türkçeyle ilgisi yok. Noktadan önce hep bir modülün adı var.'], neden: 'Başka bir modülde de cicek olabilir. Nokta, "şu çekmecedeki" demek. <code>from cizimlerim import cicek</code> yazarsan kısa adıyla da kullanırsın.' },
        satirlar: [[3, 3, 'Kendi dosyan. <code>.py</code> yazılmaz.'], [7, 9, 'Hazır komutlar; nasıl çizildiği öteki dosyanın derdi. Son sayı yaprak sayısı, vermezsen 8.'], [11, 14, 'Modüldeki başka bir komut, bir döngünün içinde.']],
        ayar: [{ ad: 'Soldaki çiçek', bul: 'cicek(-150, 80, ', tur: 'aralik', min: 20, max: 170, adim: 10 }, { ad: 'Yıldız', bul: 'range(', tur: 'aralik', min: 0, max: 40 }],
        dene: ['Düzenleyicinin üstündeki <b>cizimlerim.py</b> sekmesine bak: modülün içi orada.', 'Atölye\'de bir dosyayı adıyla kaydet, başka bir dosyadan <code>import</code> et.', 'Programı indir, Rehber\'deki "Gerçek Python" bölümüne göre bilgisayarında çalıştır.'],
        dikkat: 'Modülle programın aynı klasörde durmalı. Dosyana <code>turtle.py</code> ya da <code>random.py</code> adını verme; Python kendi modülü yerine seninkini açar.',
        gorev: {
          metin: '<b>Bitirme projen.</b> Konu serbest: çizim, oyun, hikâye. Şartlar: en az 15 satır, en az bir <code>def</code>, bir döngü, bir <code>if</code>, bir de <code>random</code> kullanımı. Hatasız çalışsın ve bir şey göstersin.',
          baslangic: R`# Projemin adı:
# Ne yapıyor:
import random
import turtle
t = turtle.Pen()
t.speed(0)
`,
          ipucu: ['Büyük düşün, küçük başla: önce tek bir şey çizen ya da yazan 5 satır.', 'Fikir: rastgele evlerden ve ağaçlardan bir şehir; gece mi gündüz mü olduğuna if karar versin.', 'Fikir: cevaplara göre değişen bir macera hikâyesi; canavarın gücünü zar belirlesin.', 'Atölye\'deki örnekleri açıp parçalarını ödünç al.'],
          cozum: R`# Projemin adı: Rastgele şehir
# Ne yapıyor: gece ya da gündüz, rastgele binalar çiziyor
import random
import turtle
t = turtle.Pen()
t.speed(0)

def bina(x, en, boy, renk):
    t.penup()
    t.goto(x, -200)
    t.pendown()
    t.fillcolor(renk)
    t.begin_fill()
    for kenar in [en, boy, en, boy]:
        t.forward(kenar)
        t.left(90)
    t.end_fill()

if random.randint(1, 2) == 1:
    turtle.bgcolor("midnightblue")
    renkler = ["gray", "slategray", "darkslateblue"]
else:
    turtle.bgcolor("lightskyblue")
    renkler = ["tomato", "khaki", "lightsalmon"]

x = -290
while x < 250:
    en = random.randint(40, 80)
    bina(x, en, random.randint(80, 320), random.choice(renkler))
    x = x + en + 5`,
          deneme: { girdi: ['1', '2', '3', 'evet', 'hayır', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '', '', '', '', ''], kare: 120 },
          kontrol: function (d, y) { return [[d.satir >= 15, d.satir + ' satır kod.', 'Notlar ve boş satırlar dışında en az 15 satır olmalı, şu an ' + d.satir + '.'], [d.var(/^\s*def\s+\w+/m), 'Kendi komutun var.', 'En az bir def ile kendi komutunu tanımla.'], [d.var(/^\s*(for|while)\b/m), 'Döngü var.', 'En az bir for ya da while kullan.'], [d.var(/^\s*if\b/m), 'Karar var.', 'En az bir if kullan.'], [d.var(/random\.\w+\(|from random import/), 'Şansa yer var.', 'random modülünden bir şey kullan.'], [y.ops.length > 3 || y.satirlar.length > 0 || y.kareler.length > 0, 'Hatasız çalışıyor ve bir şey gösteriyor.', 'Program çalıştı ama ne çizdi ne yazdı.']]; }
        }
      }
    ]
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
