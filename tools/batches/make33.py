import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''html || '<p class="news-lead">Nenhuma nota nesta versão.</p>';''','''html || '<p class="news-lead">' + i18t("ui.news.empty") + "</p>";''');T("ui.news.empty","Nenhuma nota nesta versão.","No notes for this version.")
R('$("#mHero").textContent = "Herói: " + HEROES[selHero].name;','$("#mHero").textContent = i18t("daily.hero", { name: HEROES[selHero].name });')
R('''? "<div><b>+" + bonus + "</b>Bônus | sequência " + D.streak + "</div>"''','''? "<div><b>+" + bonus + "</b>" + i18t("daily.bonusLine", { streak: D.streak }) + "</div>"''');T("daily.bonusLine","Bônus | sequência {streak}","Bonus | streak {streak}")
R('classic: { id: "classic", name: "Clássica", tag: "Visual original" },\n    heroes: {},','classic: { id: "classic", name: i18t("content.skins.classic.name"), tag: i18t("content.skins.classic.tag") },\n    heroes: {},')
R('SKD.classic = { id: "classic", name: "Clássica", tag: "Visual original" };','SKD.classic = { id: "classic", name: i18t("content.skins.classic.name"), tag: i18t("content.skins.classic.tag") };')
R('''      "Skin desbloqueada",
      d.name +
      " já está equipada em " +
      HX[h].name +
      ". O ícone de perfil da skin também foi liberado.",''','''      i18t("store.skinUnlocked.title"),
      i18t("store.skinUnlocked.sub", { skin: d.name, hero: HX[h].name }),''')
T("store.skinUnlocked.title","Skin desbloqueada","Skin unlocked");T("store.skinUnlocked.sub","{skin} já está equipada em {hero}. O ícone de perfil da skin também foi liberado.","{skin} is now equipped on {hero}. The skin's profile icon was also unlocked.")
R('nm.textContent = "HISTÓRIA DE " + String(X.name).toUpperCase();','nm.textContent = i18t("skins.storyOf", { name: String(X.name).toUpperCase() });')
R('p.textContent = st ? st.text : "A história deste herói chega em breve.";','p.textContent = st ? st.text : i18t("skins.storySoon");')
R('r.innerHTML = "<span>Referência</span><b></b>";','r.innerHTML = "<span>" + i18t("skins.reference") + "</span><b></b>";')
R('t.textContent = (lib ? "Aparências de " : "Aparência de ") + X.name;','t.textContent = i18t(lib ? "skins.titleLib" : "skins.title", { name: X.name });')
T("skins.storyOf","HISTÓRIA DE {name}","{name}'S STORY");T("skins.storySoon","A história deste herói chega em breve.","This hero's story is coming soon.");T("skins.reference","Referência","Reference")
T("skins.titleLib","Aparências de {name}","{name}'s Appearances");T("skins.title","Aparência de {name}","{name}'s Appearance")
R('''    wall: "Largura",
    dist: "Distância",
    reach: "Alcance",
    pull: "Puxão",
    hold: "Prisão (s)",
    dur: "Duração (s)",
    beams: "Orbes de luz",
    waves: "Anéis",
    bread: "Pão (Salvação)",''','''    wall: i18t("lib.stat.wall"),
    dist: i18t("lib.stat.distance"),
    reach: i18t("lib.stat.reach"),
    pull: i18t("lib.stat.pull"),
    hold: i18t("lib.stat.hold"),
    dur: i18t("lib.stat.durationSec"),
    beams: i18t("lib.stat.lightOrbs"),
    waves: i18t("lib.stat.rings"),
    bread: i18t("lib.stat.breadSalvation"),''')
for k,pt,en in [("wall","Largura","Width"),("distance","Distância","Distance"),("reach","Alcance","Reach"),("pull","Puxão","Pull"),("hold","Prisão (s)","Hold (s)"),("durationSec","Duração (s)","Duration (s)"),("lightOrbs","Orbes de luz","Light orbs"),("rings","Anéis","Rings"),("breadSalvation","Pão (Salvação)","Bread (Salvation)")]: T("lib.stat."+k,pt,en)
R('✦ EVOLUÇÃO SUPREMA ✦</span></div><div class="ca"><img class="ci" alt="" src="\'','\'+ i18t("levelUp.stamp.supreme") + \'</span></div><div class="ca"><img class="ci" alt="" src="\'')
T("levelUp.stamp.supreme","✦ EVOLUÇÃO SUPREMA ✦","✦ SUPREME EVOLUTION ✦")
R('if (free) rrb.innerHTML = "Novas Bênçãos (" + g.hm.rr + " grátis)";','if (free) rrb.innerHTML = i18t("choiceTools.freeRerolls", { n: g.hm.rr });');T("choiceTools.freeRerolls","Novas Bênçãos ({n} grátis)","New Blessings ({n} free)")
R('''            "Evolução Suprema pronta: " +
            NX_EVO[id].n +
            "! Ela aparece na próxima Arca",''','''            i18t("gameplay.toast.supremeReady", { name: NX_EVO[id].n }),''');T("gameplay.toast.supremeReady","Evolução Suprema pronta: {name}! Ela aparece na próxima Arca","Supreme Evolution ready: {name}! It appears at the next Ark")
R('''"</b><small>✦ Evolução Suprema</small></span></div>";''','''"</b><small>" + i18t("hud.supremeTag") + "</small></span></div>";''');T("hud.supremeTag","✦ Evolução Suprema","✦ Supreme Evolution")
R('lab = "Zelo ×" + h.stk;','lab = i18t("hero.hud.zeal", { n: h.stk });');R('lab = "FÚRIA!";','lab = i18t("hero.hud.furyActive");');R('lab = "Fúria";','lab = i18t("hero.hud.fury");')
R('lab = "Fogo do Céu";','lab = i18t("hero.hud.fireFromHeaven");');R('lab = "Águas";','lab = i18t("hero.hud.waters");');R('lab = "Trocas grátis " + h.rr;','lab = i18t("hero.hud.freeSwaps", { n: h.rr });')
R('lab = caido ? "Anjo Caído" : "Anjo de Luz";','lab = i18t(caido ? "hero.hud.fallenAngel" : "hero.hud.angelOfLight");')
for k,pt,en in [("zeal","Zelo ×{n}","Zeal ×{n}"),("furyActive","FÚRIA!","FURY!"),("fury","Fúria","Fury"),("fireFromHeaven","Fogo do Céu","Fire from Heaven"),("waters","Águas","Waters"),("freeSwaps","Trocas grátis {n}","Free swaps {n}"),("fallenAngel","Anjo Caído","Fallen Angel"),("angelOfLight","Anjo de Luz","Angel of Light")]: T("hero.hud."+k,pt,en)
R('s: "Fé ×" + P.chain,','s: i18t("hud.faithMult", { n: P.chain }),');T("hud.faithMult","Fé ×{n}","Faith ×{n}")
finish("33-skins-poderes-e-restos")
