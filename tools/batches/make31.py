import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''        ? "Entre no Google Play Games e tente de novo."
        : "Verifique a conexão e tente de novo.";''','''        ? i18t("cloud.signIn")
        : i18t("cloud.checkConnection");''')
R('if (manual) notify("Não foi possível acessar o backup. " + Cloud.why(), "warn");','if (manual) notify(i18t("cloud.accessFail", { reason: Cloud.why() }), "warn");')
R('''                "Há um backup na nuvem com mais progresso. Veja em Configurações > Conta.",''','''                i18t("cloud.moreProgress"),''')
R('"Fé Survivor | " + (save.runs || 0) + " partidas",','i18t("cloud.label", { runs: save.runs || 0 }),')
R('if (manual) notify("Backup salvo na nuvem!", "ok");','if (manual) notify(i18t("cloud.saved"), "ok");')
R('notify("Não foi possível salvar o backup. " + Cloud.why(), "warn");','notify(i18t("cloud.saveFail", { reason: Cloud.why() }), "warn");')
R('return notify("Não foi possível acessar o backup. " + Cloud.why(), "warn");','return notify(i18t("cloud.accessFail", { reason: Cloud.why() }), "warn");')
R('return notify("Nenhum backup encontrado nesta conta do Google Play Games.", "info");','return notify(i18t("cloud.none"), "info");')
R('return notify("O backup da nuvem está ilegível. Salve um novo backup.", "warn");','return notify(i18t("cloud.unreadable"), "warn");')
R('''        "Restaurar o backup?",
        "Backup de <b>" +
        cloudDate(j.t) +
        "</b>: " +
        (j.runs || 0) +
        " partidas, melhor tempo " +
        fmt(j.best || 0) +
        ", " +
        (j.coins || 0) +
        " moedas.<br>Este aparelho: " +
        (save.runs || 0) +
        " partidas, melhor tempo " +
        fmt(save.best || 0) +
        ".<br>O progresso deste aparelho será substituído.",
        "Restaurar",
        "Cancelar",''','''        i18t("cloud.restoreTitle"),
        i18t("cloud.restoreBody", {
          date: "<b>" + cloudDate(j.t) + "</b>",
          runs: j.runs || 0,
          best: fmt(j.best || 0),
          coins: j.coins || 0,
          localRuns: save.runs || 0,
          localBest: fmt(save.best || 0),
          br: "<br>",
        }),
        i18t("cloud.restoreBtn"),
        i18t("common.cancel"),''')
R('return notify("Não foi possível restaurar o backup agora. Tente de novo.", "warn");','return notify(i18t("cloud.restoreFail"), "warn");')
R('notify("Backup na nuvem encontrado! Restaure em Configurações > Conta.", "info");','notify(i18t("cloud.found"), "info");')
for k,pt,en in [("signIn","Entre no Google Play Games e tente de novo.","Sign in to Google Play Games and try again."),("checkConnection","Verifique a conexão e tente de novo.","Check your connection and try again."),
("accessFail","Não foi possível acessar o backup. {reason}","Could not access the backup. {reason}"),
("moreProgress","Há um backup na nuvem com mais progresso. Veja em Configurações > Conta.","A cloud backup has more progress. See Settings > Account."),
("label","Fé Survivor | {runs} partidas","Fé Survivor | {runs} runs"),("saved","Backup salvo na nuvem!","Backup saved to the cloud!"),
("saveFail","Não foi possível salvar o backup. {reason}","Could not save the backup. {reason}"),("none","Nenhum backup encontrado nesta conta do Google Play Games.","No backup found on this Google Play Games account."),
("unreadable","O backup da nuvem está ilegível. Salve um novo backup.","The cloud backup is unreadable. Save a new backup."),("restoreTitle","Restaurar o backup?","Restore the backup?"),
("restoreBody","Backup de {date}: {runs} partidas, melhor tempo {best}, {coins} moedas.{br}Este aparelho: {localRuns} partidas, melhor tempo {localBest}.{br}O progresso deste aparelho será substituído.","Backup from {date}: {runs} runs, best time {best}, {coins} coins.{br}This device: {localRuns} runs, best time {localBest}.{br}This device's progress will be replaced."),
("restoreBtn","Restaurar","Restore"),("restoreFail","Não foi possível restaurar o backup agora. Tente de novo.","Could not restore the backup right now. Try again."),
("found","Backup na nuvem encontrado! Restaure em Configurações > Conta.","Cloud backup found! Restore it in Settings > Account.")]:
    T("cloud."+k,pt,en)
finish("31-backup-na-nuvem")
