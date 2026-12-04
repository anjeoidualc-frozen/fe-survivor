import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
# --- cartão de árvore ---
R('''<i>ÁRVORE</i><em>3 caminhos</em>''','''<i>' + tx("lib.tree.label") + '</i><em>' + tx("lib.tree.paths") + '</em>''')
T("lib.tree.label","ÁRVORE","TREE");T("lib.tree.paths","3 caminhos","3 paths")
R('''    (e.g === "w" ? "Arma" : e.g === "p" ? "Dom" : "Habilidade ativa") +
    " | Nv " +
    e.max +
    "</span>";''','''    tx(e.g === "w" ? "lib.tree.kindWeapon" : e.g === "p" ? "lib.tree.kindGift" : "lib.tree.kindActive") +
    " | " +
    tx("hero.levelShort", { level: e.max }) +
    "</span>";''')
T("lib.tree.kindWeapon","Arma","Weapon");T("lib.tree.kindGift","Dom","Gift");T("lib.tree.kindActive","Habilidade ativa","Active ability")
# --- recomendações ---
R('''        .join(" e ");
      return "Recomendado: completa a Evolução Suprema de " + nomes;''','''        .join(tx("lib.and"));
      return tx("lib.recommended", { name: nomes });''');T("lib.and"," e "," and ")
R('''      return (
        "Recomendado: com " +
        PASSIVES[E.dom].name +
        " na build, completa a Evolução Suprema"
      );''','''      return tx("lib.recommendedWith", { gift: PASSIVES[E.dom].name });''')
T("lib.recommendedWith","Recomendado: com {gift} na build, completa a Evolução Suprema","Recommended: with {gift} in your build, completes the Supreme Evolution")
# --- painel de detalhes ---
R('''      e.g === "b"
        ? "Ataques"
        : e.g === "d"
          ? "Sobre"
          : e.g === "h"
            ? "Perfil"
            : "Evolução";''','''      tx(e.g === "b" ? "lib.detail.attacks" : e.g === "d" ? "lib.detail.about" : e.g === "h" ? "lib.detail.profile" : "lib.detail.evolution");''')
T("lib.detail.attacks","Ataques","Attacks");T("lib.detail.about","Sobre","About");T("lib.detail.profile","Perfil","Profile");T("lib.detail.evolution","Evolução","Evolution")
R('''<span class="uic i-lock"></span> Bloqueado | ' + e.tag''','''<span class="uic i-lock"></span> ' + tx("hero.locked") + " | " + e.tag''')
R('''e.tag + " | Maestria Nv " + mlv(e.id)''','''e.tag + " | " + tx("hero.masteryLevel", { level: mlv(e.id) })''')
R('''<h4>ARMA INICIAL</h4><div class="ld-hero-weapon">''','''<h4>' + tx("hero.section.startWeapon") + '</h4><div class="ld-hero-weapon">''')
R('''(e.H.startLvl ? " <em>Nv " + e.H.startLvl + "</em>" : "")''','''(e.H.startLvl ? " <em>" + tx("hero.levelShort", { level: e.H.startLvl }) + "</em>" : "")''')
R('''<h4>GRAÇA PESSOAL</h4><b>''','''<h4>' + tx("hero.section.personalGrace") + '</h4><b>''')
R('''<h4>MAESTRIA</h4>' +''','''<h4>' + tx("hero.section.mastery") + '</h4>' +''')
R('''? '<b>Sem maestria</b><div class="ld-hero-muted">Herói de desafio — sem bônus de classe.</div>\'''','''? '<b>' + tx("lib.detail.noMastery") + '</b><div class="ld-hero-muted">' + tx("lib.detail.challengeHero") + '</div>\'''')
T("lib.detail.noMastery","Sem maestria","No mastery");T("lib.detail.challengeHero","Herói de desafio — sem bônus de classe.","Challenge hero — no class bonus.")
R('''data-act="story">História</button><button type="button" class="mb ld-act" data-act="skins">Aparências</button>''','''data-act="story">' + tx("lib.detail.story") + '</button><button type="button" class="mb ld-act" data-act="skins">' + tx("lib.detail.skins") + '</button>''')
T("lib.detail.story","História","Story");T("lib.detail.skins","Aparências","Appearances")
R('''<h4>ATRIBUTOS</h4><div class="ld-stats">''','''<h4>' + tx("hero.section.attributes") + '</h4><div class="ld-stats">''')
R('aria-label="Anterior"','aria-label="\' + tx("common.previous") + \'"',count=2);T("common.previous","Anterior","Previous")
R('aria-label="Próximo"','aria-label="\' + tx("common.next") + \'"',count=2);T("common.next","Próximo","Next")
R('<div class="ld-close">Toque fora da carta para fechar</div>','<div class="ld-close">\' + tx("lib.detail.tapOutsideCard") + \'</div>');T("lib.detail.tapOutsideCard","Toque fora da carta para fechar","Tap outside the card to close")
R('<div class="ld-close">Toque fora para fechar</div>','<div class="ld-close">\' + tx("lib.detail.tapOutside") + \'</div>');T("lib.detail.tapOutside","Toque fora para fechar","Tap outside to close")
# --- prévia da árvore ---
R('''      category =
        e.g === "w" ? "Arma" : e.g === "p" ? "Dom" : "Habilidade ativa";''','''      category = tx(e.g === "w" ? "lib.tree.kindWeapon" : e.g === "p" ? "lib.tree.kindGift" : "lib.tree.kindActive");''')
R('''<img alt="Ícone do caminho ' +
          path.name +
          '" src="' +''','''<img alt="' + tx("lib.tree.pathIconAlt", { name: path.name }) + '" src="' +''')
T("lib.tree.pathIconAlt","Ícone do caminho {name}","Path icon: {name}")
R('''<div class="lt-branch-kicker">CAMINHO ' +
          (n + 1) +
          " | EVOLUÇÃO</div>" +''','''<div class="lt-branch-kicker">' + tx("lib.tree.pathKicker", { n: n + 1 }) + "</div>" +''')
T("lib.tree.pathKicker","CAMINHO {n} | EVOLUÇÃO","PATH {n} | EVOLUTION")
R('''<span aria-hidden="true">↓</span> DESPERTA A MAESTRIA</div>' +''','''<span aria-hidden="true">↓</span> ' + tx("lib.tree.awakensMastery") + '</div>' +''')
T("lib.tree.awakensMastery","DESPERTA A MAESTRIA","AWAKENS THE MASTERY")
R('''<img alt="Ícone de Maestria ' +
          path.node.name +
          '" src="' +''','''<img alt="' + tx("lib.tree.masteryIconAlt", { name: path.node.name }) + '" src="' +''')
T("lib.tree.masteryIconAlt","Ícone de Maestria {name}","Mastery icon: {name}")
R('''✦ MAESTRIA LENDÁRIA ✦</span><b>''','''' + tx("lib.tag.mastery") + '</span><b>''')
T("lib.tag.mastery","✦ MAESTRIA LENDÁRIA ✦","✦ LEGENDARY MASTERY ✦")
R('''      "A árvore é desbloqueada ao atingir o nível máximo (" +
      e.max +
      ") de " +
      e.name +
      ". Escolha apenas um dos três caminhos nesta partida. Depois, a carta de Maestria desse caminho volta às escolhas seguintes até ser selecionada.";''','''      tx("lib.tree.unlockText", { max: e.max, name: e.name });''')
T("lib.tree.unlockText","A árvore é desbloqueada ao atingir o nível máximo ({max}) de {name}. Escolha apenas um dos três caminhos nesta partida. Depois, a carta de Maestria desse caminho volta às escolhas seguintes até ser selecionada.","The tree unlocks when {name} reaches its maximum level ({max}). Choose only one of the three paths this run. After that, that path's Mastery card returns in later choices until it is picked.")
R('''      category +
      " | PRÉVIA DA ÁRVORE</div><h3>" +''','''      tx("lib.tree.preview", { category: category }) +
      "</div><h3>" +''')
T("lib.tree.preview","{category} | PRÉVIA DA ÁRVORE","{category} | TREE PREVIEW")
R('''<div class="lt-unlock"><b>Como desbloquear</b><span>''','''<div class="lt-unlock"><b>' + tx("lib.stat.howToUnlock") + '</b><span>''')
R('''<h4>ESCOLHA SEU CAMINHO</h4><span>3 rotas | 1 escolha por partida</span></div>''','''<h4>' + tx("lib.tree.choosePath") + '</h4><span>' + tx("lib.tree.routesNote") + '</span></div>''')
T("lib.tree.choosePath","ESCOLHA SEU CAMINHO","CHOOSE YOUR PATH");T("lib.tree.routesNote","3 rotas | 1 escolha por partida","3 routes | 1 choice per run")
R('''<div class="lt-footnote">Esta é uma biblioteca de consulta. As melhorias são aplicadas durante a partida quando você escolhe as cartas correspondentes.</div>''','''<div class="lt-footnote">' + tx("lib.tree.footnote") + '</div>''')
T("lib.tree.footnote","Esta é uma biblioteca de consulta. As melhorias são aplicadas durante a partida quando você escolhe as cartas correspondentes.","This is a reference library. Upgrades are applied during a run when you pick the matching cards.")
finish("18-painel-de-detalhes")
