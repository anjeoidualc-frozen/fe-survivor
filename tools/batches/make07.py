import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
import i18n_batch as B
IDS=[("shop","Tesouros do Reino","Treasures of the Kingdom"),("achievements","Testemunhos","Testimonies"),("ranking","Ranking","Leaderboard"),
("settings","Configurações","Settings"),("hero","Escolha seu herói","Choose your hero"),("evolutions","Evoluções de Armas","Weapon Evolutions"),
("worlds","Selecione o Mundo","Select the World"),("daily","Desafio do Dia","Daily Challenge"),("library","Biblioteca","Library"),
("store","Loja","Store"),("modes","Escolha o modo","Choose the mode"),("prep","Preparar a jornada","Prepare for the journey"),
("rate","Avaliar jogo","Rate the game"),("profile","Perfil","Profile"),("xmas","Evento de Natal","Christmas Event")]
# chamadas
R('scr(tx("menu.shop"), renderShop)','scr("shop", renderShop)'); R('scr(tx("menu.achievements"), renderAch)','scr("achievements", renderAch)'); R('scr(tx("menu.ranking"), renderRank)','scr("ranking", renderRank)')
R('scr("Configurações", renderSet)','scr("settings", renderSet)',count=2)
R('scr("Escolha seu herói", renderHeroes)','scr("hero", renderHeroes)'); R('scr("Evoluções de Armas", renderEvoGlossary)','scr("evolutions", renderEvoGlossary)')
R('scr("Selecione o Mundo", renderWorlds)','scr("worlds", renderWorlds)'); R('scr("Desafio do Dia", renderDaily)','scr("daily", renderDaily)')
R('scr("Biblioteca", renderLib)','scr("library", renderLib)'); R('scr("Loja", renderStore)','scr("store", renderStore)',count=4)
R('scr("Escolha o modo", renderModes)','scr("modes", renderModes)'); R('scr("Preparar a jornada", renderPrep)','scr("prep", renderPrep)')
R('scr("Avaliar jogo", renderRate)','scr("rate", renderRate)'); R('scr("Perfil", renderProfile)','scr("profile", renderProfile)'); R('scr("Evento de Natal", renderXmas)','scr("xmas", renderXmas)')
# comparações por texto -> por ID
R('$("#sT") && $("#sT").textContent === "Loja"','SCR.dataset.screen === "store"')
R('$("#sT").textContent === "Perfil"','SCR.dataset.screen === "profile"')
R('$("#sT").textContent === tx("menu.ranking")','SCR.dataset.screen === "ranking"')
R('$("#sT").textContent !== "Evento de Natal"','SCR.dataset.screen !== "xmas"')
# scr(): id estável + título localizado + semente de fundo
R('''  function screenBgHash(s) {''','''  /* IDs estáveis das telas -> título original em português. O texto serve SÓ de semente para escolher o fundo
     (mantém as mesmas imagens de sempre em qualquer idioma); o título visível vem de tx("screen.<id>"). */
  const SCREEN_SEEDS = {
'''+"".join('    %s: "%s",\n'%(i,pt) for i,pt,en in IDS)+'''  };
  function screenBgHash(s) {''')
R('''  function scr(t, fn) {
    $("#sT").textContent = t;
''','''  function scr(id, fn) {
    SCR.dataset.screen = id;
    $("#sT").textContent = tx("screen." + id);
''')
R('SCR.style.setProperty("--scr-bg", screenBgUrl(t));','SCR.style.setProperty("--scr-bg", screenBgUrl(SCREEN_SEEDS[id] || id));')
for i,pt,en in IDS: T("screen."+i,pt,en)
# aria-label "Voltar"
n=B._src.count('aria-label=\\"Voltar\\"'); print("aria Voltar:",n)
if n: 
    B._src=B._src.replace('aria-label=\\"Voltar\\"','aria-label=\\"\' + tx("common.back") + \'\\"')
T("common.back","Voltar","Back")
finish("07-ids-de-tela")
