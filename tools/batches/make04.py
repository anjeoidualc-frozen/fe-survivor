import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''      pd.kind === "slingTree"
        ? "A Funda de Davi evoluiu!"
        : pd.kind === "weaponTree"
          ? WEAPONS[pd.id].name + " evoluiu!"
          : pd.kind === "passiveTree"
            ? PASSIVES[pd.id].name + " despertou!"
            : pd.kind === "activeTree"
              ? ACT[pd.id].n + " evoluiu!"
              : pd.kind === "ark"
                ? "Bênção da Arca"
                : pd.kind === "start"
                  ? "Bênção inicial"
                  : (pd.rev ? "Renascido! Nível " : "Fé aumentou! Nível ") +
                  pd.n;''','''      pd.kind === "slingTree"
        ? tx("levelUp.title.slingEvolved")
        : pd.kind === "weaponTree"
          ? tx("levelUp.title.evolved", { name: WEAPONS[pd.id].name })
          : pd.kind === "passiveTree"
            ? tx("levelUp.title.awakened", { name: PASSIVES[pd.id].name })
            : pd.kind === "activeTree"
              ? tx("levelUp.title.evolved", { name: ACT[pd.id].n })
              : pd.kind === "ark"
                ? tx("levelUp.title.ark")
                : pd.kind === "start"
                  ? tx("levelUp.title.start")
                  : tx(pd.rev ? "levelUp.title.reborn" : "levelUp.title.levelUp", { level: pd.n });''')
T("levelUp.title.slingEvolved","A Funda de Davi evoluiu!","David's Sling has evolved!")
T("levelUp.title.evolved","{name} evoluiu!","{name} has evolved!")
T("levelUp.title.awakened","{name} despertou!","{name} has awakened!")
T("levelUp.title.ark","Bênção da Arca","Blessing of the Ark")
T("levelUp.title.start","Bênção inicial","Starting Blessing")
T("levelUp.title.reborn","Renascido! Nível {level}","Reborn! Level {level}")
T("levelUp.title.levelUp","Fé aumentou! Nível {level}","Faith increased! Level {level}")
R('''        ? "Escolha um caminho para a sua Funda. Você só poderá seguir um nesta partida."
        : ["weaponTree", "passiveTree", "activeTree"].includes(pd.kind)
          ? "Escolha uma rota. A maestria do caminho aparecerá em uma próxima escolha."
          : "Armas " +
          wcN +
          "/" +
          SLOT_W +
          " | Dons " +
          pcN +
          "/" +
          SLOT_P +
          " | " +
          activeSkillCountLabel(G) +
          " — as cartas que você ignorar demoram a voltar";''','''        ? tx("levelUp.sub.sling")
        : ["weaponTree", "passiveTree", "activeTree"].includes(pd.kind)
          ? tx("levelUp.sub.route")
          : tx("levelUp.sub.slots", {
            weapons: wcN,
            weaponSlots: SLOT_W,
            gifts: pcN,
            giftSlots: SLOT_P,
            actives: activeSkillCountLabel(G),
          });''')
T("levelUp.sub.sling","Escolha um caminho para a sua Funda. Você só poderá seguir um nesta partida.","Choose a path for your Sling. You can only follow one this run.")
T("levelUp.sub.route","Escolha uma rota. A maestria do caminho aparecerá em uma próxima escolha.","Choose a route. The path's mastery will appear in a later choice.")
T("levelUp.sub.slots","Armas {weapons}/{weaponSlots} | Dons {gifts}/{giftSlots} | {actives} — as cartas que você ignorar demoram a voltar","Weapons {weapons}/{weaponSlots} | Gifts {gifts}/{giftSlots} | {actives} — cards you skip take longer to come back")
R('tag = "Nível " + cur.lvl + " → " + (cur.lvl + 1);','tag = tx("levelUp.tag.level", { from: cur.lvl, to: cur.lvl + 1 });')
T("levelUp.tag.level","Nível {from} → {to}","Level {from} → {to}")
R('tag = "Nova arma | " + (wcN + 1) + "/" + SLOT_W;','tag = tx("levelUp.tag.newWeapon", { n: wcN + 1, max: SLOT_W });')
T("levelUp.tag.newWeapon","Nova arma | {n}/{max}","New weapon | {n}/{max}")
R('''          ? "Nível " + cur + " → " + (cur + 1) + "/" + max
          : "Novo dom | " + (pcN + 1) + "/" + SLOT_P;''','''          ? tx("levelUp.tag.levelOfMax", { from: cur, to: cur + 1, max: max })
          : tx("levelUp.tag.newGift", { n: pcN + 1, max: SLOT_P });''')
T("levelUp.tag.levelOfMax","Nível {from} → {to}/{max}","Level {from} → {to}/{max}")
T("levelUp.tag.newGift","Novo dom | {n}/{max}","New gift | {n}/{max}")
R('tag = "Ativa | Nível " + cur + " → " + (cur + 1);','tag = tx("levelUp.tag.activeLevel", { from: cur, to: cur + 1 });')
T("levelUp.tag.activeLevel","Ativa | Nível {from} → {to}","Active | Level {from} → {to}")
R('''          tag =
            "Habilidade ativa | " +
            (TOUCH_UI ? "botão " : "tecla ") +
            ((G.A ? G.A.length : 0) + 1);
          desc = A.d + " Recarga de " + A.cd + " s.";''','''          tag = tx("levelUp.tag.newActive", {
            control: TOUCH_UI ? tx("levelUp.control.button") : tx("levelUp.control.key"),
            n: (G.A ? G.A.length : 0) + 1,
          });
          desc = A.d + " " + tx("levelUp.desc.cooldown", { seconds: A.cd });''')
T("levelUp.tag.newActive","Habilidade ativa | {control} {n}","Active ability | {control} {n}")
T("levelUp.control.button","botão","button");T("levelUp.control.key","tecla","key")
T("levelUp.desc.cooldown","Recarga de {seconds} s.","Cooldown: {seconds} s.")
R('tag = "Evolução | Caminho";','tag = tx("levelUp.tag.evoPath");'); T("levelUp.tag.evoPath","Evolução | Caminho","Evolution | Path")
R('tag = "✦ Maestria Lendária ✦";','tag = tx("levelUp.tag.mastery");')
R('tag = isMastery ? "✦ Maestria Lendária ✦" : "Evolução | " + W.name;','tag = isMastery ? tx("levelUp.tag.mastery") : tx("levelUp.tag.evolution", { name: W.name });')
R('tag = isMastery ? "✦ Maestria Lendária ✦" : "Evolução | " + P.name;','tag = isMastery ? tx("levelUp.tag.mastery") : tx("levelUp.tag.evolution", { name: P.name });')
R('tag = isMastery ? "✦ Maestria Lendária ✦" : "Evolução | " + A.n;','tag = isMastery ? tx("levelUp.tag.mastery") : tx("levelUp.tag.evolution", { name: A.n });')
T("levelUp.tag.mastery","✦ Maestria Lendária ✦","✦ Legendary Mastery ✦")
T("levelUp.tag.evolution","Evolução | {name}","Evolution | {name}")
R('''        name = "Bênção do Pão";
        icon = "heal";
        tag = "Bênção";
        desc = "Recupera " + 4 * HPS + " de Salvação.";
        ref = "João 6:35";''','''        name = tx("levelUp.heal.name");
        icon = "heal";
        tag = tx("levelUp.tag.blessing");
        desc = tx("levelUp.heal.desc", { amount: 4 * HPS });
        ref = tx("levelUp.heal.ref");''')
T("levelUp.heal.name","Bênção do Pão","Blessing of Bread");T("levelUp.tag.blessing","Bênção","Blessing")
T("levelUp.heal.desc","Recupera {amount} de Salvação.","Restores {amount} Salvation.");T("levelUp.heal.ref","João 6:35","John 6:35")
R('''        name = "Oferta";
        icon = "coins";
        tag = "Bênção";
        desc = "+" + offerShown(0) + " moedas.";
        ref = "Lucas 21:1";''','''        name = tx("levelUp.offer.name");
        icon = "coins";
        tag = tx("levelUp.tag.blessing");
        desc = tx("levelUp.offer.desc", { amount: offerShown(0) });
        ref = tx("levelUp.offer.ref");''')
T("levelUp.offer.name","Oferta","Offering");T("levelUp.offer.desc","+{amount} moedas.","+{amount} coins.");T("levelUp.offer.ref","Lucas 21:1","Luke 21:1")
R('''            desc +=
              " Recarga −" +
              Math.round((1 - 1 / (1 + (R.m - 1) * 0.5)) * 100) +
              "%.";''','''            desc +=
              " " + tx("levelUp.desc.cooldownCut", { pct: Math.round((1 - 1 / (1 + (R.m - 1) * 0.5)) * 100) });''')
T("levelUp.desc.cooldownCut","Recarga −{pct}%.","Cooldown −{pct}%.")
R('desc = "Recupera " + Math.round(4 * HPS * R.m) + " de Salvação.";','desc = tx("levelUp.heal.desc", { amount: Math.round(4 * HPS * R.m) });')
R('else desc = "+" + offerShown(c.r || 0) + " moedas.";','else desc = tx("levelUp.offer.desc", { amount: offerShown(c.r || 0) });')
finish("04-cartas-de-escolha")
