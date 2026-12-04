import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
# --- datas e validação de nome ---
R('''    const p = k.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];''','''    const p = k.split("-");
    /* dd/mm/aaaa em pt-BR; no formato regional do idioma ativo nos demais */
    return window.FEI18N.formatDate(new Date(+p[0], +p[1] - 1, +p[2]), { year: "numeric", month: "2-digit", day: "2-digit" });''')
R('err: "Use no máximo " + PROF.NAME_MAX + " caracteres.",','err: tx("profile.err.max", { max: PROF.NAME_MAX }),')
R('if (!/^[A-Za-zÀ-ÖØ-öø-ÿ0-9 ]+$/.test(name))','if (!/^[\\p{L}\\p{N} ]+$/u.test(name))')
R('err: "Use só letras, números e espaços." };','err: tx("profile.err.chars") };')
R('if ((name.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length < 2)','if ((name.match(/\\p{L}/gu) || []).length < 2)')
R('err: "Inclua pelo menos 2 letras." };','err: tx("profile.err.minLetters") };')
R('err: "Evite repetir o mesmo caractere mais de 3 vezes.",','err: tx("profile.err.repeat"),')
R('err: "Este nome é reservado." };','err: tx("profile.err.reserved") };')
R('err: "Este nome não é permitido. Escolha outro.",','err: tx("profile.err.notAllowed"),')
T("profile.err.max","Use no máximo {max} caracteres.","Use at most {max} characters.");T("profile.err.chars","Use só letras, números e espaços.","Use only letters, numbers and spaces.")
T("profile.err.minLetters","Inclua pelo menos 2 letras.","Include at least 2 letters.");T("profile.err.repeat","Evite repetir o mesmo caractere mais de 3 vezes.","Avoid repeating the same character more than 3 times.")
T("profile.err.reserved","Este nome é reservado.","This name is reserved.");T("profile.err.notAllowed","Este nome não é permitido. Escolha outro.","This name is not allowed. Choose another.")
# --- seletor de ícone ---
R('<h2 id="pfPickT">Escolha seu ícone</h2><p class="sub">Heróis, demônios e chefes</p>','<h2 id="pfPickT">\' + tx("profile.pick.title") + \'</h2><p class="sub">\' + tx("profile.pick.sub") + \'</p>')
R('pf-pick-shop" hidden>Comprar na Loja</button>','pf-pick-shop" hidden>\' + tx("profile.pick.buyInStore") + \'</button>')
T("profile.pick.title","Escolha seu ícone","Choose your icon");T("profile.pick.sub","Heróis, demônios e chefes","Heroes, demons and bosses");T("profile.pick.buyInStore","Comprar na Loja","Buy in the Store")
R('''      ["hero", "Heróis"],
      ["demon", "Demônios"],
      ["boss", "Chefes"],''','''      ["hero", tx("lib.tab.heroes")],
      ["demon", tx("store.icons.demons")],
      ["boss", tx("store.icons.bosses")],''')
R('''        ? "Os ícones dos heróis saem com o herói; o ícone de cada skin sai ao comprar a skin na Loja."
        : "Ícones bloqueados podem ser comprados na Loja.";''','''        ? tx("profile.pick.heroHint")
        : tx("profile.pick.lockedHint");''')
T("profile.pick.heroHint","Os ícones dos heróis saem com o herói; o ícone de cada skin sai ao comprar a skin na Loja.","Hero icons come with the hero; each skin's icon comes with the skin from the Store.")
T("profile.pick.lockedHint","Ícones bloqueados podem ser comprados na Loja.","Locked icons can be bought in the Store.")
R('''              ? "Compre a skin " +
              it.name +
              " na Loja (" +
              n(cost) +
              " moedas) para usar este ícone."
              : it.cat === "hero"
                ? "Libere o herói " + it.name + " para usar este ícone."
                : "Compre este ícone na Loja por " + n(cost) + " moedas.",''','''              ? tx("profile.pick.needSkin", { name: it.name, cost: n(cost) })
              : it.cat === "hero"
                ? tx("profile.pick.needHero", { name: it.name })
                : tx("profile.pick.needIcon", { cost: n(cost) }),''')
T("profile.pick.needSkin","Compre a skin {name} na Loja ({cost} moedas) para usar este ícone.","Buy the {name} skin in the Store ({cost} coins) to use this icon.")
T("profile.pick.needHero","Libere o herói {name} para usar este ícone.","Unlock the hero {name} to use this icon.")
T("profile.pick.needIcon","Compre este ícone na Loja por {cost} moedas.","Buy this icon in the Store for {cost} coins.")
R('aria-label="Nome do personagem"><div class="pf-count">','aria-label="\' + tx("profile.nameField") + \'"><div class="pf-count">')
T("profile.nameField","Nome do personagem","Character name")
R('''      PROF.NAME_MIN +
      " a " +
      PROF.NAME_MAX +
      ' caracteres. Só letras, números e espaços.</div><div class="pf-btns"></div>';''','''      tx("profile.nameHint", { min: PROF.NAME_MIN, max: PROF.NAME_MAX }) +
      '</div><div class="pf-btns"></div>';''')
T("profile.nameHint","{min} a {max} caracteres. Só letras, números e espaços.","{min} to {max} characters. Letters, numbers and spaces only.")
# --- boas-vindas ---
R('<h2 id="pfWelT">Bem-vindo, peregrino!</h2><p class="sub">Como devemos te chamar na jornada?</p>','<h2 id="pfWelT">\' + tx("profile.welcome.title") + \'</h2><p class="sub">\' + tx("profile.welcome.sub") + \'</p>')
R('<p class="pf-wel-note">Você pode mudar o nome e o ícone quando quiser, no Perfil.</p>','<p class="pf-wel-note">\' + tx("profile.welcome.note") + \'</p>')
T("profile.welcome.title","Bem-vindo, peregrino!","Welcome, pilgrim!");T("profile.welcome.sub","Como devemos te chamar na jornada?","What should we call you on the journey?")
T("profile.welcome.note","Você pode mudar o nome e o ícone quando quiser, no Perfil.","You can change your name and icon any time in your Profile.")
R('placeholder: "Seu nome",','placeholder: tx("profile.welcome.placeholder"),');T("profile.welcome.placeholder","Seu nome","Your name")
R('saveLabel: "Começar",','saveLabel: tx("profile.welcome.start"),');T("profile.welcome.start","Começar","Start")
# --- reviver ---
R('<b>Reviver</b><small>assistir anúncio</small>','<b>\' + tx("endScreen.revive") + \'</b><small>\' + tx("endScreen.watchAd") + \'</small>')
T("endScreen.revive","Reviver","Revive");T("endScreen.watchAd","assistir anúncio","watch ad")
R('notify("Não foi possível abrir o link.", "warn");','notify(tx("common.linkError"), "warn");');T("common.linkError","Não foi possível abrir o link.","Could not open the link.")
# --- ranking ---
R('''<div class="rw"><span>Seu melhor tempo <b>' +''','''<div class="rw"><span>' + tx("rank.yourBestTime") + ' <b>' + ''')
R('''"</b><small>Partidas jogadas: " +
      (save.runs || 0) +
      '</small></span></div><div class="rw"><span>Vigília Eterna | melhor tempo <b>' +''','''"</b><small>" + tx("rank.runsPlayed", { count: save.runs || 0 }) +
      '</small></span></div><div class="rw"><span>' + tx("rank.vigilBest") + ' <b>' +''')
R('''<div class="hdg">SUAS MELHORES PARTIDAS</div>' +''','''<div class="hdg">' + tx("rank.yourBestRuns") + '</div>' +''')
R('''(r.w ? " (vitória)" : "") +
              "<small>" +
              r.k +
              " abates | nível " +
              r.l +
              " | " +''','''(r.w ? " " + tx("rank.victory") : "") +
              "<small>" +
              tx("rank.runLine", { kills: r.k, level: r.l }) +
              " | " +''')
R('''<small>Jogue uma partida para registrar seus recordes.</small>''','''<small>' + tx("rank.playToRecord") + '</small>''')
R('''<small>O ranking mundial e as conquistas do Google Play Games ficam disponíveis no aplicativo Android.</small>''','''<small>' + tx("rank.androidOnly") + '</small>''')
R('"Não foi possível entrar agora. Tente de novo mais tarde." +','tx("rank.signInFail") +')
R('"Não foi possível abrir o Google Play Games." +','tx("rank.openFail") +')
R('add("Ranking: Vigília Eterna - melhor tempo", () =>','add(tx("rank.gp.vigilTime"), () =>')
R('add("Ranking: Amanhecer - mais abates", () =>','add(tx("rank.gp.kills"), () =>')
R('add("Ranking: Amanhecer - maior nível", () =>','add(tx("rank.gp.level"), () =>')
R('add("Conquistas", () => FePGS.showAch().then(gpFail));','add(tx("profile.tile.achievements"), () => FePGS.showAch().then(gpFail));')
R('''          ? "Google Play Games conectado"
          : "Google Play Games indisponível. Você pode entrar depois, em Ranking.",''','''          ? tx("rank.gp.connected")
          : tx("rank.gp.unavailable"),''')
for k,pt,en in [("yourBestTime","Seu melhor tempo","Your best time"),("runsPlayed","Partidas jogadas: {count}","Runs played: {count}"),("vigilBest","Vigília Eterna | melhor tempo","Eternal Vigil | best time"),
 ("yourBestRuns","SUAS MELHORES PARTIDAS","YOUR BEST RUNS"),("victory","(vitória)","(victory)"),("runLine","{kills} abates | nível {level}","{kills} kills | level {level}"),
 ("playToRecord","Jogue uma partida para registrar seus recordes.","Play a run to record your bests."),
 ("androidOnly","O ranking mundial e as conquistas do Google Play Games ficam disponíveis no aplicativo Android.","The world leaderboard and Google Play Games achievements are available in the Android app."),
 ("signInFail","Não foi possível entrar agora. Tente de novo mais tarde.","Could not sign in right now. Try again later."),("openFail","Não foi possível abrir o Google Play Games.","Could not open Google Play Games.")]:
    T("rank."+k,pt,en)
T("rank.gp.vigilTime","Ranking: Vigília Eterna - melhor tempo","Leaderboard: Eternal Vigil - best time");T("rank.gp.kills","Ranking: Amanhecer - mais abates","Leaderboard: Dawn - most kills")
T("rank.gp.level","Ranking: Amanhecer - maior nível","Leaderboard: Dawn - highest level");T("rank.gp.connected","Google Play Games conectado","Google Play Games connected")
T("rank.gp.unavailable","Google Play Games indisponível. Você pode entrar depois, em Ranking.","Google Play Games unavailable. You can sign in later, under Leaderboard.")
# --- avaliação ---
R('<h2>Está gostando do jogo?</h2><p class="sub">Avalie o Fé Survivor na Play Store</p>','<h2>\' + tx("rate.title") + \'</h2><p class="sub">\' + tx("rate.sub") + \'</p>')
R('id="rtYes">Avaliar</button><button type="button" class="btn alt" id="rtNo">Agora não</button>','id="rtYes">\' + tx("rate.yes") + \'</button><button type="button" class="btn alt" id="rtNo">\' + tx("common.notNow") + \'</button>')
T("rate.title","Está gostando do jogo?","Enjoying the game?");T("rate.sub","Avalie o Fé Survivor na Play Store","Rate Fé Survivor on the Play Store");T("rate.yes","Avaliar","Rate")
finish("19-nome-ranking-avaliacao")
