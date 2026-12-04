import sys,os,re; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
import i18n_batch as B
def intro(key,en_t,en_b):
    m=re.search(r"'<div class=\"lib-tree-intro\"><b>(%s)</b><span>(.*?)</span></div>'"%re.escape(key),B._src); assert m, key
    pt_t,pt_b=m.group(1),m.group(2)
    R(m.group(0),"""'<div class="lib-tree-intro"><b>' + tx("lib.intro.%s.title") + '</b><span>' + tx("lib.intro.%s.body") + '</span></div>'"""%(NAME,NAME))
    T("lib.intro.%s.title"%NAME,pt_t,en_t);T("lib.intro.%s.body"%NAME,pt_b,en_b)
NAME="trees";intro("Planeje sua build antes da partida.","Plan your build before the run.","Each tree offers three exclusive paths. Once you choose a path, the matching Mastery may appear in later choices. This screen is only a preview: it does not change your run.")
NAME="evolutions";intro("Glossário de Evoluções de Armas.","Weapon Evolutions Glossary.","Each weapon at level 6 combines with a gift at level 3 and reveals its Supreme Evolution at the next Ark. Plan your build ahead. This screen is for reference only.")
NAME="heroes";intro("Conheça os heróis da fé.","Meet the heroes of faith.","Attributes, starting weapon, personal grace and masteries. This screen is for reference only and does not change your run.")
R('<div class="lib-tree-intro"><b>Monte sua build.</b><span>\'','<div class="lib-tree-intro"><b>\' + tx("lib.intro.build.title") + \'</b><span>\'');T("lib.intro.build.title","Monte sua build.","Build your loadout.")
R('? "Veja o que falta para cada Evolução Suprema da sua partida: ✓ marca o requisito cumprido."','? tx("lib.intro.build.live")');T("lib.intro.build.live","Veja o que falta para cada Evolução Suprema da sua partida: ✓ marca o requisito cumprido.","See what is missing for each Supreme Evolution in your run: ✓ marks a requirement you have met.")
R(': "Dom no nível 3 + arma no nível 6 = Evolução Suprema, revelada na próxima Arca.")',': tx("lib.intro.build.idle"))');T("lib.intro.build.idle","Dom no nível 3 + arma no nível 6 = Evolução Suprema, revelada na próxima Arca.","Gift at level 3 + weapon at level 6 = Supreme Evolution, revealed at the next Ark.")
R('''      "Habilidades",
      "Árvores",
      "Inimigos",
      "Chefes",
      "Heróis",
      "Evoluções",''','''      tx("lib.tab.abilities"),
      tx("lib.tab.trees"),
      tx("lib.tab.enemies"),
      tx("lib.tab.bosses"),
      tx("lib.tab.heroes"),
      tx("lib.tab.evolutions"),''')
for k,pt,en in [("abilities","Habilidades","Abilities"),("trees","Árvores","Trees"),("enemies","Inimigos","Enemies"),("bosses","Chefes","Bosses"),("heroes","Heróis","Heroes"),("evolutions","Evoluções","Evolutions")]: T("lib.tab."+k,pt,en)
for k,pt,en in [("all","Todas","All"),("w","Armas","Weapons"),("p","Dons","Gifts"),("a","Ativas","Actives")]:
    R('chip("%s", "%s")'%(k,pt),'chip("%s", tx("lib.chip.%s"))'%(k,k)); T("lib.chip."+k,pt,en)
R('''        ? "Toque em uma árvore para comparar os caminhos e as maestrias."
        : isEvo
          ? "Dom Nv 3 + arma Nv 6 = Evolução Suprema."
          : isHeroes
            ? "Toque em um herói para ver atributos, graça e maestrias."
            : "Toque em uma carta para ver os detalhes") +''','''        ? tx("lib.hint.trees")
        : isEvo
          ? tx("lib.hint.evolutions")
          : isHeroes
            ? tx("lib.hint.heroes")
            : tx("lib.hint.cards")) +''')
T("lib.hint.trees","Toque em uma árvore para comparar os caminhos e as maestrias.","Tap a tree to compare its paths and masteries.");T("lib.hint.evolutions","Dom Nv 3 + arma Nv 6 = Evolução Suprema.","Gift Lv 3 + weapon Lv 6 = Supreme Evolution.")
T("lib.hint.heroes","Toque em um herói para ver atributos, graça e maestrias.","Tap a hero to see attributes, grace and masteries.");T("lib.hint.cards","Toque em uma carta para ver os detalhes","Tap a card to see the details")
R('c.setAttribute("aria-label", "Ver árvore de " + e.name);','c.setAttribute("aria-label", tx("lib.viewTree", { name: e.name }));');T("lib.viewTree","Ver árvore de {name}","View {name} tree")
R('c.setAttribute("aria-label", "Ver herói " + e.name);','c.setAttribute("aria-label", tx("lib.viewHero", { name: e.name }));');T("lib.viewHero","Ver herói {name}","View hero {name}")
R('"Recomendado: completa a Evolução Suprema de " + WEAPONS[id].name,','tx("lib.recommended", { name: WEAPONS[id].name }),');T("lib.recommended","Recomendado: completa a Evolução Suprema de {name}","Recommended: completes the Supreme Evolution of {name}")
R('<u class="evo-tag">EVOLUÍDA</u>','<u class="evo-tag">\' + tx("lib.tag.evolved") + \'</u>');T("lib.tag.evolved","EVOLUÍDA","EVOLVED")
R('<u class="evo-tag">PRONTA | próxima Arca</u>','<u class="evo-tag">\' + tx("lib.tag.ready") + \'</u>');T("lib.tag.ready","PRONTA | próxima Arca","READY | next Ark")
R('piece(E.dom, "p", "Nv " + domLv + "+", dl, domLv)','piece(E.dom, "p", tx("hero.levelShort", { level: domLv }) + "+", dl, domLv)')
R('piece(id, "w", "Nv " + MAXW, wl, MAXW)','piece(id, "w", tx("hero.levelShort", { level: MAXW }), wl, MAXW)')
# ---- rótulos dos detalhes ----
R('st.push(["Nível máximo", MAXW]);','st.push([tx("lib.stat.maxLevel"), MAXW]);')
R('evo.push(["Nv " + (j + 2), u.d])','evo.push([tx("hero.levelShort", { level: j + 2 }), u.d])')
R('''["Nível máximo", passiveMaxLevel(e.id)],
        ["Espaços de dom", SLOT_P + " por partida"],
        ["Categoria", CAT[e.id]],''','''[tx("lib.stat.maxLevel"), passiveMaxLevel(e.id)],
        [tx("lib.stat.giftSlots"), tx("lib.perRun", { count: SLOT_P })],
        [tx("lib.stat.category"), CAT[e.id]],''')
R('evo.push(["Cada nível", "Acumula: " + PASSIVES[e.id].desc]);','evo.push([tx("lib.stat.eachLevel"), tx("lib.stacks", { desc: PASSIVES[e.id].desc })]);')
R('''["Recarga", A.cd + " s"],
        ["Nível máximo", MAXA],
        ["Categoria", CAT[e.id]],''','''[tx("lib.stat.cooldown"), A.cd + " s"],
        [tx("lib.stat.maxLevel"), MAXA],
        [tx("lib.stat.category"), CAT[e.id]],''')
R('evo.push(["Cada nível", A.up]);','evo.push([tx("lib.stat.eachLevel"), A.up]);')
R('''["Vida", T.hp],
        ["Dano", T.dmg],
        ["Velocidade", T.spd],
        ["Tamanho", T.r],''','''[tx("lib.stat.health"), T.hp],
        [tx("lib.stat.damage"), T.dmg],
        [tx("lib.stat.speed"), T.spd],
        [tx("lib.stat.size"), T.r],''')
R('"Surge",','tx("lib.stat.appears"),')
R('? "Invocado por Lúcifer"','? tx("lib.summonedByLucifer")')
R('? "a cada 70 s desde 1:40"','? tx("lib.every70")')
R(': "aos " + fmt(T.from),',': tx("lib.atTime", { time: fmt(T.from) }),')
R('["Movimento", MV_TXT[T.mv]],','[tx("lib.stat.movement"), MV_TXT[T.mv]],')
R('["Habilidade", AB_TXT[T.ab] || "—"],','[tx("lib.stat.ability"), AB_TXT[T.ab] || "—"],')
R('"Alcance do frasco",','tx("lib.stat.flaskRange"),')
R('["Dano de impacto", T.rangedAttack.damage],','[tx("lib.stat.impactDamage"), T.rangedAttack.damage],')
R('["Intervalo do frasco", T.rangedAttack.interval.join("–") + " s"],','[tx("lib.stat.flaskInterval"), T.rangedAttack.interval.join("–") + " s"],')
R('["Veneno", "5 de dano a cada 0,9 s por 3 s"],','[tx("lib.stat.poison"), tx("lib.poisonDesc")],')
R('evo.push(["Vida", "Cresce com o tempo de partida (×(1 + tempo/200))."]);','evo.push([tx("lib.stat.health"), tx("lib.lifeGrowth")]);')
R('''["Salvação", H.hp],
        ["Velocidade", H.spd],
        ["Dano", Math.round((H.dmg || 1) * 100) + "%"],
        ["Fé ganha", Math.round((H.xp || 1) * 100) + "%"],
        ["Coleta", Math.round((H.pickup || 1) * 100) + "%"],
        ["Alcance", HRNG[e.id] || 90],''','''[tx("hero.attr.salvation"), H.hp],
        [tx("lib.stat.speed"), H.spd],
        [tx("lib.stat.damage"), Math.round((H.dmg || 1) * 100) + "%"],
        [tx("lib.stat.faithGained"), Math.round((H.xp || 1) * 100) + "%"],
        [tx("lib.stat.pickup"), Math.round((H.pickup || 1) * 100) + "%"],
        [tx("hero.attr.reach"), HRNG[e.id] || 90],''')
R('''        "Arma inicial",
        e.startName + (H.startLvl ? " | já no nível " + H.startLvl : ""),''','''        tx("lib.stat.startWeapon"),
        e.startName + (H.startLvl ? " | " + tx("lib.alreadyAtLevel", { level: H.startLvl }) : ""),''')
R('evo.push(["Bônus", H.bonus || "—"]);','evo.push([tx("lib.stat.bonus"), H.bonus || "—"]);')
R('evo.push(["Graça", e.graceN + (e.graceD ? " — " + e.graceD : "")]);','evo.push([tx("lib.stat.grace"), e.graceN + (e.graceD ? " — " + e.graceD : "")]);')
R('"Maestria M" + (i + 2),','tx("lib.stat.masteryN", { n: i + 2 }),')
R('evo.push(["Maestria", "Sem maestria (herói de desafio)"]);','evo.push([tx("lib.stat.mastery"), tx("lib.noMasteryChallenge")]);')
R('evo.push(["Como desbloquear", e.unlock]);','evo.push([tx("lib.stat.howToUnlock"), e.unlock]);')
R('["Chega aos", fmt(LX.trigger) + " (Vigília Eterna)"],','[tx("lib.stat.arrivesAt"), tx("lib.arrivesVigil", { time: fmt(LX.trigger) })],')
R('["Vida", LX.hp + " (+até 35% pela sua build); uma barra para as 2 formas"],','[tx("lib.stat.health"), tx("lib.lucifer.health", { hp: LX.hp })],')
R('["Dano", LX.dmg],','[tx("lib.stat.damage"), LX.dmg],');R('["Velocidade", LX.spd],','[tx("lib.stat.speed"), LX.spd],')
R('["Arena", ARENA(LX_ARENA) * 2 + " px"],','[tx("lib.stat.arena"), ARENA(LX_ARENA) * 2 + " px"],')
R('evo.push([(i + 1) + "ª forma: " + F.name, F.sub + (i ? " (a partir de 50% da vida)" : "")]);','evo.push([tx("lib.formN", { n: i + 1, name: F.name }), F.sub + (i ? " " + tx("lib.fromHalfLife") : "")]);')
R('"Criatura invocada",','tx("lib.stat.summonedCreature"),')
R('evo.push(["Recompensa", "Desbloqueia o herói Lúcifer e a conquista A Queda do Adversário"]);','evo.push([tx("lib.stat.reward"), tx("lib.lucifer.reward")]);')
R('["Chega aos", fmt(BOSS_T[e.id])],','[tx("lib.stat.arrivesAt"), fmt(BOSS_T[e.id])],')
R('["Vida", B.hp + " (+até 35% pela sua build)"],','[tx("lib.stat.health"), tx("lib.boss.health", { hp: B.hp })],')
R('["Dano", B.dmg],','[tx("lib.stat.damage"), B.dmg],');R('["Velocidade", B.spd],','[tx("lib.stat.speed"), B.spd],')
R('["Arena", ARENA(e.id) * 2 + " px"],','[tx("lib.stat.arena"), ARENA(e.id) * 2 + " px"],')
R('evo.push(["Recompensa", "Arca da Aliança (cartas mais raras)"]);','evo.push([tx("lib.stat.reward"), tx("lib.boss.reward")]);')
for k,pt,en in [("maxLevel","Nível máximo","Max level"),("giftSlots","Espaços de dom","Gift slots"),("category","Categoria","Category"),("eachLevel","Cada nível","Each level"),("cooldown","Recarga","Cooldown"),
 ("health","Vida","Health"),("damage","Dano","Damage"),("speed","Velocidade","Speed"),("size","Tamanho","Size"),("appears","Surge","Appears"),("movement","Movimento","Movement"),("ability","Habilidade","Ability"),
 ("flaskRange","Alcance do frasco","Flask range"),("impactDamage","Dano de impacto","Impact damage"),("flaskInterval","Intervalo do frasco","Flask interval"),("poison","Veneno","Poison"),
 ("faithGained","Fé ganha","Faith gained"),("pickup","Coleta","Pickup"),("startWeapon","Arma inicial","Starting weapon"),("bonus","Bônus","Bonus"),("grace","Graça","Grace"),("masteryN","Maestria M{n}","Mastery M{n}"),
 ("mastery","Maestria","Mastery"),("howToUnlock","Como desbloquear","How to unlock"),("arrivesAt","Chega aos","Arrives at"),("arena","Arena","Arena"),("summonedCreature","Criatura invocada","Summoned creature"),("reward","Recompensa","Reward")]:
    T("lib.stat."+k,pt,en)
T("lib.perRun","{count} por partida","{count} per run");T("lib.stacks","Acumula: {desc}","Stacks: {desc}")
T("lib.summonedByLucifer","Invocado por Lúcifer","Summoned by Lucifer");T("lib.every70","a cada 70 s desde 1:40","every 70 s from 1:40");T("lib.atTime","aos {time}","at {time}")
T("lib.poisonDesc","5 de dano a cada 0,9 s por 3 s","5 damage every 0.9 s for 3 s");T("lib.lifeGrowth","Cresce com o tempo de partida (×(1 + tempo/200)).","Grows with run time (×(1 + time/200)).")
T("lib.alreadyAtLevel","já no nível {level}","already at level {level}");T("lib.noMasteryChallenge","Sem maestria (herói de desafio)","No mastery (challenge hero)")
T("lib.arrivesVigil","{time} (Vigília Eterna)","{time} (Eternal Vigil)");T("lib.lucifer.health","{hp} (+até 35% pela sua build); uma barra para as 2 formas","{hp} (+up to 35% from your build); one bar for both forms")
T("lib.formN","{n}ª forma: {name}","Form {n}: {name}");T("lib.fromHalfLife","(a partir de 50% da vida)","(from 50% health)")
T("lib.lucifer.reward","Desbloqueia o herói Lúcifer e a conquista A Queda do Adversário","Unlocks the hero Lucifer and the achievement The Adversary's Fall")
T("lib.boss.health","{hp} (+até 35% pela sua build)","{hp} (+up to 35% from your build)");T("lib.boss.reward","Arca da Aliança (cartas mais raras)","Ark of the Covenant (rarer cards)")
finish("16-biblioteca")
