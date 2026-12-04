/* =====================================================================================================
   Fé Survivor — i18n/content-l10n.js  (ponte entre o catálogo FE_SURVIVOR_CONTENT e o FEI18N)
   -----------------------------------------------------------------------------------------------------
   O catálogo (content/registry.js) continua sendo a fonte de dados de gameplay: IDs, números,
   comportamentos e referências NÃO são tocados. Este arquivo apenas:
     1. enumera, por regras declarativas, TODOS os campos de apresentação do catálogo (nomes,
        descrições, dicas, notas de versão...), atribuindo a cada um uma chave estável baseada nos IDs
        existentes (ex.: content.weapons.sword.name);
     2. reescreve esses campos NO LUGAR a partir do idioma atual (FEI18N.t), a cada troca de idioma.
   Como o motor guarda referências aos mesmos objetos (HEROES, WEAPONS...), a troca vale para o jogo todo.

   A MESMA enumeração é usada pela ferramenta tools/i18n-extract-registry.js para gerar o pt-BR.js e
   pela auditoria; por isso extração, runtime e validação nunca divergem.

   Carregar DEPOIS de content/registry.js e dos arquivos de idioma; ANTES de game.js.
   ===================================================================================================== */
(function (global) {
  "use strict";

  /* Seções do catálogo que não contêm texto apresentado ao jogador (dados, IDs, contratos, arte). */
  var SKIP_SECTIONS = {
    schemaVersion: 1, validate: 1, heroAttackRange: 1, heroPowerBehaviors: 1, heroArt: 1, lockedHeroIds: 1,
    externalSpriteHeroIds: 1, bossSchedule: 1, bossPatterns: 1, bossIds: 1, demonPalettes: 1,
    weaponBehaviorContracts: 1, passiveBehaviorContracts: 1, activeBehaviorContracts: 1,
    demonBehaviorContracts: 1, heroEffectBehaviorContracts: 1, statOperationContracts: 1,
    demonMovementBehaviors: 1, demonAbilityBehaviors: 1, demonSpawnPools: 1, demonArtTemplates: 1,
    builtInIconIds: 1, weaponTuning: 1, heroPowerTuning: 1, enemyAnimation: 1, heroShopPrices: 1, heroShop: 1,
  };

  /* Campos-folha que são identificadores, cores ou dados, e nunca texto. */
  var DATA_KEYS = {
    id: 1, behavior: 1, key: 1, op: 1, dom: 1, col: 1, col2: 1, spr: 1, tint: 1, event: 1, variant: 1,
    tz: 1, end: 1, artTemplate: 1, mv: 1, spawnPool: 1, faction: 1, dropBehavior: 1, profileId: 1,
    achievement: 1, unlock: 1, summon: 1, sprites: 1, patterns: 1, ab: 1, pal: 1,
  };

  /* Arrays posicionais cujos elementos recebem nomes de campo na chave. */
  var ARRAY_FIELDS = {
    library: ["name", "ref", "desc"],
    perks: ["name", "desc"],
  };

  function isColor(s) {
    return /^#[0-9a-fA-F]{3,8}$/.test(s) || /^rgba?\(/.test(s);
  }

  /* Prefixo de chave por seção. keyFn(segs, C) devolve os segmentos finais da chave, ou null para ignorar. */
  var SECTIONS = {
    heroes: function (s) { return s[1] === "start" || /^[A-Z]$/.test(s[1]) || s[1] === "pal" ? null : ["heroes", s[0], s[1]]; },
    /* name e start são o mesmo texto de heroes[id].name e weapons[heroes[id].start].name: compartilham a
       chave para que o nome nunca seja traduzido de duas formas (o extrator acusa se os textos divergirem). */
    heroProfiles: function (s, C) {
      if (s.length === 2 && s[1] === "name") return ["heroes", s[0], "name"];
      if (s.length === 2 && s[1] === "start") {
        var h = C.heroes && C.heroes[s[0]];
        /* só compartilha quando o texto é idêntico (ex.: "Fogo de Pentecostes (Nv 2)" tem chave própria) */
        var same = h && C.weapons && C.weapons[h.start] && C.weapons[h.start].name === C.heroProfiles[s[0]].start;
        return same ? ["weapons", h.start, "name"] : ["heroes", s[0], "profile", "startWeapon"];
      }
      return ["heroes", s[0], "profile"].concat(s.slice(1));
    },
    heroPowers: function (s) { return ["heroes", s[0], "power"].concat(s.slice(1)); },
    weapons: function (s) { return ["weapons"].concat(s); },
    passives: function (s) { return ["passives"].concat(s); },
    actives: function (s) { return ["actives"].concat(s); },
    demons: function (s) { return s[1] === "profileName" ? ["demons", s[0], "profileName"] : null; },
    demonDefinitions: function (s) { return /^[A-Z]$/.test(s[1]) ? null : ["demons", s[0]].concat(s.slice(1)); },
    demonInfo: function (s) { return null; } /* cópia derivada de demonDefinitions[id].library */,
    demonAbilityText: function (s) { return ["demons", "abilityText"].concat(s); },
    movementLabels: function (s) { return ["demons", "movement"].concat(s); },
    bosses: function (s, C) { var d = C.bossDefinitions && C.bossDefinitions[+s[0]]; return d ? ["bosses", d.id].concat(s.slice(1)) : null; },
    bossDefinitions: function (s) { return ["bosses"].concat(s); },
    bossTips: function (s, C) { var d = C.bossDefinitions && C.bossDefinitions[+s[0]]; return d ? ["bosses", d.id, "tip"] : null; },
    bossPatternNames: function (s) { return ["bosses", "patterns"].concat(s, ["name"]); },
    bossPatternDescriptions: function (s) { return ["bosses", "patterns"].concat(s, ["desc"]); },
    finalBoss: function (s) { return ["bosses", "finalBoss"].concat(s); },
    finalBossPatterns: function (s) { return ["bosses", "finalPatterns"].concat(s); },
    worlds: function (s, C) { var w = C.worlds && C.worlds[+s[0]]; return ["worlds", String(+s[0])].concat(s.slice(1)); },
    events: function (s) { return s[s.length - 1] === "start" ? null : ["events"].concat(s); } /* "start" = data do evento, não texto */,
    achievements: function (s) { return ["achievements"].concat(s); },
    news: function (s) { return ["versionNotes"].concat(s); },
    categories: function (s) { return ["library", "categories"].concat(s); },
    libraryTips: function (s) { return ["library", "tips"].concat(s); },
    endTips: function (s) { return ["gameplay", "endTips"].concat(s); },
    masteryTiers: function (s) { return s[0] === "labels" ? ["evolutions", "masteryTiers"].concat(s) : null; },
    slingTree: function (s) { return ["evolutions", "sling"].concat(s); },
    evolutionTrees: function (s) { return ["evolutions"].concat(s); },
    supremeEvolutions: function (s) { return ["evolutions", "supreme"].concat(s); },
    /* pares [id, nome]: o id (elemento 0) vira o segmento da chave; só o nome (elemento 1) é texto */
    profileEnemyIds: function (s, C) { var p = C.profileEnemyIds[+s[0]]; return s[1] === "1" && p ? ["profile", "enemies", p[0]] : null; },
    profileBossIds: function (s, C) { var p = C.profileBossIds[+s[0]]; return s[1] === "1" && p ? ["profile", "bosses", p[0]] : null; },
  };

  /* Alguns pares posicionais [id, nome] precisam do id como segmento: pré-processamos. */
  /* Nestas seções as chaves SÃO textos (ex.: bossPatternNames.summon), então a exclusão por nome de campo não vale. */
  var TEXT_SECTIONS = { bossPatternNames: 1, bossPatternDescriptions: 1, demonAbilityText: 1, movementLabels: 1, libraryTips: 1, endTips: 1, categories: 1, finalBossPatterns: 1 };
  function walk(node, segs, out, section) {
    if (typeof node === "string") {
      if (node && !isColor(node)) out.push({ segs: segs.slice(), value: node });
      return;
    }
    if (Array.isArray(node)) {
      var names = ARRAY_FIELDS[segs[segs.length - 1]];
      /* arrays-de-textos posicionais com nomes de campo (perks[i] = [nome, desc, efeito]; library = [nome, ref, desc]) */
      for (var i = 0; i < node.length; i++) {
        var el = node[i];
        var seg;
        if (el && typeof el === "object" && !Array.isArray(el) && typeof el.id === "string") seg = el.id;
        else seg = String(i);
        walk(el, segs.concat(seg), out, section);
      }
      return;
    }
    if (node && typeof node === "object") {
      Object.keys(node).forEach(function (k) {
        if (DATA_KEYS[k] && !TEXT_SECTIONS[section]) return;
        walk(node[k], segs.concat(k), out, section);
      });
    }
  }

  /* Nomeia campos posicionais: ...perks.<i>.<0|1> -> name|desc ; ...library.<0|1|2> -> name|ref|desc */
  function nameFields(segs) {
    var n = segs.length;
    if (n >= 3 && ARRAY_FIELDS[segs[n - 3]] && /^\d+$/.test(segs[n - 2]) && /^\d+$/.test(segs[n - 1])) {
      /* perks.<i>.<j> */
      var nm = ARRAY_FIELDS[segs[n - 3]][+segs[n - 1]];
      if (nm) return segs.slice(0, n - 1).concat(nm);
    }
    if (n >= 2 && ARRAY_FIELDS[segs[n - 2]] && /^\d+$/.test(segs[n - 1])) {
      var nm2 = ARRAY_FIELDS[segs[n - 2]][+segs[n - 1]];
      if (nm2) return segs.slice(0, n - 1).concat(nm2);
    }
    return segs;
  }

  /* Enumera todos os campos de texto do catálogo.
     Retorna [{ key, holder, prop, value }]; vários campos podem compartilhar a mesma chave (cópias derivadas). */
  function enumerate(C) {
    var entries = [];
    Object.keys(C).forEach(function (section) {
      if (SKIP_SECTIONS[section]) return;
      var keyFn = SECTIONS[section];
      if (!keyFn) return;
      var found = [];
      walk(C[section], [], found, section);
      found.forEach(function (f) {
        var segs = nameFields(f.segs);
        var ks;
        /* demonInfo é cópia de demonDefinitions[id].library: usa a mesma chave */
        if (section === "demonInfo") ks = ["demons", segs[0], "library"].concat(nameFields(["library"].concat(segs.slice(1))).slice(1));
        else ks = keyFn(segs, C);
        if (!ks) return;
        /* localiza o objeto-pai e a propriedade para escrita */
        var holder = C[section];
        for (var i = 0; i < f.segs.length - 1; i++) holder = descend(holder, f.segs[i]);
        var prop = f.segs[f.segs.length - 1];
        entries.push({ key: "content." + ks.join("."), holder: holder, prop: resolveProp(holder, prop), value: f.value, section: section });
      });
    });
    return entries;
  }

  function descend(node, seg) {
    if (Array.isArray(node)) {
      if (/^\d+$/.test(seg)) return node[+seg];
      for (var i = 0; i < node.length; i++) if (node[i] && node[i].id === seg) return node[i];
      return undefined;
    }
    return node[seg];
  }
  function resolveProp(holder, seg) {
    if (Array.isArray(holder)) {
      if (/^\d+$/.test(seg)) return +seg;
    }
    return seg;
  }

  /* Fontes auxiliares (arquivos de conteúdo fora do registry.js).
     Histórias e skins são objetos editáveis: reescritos no lugar, como o catálogo.
     Versículos são congelados (Object.freeze): não são reescritos; o motor lê pelas funções homeVerse/endVerse. */
  function enumerateAux(G) {
    var out = [];
    function add(key, holder, prop, value, section, frozen) {
      if (typeof value === "string" && value) out.push({ key: "content." + key, holder: holder, prop: prop, value: value, section: section, frozen: !!frozen });
    }
    var V = G.FE_SURVIVOR_HOME_VERSES;
    if (V) for (var i = 0; i < V.length; i++) { add("verses.home." + i + ".text", V[i], "text", V[i].text, "verses", 1); add("verses.home." + i + ".ref", V[i], "ref", V[i].ref, "verses", 1); }
    var E = G.FE_SURVIVOR_END_VERSES;
    if (E) Object.keys(E).forEach(function (kind) {
      if (typeof E[kind][0] === "string") {
        /* par único [texto, referência] (ex.: "interrupted") */
        add("verses.end." + kind + ".text", E[kind], 0, E[kind][0], "verses", 1);
        add("verses.end." + kind + ".ref", E[kind], 1, E[kind][1], "verses", 1);
        return;
      }
      E[kind].forEach(function (p, j) { add("verses.end." + kind + "." + j + ".text", p, 0, p[0], "verses", 1); add("verses.end." + kind + "." + j + ".ref", p, 1, p[1], "verses", 1); });
    });
    var ST = G.FE_HERO_STORIES;
    if (ST) Object.keys(ST).forEach(function (id) {
      ["title", "text", "ref"].forEach(function (f) { add("stories." + id + "." + f, ST[id], f, ST[id][f], "stories"); });
    });
    var SK = G.FE_HERO_SKINS;
    if (SK) {
      ["name", "tag", "desc"].forEach(function (f) { add("skins.classic." + f, SK.classic, f, SK.classic[f], "skins"); });
      Object.keys(SK.heroes || {}).forEach(function (hid) {
        SK.heroes[hid].forEach(function (sk) {
          ["name", "tag", "desc", "ref"].forEach(function (f) { add("skins." + hid + "." + sk.id + "." + f, sk, f, sk[f], "skins"); });
        });
      });
    }
    return out;
  }

  /* Reescreve o catálogo a partir do idioma atual. Campos sem tradução mantêm o valor que já têm. */
  var _entries = null;
  function applyContent(C, locale) {
    C = C || global.FE_SURVIVOR_CONTENT;
    var I = global.FEI18N;
    if (!C || !I) return 0;
    if (!_entries) _entries = enumerate(C).concat(enumerateAux(global));
    var n = 0;
    _entries.forEach(function (e) {
      if (e.frozen) return;
      if (!I.has(e.key) && !I.hasInLocale(I.DEFAULT_LOCALE, e.key)) return;
      var v = I.t(e.key);
      if (typeof v === "string" && v !== e.key) {
        e.holder[e.prop] = v;
        n++;
      }
    });
    return n;
  }

  /* Leitura localizada de versículos congelados. Sem tradução, devolve o original em português. */
  function homeVerse(i) {
    var V = global.FE_SURVIVOR_HOME_VERSES, I = global.FEI18N, v = V && V[i];
    if (!v) return { text: "", ref: "" };
    if (!I) return { text: v.text, ref: v.ref };
    var tk = "content.verses.home." + i + ".text", rk = "content.verses.home." + i + ".ref";
    return { text: I.has(tk) ? I.t(tk) : v.text, ref: I.has(rk) ? I.t(rk) : v.ref };
  }
  function endVerse(kind, j) {
    var E = global.FE_SURVIVOR_END_VERSES, I = global.FEI18N, L = E && E[kind];
    var single = L && typeof L[0] === "string"; /* "interrupted" é um par único */
    var p = single ? L : L && L[j];
    if (!p) return ["", ""];
    if (!I) return [p[0], p[1]];
    var base = "content.verses.end." + kind + (single ? "" : "." + j);
    var tk = base + ".text", rk = base + ".ref";
    return [I.has(tk) ? I.t(tk) : p[0], I.has(rk) ? I.t(rk) : p[1]];
  }
  function endVerseCount(kind) {
    var E = global.FE_SURVIVOR_END_VERSES;
    return E && E[kind] ? E[kind].length : 0;
  }

  global.FEContentL10n = { enumerate: enumerate, enumerateAux: enumerateAux, apply: applyContent, homeVerse: homeVerse, endVerse: endVerse, endVerseCount: endVerseCount, SKIP_SECTIONS: SKIP_SECTIONS };

  /* Aplica no carregamento e a cada troca de idioma. */
  if (global.FEI18N) {
    global.FEI18N.onChange(function () { applyContent(); });
    applyContent();
    /* textos estáticos do index.html (data-i18n / data-i18n-attr): este script roda no fim do <body> */
    if (global.document && global.document.body) global.FEI18N.apply(global.document);
  }
})(typeof window !== "undefined" ? window : this);
