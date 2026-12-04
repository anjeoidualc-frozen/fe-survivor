import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
LBL=[("Dano","damage","Dano","Damage"),("Vel. de ataque","attackSpeed","Vel. de ataque","Attack speed"),("Vel. de movimento","moveSpeed","Vel. de movimento","Move speed"),
("Alcance de ataque","attackRange","Alcance de ataque","Attack range"),("Alcance de coleta","pickupRange","Alcance de coleta","Pickup range"),("Salvação máx.","maxSalvation","Salvação máx.","Max Salvation"),
("Bloqueio","block","Bloqueio","Block"),("Crítico","crit","Crítico","Critical"),("Fé ganha","faithGained","Fé ganha","Faith gained"),("Redução de dano","damageReduction","Redução de dano","Damage reduction"),
("Área dos ataques","attackArea","Área dos ataques","Attack area"),("Duração dos efeitos","effectDuration","Duração dos efeitos","Effect duration"),("Unidades extras","extraUnits","Unidades extras","Extra units"),
("Sorte","luck","Sorte","Luck"),("Moedas ao fim","coinsAtEnd","Moedas ao fim","Coins at end"),("Vida/aparição demoníaca","demonHealth","Vida/aparição demoníaca","Demon health/spawns"),
("Velocidade demoníaca","demonSpeed","Velocidade demoníaca","Demon speed"),("Ressurreição","resurrection","Ressurreição","Resurrection")]
# os textos em português continuam sendo as CHAVES internas das tabelas (ST_UNIT, ST_ICON, ST_DEFAULT, statRaw);
# o que o jogador vê passa por stLabel(), que traduz.
R('''  function statIconURL(k) {''','''  /* As chaves em português acima são identificadores internos; o texto exibido vem do idioma ativo. */
  const ST_LABEL = {
'''+"".join('    "%s": tx("stats.%s"),\n'%(k,i) for k,i,pt,en in LBL)+'''  };
  const ST_SHORT = {
    Dano: tx("stats.short.damage"),
    "Vel. de ataque": tx("stats.short.attackSpeed"),
    "Vel. de movimento": tx("stats.short.moveSpeed"),
    "Alcance de ataque": tx("stats.short.attackRange"),
  };
  const stLabel = (k) => ST_LABEL[k] || k;
  const stShort = (k) => ST_SHORT[k] || stLabel(k);
  function statIconURL(k) {''')
for k,i,pt,en in LBL: T("stats."+i,pt,en)
T("stats.short.damage","Dano","Damage");T("stats.short.attackSpeed","Vel. ataque","Atk speed");T("stats.short.moveSpeed","Vel. movimento","Move speed");T("stats.short.attackRange","Alcance de ataque","Attack range")
R('''          k +
          "</span><b>" +''','''          stLabel(k) +
          "</span><b>" +''')
R('k.replace("Vel. de ", "Vel. ") +','stShort(k) +')
R('stats.Ressurreição = G.reviveUsed ? "Usada" : "Disponível";','stats.Ressurreição = G.reviveUsed ? tx("stats.reviveUsed") : tx("stats.reviveAvailable");')
T("stats.reviveUsed","Usada","Used");T("stats.reviveAvailable","Disponível","Available")
R('return String(roundGameplayValue(value)).replace(".", ",");','return window.FEI18N.formatNumber(roundGameplayValue(value), { maximumFractionDigits: 3, useGrouping: false });')
R('<span><b>Status do personagem</b>','<span><b>\' + tx("stats.characterStatus") + \'</b>');T("stats.characterStatus","Status do personagem","Character status")
R('"<h4>STATUS</h4>" + statRows','"<h4>" + tx("stats.heading") + "</h4>" + statRows');T("stats.heading","STATUS","STATUS")
finish("20-atributos-da-partida")
