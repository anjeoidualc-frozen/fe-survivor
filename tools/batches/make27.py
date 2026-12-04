import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''          ? "Assistir " +
          HU[k].ads +
          " anúncios (" +
          (save.adw[k] || 0) +
          "/" +
          HU[k].ads +
          ")"
          : HU[k].coins + " moedas",''','''          ? tx("hero.questAds", { total: HU[k].ads, n: save.adw[k] || 0 })
          : tx("store.coinsCount", { count: HU[k].coins }),''')
T("hero.questAds","Assistir {total} anúncios ({n}/{total})","Watch {total} ads ({n}/{total})")
R('''bt.innerHTML = '<span class="uic i-store"></span> Ir à Loja';''','''bt.innerHTML = '<span class="uic i-store"></span> ' + tx("hero.goToStore");''');T("hero.goToStore","Ir à Loja","Go to the Store")
R('''          "Herói desbloqueado",
          X.name + " já está disponível na tela de Herói.",''','''          tx("store.heroUnlocked.title"),
          tx("store.heroUnlocked.sub", { name: X.name }),''')
for k,pt,en in [("Comum","common","Common"),("Incomum","uncommon","Uncommon"),("Rara","rare","Rare"),("Lendária","legendary","Legendary")]:
    R('n: "%s", m:'%k,'n: tx("rarity.%s"), m:'%pt); T("rarity."+pt,k,en)
R('''<div class="hdg"><span class="uic i-globe"></span> Mundo</div><div id="prepW"''','''<div class="hdg"><span class="uic i-globe"></span> ' + tx("prep.world") + '</div><div id="prepW"''');T("prep.world","Mundo","World")
R('''<span class="uic i-lock"></span> Comprar ' +
      w.n +
      " | " +
      Billing.priceOf(w.key);''','''<span class="uic i-lock"></span> ' + tx("prep.buyWorld", { name: w.n, price: Billing.priceOf(w.key) });''');T("prep.buyWorld","Comprar {name} | {price}","Buy {name} | {price}")
R('notify("Mundo liberado: " + w.n + "!", "ok");','notify(tx("gameplay.worldUnlocked", { name: w.n }), "ok");')
R('''        '</div><div class="st">Salvação <b>' +
        H.hp +
        "</b> | Velocidade <b>" +
        H.spd +
        "</b><br>Inicia com: <b>" +''','''        '</div><div class="st">' + tx("hero.attr.salvation") + ' <b>' +
        H.hp +
        "</b> | " + tx("lib.stat.speed") + " <b>" +
        H.spd +
        "</b><br>" + tx("prep.startsWith") + " <b>" +''');T("prep.startsWith","Inicia com:","Starts with:")
R('''        "<b>Um breve anúncio está vindo…</b><small>" +
        (kind === "idle" ? "em " + n + " s" : "Obrigado por apoiar o jogo!") +''','''        "<b>" + tx("ads.interstitialIncoming") + "</b><small>" +
        (kind === "idle" ? tx("ads.inSeconds", { n: n }) : tx("store.noads.thanks")) +''')
T("ads.interstitialIncoming","Um breve anúncio está vindo…","A short ad is coming…");T("ads.inSeconds","em {n} s","in {n} s")
R('''<p class="rate-hint">Toque em uma estrela para avaliar na Play Store</p><div class="rate-row" role="radiogroup" aria-label="Avaliação"></div><button type="button" class="btn" id="rateGo">Avaliar</button>''','''<p class="rate-hint">' + tx("rate.hint") + '</p><div class="rate-row" role="radiogroup" aria-label="' + tx("rate.ariaGroup") + '"></div><button type="button" class="btn" id="rateGo">' + tx("rate.yes") + '</button>''')
T("rate.hint","Toque em uma estrela para avaliar na Play Store","Tap a star to rate on the Play Store");T("rate.ariaGroup","Avaliação","Rating")
R('''<button class="mb" id="mLib">Biblioteca</button>''','''<button class="mb" id="mLib">' + tx("screen.library") + '</button>''')
finish("27-herois-preparacao-avaliacao")
