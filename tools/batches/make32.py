import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('const fmtD = (s) => s.split("-").reverse().join("/");','const fmtD = (s) => fmtDate(s); /* aaaa-mm-dd -> data no formato do idioma */')
R('''    if (ms <= 0) return "Encerrado";
    return d > 0
      ? "Termina em " + d + (d === 1 ? " dia" : " dias") + " e " + h + " h"
      : "Termina em " + h + " h";''','''    if (ms <= 0) return i18t("xmas.ended");
    return d > 0
      ? i18tp("xmas.endsIn", d, { days: d, hours: h })
      : i18t("xmas.endsInHours", { hours: h });''')
T("xmas.ended","Encerrado","Ended");T("xmas.endsInHours","Termina em {hours} h","Ends in {hours} h")
T("xmas.endsIn",{"one":"Termina em {days} dia e {hours} h","other":"Termina em {days} dias e {hours} h"},{"one":"Ends in {days} day and {hours} h","other":"Ends in {days} days and {hours} h"})
R('''      fmtD(XM_CFG.start) +
      " a " +
      fmtD(XM_CFG.end) +''','''      i18t("xmas.dateRange", { start: fmtD(XM_CFG.start), end: fmtD(XM_CFG.end) }) +''')
T("xmas.dateRange","{start} a {end}","{start} to {end}")
R('id="xmPlay">Jogar em Belém</button>','id="xmPlay">\' + i18t("xmas.play") + \'</button>');T("xmas.play","Jogar em Belém","Play in Bethlehem")
R('''(s.claimed ? "Concluída<br>+" + q.reward + " ouro resgatado" : s.p + "/" + q.goal + "<br>+" + q.reward + " ouro")''','''(s.claimed ? i18t("xmas.questClaimed", { reward: q.reward, br: "<br>" }) : i18t("xmas.questProgress", { p: s.p, goal: q.goal, reward: q.reward, br: "<br>" }))''')
T("xmas.questClaimed","Concluída{br}+{reward} ouro resgatado","Completed{br}+{reward} gold claimed");T("xmas.questProgress","{p}/{goal}{br}+{reward} ouro","{p}/{goal}{br}+{reward} gold")
R('''        "Total das missões: " +
        tot +
        " moedas de ouro. As skins natalinas (200 ouro cada) ficam na aba Aparência de cada herói e são suas para sempre.";''','''        i18t("xmas.note", { total: tot });''')
T("xmas.note","Total das missões: {total} moedas de ouro. As skins natalinas (200 ouro cada) ficam na aba Aparência de cada herói e são suas para sempre.","Total quest rewards: {total} gold coins. The Christmas skins (200 gold each) are in each hero's Appearances tab and are yours forever.")
finish("32-evento-de-natal")
