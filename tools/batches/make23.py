import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''    $("#cfT").textContent = "Sair da partida?";
    $("#cfP").innerHTML =
      "Você guarda as <b>" +
      n +
      " moedas</b> ganhas, mas perde o progresso desta partida.";
    $("#cfYes").textContent = "Sim, sair";
    $("#cfNo").textContent = "Continuar jogando";''','''    $("#cfT").textContent = tx("quit.title");
    $("#cfP").innerHTML = tx("quit.body", { coins: "<b>" + n + "</b>" });
    $("#cfYes").textContent = tx("quit.yes");
    $("#cfNo").textContent = tx("quit.no");''')
T("quit.title","Sair da partida?","Quit the run?");T("quit.body","Você guarda as {coins} moedas ganhas, mas perde o progresso desta partida.","You keep the {coins} coins earned, but you lose this run's progress.")
T("quit.yes","Sim, sair","Yes, quit");T("quit.no","Continuar jogando","Keep playing")
R('const WORLD_ACH = { world1: ["b4", "Leviatã"], world2: ["b5", "O Dragão"] };','const WORLD_ACH = { world1: ["b4", BOSSES[3].name], world2: ["b5", BOSSES[4].name] };')
R('''      'DESBLOQUEIO GRATUITO: Conquiste "' +
      (row ? row[1] : a[0]) +
      '" derrotando ' +
      a[1] +
      "."
    );''','''      tx("worlds.freeUnlock", { achievement: row ? row[1] : a[0], boss: a[1] })
    );''')
T("worlds.freeUnlock",'DESBLOQUEIO GRATUITO: Conquiste "{achievement}" derrotando {boss}.','FREE UNLOCK: Earn "{achievement}" by defeating {boss}.')
R('''worldHint(i) + " Ou compre por " + Billing.priceOf(w.key) + ".")''','''worldHint(i) + " " + tx("worlds.orBuy", { price: Billing.priceOf(w.key) }))''')
T("worlds.orBuy","Ou compre por {price}.","Or buy it for {price}.")
R('$("#mWorld").textContent = "Mundo: " + curW().n;','$("#mWorld").textContent = tx("menu.world", { name: curW().n });');T("menu.world","Mundo: {name}","World: {name}")
R('$("#mDaily").textContent = "Desafio do Dia" + (pending ? "" : " (feito)");','$("#mDaily").textContent = tx(pending ? "menu.daily" : "menu.dailyDone");')
T("menu.daily","Desafio do Dia","Daily Challenge");T("menu.dailyDone","Desafio do Dia (feito)","Daily Challenge (done)")
R('''      '<div class="rw"><span><b>Hoje | ' +
      fmtDate(c.k) +
      "</b><small>Herói: " +
      HEROES[c.hero].name +
      "<br>Mundo: " +
      w.n +
      '</small></span></div><div class="rw"><span>Melhor pontuação de hoje <b>' +''','''      '<div class="rw"><span><b>' +
      tx("daily.today", { date: fmtDate(c.k) }) +
      "</b><small>" +
      tx("daily.hero", { name: HEROES[c.hero].name }) +
      "<br>" +
      tx("daily.world", { name: w.n }) +
      '</small></span></div><div class="rw"><span>' + tx("daily.bestToday") + ' <b>' +''')
R('''      "</b><small>Sequência: " +
      str +
      " dia(s) | Bônus: " +
      (done
        ? "já recebido hoje"
        : ECO.DAILY_BASE +
        " moedas (+" +
        ECO.DAILY_WIN +
        " na vitória) + " +
        ECO.DAILY_STREAK_STEP +
        " por dia de sequência") +
      '</small></span></div><div class="rw"><span>Próximo desafio em <b id="dCount">--:--:--</b></span></div>';''','''      "</b><small>" +
      tx("daily.streakLine", {
        streak: str,
        bonus: done
          ? tx("daily.claimed")
          : tx("daily.bonusRule", { base: ECO.DAILY_BASE, win: ECO.DAILY_WIN, step: ECO.DAILY_STREAK_STEP }),
      }) +
      '</small></span></div><div class="rw"><span>' + tx("daily.nextIn") + ' <b id="dCount">--:--:--</b></span></div>';''')
R('g.textContent = done ? "Jogar de novo" : "Começar desafio";','g.textContent = tx(done ? "daily.playAgain" : "daily.start");')
T("daily.today","Hoje | {date}","Today | {date}");T("daily.hero","Herói: {name}","Hero: {name}");T("daily.world","Mundo: {name}","World: {name}")
T("daily.bestToday","Melhor pontuação de hoje","Today's best score");T("daily.streakLine","Sequência: {streak} dia(s) | Bônus: {bonus}","Streak: {streak} day(s) | Bonus: {bonus}")
T("daily.claimed","já recebido hoje","already claimed today");T("daily.bonusRule","{base} moedas (+{win} na vitória) + {step} por dia de sequência","{base} coins (+{win} on a win) + {step} per streak day")
T("daily.nextIn","Próximo desafio em","Next challenge in");T("daily.playAgain","Jogar de novo","Play again");T("daily.start","Começar desafio","Start challenge")
finish("23-mundos-e-desafio-diario")
