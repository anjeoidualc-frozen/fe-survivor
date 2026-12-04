import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''"dawn",
      "Amanhecer",
      "Modo padrão. Sobreviva 10 minutos de noite, derrote os 5 chefes e vença ao amanhecer.",''','''"dawn",
      tx("modes.dawn.name"),
      tx("modes.dawn.desc"),''')
T("modes.dawn.name","Amanhecer","Dawn");T("modes.dawn.desc","Modo padrão. Sobreviva 10 minutos de noite, derrote os 5 chefes e vença ao amanhecer.","Standard mode. Survive 10 minutes of night, defeat the 5 bosses and win at dawn.")
R('''"vigil",
      "Vigília Eterna",
      "Sem amanhecer: a partida só acaba com a morte. Os chefes voltam a cada 90 s, os inimigos ficam mais fortes sem parar e o limite sobe para 6 armas, 6 dons e 3 habilidades ativas. A Fé cresce mais devagar. Sobreviva o máximo que puder.",
      unl ? "ok" : "lk",
      "Vença o Amanhecer",''','''"vigil",
      tx("modes.vigil.name"),
      tx("modes.vigil.desc"),
      unl ? "ok" : "lk",
      tx("modes.vigil.unlockHint"),''')
T("modes.vigil.name","Vigília Eterna","Eternal Vigil")
T("modes.vigil.desc","Sem amanhecer: a partida só acaba com a morte. Os chefes voltam a cada 90 s, os inimigos ficam mais fortes sem parar e o limite sobe para 6 armas, 6 dons e 3 habilidades ativas. A Fé cresce mais devagar. Sobreviva o máximo que puder.","No dawn: the run only ends in death. Bosses return every 90 s, enemies keep growing stronger and the limit rises to 6 weapons, 6 gifts and 3 active abilities. Faith grows more slowly. Survive as long as you can.")
T("modes.vigil.unlockHint","Vença o Amanhecer","Win at Dawn")
R('''            "Vença o Amanhecer uma vez para liberar a Vigília Eterna.",''','''            tx("modes.vigil.locked"),''')
T("modes.vigil.locked","Vença o Amanhecer uma vez para liberar a Vigília Eterna.","Win at Dawn once to unlock the Eternal Vigil.")
R('''"upcoming",
      "Em breve",
      "Um novo modo está em preparação.",''','''"upcoming",
      tx("modes.upcoming.name"),
      tx("modes.upcoming.desc"),''')
T("modes.upcoming.name","Em breve","Coming soon");T("modes.upcoming.desc","Um novo modo está em preparação.","A new mode is in the works.")
R('''<span class="mc-play">Jogar</span>\'''','''<span class="mc-play">' + tx("modes.play") + '</span>\'''');T("modes.play","Jogar","Play")
R('''<span class="uic i-play"></span> Continuar</button></div><div id="prepH">''','''<span class="uic i-play"></span> ' + tx("common.continue") + '</button></div><div id="prepH">''');T("common.continue","Continuar","Continue")
finish("09-modos-e-preparacao")
