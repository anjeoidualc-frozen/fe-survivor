import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
# --- botões de pausa e menu ---
R('''<button id="setBtn" class="mb" type="button">Configurações</button><button id="evoBtn" class="mb" type="button">Evoluções de Armas</button>\'''','''<button id="setBtn" class="mb" type="button">' + tx("screen.settings") + '</button><button id="evoBtn" class="mb" type="button">' + tx("screen.evolutions") + '</button>\'''')
R('''<button class="mb ib i-rate" id="mRate" type="button">Avaliar</button>\'''','''<button class="mb ib i-rate" id="mRate" type="button">' + tx("rate.yes") + '</button>\'''')
# --- habilidades ativas ---
R('toast(ACT[id].n + ": " + seconds + " s invencível");','toast(tx("actives.invincible", { name: ACT[id].n, seconds: seconds }));');T("actives.invincible","{name}: {seconds} s invencível","{name}: {seconds} s invincible")
R('toast(ACT[id].n + (TOUCH_UI ? " | botão " : " | tecla ") + g.A.length);','toast(tx("actives.slotToast", { name: ACT[id].n, control: tx(TOUCH_UI ? "levelUp.control.button" : "levelUp.control.key"), n: g.A.length }));');T("actives.slotToast","{name} | {control} {n}","{name} | {control} {n}")
R('"O tempo está parado: você não pode se mover nem usar habilidades.",','tx("actives.stasis"),');T("actives.stasis","O tempo está parado: você não pode se mover nem usar habilidades.","Time is frozen: you cannot move or use abilities.")
R('''          ACT[id].n +
          " | Nv " +
          g.al[id] +
          " | ativa, " +
          (TOUCH_UI ? "botão " : "tecla ") +
          (g.A.indexOf(id) + 1) +''','''          tx("actives.tip", { name: ACT[id].n, level: g.al[id], control: tx(TOUCH_UI ? "levelUp.control.button" : "levelUp.control.key"), n: g.A.indexOf(id) + 1 }) +''')
T("actives.tip","{name} | Nv {level} | ativa, {control} {n}","{name} | Lv {level} | active, {control} {n}")
R('d = "Cura " + Math.round((0.2 + 0.05 * l) * 100) + "% da Salvação.";','d = tx("actives.shepherdHeal", { pct: Math.round((0.2 + 0.05 * l) * 100) });');T("actives.shepherdHeal","Cura {pct}% da Salvação.","Heals {pct}% of Salvation.")
R('else if (id === "refuge") d = "Invencível por " + (4 + l) + " s.";','else if (id === "refuge") d = tx("actives.refuge", { seconds: 4 + l });');T("actives.refuge","Invencível por {seconds} s.","Invincible for {seconds} s.")
R('''      d =
        "Invulnerável e imóvel por " +
        (2.75 + 0.25 * l) +
        " s. Suas armas continuam atirando.";''','''      d = tx("actives.sunstop", { seconds: window.FEI18N.formatNumber(2.75 + 0.25 * l) });''');T("actives.sunstop","Invulnerável e imóvel por {seconds} s. Suas armas continuam atirando.","Invulnerable and immobile for {seconds} s. Your weapons keep firing.")
# --- anúncios ---
R('notify("Carregando anúncio…", "info");','notify(tx("ads.loading"), "info");');T("ads.loading","Carregando anúncio…","Loading ad…")
R('''                : "Anúncio indisponível agora. Tente de novo em instantes.",''','''                : tx("ads.unavailableRetry"),''')
R('adMsg("Anúncio indisponível agora. Tente de novo em instantes.");','adMsg(tx("ads.unavailableRetry"));');T("ads.unavailableRetry","Anúncio indisponível agora. Tente de novo em instantes.","Ad unavailable right now. Try again in a moment.")
R('"Anúncio recompensado: +1 uso de Banir e +1 uso de Pular nesta partida.",','tx("ads.rewardChoiceTools"),');T("ads.rewardChoiceTools","Anúncio recompensado: +1 uso de Banir e +1 uso de Pular nesta partida.","Rewarded ad: +1 use of Banish and +1 use of Skip this run.")
R('''<span class="ab-tx"><b>Limite diário</b><small>anúncios de moedas</small></span>\'''','''<span class="ab-tx"><b>' + tx("ads.dailyLimit") + '</b><small>' + tx("ads.coinAds") + '</small></span>\'''')
T("ads.dailyLimit","Limite diário","Daily limit");T("ads.coinAds","anúncios de moedas","coin ads")
R('''<span class="ab-tx"><b>+' +
          u +
          " moedas</b><small>anúncio · restam " +
          left +
          " hoje</small></span>";''','''<span class="ab-tx"><b>' +
          tx("ads.plusCoins", { amount: u }) +
          "</b><small>" +
          tx("ads.adLeft", { left: left }) +
          "</small></span>";''')
T("ads.plusCoins","+{amount} moedas","+{amount} coins");T("ads.adLeft","anúncio · restam {left} hoje","ad · {left} left today")
R('''<span class="newrec coin-doubled">BÔNUS DO ANÚNCIO</span><span class="coinpop">+' +
      n +
      " moedas</span>",''','''<span class="newrec coin-doubled">' + tx("ads.bonus") + '</span><span class="coinpop">' +
      tx("ads.plusCoins", { amount: n }) +
      "</span>",''');T("ads.bonus","BÔNUS DO ANÚNCIO","AD BONUS")
# --- compras ---
R('notify("As compras só funcionam no aplicativo instalado.", "warn");','notify(tx("billing.appOnly"), "warn");');T("billing.appOnly","As compras só funcionam no aplicativo instalado.","Purchases only work in the installed app.")
R('''              ? "Compra não concluída [" + FeIAP.lastError + "]"
              : "Compra cancelada.",''','''              ? tx("billing.notCompleted", { error: FeIAP.lastError })
              : tx("billing.cancelled"),''')
T("billing.notCompleted","Compra não concluída [{error}]","Purchase not completed [{error}]");T("billing.cancelled","Compra cancelada.","Purchase cancelled.")
R('notify("Não foi possível concluir a compra. Tente de novo.", "warn");','notify(tx("billing.failed"), "warn");');T("billing.failed","Não foi possível concluir a compra. Tente de novo.","Could not complete the purchase. Try again.")
R('return notify("Aguarde a operação anterior terminar.", "info");','return notify(tx("billing.busy"), "info");');T("billing.busy","Aguarde a operação anterior terminar.","Wait for the previous operation to finish.")
R('if (changed) notify("Compras restauradas!", "ok");','if (changed) notify(tx("billing.restored"), "ok");');T("billing.restored","Compras restauradas!","Purchases restored!")
R('"Não foi possível consultar a Google Play agora. Verifique a conexão e tente de novo.",','tx("billing.queryFail"),');T("billing.queryFail","Não foi possível consultar a Google Play agora. Verifique a conexão e tente de novo.","Could not reach Google Play right now. Check your connection and try again.")
R('notify("Suas compras já estão ativas neste aparelho.", "ok");','notify(tx("billing.alreadyActive"), "ok");');T("billing.alreadyActive","Suas compras já estão ativas neste aparelho.","Your purchases are already active on this device.")
R('else notify("Nenhuma compra encontrada nesta conta.", "info");','else notify(tx("billing.none"), "info");');T("billing.none","Nenhuma compra encontrada nesta conta.","No purchases found on this account.")
R('notify("Não foi possível verificar suas compras agora.", "warn");','notify(tx("billing.verifyFail"), "warn");');T("billing.verifyFail","Não foi possível verificar suas compras agora.","Could not verify your purchases right now.")
R('''<h2></h2><p></p><button type="button" class="btn buy-ok">Continuar</button></div>\'''','''<h2></h2><p></p><button type="button" class="btn buy-ok">' + tx("common.continue") + '</button></div>\'''')
R('''        "Não foi possível apagar o progresso agora. Tente de novo.",''','''        tx("settings.account.data.deleteFail"),''');T("settings.account.data.deleteFail","Não foi possível apagar o progresso agora. Tente de novo.","Could not delete your progress right now. Try again.")
finish("24-botoes-ativas-anuncios-compras")
