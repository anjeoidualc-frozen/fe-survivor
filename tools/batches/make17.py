import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
# --- rótulos de estatísticas (tabelas montadas no carregamento) ---
R('''  const LBL = {
    dmg: "Dano",
    cd: "Recarga",
    count: "Qtde",
    range: "Alcance",
    radius: "Raio",
    pierce: "Perfura",
    r: "Raio",
    speed: "Veloc.",
  };
  const LBL2 = Object.assign({}, LBL, {
    maxr: "Alcance máx.",
    knock: "Empurrão",
    tick: "Pulso (s)",
    slow: "Lentidão",
  });
  const GLBL = {
    w: "ARMA",
    p: "DOM",
    a: "ATIVA",
    d: "DEMÔNIO",
    b: "CHEFE",
    h: "HERÓI",
  };''','''  const LBL = {
    dmg: tx("lib.stat.damage"),
    cd: tx("lib.stat.cooldown"),
    count: tx("lib.stat.count"),
    range: tx("lib.stat.range"),
    radius: tx("lib.stat.radius"),
    pierce: tx("lib.stat.pierce"),
    r: tx("lib.stat.radius"),
    speed: tx("lib.stat.speedShort"),
  };
  const LBL2 = Object.assign({}, LBL, {
    maxr: tx("lib.stat.maxRange"),
    knock: tx("lib.stat.knockback"),
    tick: tx("lib.stat.pulse"),
    slow: tx("lib.stat.slow"),
  });
  const GLBL = {
    w: tx("lib.group.w"),
    p: tx("lib.group.p"),
    a: tx("lib.group.a"),
    d: tx("lib.group.d"),
    b: tx("lib.group.b"),
    h: tx("lib.group.h"),
  };''')
for k,pt,en in [("count","Qtde","Qty"),("range","Alcance","Range"),("radius","Raio","Radius"),("pierce","Perfura","Pierce"),("speedShort","Veloc.","Spd."),("maxRange","Alcance máx.","Max range"),("knockback","Empurrão","Knockback"),("pulse","Pulso (s)","Pulse (s)"),("slow","Lentidão","Slow")]: T("lib.stat."+k,pt,en)
for k,pt,en in [("w","ARMA","WEAPON"),("p","DOM","GIFT"),("a","ATIVA","ACTIVE"),("d","DEMÔNIO","DEMON"),("b","CHEFE","BOSS"),("h","HERÓI","HERO")]: T("lib.group."+k,pt,en)
# --- etiquetas e selos dos cartões ---
R('tag: "Arma | " + (CAT[id] || ""),','tag: tx("lib.tag.weapon", { category: CAT[id] || "" }),');T("lib.tag.weapon","Arma | {category}","Weapon | {category}")
R('tag: "Dom | " + (CAT[id] || ""),','tag: tx("lib.tag.gift", { category: CAT[id] || "" }),');T("lib.tag.gift","Dom | {category}","Gift | {category}")
R('tag: "Ativa | " + (CAT[id] || ""),','tag: tx("lib.tag.active", { category: CAT[id] || "" }),');T("lib.tag.active","Ativa | {category}","Active | {category}")
R('badge: "Nv " + MAXW,','badge: tx("hero.levelShort", { level: MAXW }),')
R('badge: "Nv " + passiveMaxLevel(id),','badge: tx("hero.levelShort", { level: passiveMaxLevel(id) }),')
R('badge: "Nv " + MAXA,','badge: tx("hero.levelShort", { level: MAXA }),')
R('''          T.faction === "angelic" ? "Criatura | Falsa luz" : T.summoned ? "Demônio | Invocado" : "Demônio",
        lbl: T.faction === "angelic" ? "CRIATURA" : undefined,
        badge: "Vida " + T.hp,''','''          T.faction === "angelic" ? tx("lib.tag.creatureFalseLight") : T.summoned ? tx("lib.tag.demonSummoned") : tx("lib.tag.demon"),
        lbl: T.faction === "angelic" ? tx("lib.group.creature") : undefined,
        badge: tx("lib.badge.health", { hp: T.hp }),''')
T("lib.tag.creatureFalseLight","Criatura | Falsa luz","Creature | False light");T("lib.tag.demonSummoned","Demônio | Invocado","Demon | Summoned");T("lib.tag.demon","Demônio","Demon")
T("lib.group.creature","CRIATURA","CREATURE");T("lib.badge.health","Vida {hp}","HP {hp}")
R('tag: "Chefe | " + fmt(BOSS_T[i]),\n        badge: "Vida " + B.hp,','tag: tx("lib.tag.boss", { time: fmt(BOSS_T[i]) }),\n        badge: tx("lib.badge.health", { hp: B.hp }),')
T("lib.tag.boss","Chefe | {time}","Boss | {time}")
R('tag: "Chefe final | " + fmt(LX.trigger),\n        badge: "Vida " + LX.hp,','tag: tx("lib.tag.finalBoss", { time: fmt(LX.trigger) }),\n        badge: tx("lib.badge.health", { hp: LX.hp }),')
T("lib.tag.finalBoss","Chefe final | {time}","Final boss | {time}")
# --- heróis na Biblioteca ---
R('''          ? "Sem passiva, escudo ou cura. Desafio para experientes."''','''          ? tx("hero.noGraceLib.desc")''')
R('let unlock = "Disponível desde o início";','let unlock = tx("lib.unlock.fromStart");');T("lib.unlock.fromStart","Disponível desde o início","Available from the start")
R('if (HU[id].coins) parts.push(HU[id].coins + " moedas");','if (HU[id].coins) parts.push(tx("store.coinsCount", { count: HU[id].coins }));')
R('else if (HU[id].ads) parts.push(HU[id].ads + " anúncios");','else if (HU[id].ads) parts.push(tx("lib.unlock.ads", { count: HU[id].ads }));');T("lib.unlock.ads","{count} anúncios","{count} ads")
R('unlock = parts.length ? parts.join(" | ou ") : "Bloqueado";','unlock = parts.length ? parts.join(tx("lib.unlock.or")) : tx("hero.locked");');T("lib.unlock.or"," | ou "," | or ")
R('tag: "Herói | " + (H.role || X.role || ""),','tag: tx("lib.tag.hero", { role: H.role || X.role || "" }),');T("lib.tag.hero","Herói | {role}","Hero | {role}")
R('badge: locked ? "BLOQ" : "M" + mlv(id),','badge: locked ? tx("lib.badge.locked") : "M" + mlv(id),');T("lib.badge.locked","BLOQ","LOCK")
# --- origem do dano mostrada na tela final ---
R('hurtPlayer(2 * HPS, "Demônio Explosivo");','hurtPlayer(2 * HPS, tx("gameplay.hitBy.explosiveDemon"));');T("gameplay.hitBy.explosiveDemon","Demônio Explosivo","Explosive Demon")
R('hurtPlayer(f.dmg, f.who || "Chamas do chefe");','hurtPlayer(f.dmg, f.who || tx("gameplay.hitBy.bossFlames"));');T("gameplay.hitBy.bossFlames","Chamas do chefe","Boss flames")
finish("17-detalhes-da-biblioteca")
