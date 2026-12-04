import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('notify("Mundo liberado: " + WORLDS[wi].n + "!", "ok");','notify(tx("gameplay.worldUnlocked", { name: WORLDS[wi].n }), "ok");');T("gameplay.worldUnlocked","Mundo liberado: {name}!","World unlocked: {name}!")
R('(a.h || "TESTEMUNHO ALCANÇADO") +','(a.h || tx("achievements.popup.default")) +');T("achievements.popup.default","TESTEMUNHO ALCANÇADO","TESTIMONY ACHIEVED")
R('notify("Tesouros antigos convertidos: +" + save.rtMsg + " moedas.", "ok");','notify(tx("store.legacyConverted", { amount: save.rtMsg }), "ok");');T("store.legacyConverted","Tesouros antigos convertidos: +{amount} moedas.","Old treasures converted: +{amount} coins.")
R('''          ? '<span class="uic i-play"></span> +' +
          AD_COIN +
          " grátis <em>" +
          left +
          "/" +
          AD_COIN_MAX +
          "</em>"
          : "Grátis amanhã";''','''          ? '<span class="uic i-play"></span> ' + tx("store.adCoin.free", { amount: AD_COIN }) + " <em>" +
          left +
          "/" +
          AD_COIN_MAX +
          "</em>"
          : tx("store.adCoin.tomorrow");''')
T("store.adCoin.free","+{amount} grátis","+{amount} free");T("store.adCoin.tomorrow","Grátis amanhã","Free tomorrow")
R('''            "Você já usou os " +
            AD_COIN_MAX +
            " anúncios de hoje. Volte amanhã!",''','''            tx("store.adCoin.limit", { max: AD_COIN_MAX }),''')
T("store.adCoin.limit","Você já usou os {max} anúncios de hoje. Volte amanhã!","You have used all {max} ads for today. Come back tomorrow!")
R('notify("+" + AD_COIN + " moedas!", "ok");','notify(tx("store.adCoin.gained", { amount: AD_COIN }), "ok");');T("store.adCoin.gained","+{amount} moedas!","+{amount} coins!")
R('''      "<span>Runas escolhidas <b>" +''','''      "<span>" + tx("runes.chosen") + " <b>" +''');T("runes.chosen","Runas escolhidas","Runes chosen")
R('''"/12</b><small>Cada ramo tem uma pedra-chave e três níveis. Você escolhe uma runa por degrau; cada nível só abre depois do anterior. Trocar uma runa custa de novo.</small></span>";''','''"/12</b><small>" + tx("runes.intro") + "</small></span>";''')
T("runes.intro","Cada ramo tem uma pedra-chave e três níveis. Você escolhe uma runa por degrau; cada nível só abre depois do anterior. Trocar uma runa custa de novo.","Each branch has a keystone and three tiers. You pick one rune per step; each tier only opens after the previous one. Swapping a rune costs coins again.")
R('''      "/4 escolhidas</small></div>";''','''      "/4 " + tx("runes.chosenShort") + "</small></div>";''');T("runes.chosenShort","escolhidas","chosen")
R('lbl.textContent = RT_LBL[slot] + (unl ? "" : " | bloqueado");','lbl.textContent = RT_LBL[slot] + (unl ? "" : " | " + tx("runes.lockedLower"));');T("runes.lockedLower","bloqueado","locked")
R('rs.textContent = "Refazer ramo | " + RT_RESPEC;','rs.textContent = tx("runes.respec", { cost: RT_RESPEC });');T("runes.respec","Refazer ramo | {cost}","Redo branch | {cost}")
R('''<span class="rt-hint">Toque em uma runa para ver o efeito, o custo e o que ela exige.</span>''','''<span class="rt-hint">' + tx("runes.hint") + '</span>''')
T("runes.hint","Toque em uma runa para ver o efeito, o custo e o que ela exige.","Tap a rune to see its effect, cost and requirements.")
R('''    let status = on
      ? "Equipada neste ramo."
      : !unl
        ? "Exige " +
        (need === 1 ? "a pedra-chave" : need + " escolhas anteriores") +
        " do ramo " +
        C.title +
        "."
        : cur
          ? "Substitui a runa atual deste nível: " +
          (rtFind(runeSel.cat, runeSel.slot, cur) || [0, "?"])[1] +
          "."
          : "Disponível.";''','''    let status = on
      ? tx("runes.status.equipped")
      : !unl
        ? tx(need === 1 ? "runes.status.needsKeystone" : "runes.status.needsPrevious", { count: need, branch: C.title })
        : cur
          ? tx("runes.status.replaces", { name: (rtFind(runeSel.cat, runeSel.slot, cur) || [0, "?"])[1] })
          : tx("runes.status.available");''')
T("runes.status.equipped","Equipada neste ramo.","Equipped in this branch.")
T("runes.status.needsKeystone","Exige a pedra-chave do ramo {branch}.","Requires the keystone of the {branch} branch.")
T("runes.status.needsPrevious","Exige {count} escolhas anteriores do ramo {branch}.","Requires {count} earlier picks in the {branch} branch.")
T("runes.status.replaces","Substitui a runa atual deste nível: {name}.","Replaces the current rune in this tier: {name}.")
T("runes.status.available","Disponível.","Available.")
R('bt.textContent = "Equipada ✓";','bt.textContent = tx("runes.button.equipped");');T("runes.button.equipped","Equipada ✓","Equipped ✓")
R('bt.textContent = "Bloqueada";','bt.textContent = tx("runes.button.locked");');T("runes.button.locked","Bloqueada","Locked")
R('bt.textContent = (cur ? "Trocar" : "Escolher") + " | " + cost;','bt.textContent = tx(cur ? "runes.button.swap" : "runes.button.pick", { cost: cost });')
T("runes.button.swap","Trocar | {cost}","Swap | {cost}");T("runes.button.pick","Escolher | {cost}","Pick | {cost}")
R('return notify("Esse nível ainda está bloqueado.", "warn");','return notify(tx("runes.err.tierLocked"), "warn");');T("runes.err.tierLocked","Esse nível ainda está bloqueado.","That tier is still locked.")
R('''        "Faltam " + (cost - save.coins) + " moedas para essa runa.",''','''        tx("runes.err.needCoins", { missing: cost - save.coins }),''');T("runes.err.needCoins","Faltam {missing} moedas para essa runa.","You need {missing} more coins for this rune.")
R('notify(o[1] + " escolhida!", "ok");','notify(tx("runes.picked", { name: o[1] }), "ok");');T("runes.picked","{name} escolhida!","{name} chosen!")
R('return notify("Refazer o ramo custa " + RT_RESPEC + " moedas.", "warn");','return notify(tx("runes.err.respecCost", { cost: RT_RESPEC }), "warn");');T("runes.err.respecCost","Refazer o ramo custa {cost} moedas.","Redoing the branch costs {cost} coins.")
R('''return notify('Toque de novo em "Refazer ramo" para confirmar.', "warn");''','''return notify(tx("runes.respecConfirm"), "warn");''');T("runes.respecConfirm",'Toque de novo em "Refazer ramo" para confirmar.','Tap "Redo branch" again to confirm.')
R('notify("Ramo " + RT_CAT[cat].title + " refeito.", "ok");','notify(tx("runes.respecDone", { branch: RT_CAT[cat].title }), "ok");');T("runes.respecDone","Ramo {branch} refeito.","{branch} branch redone.")
finish("22-runas-na-loja")
