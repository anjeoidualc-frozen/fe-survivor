import sys,os,re; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
import i18n_batch as B
EN={
"sharpen":("Sharpen the Sword","+5% damage"),"vigor":("Vigor of Faith","+1 max Salvation"),"feet":("Swift Feet","+3% speed"),"discern":("Discernment","+5% Faith gained"),
"greed":("Generosity","+10% coins"),"area":("Reach of Light","+4% weapon area"),"skin":("Iron Skin","−1 damage taken (min. 1)"),"crit":("True Strike","+2% critical chance"),
"magnet":("Magnet of Grace","+17% pickup range"),
"k_blade":("Blazing Blade","+10% damage on all weapons."),"k_crit":("Holy Eye","+6% critical chance. Critical hits deal 2.5× damage instead of 2×."),
"k_wrath":("Wrath of the Righteous","On kill, deal +15% damage for 2 s."),"a1_exec":("Judgment","+20% damage against enemies below 30% health."),
"a1_tempo":("Sacred Cadence","Your weapons fire 8% faster."),"a2_area":("Reach of Light","+10% weapon area and range."),"a2_kb":("Divine Impact","Hits push enemies 40% farther."),
"a3_sede":("Thirst for Justice","Each kill restores 1 Salvation (max 4 per second)."),"a3_guil":("Sudden Judgment","Enemies below 20% health have a 5% chance to drop instantly. Does not affect bosses."),
"k_fort":("Fortress of Faith","+20% of the hero's base Salvation."),"k_thorn":("Crown of Thorns","When hit, reflects 4 damage to nearby enemies."),"k_mercy":("Mercy","Restores 10 Salvation every 8 s."),
"d1_block":("Breastplate of Faith","+7% chance to block hits."),"d1_dr":("Iron Skin","−3 damage taken (minimum 40% of the hit)."),
"d2_refuge":("Refuge","After being hit, you are invulnerable for 1.0 s (instead of 0.8 s)."),"d2_vigor":("Vigor of Faith","+15% of the hero's base Salvation."),
"d3_divine":("Divine Shield","Every 30 s, you are invulnerable for 2 s."),"d3_aura":("Sacred Aura","Nearby enemies lose 2 health per second."),
"k_ascend":("Ascension","+8% movement speed."),"k_grace":("Abundant Grace","+10% Faith gained and +10% coins."),"k_pilgrim":("Pilgrim","+3% speed and +20% pickup range."),
"u1_magnet":("Magnet of Grace","+15% pickup range."),"u1_wisdom":("Wisdom","+10% Faith gained."),"u2_tithe":("Tithe","+20% coins at the end of the run."),
"u2_swift":("Light Steps","+6% movement speed."),"u3_acc":("Accumulated Judgment","Every 20 kills, your next hit deals 50% more."),
"u3_harvest":("Harvest","3% chance for each kill to yield 1 extra coin (cap of 30 base coins per run).")}
pat=re.compile(r'(\[\s*"(\w+)",\s*)"([^"\n]+)"(,\s*)"([^"\n]+)"(,\s*(?:"\w+"|\d+))',re.S)
done=set()
def sub(m):
    i=m.group(2)
    assert i in EN, i
    done.add(i)
    T("runes.%s.name"%i,m.group(3),EN[i][0]); T("runes.%s.desc"%i,m.group(5),EN[i][1])
    return '%stx("runes.%s.name")%stx("runes.%s.desc")%s'%(m.group(1),i,m.group(4),i,m.group(6))
a=B._src.index('const LEGACY_SHOP = ['); b=B._src.index('const RT_COST')
B._src=B._src[:a]+pat.sub(sub,B._src[a:b])+B._src[b:]
c=B._src.index('atk: {\n      title:'); e=B._src.index('const RT_ICONS')
B._src=B._src[:c]+pat.sub(sub,B._src[c:e])+B._src[e:]
assert done==set(EN), set(EN)-done
R('title: "Defesa",','title: tx("runes.branch.def"),');T("runes.branch.def","Defesa","Defense")
R('title: "Utilidade",','title: tx("runes.branch.util"),');T("runes.branch.util","Utilidade","Utility")
R('''    key: "Pedra-chave",
    t1: "Nível 1",
    t2: "Nível 2",
    t3: "Nível 3",''','''    key: tx("runes.tier.key"),
    t1: tx("runes.tier.t1"),
    t2: tx("runes.tier.t2"),
    t3: tx("runes.tier.t3"),''')
T("runes.tier.key","Pedra-chave","Keystone");T("runes.tier.t1","Nível 1","Tier 1");T("runes.tier.t2","Nível 2","Tier 2");T("runes.tier.t3","Nível 3","Tier 3")
R('''      "CONTROLE DAS BÊNÇÃOS" +''','''      tx("runes.choiceControl.title") +''')
R('''      "Aprimoramentos permanentes do ramo Utilidade | cada nível concede +1 uso por partida." +''','''      tx("runes.choiceControl.sub") +''')
T("runes.choiceControl.title","CONTROLE DAS BÊNÇÃOS","BLESSING CONTROLS");T("runes.choiceControl.sub","Aprimoramentos permanentes do ramo Utilidade | cada nível concede +1 uso por partida.","Permanent upgrades from the Utility branch | each level grants +1 use per run.")
R('''        "BANIR",
        "Remove uma bênção das próximas escolhas desta partida.",''','''        tx("choiceTools.banish"),
        tx("choiceTools.banishTitle"),''')
R('''        "PULAR",
        "Encerra esta escolha sem selecionar uma bênção e concede um pouco de XP.",''','''        tx("choiceTools.skip"),
        tx("runes.choiceControl.skipDesc"),''')
T("runes.choiceControl.skipDesc","Encerra esta escolha sem selecionar uma bênção e concede um pouco de XP.","Ends this choice without picking a blessing and grants a little XP.")
R('''        label +
        " | " +
        uses +
        "/" +
        CHOICE_TOOL_MAX_USES +
        " usos</b><small>" +''','''        label +
        " | " +
        tx("runes.choiceControl.uses", { uses: uses, max: CHOICE_TOOL_MAX_USES }) +
        "</b><small>" +''')
T("runes.choiceControl.uses","{uses}/{max} usos","{uses}/{max} uses")
R('(maxed ? "MÁX." : "↑ " + cost) +','(maxed ? tx("common.max") : "↑ " + cost) +');T("common.max","MÁX.","MAX")
finish("21-runas-e-melhorias")
