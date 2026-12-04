import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('xmName: "Lúcifer · " + LX.forms[0].name.replace("O ", ""),','xmName: i18t("lucifer.bossName", { form: i18t("hero.hud.angelOfLight") }),')
R('e.xmName = "Lúcifer · " + LX.forms[1].name.replace("O ", "");','e.xmName = i18t("lucifer.bossName", { form: i18t("hero.hud.fallenAngel") });')
T("lucifer.bossName","Lúcifer · {form}","Lucifer · {form}")
R('banner("LÚCIFER", "O ANJO DE LUZ");','banner(i18t("lucifer.banner.name"), i18t("lucifer.banner.light"));')
R('banner("LÚCIFER", "O ANJO CAÍDO");','banner(i18t("lucifer.banner.name"), i18t("lucifer.banner.fallen"));')
T("lucifer.banner.name","LÚCIFER","LUCIFER");T("lucifer.banner.light","O ANJO DE LUZ","THE ANGEL OF LIGHT");T("lucifer.banner.fallen","O ANJO CAÍDO","THE FALLEN ANGEL")
R('''$("#endT").textContent = "LÚCIFER DERROTADO!";
    $("#endV").innerHTML =
      "A Vigília Eterna chegou ao fim.<br>“Eu vi Satanás cair do céu como um relâmpago.” <b>Lucas 10:18</b>";''','''$("#endT").textContent = i18t("lucifer.end.title");
    $("#endV").innerHTML = i18t("lucifer.end.body", { br: "<br>", ref: "<b>" + i18t("lucifer.end.ref") + "</b>" });''')
T("lucifer.end.title","LÚCIFER DERROTADO!","LUCIFER DEFEATED!")
T("lucifer.end.body","A Vigília Eterna chegou ao fim.{br}“Eu vi Satanás cair do céu como um relâmpago.” {ref}","The Eternal Vigil has come to an end.{br}“I beheld Satan as lightning fall from heaven.” {ref}")
T("lucifer.end.ref","Lucas 10:18","Luke 10:18")
R('''<div class="lxu-box"><div class="lxu-t">LÚCIFER DERROTADO!</div><canvas id="lxuC" width="64" height="64"></canvas>' +
      '<div class="lxu-n">Lúcifer</div><p>Você venceu o confronto final da Vigília Eterna. Lúcifer agora está disponível como herói jogável!</p>' +
      '<small>Escolha-o na seleção de heróis.</small><button id="lxuOk" class="btn">Continuar</button></div>';''','''<div class="lxu-box"><div class="lxu-t">' + i18t("lucifer.end.title") + '</div><canvas id="lxuC" width="64" height="64"></canvas>' +
      '<div class="lxu-n">' + i18t("lucifer.unlock.name") + '</div><p>' + i18t("lucifer.unlock.body") + '</p>' +
      '<small>' + i18t("lucifer.unlock.hint") + '</small><button id="lxuOk" class="btn">' + i18t("common.continue") + '</button></div>';''')
T("lucifer.unlock.name","Lúcifer","Lucifer")
T("lucifer.unlock.body","Você venceu o confronto final da Vigília Eterna. Lúcifer agora está disponível como herói jogável!","You won the final showdown of the Eternal Vigil. Lucifer is now available as a playable hero!")
T("lucifer.unlock.hint","Escolha-o na seleção de heróis.","Pick him on the hero selection screen.")
R('get: () => "Derrote Lúcifer na Vigília Eterna (30:00)",','get: () => i18t("lucifer.quest"),')
T("lucifer.quest","Derrote Lúcifer na Vigília Eterna (30:00)","Defeat Lucifer in the Eternal Vigil (30:00)")
finish("34-lucifer-interface")
