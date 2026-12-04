import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('const mode = g.inf ? "Vigília Eterna" : RUN.daily ? "Desafio do Dia" : "";','const mode = g.inf ? i18t("modes.vigil.name") : RUN.daily ? i18t("screen.daily") : "";')
R('''      title = "JORNADA INTERROMPIDA";
      sub = "Cheguei a " + fmt(g.t) + " nesta jornada.";''','''      title = i18t("share.title.interrupted");
      sub = i18t("share.sub.interrupted", { time: fmt(g.t) });''')
R('''      title = "VITÓRIA NA FÉ!";
      sub = "Sobrevivi à noite inteira e derrotei " + g.kills + " demônios. Amanheceu!";''','''      title = i18t("share.title.victory");
      sub = i18t("share.sub.victory", { kills: g.kills });''')
R('''      title = "VIGÍLIA ENCERRADA";
      sub =
        (g.hitBy ? "Caí para " + g.hitBy + " aos " + fmt(g.t) + ". " : "") +
        "Resisti por " + fmt(g.t) + " na vigília.";''','''      title = i18t("share.title.vigilEnded");
      sub =
        (g.hitBy ? i18t("share.fellTo", { enemy: g.hitBy, time: fmt(g.t) }) + " " : "") +
        i18t("share.heldOutVigil", { time: fmt(g.t) });''')
R('''      title = "A FÉ FRAQUEJOU";
      sub =
        (g.hitBy ? "Caí para " + g.hitBy + " aos " + fmt(g.t) + ". " : "") +
        "Faltaram " + fmt(Math.max(0, WIN_T - g.t)) + " para o amanhecer.";''','''      title = i18t("share.title.defeat");
      sub =
        (g.hitBy ? i18t("share.fellTo", { enemy: g.hitBy, time: fmt(g.t) }) + " " : "") +
        i18t("share.shortOfDawn", { time: fmt(Math.max(0, WIN_T - g.t)) });''')
R('heroName: hero.name || "Herói",','heroName: hero.name || i18t("hero.defaultName"),')
R('''      who = g.hitBy ? " contra " + g.hitBy : "";''','''      who = g.hitBy ? i18t("share.against", { enemy: g.hitBy }) : "";''')
R('''      L.push("Sobrevivi até o amanhecer no Fé Survivor com " + d.heroName + "! " + d.kills + " derrotados, nível de fé " + d.lvl + ".");''','''      L.push(i18t("share.text.win", { hero: d.heroName, kills: d.kills, level: d.lvl }));''')
R('''      L.push("Cheguei a " + fmt(d.t) + " no Fé Survivor com " + d.heroName + ", nível de fé " + d.lvl + ".");''','''      L.push(i18t("share.text.interrupted", { time: fmt(d.t), hero: d.heroName, level: d.lvl }));''')
R('''      L.push("Resisti " + fmt(d.t) + who + " no Fé Survivor com " + d.heroName + " (nível de fé " + d.lvl + "). Você aguenta mais?");''','''      L.push(i18t("share.text.defeat", { time: fmt(d.t), who: who, hero: d.heroName, level: d.lvl }));''')
R('L.push("Resista às trevas até o amanhecer! Baixe grátis na Play Store:");','L.push(i18t("share.text.cta"));')
R('T("ROGUELIKE BÍBLICO", CW / 2, 126, 22, C.dim, "center", FB);','T(i18t("share.card.subtitle"), CW / 2, 126, 22, C.dim, "center", FB);')
R('''        ["Tempo", fmt(d.t), "hourglass"],
        ["Derrotados", String(d.kills), "kills"],
        ["Nível de fé", String(d.lvl), "star"],
        ["Moedas", String(d.coins), "coin"],''','''        [i18t("endScreen.stat.time"), fmt(d.t), "hourglass"],
        [i18t("endScreen.stat.defeated"), String(d.kills), "kills"],
        [i18t("endScreen.stat.faithLevel"), String(d.lvl), "star"],
        [i18t("endScreen.stat.coins"), String(d.coins), "coin"],''')
R('fitT("Resista às trevas até o amanhecer!", CW / 2,','fitT(i18t("share.card.line1"), CW / 2,')
R('fitT("Baixe grátis na Play Store e prove sua fé:", CW / 2,','fitT(i18t("share.card.line2"), CW / 2,')
R('shareCopy(text, "Texto copiado! Cole na legenda da imagem.");','shareCopy(text, i18t("share.copiedCaption"));')
R('notify(ok ? msg || "Texto copiado!" : "Não foi possível copiar.", ok ? "ok" : "warn");','notify(ok ? msg || i18t("share.copied") : i18t("share.copyFail"), ok ? "ok" : "warn");')
R('''<img alt="Imagem da run" src="\'''','''<img alt="' + i18t("share.imageAlt") + '" src="\'''')
R('''<p>Sua imagem está pronta. Use os botões abaixo para enviá-la.</p>\' +''','''<p>' + i18t("share.ready") + '</p>\' +''')
R('''data-a="send">Compartilhar</button>\' +''','''data-a="send">' + i18t("share.send") + '</button>\' +''')
R('''\'">Salvar imagem</a>\' +''','''\'">' + i18t("share.saveImage") + '</a>\' +''')
R('''data-a="copy">Copiar texto</button>\' +''','''data-a="copy">' + i18t("share.copyText") + '</button>\' +''')
R('''data-a="close">Fechar</button></div></div>\';''','''data-a="close">' + i18t("common.close") + '</button></div></div>\';''')
R('notify("Compartilhar não está disponível neste aparelho. Copie o texto.", "warn");','notify(i18t("share.unavailable"), "warn");')
R('notify("Não foi possível gerar a imagem.", "warn");','notify(i18t("share.imageFail"), "warn");')
for k,pt,en in [("title.interrupted","JORNADA INTERROMPIDA","JOURNEY INTERRUPTED"),("sub.interrupted","Cheguei a {time} nesta jornada.","I reached {time} on this journey."),
("title.victory","VITÓRIA NA FÉ!","VICTORY IN FAITH!"),("sub.victory","Sobrevivi à noite inteira e derrotei {kills} demônios. Amanheceu!","I survived the whole night and defeated {kills} demons. Dawn has come!"),
("title.vigilEnded","VIGÍLIA ENCERRADA","VIGIL ENDED"),("title.defeat","A FÉ FRAQUEJOU","FAITH HAS FALTERED"),
("fellTo","Caí para {enemy} aos {time}.","I fell to {enemy} at {time}."),("heldOutVigil","Resisti por {time} na vigília.","I held out for {time} in the vigil."),
("shortOfDawn","Faltaram {time} para o amanhecer.","I was {time} short of dawn."),("against"," contra {enemy}"," against {enemy}"),
("text.win","Sobrevivi até o amanhecer no Fé Survivor com {hero}! {kills} derrotados, nível de fé {level}.","I survived until dawn in Fé Survivor with {hero}! {kills} defeated, faith level {level}."),
("text.interrupted","Cheguei a {time} no Fé Survivor com {hero}, nível de fé {level}.","I reached {time} in Fé Survivor with {hero}, faith level {level}."),
("text.defeat","Resisti {time}{who} no Fé Survivor com {hero} (nível de fé {level}). Você aguenta mais?","I held out {time}{who} in Fé Survivor with {hero} (faith level {level}). Can you last longer?"),
("text.cta","Resista às trevas até o amanhecer! Baixe grátis na Play Store:","Resist the darkness until dawn! Download it free on the Play Store:"),
("card.subtitle","ROGUELIKE BÍBLICO","BIBLICAL ROGUELIKE"),("card.line1","Resista às trevas até o amanhecer!","Resist the darkness until dawn!"),
("card.line2","Baixe grátis na Play Store e prove sua fé:","Download it free on the Play Store and prove your faith:"),
("copiedCaption","Texto copiado! Cole na legenda da imagem.","Text copied! Paste it in the image caption."),("copied","Texto copiado!","Text copied!"),("copyFail","Não foi possível copiar.","Could not copy."),
("imageAlt","Imagem da run","Run image"),("ready","Sua imagem está pronta. Use os botões abaixo para enviá-la.","Your image is ready. Use the buttons below to send it."),
("send","Compartilhar","Share"),("saveImage","Salvar imagem","Save image"),("copyText","Copiar texto","Copy text"),
("unavailable","Compartilhar não está disponível neste aparelho. Copie o texto.","Sharing is not available on this device. Copy the text."),("imageFail","Não foi possível gerar a imagem.","Could not generate the image.")]:
    T("share."+k,pt,en)
T("hero.defaultName","Herói","Hero")
finish("30-compartilhar")
