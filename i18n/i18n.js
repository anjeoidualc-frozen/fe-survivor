/* =====================================================================================================
   Fé Survivor — i18n/i18n.js  (núcleo de internacionalização)
   -----------------------------------------------------------------------------------------------------
   Script clássico, sem módulos ES, sem fetch e sem dependências externas (compatível com Capacitor e
   Android WebView). Deve ser carregado ANTES de android-bridge.js, game.js e dos arquivos de idioma.

   Este arquivo NÃO contém textos do jogo nem lógica de gameplay. Cada idioma vive em
   i18n/locales/<código BCP 47>.js e se registra com FEI18N.registerLocale(código, configuração).

   API pública (window.FEI18N):
     registerLocale(code, config)      registra um idioma ({ meta, translations })
     t(key, params)                    texto por chave, com interpolação {nome}
     tPlural(key, count, params)       texto com plural (Intl.PluralRules do idioma atual)
     has(key)                          existe a chave no idioma atual (sem fallback)?
     setLocale(code) / getLocale()     troca / consulta o idioma atual (persistido à parte do save)
     getAvailableLocales()             idiomas registrados, válidos e liberados ao jogador
     detectDeviceLocale() / autoLocale()  idioma do aparelho (ou null) / idioma que o jogo usa sem preferência salva
     hasStoredLocale()                 o jogador já escolheu/confirmou um idioma?
     getLocaleMeta(code)               metadados do idioma (nome, nome nativo, direção, região...)
     formatNumber / formatPercent / formatDate / formatTime / formatDuration
     apply(root)                       aplica data-i18n, data-i18n-attr e data-i18n-params no DOM
     onChange(fn)                      assina a mudança de idioma (retorna a função de cancelamento)
     validateLocales(options)          auditoria de integridade (retorna relatório)
     getMissing()                      chaves pedidas e ausentes durante a execução (diagnóstico)
   ===================================================================================================== */
(function (global) {
  "use strict";

  var DEFAULT_LOCALE = "pt-BR";
  var STORAGE_KEY =
    "fe_i18n_locale"; /* preferência de idioma: separada do save principal */
  var BCP47 = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
  var PLURAL_ORDER = ["zero", "one", "two", "few", "many", "other"];

  var locales = {}; /* code -> { code, meta, tree, flat } */
  var current = DEFAULT_LOCALE;
  var listeners = [];
  var missing = {}; /* chave -> contagem */
  var warned = {};
  var pluralCache = {};

  var config = {
    /* Em produção o fallback para PT-BR mantém o jogo funcional. A auditoria nunca é afetada por ele. */
    fallbackLocale: DEFAULT_LOCALE,
    /* Idiomas com meta.status === "draft" só aparecem no seletor com ?i18nDrafts na URL (testes). */
    showDrafts: false,
    logMissing: false,
  };
  try {
    var q =
      global.location && global.location.search ? global.location.search : "";
    if (/[?&]i18nDrafts\b/.test(q)) config.showDrafts = true;
    if (/[?&]i18nDebug\b/.test(q)) config.logMissing = true;
  } catch (e) {}

  function warnOnce(msg) {
    if (warned[msg]) return;
    warned[msg] = 1;
    try {
      if (global.console && console.warn) console.warn("[FEI18N] " + msg);
    } catch (e) {}
  }

  function isPlainObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function isPluralObject(v) {
    if (!isPlainObject(v)) return false;
    var ks = Object.keys(v);
    if (!ks.length) return false;
    for (var i = 0; i < ks.length; i++) {
      if (PLURAL_ORDER.indexOf(ks[i]) < 0 || typeof v[ks[i]] !== "string")
        return false;
    }
    return true;
  }

  /* Achata { a: { b: "x" } } em { "a.b": "x" }. Objetos de plural e listas (arrays) são folhas. */
  function flatten(tree, prefix, out) {
    Object.keys(tree).forEach(function (k) {
      var v = tree[k];
      var path = prefix ? prefix + "." + k : k;
      if (typeof v === "string" || Array.isArray(v) || isPluralObject(v))
        out[path] = v;
      else if (isPlainObject(v)) flatten(v, path, out);
      else
        out[path] = v; /* tipo inválido: preservado para o validador apontar */
    });
    return out;
  }

  function registerLocale(code, cfg) {
    if (typeof code !== "string" || !BCP47.test(code)) {
      warnOnce("código de idioma inválido: " + code);
      return false;
    }
    if (
      !cfg ||
      !isPlainObject(cfg) ||
      !isPlainObject(cfg.meta) ||
      !isPlainObject(cfg.translations)
    ) {
      warnOnce(
        "idioma " +
          code +
          " ignorado: estrutura inválida (meta e translations são obrigatórios)",
      );
      return false;
    }
    if (!cfg.meta.name || !cfg.meta.nativeName) {
      warnOnce(
        "idioma " +
          code +
          " ignorado: meta.name e meta.nativeName são obrigatórios",
      );
      return false;
    }
    var meta = {};
    Object.keys(cfg.meta).forEach(function (k) {
      meta[k] = cfg.meta[k];
    });
    meta.direction = meta.direction === "rtl" ? "rtl" : "ltr";
    locales[code] = {
      code: code,
      meta: meta,
      tree: cfg.translations,
      flat: flatten(cfg.translations, "", {}),
    };
    delete pluralCache[code];
    /* Preferência salva = idioma escolhido pelo jogador (prioridade). Sem preferência: idioma do aparelho (não é gravado).
       Se o idioma alvo chegou agora, aplica-o. */
    if (code !== current && isAvailable(code)) {
      var pref = readStored();
      if (pref ? code === pref : code === autoLocale()) setLocale(code, true);
    }
    return true;
  }

  function isAvailable(code) {
    var L = locales[code];
    if (!L) return false;
    if (code === DEFAULT_LOCALE) return true;
    if (L.meta.status === "draft" && !config.showDrafts) return false;
    return true;
  }

  /* % do catálogo-base (pt-BR) com texto neste idioma (0–100). Usado no seletor de idiomas. */
  function coverageOf(code) {
    var base = locales[DEFAULT_LOCALE],
      L = locales[code];
    if (!base || !L) return 0;
    var keys = Object.keys(base.flat),
      ok = 0;
    keys.forEach(function (k) {
      var v = L.flat[k];
      if (
        Array.isArray(v) ||
        (v && typeof v === "object") ||
        (typeof v === "string" && v.trim() !== "")
      )
        ok++;
    });
    return keys.length ? Math.round((ok / keys.length) * 100) : 100;
  }

  function getAvailableLocales() {
    return Object.keys(locales)
      .filter(isAvailable)
      .sort(function (a, b) {
        if (a === DEFAULT_LOCALE) return -1;
        if (b === DEFAULT_LOCALE) return 1;
        return a < b ? -1 : 1;
      })
      .map(function (c) {
        return {
          code: c,
          name: locales[c].meta.name,
          nativeName: locales[c].meta.nativeName,
          direction: locales[c].meta.direction,
          flag: locales[c].meta.flag || "",
          coverage: coverageOf(c),
          current: c === current,
        };
      });
  }

  function getLocaleMeta(code) {
    var L = locales[code || current];
    return L ? Object.assign({}, L.meta) : null;
  }

  /* ---------- Idioma do aparelho (v0.72: detecção automática enquanto o jogador não escolheu) ----------
     Lê navigator.languages (no WebView do Android reflete o idioma do sistema), na ordem de preferência do aparelho, e
     devolve o primeiro idioma que o jogo tem; sem nenhum, usa UNSUPPORTED_FALLBACK. Isso vale SÓ até o jogador confirmar
     um idioma (a preferência salva sempre tem prioridade). Não grava nada: a detecção roda de novo a cada abertura. */
  var LANG_DEFAULT = {
    pt: "pt-BR",
    en: "en-US",
    es: "es-419",
    fr: "fr-FR",
    de: "de-DE",
    it: "it-IT",
    nl: "nl-NL",
    ro: "ro-RO",
    ru: "ru-RU",
    uk: "uk-UA",
    ko: "ko-KR",
    ja: "ja-JP",
    id: "id-ID",
    in: "id-ID" /* "in" = código antigo do indonésio no Android */,
  };
  var UNSUPPORTED_FALLBACK =
    "en-US"; /* idioma do aparelho sem tradução → inglês */
  function detectDeviceLocale() {
    var tags = [];
    try {
      var nav = global.navigator;
      if (nav && nav.languages && nav.languages.length)
        tags = Array.prototype.slice.call(nav.languages);
      else if (nav && nav.language) tags = [nav.language];
    } catch (e) {}
    for (var i = 0; i < tags.length; i++) {
      var low = String(tags[i] || "")
          .replace(/_/g, "-")
          .toLowerCase(),
        lang = low.split("-")[0];
      if (lang === "zh")
        return /(^|-)(hant|tw|hk|mo)(-|$)/.test(low) ? "zh-TW" : "zh-CN";
      if (Object.prototype.hasOwnProperty.call(LANG_DEFAULT, lang))
        return LANG_DEFAULT[lang];
    }
    return null;
  }
  function autoLocale() {
    return detectDeviceLocale() || UNSUPPORTED_FALLBACK;
  }
  function hasStoredLocale() {
    return !!readStored();
  }

  /* ---------- Persistência (chave própria, nunca o save principal) ---------- */
  function readStored() {
    try {
      var v = global.localStorage.getItem(STORAGE_KEY);
      return v && BCP47.test(v) ? v : null;
    } catch (e) {
      return null;
    }
  }
  function writeStored(code) {
    try {
      global.localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {}
  }

  /* ---------- Busca e interpolação ---------- */
  function lookup(key, code) {
    var L = locales[code];
    return L && Object.prototype.hasOwnProperty.call(L.flat, key)
      ? L.flat[key]
      : undefined;
  }

  function interpolate(str, params, key) {
    if (typeof str !== "string") return str;
    if (!params) return str;
    return str.replace(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g, function (m, name) {
      if (
        Object.prototype.hasOwnProperty.call(params, name) &&
        params[name] != null
      )
        return String(params[name]);
      warnOnce('parâmetro "' + name + '" ausente em "' + key + '"');
      return m;
    });
  }

  function noteMissing(key) {
    missing[key] = (missing[key] || 0) + 1;
    if (config.logMissing) warnOnce("chave ausente em " + current + ": " + key);
  }

  function raw(key) {
    var v = lookup(key, current);
    if (v === undefined || v === "") {
      noteMissing(key);
      if (current !== config.fallbackLocale)
        v = lookup(key, config.fallbackLocale);
      else v = undefined;
    }
    return v;
  }

  function t(key, params) {
    var v = raw(key);
    if (v === undefined)
      return key; /* nunca devolve undefined: o texto cru da chave denuncia a falta */
    if (isPluralObject(v)) v = v.other || v[Object.keys(v)[0]];
    return typeof v === "string" ? interpolate(v, params, key) : v;
  }

  /* Listas de textos (ex.: dicas, parágrafos): devolve cópia do array do idioma atual. */
  function tList(key) {
    var v = raw(key);
    return Array.isArray(v) ? v.slice() : [];
  }

  function has(key) {
    var v = lookup(key, current);
    return v !== undefined && v !== "";
  }

  /* A chave existe, com conteúdo, neste idioma específico (sem fallback)? */
  function hasInLocale(code, key) {
    var v = lookup(key, code);
    return v !== undefined && v !== "";
  }

  function pluralRules(code) {
    if (!pluralCache[code]) {
      try {
        pluralCache[code] = new Intl.PluralRules(code);
      } catch (e) {
        pluralCache[code] = new Intl.PluralRules(DEFAULT_LOCALE);
      }
    }
    return pluralCache[code];
  }

  function tPlural(key, count, params) {
    var p = Object.assign({ count: formatNumber(count) }, params || {});
    var v = raw(key);
    if (v === undefined) return key;
    if (typeof v === "string") return interpolate(v, p, key);
    if (!isPluralObject(v)) return key;
    /* Em idiomas com regra própria para zero, "zero" explícito tem prioridade sobre a regra. */
    var cat =
      count === 0 && v.zero != null
        ? "zero"
        : pluralRules(
            v === lookup(key, current) ? current : config.fallbackLocale,
          ).select(count);
    var s =
      v[cat] != null
        ? v[cat]
        : v.other != null
          ? v.other
          : v[Object.keys(v)[0]];
    return interpolate(s, p, key);
  }

  /* ---------- Formatação regional ---------- */
  function intlLocale() {
    var L = locales[current];
    return (L && L.meta.intlLocale) || current;
  }
  /* Código regional do idioma atual para Intl/toLocaleString (ex.: "pt-BR", "en-US"). */
  function getIntlLocale() {
    return intlLocale();
  }
  function formatNumber(value, options) {
    try {
      return new Intl.NumberFormat(intlLocale(), options).format(value);
    } catch (e) {
      return String(value);
    }
  }
  function formatPercent(value, options) {
    /* value em fração (0.25 = 25%) */
    return formatNumber(
      value,
      Object.assign(
        { style: "percent", maximumFractionDigits: 0 },
        options || {},
      ),
    );
  }
  function toDate(v) {
    return v instanceof Date ? v : new Date(v);
  }
  function formatDate(value, options) {
    try {
      return new Intl.DateTimeFormat(
        intlLocale(),
        options || { dateStyle: "medium" },
      ).format(toDate(value));
    } catch (e) {
      return String(value);
    }
  }
  function formatTime(value, options) {
    try {
      return new Intl.DateTimeFormat(
        intlLocale(),
        options || { timeStyle: "short" },
      ).format(toDate(value));
    } catch (e) {
      return String(value);
    }
  }
  /* Duração de partida em m:ss (ou h:mm:ss). Independente do idioma por convenção de jogo. */
  function formatDuration(seconds) {
    var s = Math.max(0, Math.floor(seconds || 0));
    var h = Math.floor(s / 3600),
      m = Math.floor((s % 3600) / 60),
      r = s % 60;
    var mm = h ? ("0" + m).slice(-2) : String(m);
    return (h ? h + ":" : "") + mm + ":" + ("0" + r).slice(-2);
  }

  /* ---------- DOM: data-i18n, data-i18n-attr, data-i18n-params ----------
     <button data-i18n="menu.play"></button>                          -> textContent
     <button data-i18n-attr="aria-label:menu.pause;title:menu.pause">  -> atributos
     <p data-i18n="hud.coins" data-i18n-params='{"n":5}'></p>          -> interpolação
     Só usa textContent/setAttribute (nunca innerHTML). */
  function paramsOf(el) {
    var s = el.getAttribute("data-i18n-params");
    if (!s) return undefined;
    try {
      return JSON.parse(s);
    } catch (e) {
      warnOnce("data-i18n-params inválido: " + s);
      return undefined;
    }
  }
  function apply(root) {
    var scope = root || global.document;
    if (!scope || !scope.querySelectorAll) return;
    var nodes = scope.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.textContent = t(el.getAttribute("data-i18n"), paramsOf(el));
    }
    var attrs = scope.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrs.length; j++) {
      var a = attrs[j];
      a.getAttribute("data-i18n-attr")
        .split(";")
        .forEach(function (pair) {
          var ix = pair.indexOf(":");
          if (ix < 1) return;
          a.setAttribute(
            pair.slice(0, ix).trim(),
            t(pair.slice(ix + 1).trim(), paramsOf(a)),
          );
        });
    }
    if (scope.nodeType === 1 && scope.hasAttribute) {
      /* o próprio root também pode ter data-i18n */
      if (scope.hasAttribute("data-i18n"))
        scope.textContent = t(scope.getAttribute("data-i18n"), paramsOf(scope));
    }
  }

  /* ---------- Troca de idioma ---------- */
  function applyDocumentState() {
    try {
      var d = global.document.documentElement;
      d.setAttribute("lang", current);
      d.setAttribute(
        "dir",
        locales[current] ? locales[current].meta.direction : "ltr",
      );
      d.setAttribute(
        "data-locale",
        current,
      ); /* permite fontes e ajustes de CSS por idioma */
    } catch (e) {}
  }

  function setLocale(code, silentPersist) {
    if (!isAvailable(code)) {
      warnOnce("idioma indisponível: " + code);
      return false;
    }
    var changed = code !== current;
    current = code;
    if (!silentPersist) writeStored(code);
    applyDocumentState();
    if (changed) {
      apply();
      listeners.slice().forEach(function (fn) {
        try {
          fn(code);
        } catch (e) {
          warnOnce("erro em listener de idioma: " + e.message);
        }
      });
      try {
        global.document.dispatchEvent(
          new CustomEvent("fe:localechange", { detail: { locale: code } }),
        );
      } catch (e) {}
    }
    return true;
  }

  function getLocale() {
    return current;
  }

  function onChange(fn) {
    if (typeof fn !== "function") return function () {};
    listeners.push(fn);
    return function () {
      var i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  function getMissing() {
    return Object.assign({}, missing);
  }

  /* ---------- Auditoria ----------
     Ignora o fallback de produção: compara cada idioma diretamente com o catálogo-base (pt-BR). */
  function paramsIn(s) {
    var out = [],
      re = /\{([A-Za-z_][A-Za-z0-9_]*)\}/g,
      m;
    while ((m = re.exec(s))) if (out.indexOf(m[1]) < 0) out.push(m[1]);
    return out.sort();
  }
  function strings(v) {
    return typeof v === "string"
      ? [v]
      : isPluralObject(v)
        ? Object.keys(v).map(function (k) {
            return v[k];
          })
        : [];
  }
  function validateLocales(options) {
    var opt = options || {};
    var base = locales[DEFAULT_LOCALE];
    var report = { ok: true, base: DEFAULT_LOCALE, locales: {}, totals: {} };
    if (!base) {
      report.ok = false;
      report.error = "catálogo-base " + DEFAULT_LOCALE + " não registrado";
      return report;
    }
    var baseKeys = Object.keys(base.flat);
    Object.keys(locales).forEach(function (code) {
      if (opt.only && opt.only.indexOf(code) < 0) return;
      var L = locales[code];
      var r = {
        missing: [],
        extra: [],
        empty: [],
        badType: [],
        paramMismatch: [],
        pluralMissing: [],
        coverage: 0,
      };
      var cats = [];
      try {
        cats = new Intl.PluralRules(code).resolvedOptions().pluralCategories;
      } catch (e) {}
      baseKeys.forEach(function (k) {
        var bv = base.flat[k];
        var v = L.flat[k];
        if (code === DEFAULT_LOCALE) v = bv;
        if (v === undefined) return r.missing.push(k);
        if (typeof v !== "string" && !Array.isArray(v) && !isPluralObject(v))
          return r.badType.push(k);
        if (Array.isArray(bv)) {
          if (!Array.isArray(v) || v.length !== bv.length)
            return r.badType.push(k + " (lista com tamanho diferente)");
          if (
            v.some(function (s) {
              return typeof s !== "string" || !s.trim();
            })
          )
            return r.empty.push(k);
          return;
        }
        var ss = strings(v);
        if (
          !ss.length ||
          ss.some(function (s) {
            return !String(s).trim();
          })
        )
          return r.empty.push(k);
        if (isPluralObject(v)) {
          /* "many" só importa em idiomas em que é uma forma real (ru, pl, ar...); em pt/es/fr/it/ca ele é a forma de
             milhões compactos e cai em "other" sem prejuízo. "zero" só é exigido se o texto o declarar. */
          var lang = code.split("-")[0];
          var manyOptional = /^(pt|es|fr|it|ca)$/.test(lang);
          var need = cats.filter(function (c) {
            return (
              (c !== "zero" || v.zero != null) &&
              !(c === "many" && manyOptional)
            );
          });
          need.forEach(function (c) {
            if (v[c] == null) r.pluralMissing.push(k + "." + c);
          });
        }
        var want = paramsIn(strings(bv).join(" "));
        var got = paramsIn(ss.join(" "));
        /* {count} pode faltar em formas singulares ("um item"); demais parâmetros devem coincidir. */
        var w = want.filter(function (p) {
            return p !== "count";
          }),
          g = got.filter(function (p) {
            return p !== "count";
          });
        if (w.join() !== g.join())
          r.paramMismatch.push(
            k +
              " (esperado {" +
              want.join(",") +
              "}, tem {" +
              got.join(",") +
              "})",
          );
      });
      Object.keys(L.flat).forEach(function (k) {
        if (!Object.prototype.hasOwnProperty.call(base.flat, k))
          r.extra.push(k);
      });
      var bad = r.missing.length + r.empty.length + r.badType.length;
      r.coverage = baseKeys.length
        ? Math.round(((baseKeys.length - bad) / baseKeys.length) * 10000) / 100
        : 100;
      r.complete = !(
        r.missing.length ||
        r.extra.length ||
        r.empty.length ||
        r.badType.length ||
        r.paramMismatch.length ||
        r.pluralMissing.length
      );
      if (!r.complete) report.ok = false;
      report.locales[code] = r;
    });
    report.totals.baseKeys = baseKeys.length;
    return report;
  }

  global.FEI18N = {
    DEFAULT_LOCALE: DEFAULT_LOCALE,
    STORAGE_KEY: STORAGE_KEY,
    config: config,
    registerLocale: registerLocale,
    t: t,
    tList: tList,
    tPlural: tPlural,
    has: has,
    hasInLocale: hasInLocale,
    setLocale: setLocale,
    getLocale: getLocale,
    getAvailableLocales: getAvailableLocales,
    detectDeviceLocale: detectDeviceLocale,
    autoLocale: autoLocale,
    hasStoredLocale: hasStoredLocale,
    getLocaleMeta: getLocaleMeta,
    intlLocale: getIntlLocale,
    formatNumber: formatNumber,
    formatPercent: formatPercent,
    formatDate: formatDate,
    formatTime: formatTime,
    formatDuration: formatDuration,
    apply: apply,
    onChange: onChange,
    validateLocales: validateLocales,
    getMissing: getMissing,
  };

  /* Idioma inicial: a preferência salva pelo jogador; sem ela, o idioma do aparelho (detectDeviceLocale), ou en-US se o jogo
     não tiver o idioma dele. */
  var stored = readStored();
  if (stored && stored !== DEFAULT_LOCALE) {
    /* o arquivo do idioma ainda não carregou: registerLocale() aplica a preferência quando ele chegar */
  }
  applyDocumentState();
})(typeof window !== "undefined" ? window : this);
