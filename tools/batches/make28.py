import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
import i18n_batch as B
R('''  WORLDS[0].d =
    "O campo de batalha onde tudo começa. Chuva, trovoadas e as ruínas de um acampamento.";
  WORLDS[1].d =
    "Sol baixo, sombras longas e tempestades de areia que empurram tudo. Escorpiões de Sur atacam em investidas. Inimigos 12% mais rápidos e 10% mais frequentes. +25% de moedas.";
  WORLDS[2].d =
    "Escuridão: você só enxerga perto da sua luz, e as Sombras Rastejantes só sofrem dano pleno quando iluminadas. Menorá, Jarros e Fogo iluminam mais. Inimigos com 30% mais vida e 20% mais frequentes. +60% de moedas.";''','''  WORLDS[0].d = i18t("worlds.long.0");
  WORLDS[1].d = i18t("worlds.long.1");
  WORLDS[2].d = i18t("worlds.long.2");''')
T("worlds.long.0","O campo de batalha onde tudo começa. Chuva, trovoadas e as ruínas de um acampamento.","The battlefield where it all begins. Rain, thunderstorms and the ruins of a camp.")
T("worlds.long.1","Sol baixo, sombras longas e tempestades de areia que empurram tudo. Escorpiões de Sur atacam em investidas. Inimigos 12% mais rápidos e 10% mais frequentes. +25% de moedas.","Low sun, long shadows and sandstorms that push everything around. Scorpions of Shur attack in charges. Enemies 12% faster and 10% more frequent. +25% coins.")
T("worlds.long.2","Escuridão: você só enxerga perto da sua luz, e as Sombras Rastejantes só sofrem dano pleno quando iluminadas. Menorá, Jarros e Fogo iluminam mais. Inimigos com 30% mais vida e 20% mais frequentes. +60% de moedas.","Darkness: you only see near your light, and Creeping Shades only take full damage when lit. Menorah, Jars and Fire light up more. Enemies with 30% more health and 20% more frequent. +60% coins.")
R('''      D.evo.push([
        "Evolução Suprema",
        E.n +
        " — " +
        E.d +
        " Requer: " +
        PASSIVES[E.dom].name +
        " Nv " +
        NXV.domLv +
        "+ | " +
        WEAPONS[e.id].name +
        " Nv " +
        MAXW +
        ". A Arca revela a evolução.",
      ]);''','''      D.evo.push([
        i18t("lib.supreme.label"),
        i18t("lib.supreme.body", { name: E.n, desc: E.d, gift: PASSIVES[E.dom].name, giftLv: NXV.domLv, weapon: WEAPONS[e.id].name, weaponLv: MAXW }),
      ]);''')
T("lib.supreme.label","Evolução Suprema","Supreme Evolution")
T("lib.supreme.body","{name} — {desc} Requer: {gift} Nv {giftLv}+ | {weapon} Nv {weaponLv}. A Arca revela a evolução.","{name} — {desc} Requires: {gift} Lv {giftLv}+ | {weapon} Lv {weaponLv}. The Ark reveals the evolution.")
R('''<div class="hero-section-title">PODER HEROICO</div><b class="hero-gold">\'''','''<div class="hero-section-title">' + i18t("hero.section.heroicPower") + '</div><b class="hero-gold">\'''')
R('"PODER HEROICO | " +','i18t("hero.section.heroicPower") + " | " +')
T("hero.section.heroicPower","PODER HEROICO","HEROIC POWER")
R('tx.innerHTML = "<small>APARÊNCIA</small><b></b><span></span>";','tx.innerHTML = "<small>" + i18t("skins.appearanceLabel") + "</small><b></b><span></span>";');T("skins.appearanceLabel","APARÊNCIA","APPEARANCE")
R('''id="mXmas" type="button" hidden><span class="xm-ico"></span>Evento de Natal</button>\'''','''id="mXmas" type="button" hidden><span class="xm-ico"></span>' + i18t("screen.xmas") + '</button>\'''')
# index.html: textos padrão dos painéis (substituídos ao exibir, mas ficam corretos em qualquer idioma)
IDX=os.path.join(ROOT,"index.html"); h=open(IDX,encoding="utf-8").read()
for old,new in [('<h2 id="lvTitle">Nível 2</h2>','<h2 id="lvTitle" data-i18n="levelUp.title.levelUp" data-i18n-params=\'{"level":2}\'>Nível 2</h2>'),
 ('<p class="sub" id="lvSub">Escolha uma habilidade</p>','<p class="sub" id="lvSub" data-i18n="levelUp.sub.choose">Escolha uma habilidade</p>'),
 ('<h2 id="endT">A fé fraquejou</h2>','<h2 id="endT" data-i18n="endScreen.title.defeat">A fé fraquejou</h2>'),
 ('<h2 id="cfT">Perder as moedas?</h2>','<h2 id="cfT" data-i18n="quit.loseCoins">Perder as moedas?</h2>')]:
    assert h.count(old)==1,old; h=h.replace(old,new)
open(IDX,"w",encoding="utf-8").write(h)
T("levelUp.sub.choose","Escolha uma habilidade","Choose an ability");T("quit.loseCoins","Perder as moedas?","Lose your coins?")
finish("28-vazamentos-mundos-evolucao")
