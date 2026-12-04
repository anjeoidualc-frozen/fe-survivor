import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''      h =
        "Você resistiu à noite inteira e derrotou <b>" +
        G.kills +
        "</b> demônios. Amanheceu!";''','''      h = tx("endScreen.note.won", { kills: "<b>" + G.kills + "</b>" });''')
R('''h = "Suas moedas foram guardadas. Você chegou a <b>" + fmt(G.t) + "</b>.";''','''h = tx("endScreen.note.interrupted", { time: "<b>" + fmt(G.t) + "</b>" });''')
R('''        (G.hitBy
          ? "Você caiu para <b>" + G.hitBy + "</b> aos " + fmt(G.t) + ". "
          : "") +
        (G.inf
          ? "Sua vigília chegou ao fim."
          : "Faltaram <b>" +
          fmt(Math.max(0, WIN_T - G.t)) +
          "</b> para o amanhecer.");''','''        (G.hitBy
          ? tx("endScreen.note.fellTo", { enemy: "<b>" + G.hitBy + "</b>", time: fmt(G.t) }) + " "
          : "") +
        (G.inf
          ? tx("endScreen.note.vigilEnded")
          : tx("endScreen.note.shortOfDawn", { time: "<b>" + fmt(Math.max(0, WIN_T - G.t)) + "</b>" }));''')
R('''h += '<span class="end-tip">Dica: ' + pick(END_TIPS) + "</span>";''','''h += '<span class="end-tip">' + tx("endScreen.tipPrefix") + " " + pick(END_TIPS) + "</span>";''')
T("endScreen.note.won","Você resistiu à noite inteira e derrotou {kills} demônios. Amanheceu!","You survived the whole night and defeated {kills} demons. Dawn has come!")
T("endScreen.note.interrupted","Suas moedas foram guardadas. Você chegou a {time}.","Your coins were saved. You reached {time}.")
T("endScreen.note.fellTo","Você caiu para {enemy} aos {time}.","You fell to {enemy} at {time}.")
T("endScreen.note.vigilEnded","Sua vigília chegou ao fim.","Your vigil has come to an end.")
T("endScreen.note.shortOfDawn","Faltaram {time} para o amanhecer.","You were {time} short of dawn.")
T("endScreen.tipPrefix","Dica:","Tip:")
for t,k,pt,en in [(62,"stillStanding","Você ainda está de pé. Continue!","You are still standing. Keep going!"),(150,"demonsStronger","Os demônios estão ficando mais fortes…","The demons are growing stronger…"),
 (300,"halfNight","Metade da noite! Resista!","Half the night is gone! Hold on!"),(420,"darkness","A escuridão se aprofunda…","The darkness deepens…"),
 (540,"oneMinute","Falta 1 minuto para o amanhecer!","1 minute until dawn!"),(570,"dawnComing","O amanhecer está chegando!","Dawn is coming!"),(590,"littleMore","Só mais um pouco…","Just a little longer…")]:
    R('[%d, "%s"]'%(t,pt),'[%d, tx("gameplay.timeMsg.%s")]'%(t,k)); T("gameplay.timeMsg."+k,pt,en)
finish("10-fim-de-partida-e-clima")
