import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''      : d + " | Potência ×" + +m.toFixed(2);''','''      : d + " | " + tx("levelUp.desc.power", { value: window.FEI18N.formatNumber(+m.toFixed(2)) });''')
T("levelUp.desc.power","Potência ×{value}","Power ×{value}")
R('''    "Ativas " +
    (g.A ? g.A.length : 0) +
    (activeSkillLimit(g) === Infinity
      ? " (sem limite)"
      : "/" + activeSkillLimit(g));''','''    activeSkillLimit(g) === Infinity
      ? tx("levelUp.actives.unlimited", { count: g.A ? g.A.length : 0 })
      : tx("levelUp.actives.limited", { count: g.A ? g.A.length : 0, max: activeSkillLimit(g) });''')
T("levelUp.actives.unlimited","Ativas {count} (sem limite)","Actives {count} (no limit)")
T("levelUp.actives.limited","Ativas {count}/{max}","Actives {count}/{max}")
R('''const atkLbl = () => "Ataque: " + (save.set.atk ? "Manual" : "Automático");''','''const atkLbl = () => tx(save.set.atk ? "settings.controls.attack.manual" : "settings.controls.attack.auto");''')
T("settings.controls.attack.manual","Ataque: Manual","Attack: Manual")
T("settings.controls.attack.auto","Ataque: Automático","Attack: Automatic")
finish("05-funcoes-de-texto")
