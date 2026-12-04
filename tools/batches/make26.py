import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
IDX=os.path.join(ROOT,"index.html")
h=open(IDX,encoding="utf-8").read()
def H(old,new,count=1):
    global h
    c=h.count(old); assert c==count,(c,old[:70]); h=h.replace(old,new)
H('<span id="xplbl">FÉ</span>','<span id="xplbl" data-i18n="hud.faith">FÉ</span>')
H('<div id="obj" class="chip">Sobreviva</div>','<div id="obj" class="chip" data-i18n="hud.objective.survive">Sobreviva</div>')
H('<button id="pauseBtn" class="icon-only" aria-label="Pausar">','<button id="pauseBtn" class="icon-only" aria-label="Pausar" data-i18n-attr="aria-label:hud.pause">')
H('<h2>AMANHECEU</h2>','<h2 data-i18n="dawn.title">AMANHECEU</h2>')
H('<span>O choro pode durar uma noite,</span>','<span data-i18n="dawn.line1">O choro pode durar uma noite,</span>')
H('<span>mas a alegria vem pela manhã. Salmos 30:5</span>','<span data-i18n="dawn.line2">mas a alegria vem pela manhã. Salmos 30:5</span>')
H('aria-label="Perfil"\n          >','aria-label="Perfil"\n            data-i18n-attr="aria-label:screen.profile"\n          >')
H('aria-label="Moedas"\n          >','aria-label="Moedas"\n            data-i18n-attr="aria-label:hud.coinsLabel"\n          >')
H('<span class="icon-stack-label">Notícias</span>','<span class="icon-stack-label" data-i18n="menu.news">Notícias</span>')
H('<p class="sub">Escolha seu herói da fé</p>','<p class="sub" data-i18n="menu.chooseHero">Escolha seu herói da fé</p>')
H('<button id="playBtn" class="btn">Jogar</button>','<button id="playBtn" class="btn" data-i18n="modes.play">Jogar</button>')
H('<h2>Em oração</h2>','<h2 data-i18n="pause.title">Em oração</h2>')
H('<p class="sub">Jogo pausado</p>','<p class="sub" data-i18n="pause.sub">Jogo pausado</p>')
H('<button id="resumeBtn" class="btn">Continuar</button>','<button id="resumeBtn" class="btn" data-i18n="common.continue">Continuar</button>')
H('<button id="muteBtn" class="mb">Som: ligado</button>','<button id="muteBtn" class="mb" data-i18n="pause.soundOn">Som: ligado</button>')
H('<button id="menuBtn" class="mb">Menu</button>','<button id="menuBtn" class="mb" data-i18n="pause.menu">Menu</button>')
H('<button id="againBtn" class="btn">Tentar de novo</button>','<button id="againBtn" class="btn" data-i18n="endScreen.tryAgain">Tentar de novo</button>')
H('<button id="endMenuBtn" class="btn alt">Menu</button>','<button id="endMenuBtn" class="btn alt" data-i18n="endScreen.menu">Menu</button>')
H('id="newsBack"\n            class="mb back-btn"\n            aria-label="Voltar"\n          >','id="newsBack"\n            class="mb back-btn"\n            aria-label="Voltar"\n            data-i18n-attr="aria-label:common.back"\n          >')
open(IDX,"w",encoding="utf-8").write(h)
for k,pt,en in [("hud.faith","FÉ","FAITH"),("hud.objective.survive","Sobreviva","Survive"),("hud.pause","Pausar","Pause"),("dawn.title","AMANHECEU","DAWN HAS COME"),
 ("dawn.line1","O choro pode durar uma noite,","Weeping may endure for a night,"),("dawn.line2","mas a alegria vem pela manhã. Salmos 30:5","but joy cometh in the morning. Psalm 30:5"),
 ("hud.coinsLabel","Moedas","Coins"),("menu.news","Notícias","News"),("menu.chooseHero","Escolha seu herói da fé","Choose your hero of faith"),
 ("pause.title","Em oração","In prayer"),("pause.sub","Jogo pausado","Game paused"),("pause.menu","Menu","Menu"),("pause.soundOn","Som: ligado","Sound: on"),("pause.soundOff","Som: desligado","Sound: off"),
 ("endScreen.tryAgain","Tentar de novo","Try again"),("endScreen.menu","Menu","Menu")]: T(k,pt,en)
# game.js
R('''id="mSet">Configurações</button></div>\'''','''id="mSet">' + tx("screen.settings") + '</button></div>\'''')
R('$("#muteBtn").textContent = "Som: " + (SFX.on ? "ligado" : "desligado");','$("#muteBtn").textContent = tx(SFX.on ? "pause.soundOn" : "pause.soundOff");')
finish("26-index-html-estatico")
