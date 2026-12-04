import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
import i18n_batch as B
# --- formatação numérica/data regional (antes fixa em pt-BR) ---
n=B._src.count('.toLocaleString("pt-BR")'); assert n==15
B._src=B._src.replace('.toLocaleString("pt-BR")','.toLocaleString(window.FEI18N.intlLocale())')
R('new Date(t).toLocaleString("pt-BR", {','new Date(t).toLocaleString(window.FEI18N.intlLocale(), {')
# --- HUD ---
R('setT(H$.lvl, "lvl", "NÍVEL " + g.lvl);','setT(H$.lvl, "lvl", tx("hud.level", { level: g.lvl }));')
T("hud.level","NÍVEL {level}","LEVEL {level}")
R('"SALVAÇÃO " + Math.max(0, Math.ceil(g.p.hp)) + "/" + mh,','tx("hud.salvation", { hp: Math.max(0, Math.ceil(g.p.hp)), max: mh }),')
T("hud.salvation","SALVAÇÃO {hp}/{max}","SALVATION {hp}/{max}")
R('if (g.boss) o = "Derrote " + (g.boss.xmName || BOSSES[g.boss.idx].name) + "!";','if (g.boss) o = tx("hud.objective.defeat", { name: g.boss.xmName || BOSSES[g.boss.idx].name });')
T("hud.objective.defeat","Derrote {name}!","Defeat {name}!")
R('''      o =
        "Sobreviva | " +
        (g.bossIdx === 0 ? "primeiro chefe" : "próximo chefe") +
        " em " +
        Math.max(0, Math.ceil(bossTime(g.bossIdx) - g.t)) +
        "s";''','''      o = tx(g.bossIdx === 0 ? "hud.objective.surviveFirstBoss" : "hud.objective.surviveNextBoss", {
        seconds: Math.max(0, Math.ceil(bossTime(g.bossIdx) - g.t)),
      });''')
T("hud.objective.surviveFirstBoss","Sobreviva | primeiro chefe em {seconds}s","Survive | first boss in {seconds}s")
T("hud.objective.surviveNextBoss","Sobreviva | próximo chefe em {seconds}s","Survive | next boss in {seconds}s")
R('''      o =
        "Resista até o amanhecer | faltam " +
        Math.max(0, Math.ceil(WIN_T - g.t)) +
        "s";''','''      o = tx("hud.objective.dawn", { seconds: Math.max(0, Math.ceil(WIN_T - g.t)) });''')
T("hud.objective.dawn","Resista até o amanhecer | faltam {seconds}s","Hold out until dawn | {seconds}s left")
# --- espaços de armas e dons (dica) ---
R('''      def.name +
      " | Nv " +
      lvl +''','''      tx("hud.slot.title", { name: def.name, level: lvl }) +''')
T("hud.slot.title","{name} | Nv {level}","{name} | Lv {level}")
R('''        path.name +
        (mastered ? " | MAESTRIA: " + path.node.name : " | caminho evolutivo")''','''        (mastered
          ? tx("hud.slot.pathMastered", { path: path.name, mastery: path.node.name })
          : tx("hud.slot.pathEvolving", { path: path.name }))''')
T("hud.slot.pathMastered","{path} | MAESTRIA: {mastery}","{path} | MASTERY: {mastery}")
T("hud.slot.pathEvolving","{path} | caminho evolutivo","{path} | evolution path")
R('''        ? "&#10;✦ Evolução Suprema: " + NX_EVO[id].n
        : rdy
          ? "&#10;✦ Evolução Suprema pronta: aparece na próxima Arca"''','''        ? "&#10;" + tx("hud.slot.supreme", { name: NX_EVO[id].n })
        : rdy
          ? "&#10;" + tx("hud.slot.supremeReady")''')
T("hud.slot.supreme","✦ Evolução Suprema: {name}","✦ Supreme Evolution: {name}")
T("hud.slot.supremeReady","✦ Evolução Suprema pronta: aparece na próxima Arca","✦ Supreme Evolution ready: appears at the next Ark")
R('''<div class="slot empty" data-tip="Espaço de arma livre"></div>\'''','''<div class="slot empty" data-tip="' + tx("hud.slot.emptyWeapon") + '"></div>\'''')
R('''<div class="slot empty" data-tip="Espaço de dom livre"></div>\'''','''<div class="slot empty" data-tip="' + tx("hud.slot.emptyGift") + '"></div>\'''')
T("hud.slot.emptyWeapon","Espaço de arma livre","Free weapon slot");T("hud.slot.emptyGift","Espaço de dom livre","Free gift slot")
R('return grp("ARMAS", w) + grp("DONS", p);','return grp(tx("endScreen.weapons"), w) + grp(tx("endScreen.gifts"), p);')
T("endScreen.weapons","ARMAS","WEAPONS");T("endScreen.gifts","DONS","GIFTS")
# --- tela final ---
R('''    $("#endT").textContent = ret
      ? "Jornada interrompida"
      : won
        ? "Vitória na fé!"
        : G.inf
          ? "Vigília encerrada"
          : "A fé fraquejou";''','''    $("#endT").textContent = ret
      ? tx("endScreen.title.interrupted")
      : won
        ? tx("endScreen.title.victory")
        : G.inf
          ? tx("endScreen.title.vigilEnded")
          : tx("endScreen.title.defeat");''')
T("endScreen.title.interrupted","Jornada interrompida","Journey interrupted");T("endScreen.title.victory","Vitória na fé!","Victory in faith!")
T("endScreen.title.vigilEnded","Vigília encerrada","Vigil ended");T("endScreen.title.defeat","A fé fraquejou","Faith has faltered")
R('''        "Tempo",
        newBest && !won ? '<span class="newrec">NOVO RECORDE</span>' : "",''','''        tx("endScreen.stat.time"),
        newBest && !won ? '<span class="newrec">' + tx("endScreen.newRecord") + "</span>" : "",''')
T("endScreen.stat.time","Tempo","Time");T("endScreen.newRecord","NOVO RECORDE","NEW RECORD")
R('endTile("i-kills", G.kills, "Derrotados")','endTile("i-kills", G.kills, tx("endScreen.stat.defeated"))'); T("endScreen.stat.defeated","Derrotados","Defeated")
R('endTile("i-star", G.lvl, "Nível de fé")','endTile("i-star", G.lvl, tx("endScreen.stat.faithLevel"))'); T("endScreen.stat.faithLevel","Nível de fé","Faith level")
R('endTile("i-coin", runCoins(), "Moedas", "", "sumCoins")','endTile("i-coin", runCoins(), tx("endScreen.stat.coins"), "", "sumCoins")'); T("endScreen.stat.coins","Moedas","Coins")
R('$("#againBtn").textContent = won ? "Reiniciar" : "Reiniciar";','$("#againBtn").textContent = tx("endScreen.restart");'); T("endScreen.restart","Reiniciar","Restart")
# --- resumo do menu ---
R('''      "Moedas guardadas: " +
      save.coins +
      " | Melhor tempo: " +
      (save.best ? fmt(save.best) : "—") +
      " | Partidas: " +
      save.runs;''','''      tx("menu.meta", { coins: save.coins, best: save.best ? fmt(save.best) : "—", runs: save.runs });''')
T("menu.meta","Moedas guardadas: {coins} | Melhor tempo: {best} | Partidas: {runs}","Saved coins: {coins} | Best time: {best} | Runs: {runs}")
finish("06-hud-e-tela-final")
