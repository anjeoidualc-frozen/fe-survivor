import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
# ---- títulos e molduras ----
titles=[("Peregrino","Pilgrim"),("Discípulo","Disciple"),("Servo Fiel","Faithful Servant"),("Vigia","Watchman"),("Guerreiro da Fé","Warrior of Faith"),("Intercessor","Intercessor"),("Campeão da Fé","Champion of Faith"),("Guardião do Reino","Guardian of the Kingdom"),("Herdeiro da Glória","Heir of Glory"),("Lenda do Reino","Legend of the Kingdom")]
import re
import i18n_batch as B
for i,(pt,en) in enumerate(titles):
    R('["%s", '%pt,'[tx("profile.title.%d"), '%i); T("profile.title.%d"%i,pt,en)
frames=[("Oliveira","Olive"),("Bronze","Bronze"),("Prata","Silver"),("Aço da Vigília","Vigil Steel"),("Ouro Santo","Holy Gold"),("Esmeralda","Emerald"),("Safira","Sapphire"),("Ametista","Amethyst"),("Rubi da Glória","Ruby of Glory"),("Luz Eterna","Eternal Light")]
for i,(pt,en) in enumerate(frames):
    R('    "%s",\n'%pt if i not in (1,) else '    "Bronze",\n','    tx("profile.frame.%d"),\n'%i); T("profile.frame.%d"%i,pt,en)
# ---- cabeçalho ----
R('avb.setAttribute("aria-label", "Trocar ícone");','avb.setAttribute("aria-label", tx("profile.changeIcon"));');T("profile.changeIcon","Trocar ícone","Change icon")
R('"<em>TROCAR</em>"','"<em>" + tx("profile.change") + "</em>"');T("profile.change","TROCAR","CHANGE")
R('eb.textContent = "Editar nome";','eb.textContent = tx("profile.editName");');T("profile.editName","Editar nome","Edit name")
R('saveLabel: "Salvar",','saveLabel: tx("common.save"),');R('cancelLabel: "Cancelar",','cancelLabel: tx("common.cancel"),')
T("common.save","Salvar","Save");T("common.cancel","Cancelar","Cancel")
R('notify("Nome atualizado!", "ok");','notify(tx("profile.nameUpdated"), "ok");');T("profile.nameUpdated","Nome atualizado!","Name updated!")
R('<div class="pf-meta"><span>ID do jogador <b></b></span><span>Jogando desde <b></b></span></div>\',','<div class="pf-meta"><span>\' + tx("profile.playerId") + \' <b></b></span><span>\' + tx("profile.playingSince") + \' <b></b></span></div>\',')
T("profile.playerId","ID do jogador","Player ID");T("profile.playingSince","Jogando desde","Playing since")
R('''      "Título " +
      T.tier +
      " de " +
      PROF_TITLES.length +
      " | Moldura " +
      T.frame;''','''      tx("profile.titleOf", { tier: T.tier, total: PROF_TITLES.length, frame: T.frame });''')
T("profile.titleOf","Título {tier} de {total} | Moldura {frame}","Title {tier} of {total} | Frame {frame}")
R('''      "Conquistas " +
      T.n +
      "/" +
      T.total +
      (T.next
        ? " | faltam " + (T.needNext - T.n) + " para " + T.next
        : " | título máximo");''','''      tx("profile.achProgress", { n: T.n, total: T.total }) +
      " | " +
      (T.next
        ? tx("profile.achNext", { missing: T.needNext - T.n, next: T.next })
        : tx("profile.achMax"));''')
T("profile.achProgress","Conquistas {n}/{total}","Achievements {n}/{total}");T("profile.achNext","faltam {missing} para {next}","{missing} more for {next}");T("profile.achMax","título máximo","max title")
# ---- herói favorito ----
R('<div class="pf-cap">HERÓI MAIS JOGADO</div>','<div class="pf-cap">\' + tx("profile.mostPlayed") + \'</div>');T("profile.mostPlayed","HERÓI MAIS JOGADO","MOST PLAYED HERO")
R('<span><b></b>partidas</span><span><b></b>vitórias</span><span><b></b>maestria</span></div>','<span><b></b>\' + tx("profile.stat.runs") + \'</span><span><b></b>\' + tx("profile.stat.wins") + \'</span><span><b></b>\' + tx("profile.stat.mastery") + \'</span></div>')
T("profile.stat.runs","partidas","runs");T("profile.stat.wins","vitórias","wins");T("profile.stat.mastery","maestria","mastery")
R(': "Jogue para registrar seu herói favorito";',': tx("profile.playToRegister");');T("profile.playToRegister","Jogue para registrar seu herói favorito","Play to register your favorite hero")
R('FX && !FX.ch ? "Nv " + mlv(top.k) : "—";','FX && !FX.ch ? tx("hero.levelShort", { level: mlv(top.k) }) : "—";');T("hero.levelShort","Nv {level}","Lv {level}")
# ---- títulos e molduras (seção) ----
R('<div class="pf-cap">TÍTULOS E MOLDURAS</div><p class="pf-capnote">Toque numa moldura liberada para usá-la no seu ícone.</p>','<div class="pf-cap">\' + tx("profile.titlesFrames") + \'</div><p class="pf-capnote">\' + tx("profile.framesHint") + \'</p>')
T("profile.titlesFrames","TÍTULOS E MOLDURAS","TITLES AND FRAMES");T("profile.framesHint","Toque numa moldura liberada para usá-la no seu ícone.","Tap an unlocked frame to use it on your icon.")
R('''          ? "Em uso"
          : T.need[j]
            ? T.need[j] + " conquistas"
            : "Início";''','''          ? tx("store.inUse")
          : T.need[j]
            ? tx("profile.needAch", { count: T.need[j] })
            : tx("profile.start");''')
T("profile.needAch","{count} conquistas","{count} achievements");T("profile.start","Início","Start")
R('c.title = PROF_TITLES[i][0] + " | moldura " + PROF_FRAME_NAMES[i];','c.title = tx("profile.frameTitle", { title: PROF_TITLES[i][0], frame: PROF_FRAME_NAMES[i] });');T("profile.frameTitle","{title} | moldura {frame}","{title} | {frame} frame")
R('"Desbloqueie esta moldura com " + need + " conquistas.",','tx("profile.unlockFrame", { count: need }),');T("profile.unlockFrame","Desbloqueie esta moldura com {count} conquistas.","Unlock this frame with {count} achievements.")
# ---- estatísticas ----
R('''        "JORNADA",
        [
          [
            "Partidas",
            profNum(save.runs || 0),
            st.q ? profNum(st.q) + " abandonadas" : "",
          ],
          ["Vitórias", profNum(st.w), "Amanhecer"],
          ["Derrotas", profNum(st.l), "Amanhecer"],
          [
            "Taxa de vitória",
            rate == null ? "—" : String(rate).replace(".", ",") + "%",''','''        tx("profile.tile.journey"),
        [
          [
            tx("profile.tile.runs"),
            profNum(save.runs || 0),
            st.q ? tx("profile.tile.abandoned", { count: profNum(st.q) }) : "",
          ],
          [tx("profile.tile.wins"), profNum(st.w), tx("modes.dawn.name")],
          [tx("profile.tile.losses"), profNum(st.l), tx("modes.dawn.name")],
          [
            tx("profile.tile.winRate"),
            rate == null ? "—" : window.FEI18N.formatNumber(rate) + "%",''')
R('''            "Maior tempo sobrevivido",
            save.best ? fmt(save.best) : "—",
            "Modo Amanhecer",
          ],
          [
            "Vigília Eterna",
            save.bestInf ? fmt(save.bestInf) : "—",
            "Melhor tempo",
          ],''','''            tx("profile.tile.longestTime"),
            save.best ? fmt(save.best) : "—",
            tx("profile.tile.dawnMode"),
          ],
          [
            tx("modes.vigil.name"),
            save.bestInf ? fmt(save.bestInf) : "—",
            tx("profile.tile.bestTime"),
          ],''')
R('''        "COMBATE",
        [
          ["Demônios derrotados", profNum(st.kills), "Desde esta versão"],
          ["Recorde de abates", profNum(st.maxKills), "Em uma partida"],
          ["Chefes derrotados", profNum(st.bosses), "Desde esta versão"],
          [
            "Maior nível de fé",
            st.maxLvl ? String(st.maxLvl) : "—",
            "Em uma partida",
          ],
          [
            "Tempo jogado",
            st.time ? profDur(st.time) : "—",
            "Desde esta versão",
          ],
          ["Moedas ganhas", profNum(st.coins), "Em partidas"],''','''        tx("profile.tile.combat"),
        [
          [tx("profile.tile.demonsDefeated"), profNum(st.kills), tx("profile.tile.sinceVersion")],
          [tx("profile.tile.killRecord"), profNum(st.maxKills), tx("profile.tile.inOneRun")],
          [tx("profile.tile.bossesDefeated"), profNum(st.bosses), tx("profile.tile.sinceVersion")],
          [
            tx("profile.tile.highestLevel"),
            st.maxLvl ? String(st.maxLvl) : "—",
            tx("profile.tile.inOneRun"),
          ],
          [
            tx("profile.tile.timePlayed"),
            st.time ? profDur(st.time) : "—",
            tx("profile.tile.sinceVersion"),
          ],
          [tx("profile.tile.coinsEarned"), profNum(st.coins), tx("profile.tile.inRuns")],''')
R('''        "CONSTÂNCIA E COLEÇÃO",
        [
          [
            "Dias em sequência",
            String(curStreak),
            curStreak ? "jogando todo dia" : "Jogue hoje para começar",
          ],
          ["Melhor sequência", String(st.bestStreak || 0) + " d", ""],
          ["Dias jogados", String(st.days || 0), "No total"],
          ["Desafio do Dia", String(dStr) + " d", "Sequência atual"],
          ["Conquistas", T.n + "/" + T.total, pct + "%"],
          ["Heróis liberados", heroOpen + "/" + heroIds.length, ""],''','''        tx("profile.tile.streakSection"),
        [
          [
            tx("profile.tile.streakDays"),
            String(curStreak),
            curStreak ? tx("profile.tile.playingDaily") : tx("profile.tile.playToStart"),
          ],
          [tx("profile.tile.bestStreak"), tx("profile.tile.daysShort", { count: st.bestStreak || 0 }), ""],
          [tx("profile.tile.daysPlayed"), String(st.days || 0), tx("profile.tile.inTotal")],
          [tx("screen.daily"), tx("profile.tile.daysShort", { count: dStr }), tx("profile.tile.currentStreak")],
          [tx("profile.tile.achievements"), T.n + "/" + T.total, pct + "%"],
          [tx("profile.tile.heroesUnlocked"), heroOpen + "/" + heroIds.length, ""],''')
for k,pt,en in [("journey","JORNADA","JOURNEY"),("runs","Partidas","Runs"),("abandoned","{count} abandonadas","{count} abandoned"),("wins","Vitórias","Wins"),("losses","Derrotas","Losses"),
 ("winRate","Taxa de vitória","Win rate"),("longestTime","Maior tempo sobrevivido","Longest time survived"),("dawnMode","Modo Amanhecer","Dawn mode"),("bestTime","Melhor tempo","Best time"),
 ("combat","COMBATE","COMBAT"),("demonsDefeated","Demônios derrotados","Demons defeated"),("sinceVersion","Desde esta versão","Since this version"),("killRecord","Recorde de abates","Kill record"),
 ("inOneRun","Em uma partida","In a single run"),("bossesDefeated","Chefes derrotados","Bosses defeated"),("highestLevel","Maior nível de fé","Highest faith level"),("timePlayed","Tempo jogado","Time played"),
 ("coinsEarned","Moedas ganhas","Coins earned"),("inRuns","Em partidas","In runs"),("streakSection","CONSTÂNCIA E COLEÇÃO","CONSISTENCY AND COLLECTION"),("streakDays","Dias em sequência","Day streak"),
 ("playingDaily","jogando todo dia","playing every day"),("playToStart","Jogue hoje para começar","Play today to start"),("bestStreak","Melhor sequência","Best streak"),("daysShort","{count} d","{count} d"),
 ("daysPlayed","Dias jogados","Days played"),("inTotal","No total","In total"),("currentStreak","Sequência atual","Current streak"),("achievements","Conquistas","Achievements"),("heroesUnlocked","Heróis liberados","Heroes unlocked")]:
    T("profile.tile."+k,pt,en)
finish("15-perfil")
