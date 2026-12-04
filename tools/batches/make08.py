import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''          ? "Bloqueado"
          : k === selHero
            ? '<span class="uic i-check"></span> Escolhido\'''','''          ? tx("hero.locked")
          : k === selHero
            ? '<span class="uic i-check"></span> ' + tx("hero.selected")''')
T("hero.locked","Bloqueado","Locked");T("hero.selected","Escolhido","Selected")
R('H.role + (X.ch ? "" : " | Maestria Nv " + mlv(v))','H.role + (X.ch ? "" : " | " + tx("hero.masteryLevel", { level: mlv(v) }))')
T("hero.masteryLevel","Maestria Nv {level}","Mastery Lv {level}")
S("ATRIBUTOS","hero.section.attributes","ATTRIBUTES")
S("ARMA INICIAL","hero.section.startWeapon","STARTING WEAPON")
S("GRAÇA","hero.section.grace","GRACE")
S("COMO DESBLOQUEAR","hero.section.unlock","HOW TO UNLOCK")
S("GRAÇA DO HERÓI","hero.section.heroGrace","HERO'S GRACE")
S("GRAÇA PESSOAL","hero.section.personalGrace","PERSONAL GRACE")
S("MAESTRIA","hero.section.mastery","MASTERY")
R('''"heal",
        "Salvação",''','''"heal",
        tx("hero.attr.salvation"),''');T("hero.attr.salvation","Salvação","Salvation")
R('attr("sword", "Poder",','attr("sword", tx("hero.attr.power"),');T("hero.attr.power","Poder","Power")
R('attr("boots", "Passos",','attr("boots", tx("hero.attr.steps"),');T("hero.attr.steps","Passos","Steps")
R('''"wisdom",
        "Sabedoria",''','''"wisdom",
        tx("hero.attr.wisdom"),''');T("hero.attr.wisdom","Sabedoria","Wisdom")
R('''"sling",
        "Alcance",''','''"sling",
        tx("hero.attr.reach"),''');T("hero.attr.reach","Alcance","Reach")
R('(v === "lucifer" ? "Vença o confronto final da Vigília Eterna." : "Desbloqueie na Loja.")','tx(v === "lucifer" ? "hero.unlock.lucifer" : "hero.unlock.store")')
T("hero.unlock.lucifer","Vença o confronto final da Vigília Eterna.","Win the final showdown of the Eternal Vigil.");T("hero.unlock.store","Desbloqueie na Loja.","Unlock it in the Store.")
R('"Bônus: " + H.bonus,','tx("hero.bonus", { bonus: H.bonus }),')
R('''</div><div class="hero-bonus">Bônus: ' +
          H.bonus +
          "</div>" +''','''</div><div class="hero-bonus">' +
          tx("hero.bonus", { bonus: H.bonus }) +
          "</div>" +''')
T("hero.bonus","Bônus: {bonus}","Bonus: {bonus}")
R('gr ? gr.n : "Nenhuma",','gr ? gr.n : tx("hero.noGrace.name"),')
R('gr ? gr.d : "Este herói não tem graça especial.",','gr ? gr.d : tx("hero.noGrace.desc"),')
T("hero.noGrace.name","Nenhuma","None");T("hero.noGrace.desc","Este herói não tem graça especial.","This hero has no special grace.")
R('''<b>NENHUMA</b><div class="hero-muted">Sem passiva, escudo ou cura. Desafio para experientes.</div>\'''','''<b>' + tx("hero.noGraceLib.name") + '</b><div class="hero-muted">' + tx("hero.noGraceLib.desc") + '</div>\'''')
T("hero.noGraceLib.name","NENHUMA","NONE");T("hero.noGraceLib.desc","Sem passiva, escudo ou cura. Desafio para experientes.","No passive, shield or healing. A challenge for veterans.")
R('''<b class="hero-blood">SEM MAESTRIA</b><div class="hero-muted">Sem bônus de classe.</div>\'''','''<b class="hero-blood">' + tx("hero.noMastery.name") + '</b><div class="hero-muted">' + tx("hero.noMastery.desc") + '</div>\'''')
T("hero.noMastery.name","SEM MAESTRIA","NO MASTERY");T("hero.noMastery.desc","Sem bônus de classe.","No class bonus.")
R('''? '<b class="hero-gold">PRÓXIMA M' +
              (l + 1) +
              " · " +
              nx[0].toUpperCase() +
              '</b><div class="hero-muted">' +
              nx[1] +
              " — " +
              MQ[l - 1] +
              " com " +
              X.name +
              "</div>"
              : '<b class="hero-gold">MAESTRIA MÁXIMA</b>');''','''? '<b class="hero-gold">' +
              tx("hero.nextMastery", { n: l + 1, name: nx[0].toUpperCase() }) +
              '</b><div class="hero-muted">' +
              tx("hero.masteryReq", { perk: nx[1], quest: MQ[l - 1], hero: X.name }) +
              "</div>"
              : '<b class="hero-gold">' + tx("hero.maxMastery") + "</b>");''')
T("hero.nextMastery","PRÓXIMA M{n} · {name}","NEXT M{n} · {name}");T("hero.masteryReq","{perk} — {quest} com {hero}","{perk} — {quest} with {hero}");T("hero.maxMastery","MAESTRIA MÁXIMA","MAX MASTERY")
finish("08-selecao-de-heroi")
