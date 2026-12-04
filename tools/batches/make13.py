import sys,os,re; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
import i18n_batch as B
# ---- nomes de produtos e rótulos (tabelas montadas no carregamento) ----
S("Pacote inicial","store.product.starter","Starter Pack")
R('name: "Remover anúncios", fb: ""','name: tx("store.product.noads"), fb: ""')
T("store.product.noads","Remover anúncios","Remove Ads")
# nomes de mundos: sempre a chave do catálogo (content.worlds.N.n), nunca texto solto
R('name: "Deserto de Sur",','name: tx("content.worlds.1.n"),',count=2)
R('name: "Vale da Sombra",','name: tx("content.worlds.2.n"),',count=2)
R('name: "Vale de Elá",','name: tx("content.worlds.0.n"),')
R('name: "Belém sob a Estrela",','name: tx("content.worlds.3.n"),')
R('name: "Bolsa de Moedas",','name: tx("store.product.coins1"),');T("store.product.coins1","Bolsa de Moedas","Coin Pouch")
R('name: "Cofre de Moedas",','name: tx("store.product.coins2"),');T("store.product.coins2","Cofre de Moedas","Coin Chest")
R('name: "Tesouro Real",','name: tx("store.product.coins3"),');T("store.product.coins3","Tesouro Real","Royal Treasure")
R('tag: "Mais popular",','tag: tx("store.tag.mostPopular"),');T("store.tag.mostPopular","Mais popular","Most popular")
S("Melhor valor","store.tag.bestValue","Best value")
for k,pt,en in [("coins","Moedas","Coins"),("heroes","Heróis","Heroes"),("skins","Skins","Skins"),("icons","Ícones","Icons"),("extras","Anúncios e compras","Ads & purchases")]:
    R('["%s", "%s", '%(k,pt),'["%s", tx("store.section.%s"), '%(k,k)); T("store.section."+k,pt,en)
R('["starter", tx("store.product.starter"), "bag"]','["starter", tx("store.product.starter"), "bag"]',count=1)
S("Oferta única","store.badge.oneTime","One-time offer")
# ---- compras de herói e ícone ----
R('''        "Faltam " +
        (cost - save.coins).toLocaleString(window.FEI18N.intlLocale()) +
        " moedas para desbloquear " +
        HX[k].name +
        ".",''','''        tx("store.deny.hero", { missing: (cost - save.coins).toLocaleString(window.FEI18N.intlLocale()), name: HX[k].name }),''')
R('''        "Faltam " +
        (cost - save.coins).toLocaleString(window.FEI18N.intlLocale()) +
        " moedas para desbloquear o ícone " +
        it.name +
        ".",''','''        tx("store.deny.icon", { missing: (cost - save.coins).toLocaleString(window.FEI18N.intlLocale()), name: it.name }),''')
R('''        "Confirmar compra? (" + cost.toLocaleString(window.FEI18N.intlLocale()) + ")";''','''        tx("store.confirmPurchase", { cost: cost.toLocaleString(window.FEI18N.intlLocale()) });''',count=3)
R('''      "Herói desbloqueado",
      HX[k].name + " já está disponível na tela de Herói.",''','''      tx("store.heroUnlocked.title"),
      tx("store.heroUnlocked.sub", { name: HX[k].name }),''')
R('''      "Ícone desbloqueado",
      it.name + " já está disponível no seu Perfil.",''','''      tx("store.iconUnlocked.title"),
      tx("store.iconUnlocked.sub", { name: it.name }),''')
T("store.deny.hero","Faltam {missing} moedas para desbloquear {name}.","You need {missing} more coins to unlock {name}.")
T("store.deny.icon","Faltam {missing} moedas para desbloquear o ícone {name}.","You need {missing} more coins to unlock the {name} icon.")
T("store.confirmPurchase","Confirmar compra? ({cost})","Confirm purchase? ({cost})")
T("store.heroUnlocked.title","Herói desbloqueado","Hero unlocked");T("store.heroUnlocked.sub","{name} já está disponível na tela de Herói.","{name} is now available on the Hero screen.")
T("store.iconUnlocked.title","Ícone desbloqueado","Icon unlocked");T("store.iconUnlocked.sub","{name} já está disponível no seu Perfil.","{name} is now available on your Profile.")
# ---- aba Moedas ----
R('head("Ofertas", "Arraste para o lado para ver mais.");','head(tx("store.offers.title"), tx("store.offers.hint"));')
T("store.offers.title","Ofertas","Offers");T("store.offers.hint","Arraste para o lado para ver mais.","Swipe sideways to see more.")
R('sub: n(STARTER.coins) + " moedas | Sansão | Deserto de Sur",','sub: tx("store.starter.subShort", { coins: n(STARTER.coins), hero: HX.sansao.name, world: PRODUCTS.world1.name }),')
T("store.starter.subShort","{coins} moedas | {hero} | {world}","{coins} coins | {hero} | {world}")
R('buyPop(tx("store.product.starter"), "Pacote inicial liberado!");','buyPop(tx("store.product.starter"), tx("store.starter.unlocked"));',count=2)
T("store.starter.unlocked","Pacote inicial liberado!","Starter Pack unlocked!")
R('sub: n(P3.coins) + " moedas",','sub: tx("store.coinsCount", { count: n(P3.coins) }),');T("store.coinsCount","{count} moedas","{count} coins")
R('"+" + n(P3.coins) + " moedas adicionadas à sua carteira.",','tx("store.coinsAdded", { amount: n(P3.coins) }),')
R('"+" + n(P.coins) + " moedas adicionadas à sua carteira.",','tx("store.coinsAdded", { amount: n(P.coins) }),')
T("store.coinsAdded","+{amount} moedas adicionadas à sua carteira.","+{amount} coins added to your wallet.")
R('head("Pacotes de moedas", "");','head(tx("store.coinPacks"), "");');T("store.coinPacks","Pacotes de moedas","Coin packs")
R('''              n(P.coins) +
              " moedas" +
              (bonus > 0
                ? ' | <span class="pk-bonus">+' + bonus + "% bônus</span>"
                : ""),''','''              tx("store.coinsCount", { count: n(P.coins) }) +
              (bonus > 0
                ? ' | <span class="pk-bonus">' + tx("store.bonus", { pct: bonus }) + "</span>"
                : ""),''')
T("store.bonus","+{pct}% bônus","+{pct}% bonus")
# ---- aba Pacote inicial ----
R('head(tx("store.product.starter"), "Oferta única para começar a jornada.");','head(tx("store.product.starter"), tx("store.starter.hint"));')
T("store.starter.hint","Oferta única para começar a jornada.","A one-time offer to start the journey.")
R('''            n(STARTER.coins) +
            " moedas | herói Sansão | Deserto de Sur | sem anúncios intersticiais",''','''            tx("store.starter.subLong", { coins: n(STARTER.coins), hero: HX.sansao.name, world: PRODUCTS.world1.name }),''')
T("store.starter.subLong","{coins} moedas | herói {hero} | {world} | sem anúncios intersticiais","{coins} coins | hero {hero} | {world} | no interstitial ads")
R('cta("Adquirido", true, () => { })','cta(tx("store.owned"), true, () => { })');T("store.owned","Adquirido","Owned")
# ---- aba Heróis ----
R('''        "Heróis",
        "Desbloqueie com moedas. Depois, escolha o herói na tela de preparação.",''','''        tx("store.section.heroes"),
        tx("store.heroes.hint"),''')
T("store.heroes.hint","Desbloqueie com moedas. Depois, escolha o herói na tela de preparação.","Unlock them with coins. Then pick your hero on the preparation screen.")
R('cta("Desbloqueado", true, () => { })','cta(tx("store.unlocked"), true, () => { })');T("store.unlocked","Desbloqueado","Unlocked")
R('sub: "Conquiste em jogo",','sub: tx("store.heroes.earnInGame"),');T("store.heroes.earnInGame","Conquiste em jogo","Earn it in game")
R('cta("Em breve", true, () => { })','cta(tx("common.comingSoon"), true, () => { })');T("common.comingSoon","Em breve","Coming soon")
R('const lbl = "Desbloquear | " + n(U.coins) + " moedas";','const lbl = tx("store.unlockCost", { cost: n(U.coins) });');T("store.unlockCost","Desbloquear | {cost} moedas","Unlock | {cost} coins")
# ---- aba Skins ----
R('''        "Skins de heróis",
        "Cada skin custa " +
        n(SK_PRICE_DEFAULT) +
        " moedas e traz um ícone de perfil exclusivo. Equipe aqui ou na tela de herói.",''','''        tx("store.skins.title"),
        tx("store.skins.hint", { price: n(SK_PRICE_DEFAULT) }),''')
T("store.skins.title","Skins de heróis","Hero skins");T("store.skins.hint","Cada skin custa {price} moedas e traz um ícone de perfil exclusivo. Equipe aqui ou na tela de herói.","Each skin costs {price} coins and comes with an exclusive profile icon. Equip it here or on the Hero screen.")
R('''\'<span class="uic i-lock"></span> Requer \' + X.name,''','''\'<span class="uic i-lock"></span> \' + tx("store.requires", { name: X.name }),''');T("store.requires","Requer {name}","Requires {name}")
R('cta("Em uso", true, () => { })','cta(tx("store.inUse"), true, () => { })',count=2);T("store.inUse","Em uso","In use")
R('cta("Equipar", false, () => {','cta(tx("store.equip"), false, () => {');T("store.equip","Equipar","Equip")
R('notify("Skin equipada: " + d.name, "ok");','notify(tx("store.skinEquipped", { name: d.name }), "ok");');T("store.skinEquipped","Skin equipada: {name}","Skin equipped: {name}")
R('''              '<span class="uic i-lock"></span> Comprar | ' +
              n(price) +
              " moedas";''','''              '<span class="uic i-lock"></span> ' + tx("store.buyCost", { cost: n(price) });''')
R('''              '<span class="uic i-lock"></span> Comprar | ' +
              n(cost) +
              " moedas";''','''              '<span class="uic i-lock"></span> ' + tx("store.buyCost", { cost: n(cost) });''')
T("store.buyCost","Comprar | {cost} moedas","Buy | {cost} coins")
S("Grátis","store.free","Free")
R('SK_RARITY = { rare: "Rara", epic: "Épica", legendary: "Lendária" };','SK_RARITY = { rare: tx("store.rarity.rare"), epic: tx("store.rarity.epic"), legendary: tx("store.rarity.legendary") };')
T("store.rarity.rare","Rara","Rare");T("store.rarity.epic","Épica","Epic");T("store.rarity.legendary","Lendária","Legendary")
# ---- aba Ícones ----
R('cta("Usar no perfil", false, () => {','cta(tx("store.useOnProfile"), false, () => {');T("store.useOnProfile","Usar no perfil","Use on profile")
R('notify("Ícone atualizado!", "ok");','notify(tx("store.iconUpdated"), "ok");',count=2);T("store.iconUpdated","Ícone atualizado!","Icon updated!")
R('''                ? "Desbloqueado"
                : it.cat === "demon"''','''                ? tx("store.unlocked")
                : it.cat === "demon"''')
R('"Ícone de demônio para seu perfil."','tx("store.demonIconDefault")');T("store.demonIconDefault","Ícone de demônio para seu perfil.","A demon icon for your profile.")
m=re.search(r'"(Compre ícones de demônios e chefes[^"]*)"',B._src); assert m
long_pt=m.group(1)
R('"Ícones de perfil",','tx("store.icons.title"),');T("store.icons.title","Ícones de perfil","Profile icons")
R('"'+long_pt+'"','tx("store.icons.hint")')
T("store.icons.hint",long_pt,"Buy demon and boss icons to use on your Profile. Hero icons are unlocked with each hero, and each skin's icon comes with the skin (Skins tab).")
R('head("Demônios", "Todos custam " + n(ECO.ICON_COST.demon) + " moedas.");','head(tx("store.icons.demons"), tx("store.icons.demonsHint", { cost: n(ECO.ICON_COST.demon) }));')
T("store.icons.demons","Demônios","Demons");T("store.icons.demonsHint","Todos custam {cost} moedas.","All of them cost {cost} coins.")
R('head("Chefes", "Quanto mais forte o chefe, mais caro o ícone.");','head(tx("store.icons.bosses"), tx("store.icons.bossesHint"));')
T("store.icons.bosses","Chefes","Bosses");T("store.icons.bossesHint","Quanto mais forte o chefe, mais caro o ícone.","The stronger the boss, the pricier the icon.")
# ---- aba Extras ----
R('head("Anúncios e compras", "");','head(tx("store.section.extras"), "");')
R('title: "Remover anúncios",','title: tx("store.product.noads"),')
R('sub: "Sem interrupções. Anúncios opcionais com recompensa continuam.",','sub: tx("store.noads.sub"),');T("store.noads.sub","Sem interrupções. Anúncios opcionais com recompensa continuam.","No interruptions. Optional rewarded ads still work.")
R('done ? "Comprado" : Billing.priceOf("noads") || "Comprar",','done ? tx("store.purchased") : Billing.priceOf("noads") || tx("store.buy"),');T("store.purchased","Comprado","Purchased");T("store.buy","Comprar","Buy")
R('buyPop("Anúncios removidos", "Obrigado por apoiar o jogo!");','buyPop(tx("store.noads.removed"), tx("store.noads.thanks"));');T("store.noads.removed","Anúncios removidos","Ads removed");T("store.noads.thanks","Obrigado por apoiar o jogo!","Thank you for supporting the game!")
R('id="mStore" type="button">Loja</button>','id="mStore" type="button">\' + tx("screen.store") + \'</button>')
finish("13-loja")
