import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
# ---------------- Como jogar ----------------
R('''  const HLP_KEYS =
    '<div class="hr"><b>Mover</b><span>' +
    K("W", "A", "S", "D") +
    "<small>ou setas</small></span></div>" +
    '<div class="hr"><b>Mirar e atacar</b><span>Automático: as armas acertam o demônio mais próximo.<small>Para mirar com o mouse, ative o modo Manual em Configurações e clique.</small></span></div>' +
    '<div class="hr"><b>Habilidade ativa</b><span>' +
    K("Espaço") +
    "<small>usa a habilidade selecionada | " +
    K("Q", "E") +
    " trocam</small></span></div>" +
    '<div class="hr"><b>Escolher bênção</b><span>' +
    K("1", "2", "3") +
    "<small>" +
    "ou clique na carta | Banir remove uma opção desta partida e Pular continua sem escolher; ambos têm usos limitados." +
    "</small></span></div>" +
    '<div class="hr"><b>Pausar</b><span>' +''','''  const HLP_KEYS =
    '<div class="hr"><b>' + tx("help.keys.move.title") + "</b><span>" +
    K("W", "A", "S", "D") +
    "<small>" + tx("help.keys.move.alt") + "</small></span></div>" +
    '<div class="hr"><b>' + tx("help.aim.title") + "</b><span>" + tx("help.keys.aim.body") + "<small>" + tx("help.keys.aim.note") + "</small></span></div>" +
    '<div class="hr"><b>' + tx("help.keys.active.title") + "</b><span>" +
    K(tx("help.keys.space")) +
    "<small>" + tx("help.keys.active.note", { keys: K("Q", "E") }) + "</small></span></div>" +
    '<div class="hr"><b>' + tx("help.keys.bless.title") + "</b><span>" +
    K("1", "2", "3") +
    "<small>" +
    tx("help.keys.bless.note") +
    "</small></span></div>" +
    '<div class="hr"><b>' + tx("help.pause") + "</b><span>" +''')
R('''  const HLP_TOUCH =
    '<div class="hr"><b>Mover</b><span>Arraste o dedo no <b class="jl-move">lado esquerdo</b> da tela.<small class="jl-note">O joystick aparece onde você toca.</small></span></div>' +
    '<div class="hr"><b>Mirar e atirar</b><span>Arraste no <b class="jl-aim">lado direito</b>: a arma mira e atira para onde você arrasta. Um toque atira para a frente.<small>Em Configurações, o Ataque pode ser Automático (toque em qualquer lugar para mover).</small></span></div>' +
    '<div class="hr"><b>Habilidades ativas</b><span>Toque nos botões grandes <b class="jl-acts">à direita</b> da tela, perto do polegar.</span></div>' +
    '<div class="hr"><b>Bênçãos</b><span>' +
    "A cada nível, toque na carta que quiser. Use Banir para remover uma opção desta partida ou Pular para continuar sem escolher; ambos têm usos limitados." +
    "</span></div>" +
    '<div class="hr"><b>Pausar</b><span>Botão <i class="kc">II</i> no canto superior ou o botão Voltar do Android.</span></div>';''','''  const HLP_TOUCH =
    '<div class="hr"><b>' + tx("help.keys.move.title") + "</b><span>" + tx("help.touch.move.body", { side: '<b class="jl-move">' + tx("help.side.left") + "</b>" }) + '<small class="jl-note">' + tx("help.joystick.floating") + "</small></span></div>" +
    '<div class="hr"><b>' + tx("help.touch.aim.title") + "</b><span>" + tx("help.touch.aim.body", { side: '<b class="jl-aim">' + tx("help.side.right") + "</b>" }) + "<small>" + tx("help.touch.aim.note") + "</small></span></div>" +
    '<div class="hr"><b>' + tx("help.touch.acts.title") + "</b><span>" + tx("help.touch.acts.body", { side: '<b class="jl-acts">' + tx("help.at.right") + "</b>" }) + "</span></div>" +
    '<div class="hr"><b>' + tx("help.touch.bless.title") + "</b><span>" +
    tx("help.touch.bless.body") +
    "</span></div>" +
    '<div class="hr"><b>' + tx("help.pause") + "</b><span>" + tx("help.touch.pause.body", { key: '<i class="kc">II</i>' }) + "</span></div>";''')
R('''  const HLP_OBJ =
    '<div class="hg"><b>Objetivo:</b> resista até o amanhecer (ou, na Vigília Eterna, sobreviva o máximo que puder). Sobreviva 10 minutos de noite, derrote demônios para ganhar Fé, escolha uma bênção a cada nível e vença os chefes para ganhar a Arca da Aliança.</div>';''','''  const HLP_OBJ =
    '<div class="hg"><b>' + tx("help.objective.label") + "</b> " + tx("help.objective.body") + "</div>";''')
R('''<div class="ov-in hlp"><h2>Como jogar</h2>' +''','''<div class="ov-in hlp"><h2>' + tx("settings.access.howToPlay.title") + '</h2>' +''')
R('''id="hOk" class="btn" type="button">Entendi!</button>''','''id="hOk" class="btn" type="button">' + tx("help.gotIt") + '</button>''')
R('''      q(".jl-move", joyRight() ? "lado direito" : "lado esquerdo");
      q(".jl-aim", joyRight() ? "lado esquerdo" : "lado direito");
      q(".jl-acts", joyRight() ? "à esquerda" : "à direita");''','''      q(".jl-move", tx(joyRight() ? "help.side.right" : "help.side.left"));
      q(".jl-aim", tx(joyRight() ? "help.side.left" : "help.side.right"));
      q(".jl-acts", tx(joyRight() ? "help.at.left" : "help.at.right"));''')
R('''          ? "O joystick fica sempre no mesmo lugar: comece o toque nele."
          : "O joystick aparece onde você toca.",''','''          ? tx("help.joystick.fixed")
          : tx("help.joystick.floating"),''')
for k,pt,en in [("keys.move.title","Mover","Move"),("keys.move.alt","ou setas","or arrow keys"),("aim.title","Mirar e atacar","Aim and attack"),
 ("keys.aim.body","Automático: as armas acertam o demônio mais próximo.","Automatic: your weapons hit the nearest demon."),
 ("keys.aim.note","Para mirar com o mouse, ative o modo Manual em Configurações e clique.","To aim with the mouse, turn on Manual mode in Settings and click."),
 ("keys.active.title","Habilidade ativa","Active ability"),("keys.space","Espaço","Space"),("keys.active.note","usa a habilidade selecionada | {keys} trocam","uses the selected ability | {keys} switch"),
 ("keys.bless.title","Escolher bênção","Choose a blessing"),("keys.bless.note","ou clique na carta | Banir remove uma opção desta partida e Pular continua sem escolher; ambos têm usos limitados.","or click the card | Banish removes an option for this run and Skip continues without choosing; both have limited uses."),
 ("pause","Pausar","Pause"),("touch.move.body","Arraste o dedo no {side} da tela.","Drag your finger on the {side} of the screen."),
 ("touch.aim.title","Mirar e atirar","Aim and fire"),("touch.aim.body","Arraste no {side}: a arma mira e atira para onde você arrasta. Um toque atira para a frente.","Drag on the {side}: your weapon aims and fires where you drag. A tap fires forward."),
 ("touch.aim.note","Em Configurações, o Ataque pode ser Automático (toque em qualquer lugar para mover).","In Settings, Attack can be Automatic (tap anywhere to move)."),
 ("touch.acts.title","Habilidades ativas","Active abilities"),("touch.acts.body","Toque nos botões grandes {side} da tela, perto do polegar.","Tap the large buttons {side} of the screen, near your thumb."),
 ("touch.bless.title","Bênçãos","Blessings"),("touch.bless.body","A cada nível, toque na carta que quiser. Use Banir para remover uma opção desta partida ou Pular para continuar sem escolher; ambos têm usos limitados.","At each level, tap the card you want. Use Banish to remove an option for this run or Skip to continue without choosing; both have limited uses."),
 ("touch.pause.body","Botão {key} no canto superior ou o botão Voltar do Android.","The {key} button in the top corner or the Android Back button."),
 ("objective.label","Objetivo:","Objective:"),("objective.body","resista até o amanhecer (ou, na Vigília Eterna, sobreviva o máximo que puder). Sobreviva 10 minutos de noite, derrote demônios para ganhar Fé, escolha uma bênção a cada nível e vença os chefes para ganhar a Arca da Aliança.","hold out until dawn (or, in the Eternal Vigil, survive as long as you can). Survive 10 minutes of night, defeat demons to earn Faith, pick a blessing at each level and beat the bosses to earn the Ark of the Covenant."),
 ("gotIt","Entendi!","Got it!"),("side.right","lado direito","right side"),("side.left","lado esquerdo","left side"),("at.left","à esquerda","on the left"),("at.right","à direita","on the right"),
 ("joystick.fixed","O joystick fica sempre no mesmo lugar: comece o toque nele.","The joystick always stays in the same place: start your touch on it."),("joystick.floating","O joystick aparece onde você toca.","The joystick appears where you touch.")]:
    T("help."+k,pt,en)
# ---------------- herói desbloqueado ----------------
R('''        ["u" + k, HX[k].name + " desbloqueado!", "Escolha-o na tela de Herói"],
        { h: "NOVO HERÓI" },''','''        ["u" + k, tx("hero.unlocked.title", { name: HX[k].name }), tx("hero.unlocked.sub")],
        { h: tx("hero.unlocked.badge") },''')
T("hero.unlocked.title","{name} desbloqueado!","{name} unlocked!");T("hero.unlocked.sub","Escolha-o na tela de Herói","Pick it on the Hero screen");T("hero.unlocked.badge","NOVO HERÓI","NEW HERO")
R('''<span class="uic i-play"></span> Assistir anúncio (' +
        (save.adw[v] || 0) +
        "/" +
        U.ads +
        ")";''','''<span class="uic i-play"></span> ' + tx("hero.watchAd", { n: save.adw[v] || 0, total: U.ads });''')
T("hero.watchAd","Assistir anúncio ({n}/{total})","Watch ad ({n}/{total})")
R('''<small class="hero-wallet">Você tem ' +
        save.coins +
        " moedas" +
        (avg
          ? " | média de " + avg + " por partida (" + c.n + " partidas)"
          : "") +
        "</small>",''','''<small class="hero-wallet">' +
        tx("hero.wallet", { coins: save.coins }) +
        (avg ? tx("hero.walletAvg", { avg: avg, runs: c.n }) : "") +
        "</small>",''')
T("hero.wallet","Você tem {coins} moedas","You have {coins} coins");T("hero.walletAvg"," | média de {avg} por partida ({runs} partidas)"," | average of {avg} per run ({runs} runs)")
finish("25-como-jogar-e-heroi-desbloqueado")
