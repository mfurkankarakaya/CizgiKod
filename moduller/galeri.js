/* Atölye galerisi — açıp kurcalamalık hazır programlar */
(function (kok) {
  'use strict';
  var CK = kok.CK, R = String.raw;
  CK.galeri = [
    { ad: 'Lastik bant topu', not: 'Tek bir ek dönüş, spirali yumağa çeviriyor.', modul: 2, kod: R`import turtle
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
kenar = 6
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

for x in range(150):
    t.pencolor(renkler[x % kenar])
    t.forward(x * 2.4)
    t.left(360 / kenar + 1)
    t.left(90)` },
    { ad: 'Aile spirali', not: 'Adları sorar, hepsinden bir spiral yazar.', modul: 4, girdi: ['Ada', 'Can', ''], kod: R`import turtle
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

aile = []
isim = turtle.textinput("Ailem", "Bir isim (bitirmek için boş bırak):")
while isim:
    aile.append(isim)
    isim = turtle.textinput("Ailem", "Bir isim daha (ya da boş bırak):")

if len(aile) == 0:
    aile = ["Kaplumbağa"]

for x in range(12, 70):
    t.pencolor(renkler[x % len(aile) % 6])
    t.penup()
    t.forward(x * 4)
    t.pendown()
    t.write(aile[x % len(aile)], font=("Arial", x // 4 + 4, "bold"))
    t.left(360 / max(len(aile), 2) + 2)` },
    { ad: 'Savaş: kart oyunu', not: '10 el oynar, puan tutar.', modul: 6, girdi: ['', '', '', '', '', '', '', '', '', '', ''], kod: R`import random

yuzler = ["2", "3", "4", "5", "6", "7", "8", "9", "10",
          "vale", "kız", "papaz", "as"]
turler = ["maça", "kupa", "karo", "sinek"]

deste = []
for tur in turler:
    for yuz in yuzler:
        deste.append((yuz, tur))
random.shuffle(deste)

sen = 0
ben = 0
for el in range(1, 11):
    input(f"{el}. el, kart çekmek için Enter ")
    a = deste.pop()
    b = deste.pop()
    print("Sen:", a[1], a[0], "  Ben:", b[1], b[0])
    if yuzler.index(a[0]) > yuzler.index(b[0]):
        sen += 1
    elif yuzler.index(a[0]) < yuzler.index(b[0]):
        ben += 1
    print("Durum:", sen, "-", ben)

print("Sen kazandın!" if sen > ben else "Ben kazandım." if ben > sen else "Berabere.")` },
    { ad: 'Tıkla kaleydoskop', not: 'Dokunduğun yer dört köşeye yansır.', modul: 7, canli: true, kod: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
t.hideturtle()
turtle.bgcolor("black")
renkler = ["red", "yellow", "cyan", "orange", "lime", "violet"]

def spiral(x, y, boy):
    t.penup()
    t.goto(x, y)
    t.pendown()
    for m in range(boy):
        t.forward(m * 2)
        t.left(92)

def kaleydoskop(x, y):
    t.pencolor(random.choice(renkler))
    boy = random.randint(10, 35)
    spiral(x, y, boy)
    spiral(-x, y, boy)
    spiral(-x, -y, boy)
    spiral(x, -y, boy)

turtle.onscreenclick(kaleydoskop)
turtle.mainloop()` },
    { ad: 'Fraktal ağaç', not: 'Kendini çağıran bir fonksiyon. Meydan okuma sevenlere.', modul: 7, kod: R`import turtle
import random
t = turtle.Pen()
t.speed(0)
turtle.bgcolor("mintcream")

def dal(boy):
    if boy < 9:
        t.dot(9, random.choice(["hotpink", "orchid", "tomato"]))
        return
    t.pencolor("saddlebrown")
    t.width(boy / 9)
    t.forward(boy)
    t.left(24)
    dal(boy * 0.74)
    t.right(50)
    dal(boy * 0.72)
    t.left(26)
    t.penup()
    t.backward(boy)
    t.pendown()

t.penup()
t.goto(0, -250)
t.left(90)
t.pendown()
dal(120)` },
    { ad: 'Elma topla', not: 'Yön tuşlarıyla kaplumbağayı elmaya götür.', modul: 7, canli: true, kod: R`import turtle
import random
turtle.bgcolor("palegreen")

oyuncu = turtle.Turtle()
oyuncu.penup()
oyuncu.speed(0)

elma = turtle.Turtle()
elma.shape("circle")
elma.color("firebrick", "red")
elma.penup()
elma.speed(0)
elma.goto(100, 100)

tabela = turtle.Turtle()
tabela.hideturtle()
tabela.penup()
tabela.goto(-280, 260)
puan = 0

def yaz():
    tabela.clear()
    tabela.write(f"Puan: {puan}", font=("Arial", 18, "bold"))

def git(yon):
    global puan
    oyuncu.setheading(yon)
    oyuncu.forward(20)
    if oyuncu.distance(elma) < 25:
        puan += 1
        elma.goto(random.randint(-260, 260), random.randint(-260, 220))
        yaz()

def sag():
    git(0)

def yukari():
    git(90)

def sol():
    git(180)

def asagi():
    git(270)

yaz()
turtle.onkeypress(sag, "Right")
turtle.onkeypress(yukari, "Up")
turtle.onkeypress(sol, "Left")
turtle.onkeypress(asagi, "Down")
turtle.listen()
turtle.mainloop()` },
    { ad: 'Yağan noktalar', not: 'Yüz nokta, üç liste, tek döngü.', modul: 8, canli: true, kod: R`import pygame
import random

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()

renkler = []
yerler = []
boylar = []
for n in range(100):
    renkler.append((random.randint(80, 255), random.randint(80, 255), random.randint(80, 255)))
    yerler.append([random.randint(0, 600), random.randint(0, 450)])
    boylar.append(random.randint(4, 24))

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False

    ekran.fill((30, 20, 50))
    for n in range(100):
        yerler[n][1] += boylar[n] // 4 + 1
        if yerler[n][1] > 480:
            yerler[n][1] = -30
            yerler[n][0] = random.randint(0, 600)
        pygame.draw.circle(ekran, renkler[n], yerler[n], boylar[n])
    pygame.display.update()
    saat.tick(60)

pygame.quit()` },
    { ad: 'Boya defteri', not: 'Alttaki kutulardan renk seç, sürükleyerek boya.', modul: 8, canli: true, kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
ekran.fill("white")

renkler = ["crimson", "orange", "gold", "limegreen", "royalblue", "purple", "black", "white"]
renk = "crimson"
boya = False

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONUP:
            boya = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            x, y = olay.pos
            if y > 400:
                renk = renkler[min(x // 75, 7)]
            else:
                boya = True

    x, y = pygame.mouse.get_pos()
    if boya and y < 400:
        pygame.draw.circle(ekran, renk, (x, y), 10)

    for n in range(8):
        pygame.draw.rect(ekran, renkler[n], (n * 75, 400, 75, 50))
        if renkler[n] == renk:
            pygame.draw.rect(ekran, "gray", (n * 75 + 3, 403, 69, 44), 4)
        else:
            pygame.draw.rect(ekran, "gray", (n * 75, 400, 75, 50), 1)
    pygame.display.update()

pygame.quit()` },
    { ad: 'Yüz fırlat', not: 'Sürükleyip bırak: yüzler elinin hızıyla uçar, sekerken yavaşlar.', modul: 8, canli: true, kod: R`import pygame
import random

class Yuz(pygame.sprite.Sprite):
    def __init__(self, yer, hizx, hizy):
        super().__init__()
        boy = random.randint(25, 80)
        resim = pygame.image.load("gulen.png")
        self.image = pygame.transform.scale(resim, (boy, boy))
        self.rect = self.image.get_rect(center=yer)
        self.hizx = hizx
        self.hizy = hizy

    def update(self):
        self.rect.x += int(self.hizx)
        self.rect.y += int(self.hizy)
        if self.rect.left < 0 or self.rect.right > 600:
            self.hizx = -self.hizx * 0.95
            self.rect.x = max(0, min(self.rect.x, 600 - self.rect.width))
        if self.rect.top < 0 or self.rect.bottom > 450:
            self.hizy = -self.hizy * 0.95
            self.rect.y = max(0, min(self.rect.y, 450 - self.rect.height))

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yuzler = pygame.sprite.Group()
basili = False

devam = True
while devam:
    for olay in pygame.event.get():
        if olay.type == pygame.QUIT:
            devam = False
        if olay.type == pygame.MOUSEBUTTONDOWN:
            basili = True
        if olay.type == pygame.MOUSEBUTTONUP:
            basili = False

    dx, dy = pygame.mouse.get_rel()
    if basili and len(yuzler) < 150:
        yuzler.add(Yuz(pygame.mouse.get_pos(), dx, dy))

    yuzler.update()
    ekran.fill((40, 25, 60))
    yuzler.draw(ekran)
    pygame.display.update()
    saat.tick(60)

pygame.quit()` },
    { ad: 'Pong, sürüm 4', not: 'Can, hızlanma, yeniden başlatma. Boşluk tuşu yeni oyun.', modul: 9, canli: true, kod: R`import pygame

pygame.init()
ekran = pygame.display.set_mode((600, 450))
saat = pygame.time.Clock()
yazi = pygame.font.SysFont("Arial", 26)
bip = pygame.mixer.Sound("bip.wav")
dit = pygame.mixer.Sound("dit.wav")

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
        if olay.type == pygame.KEYDOWN and olay.key == pygame.K_SPACE:
            puan = 0
            can = 3
            hizx = 4
            hizy = 5
            top.topleft = (280, 60)

    raket.centerx = pygame.mouse.get_pos()[0]
    if can > 0:
        top.x += int(hizx)
        top.y += int(hizy)

    if top.left <= 0 or top.right >= 600:
        hizx = -hizx
        top.x = max(0, min(top.x, 570))
    if top.top <= 0:
        hizy = abs(hizy)
    if top.colliderect(raket) and hizy > 0:
        hizy = -hizy * 1.05
        hizx = hizx * 1.05
        puan += 1
        bip.play()
    if top.top > 450:
        can -= 1
        dit.play()
        hizx = 4
        hizy = 5
        top.topleft = (280, 60)

    ekran.fill((40, 25, 60))
    pygame.draw.ellipse(ekran, (255, 197, 61), top)
    pygame.draw.rect(ekran, (143, 227, 180), raket, border_radius=8)
    ekran.blit(yazi.render(f"Puan: {puan}   Can: {can}", True, "white"), (14, 10))
    if can == 0:
        son = yazi.render("Oyun bitti. Boşluk: yeniden", True, "white")
        ekran.blit(son, son.get_rect(center=(300, 220)))
    pygame.display.update()
    saat.tick(60)

pygame.quit()` }
  ];
})(typeof globalThis !== 'undefined' ? globalThis : window);
