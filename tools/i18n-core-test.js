/* Teste do núcleo FEI18N em Node (sem navegador). Uso: node tools/i18n-core-test.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
function boot(storage) {
  const store = Object.assign({}, storage || {});
  const win = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } }, location: { search: "" }, console };
  win.window = win;
  const ctx = vm.createContext(win);
  ["i18n/i18n.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }));
  return { win, ctx, store, load: f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }) };
}
let fails = 0;
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

let B = boot(); let I = B.win.FEI18N;
B.load("i18n/locales/pt-BR.js"); B.load("i18n/locales/en-US.js"); B.load("i18n/locales/es-419.js"); B.load("i18n/locales/fr-FR.js"); B.load("i18n/locales/de-DE.js"); B.load("i18n/locales/it-IT.js"); B.load("i18n/locales/nl-NL.js"); B.load("i18n/locales/ro-RO.js"); B.load("i18n/locales/ru-RU.js"); B.load("i18n/locales/uk-UA.js"); B.load("i18n/locales/zh-CN.js"); B.load("i18n/locales/zh-TW.js"); B.load("i18n/locales/ko-KR.js"); B.load("i18n/locales/ja-JP.js"); B.load("i18n/locales/id-ID.js");
ok(I.getLocale() === "pt-BR", "idioma padrão é pt-BR");
ok(I.getAvailableLocales().length === 15, "pt-BR e quatorze idiomas completos são oferecidos, incluindo id-ID");
I.registerLocale("xx-XX", { meta: { name: "Test", nativeName: "Test", status: "draft" }, translations: { a: "b" } });
ok(I.getAvailableLocales().length === 15, "outros idiomas em rascunho não são oferecidos ao jogador");
ok(I.t("settings.language.title") === "Idioma", "t() em pt-BR");
ok(I.t("nao.existe") === "nao.existe", "chave inexistente devolve a própria chave");
I.config.showDrafts = true;
ok(I.getAvailableLocales().length === 16, "?i18nDrafts libera apenas os outros idiomas em rascunho para teste");
ok(I.setLocale("id-ID") && I.t("settings.language.title") === "Bahasa" && I.getLocaleMeta().intlLocale === "id-ID", "setLocale + t() + metadados regionais em id-ID completo");
ok(I.getLocaleMeta().status === "complete", "metadados id-ID registram status complete");
ok(I.getAvailableLocales().find(x => x.code === "id-ID").coverage === 100, "seletor informa 100% para id-ID completo");
ok(I.validateLocales().locales["id-ID"].missing.length === 0, "auditoria confirma cobertura integral de id-ID");
ok(I.t("content.weapons.sling.name") === "Umban Daud", "arma traduzida para Bahasa Indonesia");
ok(I.tPlural("xmas.endsIn", 3, { days: 3, hours: 4 }) === "Berakhir dalam 3 hari dan 4 jam", "plural indonésio usa categoria other");
ok(I.hasInLocale("id-ID", "content.evolutions.weapon.net.paths.cast.node.name") && I.t("content.evolutions.weapon.net.paths.cast.node.name") === "Dua Perahu", "evolução de arma totalmente localizada em Bahasa Indonesia");
ok(I.setLocale("uk-UA") && I.t("settings.language.title") === "Мова" && I.getLocaleMeta().intlLocale === "uk-UA", "setLocale + t() + metadados regionais em uk-UA");
ok(I.t("content.evolutions.supreme.sword.n") === "Меч Духа", "Evolução Suprema traduzida em ucraniano");
ok(I.tPlural("xmas.endsIn", 2, { days: 2, hours: 3 }) === "Завершиться через 2 дні та 3 год", "plural ucraniano usa categoria few");
ok(I.tPlural("xmas.endsIn", 5, { days: 5, hours: 3 }) === "Завершиться через 5 днів і 3 год", "plural ucraniano usa categoria many");
ok(I.tPlural("xmas.endsIn", 1, { days: 1, hours: 3 }) === "Завершиться через 1 день і 3 год", "plural ucraniano usa categoria one");
ok(I.setLocale("zh-CN") && I.t("settings.language.title") === "语言" && I.getLocaleMeta().intlLocale === "zh-CN", "setLocale + t() + metadados regionais em zh-CN");
ok(I.tPlural("xmas.endsIn", 3, { days: 3, hours: 4 }) === "还剩 3 天 4 小时", "plural chinês simplificado usa categoria other");
ok(I.getLocaleMeta().nativeName === "简体中文（中国）", "nome nativo zh-CN correto");
ok(I.setLocale("zh-TW") && I.t("settings.language.title") === "語言" && I.getLocaleMeta().intlLocale === "zh-TW", "setLocale + t() + metadados regionais em zh-TW");
ok(I.tPlural("xmas.endsIn", 3, { days: 3, hours: 4 }) === "還有 3 天 4 小時", "plural chinês tradicional usa categoria other");
ok(I.t("content.evolutions.supreme.sling.n") === "五塊光滑的石子", "evolução suprema localizada em zh-TW");
ok(I.getLocaleMeta().nativeName === "繁體中文（台灣）", "nome nativo zh-TW correto");
ok(I.setLocale("uk-UA") && I.t("settings.language.title") === "Мова", "troca de zh-CN para uk-UA preserva o catálogo anterior");
ok(I.setLocale("ko-KR") && I.t("settings.language.title") === "언어" && I.getLocaleMeta().intlLocale === "ko-KR", "setLocale + t() + metadados regionais em ko-KR");
ok(I.t("content.evolutions.weapon.menorah.paths.radiance.name") === "찬란한 빛", "caminho de evolução da menorá traduzido em coreano");
ok(I.t("content.evolutions.supreme.sling.n") === "매끄러운 돌 다섯 개", "Evolução Suprema traduzida em coreano");
ok(I.t("content.evolutions.masteryTiers.labels.2") === "10분 생존하기", "marco de Maestria traduzido em coreano");
ok(I.setLocale("ja-JP") && I.t("settings.language.title") === "言語" && I.getLocaleMeta().intlLocale === "ja-JP", "setLocale + t() + metadados regionais em ja-JP");
ok(I.t("content.evolutions.weapon.menorah.paths.radiance.name") === "輝き", "caminho de evolução da menorá traduzido em japonês");
ok(I.t("content.evolutions.supreme.sling.n") === "五つの滑らかな石", "Evolução Suprema traduzida em japonês");
ok(I.t("content.evolutions.masteryTiers.labels.2") === "10:00まで生き延びる", "marco de Maestria traduzido em japonês");
ok(I.tPlural("xmas.endsIn", 3, { days: 3, hours: 4 }) === "終了まであと3日4時間", "pluralização japonesa usa categoria other");
ok(I.getLocaleMeta().nativeName === "日本語（日本）", "nome nativo ja-JP correto");
ok(I.setLocale("en-US") && I.t("settings.language.title") === "Language", "setLocale + t() em en-US");
ok(I.setLocale("es-419") && I.t("settings.language.desc") === "Elige el idioma del juego" && I.getLocaleMeta().intlLocale === "es-419", "setLocale + t() + metadatos en es-419");
ok(I.t("share.card.gifts") === "DONES" && I.t("share.card.none") === "Ninguno", "etiquetas de la tarjeta para compartir en es-419");
ok(B.store.fe_i18n_locale === "es-419", "preferência salva em chave própria após cambiar a es-419");
ok(I.setLocale("fr-FR") && I.t("settings.language.title") === "Langue" && I.t("settings.language.desc") === "Choisissez la langue du jeu" && I.getLocaleMeta().intlLocale === "fr-FR", "setLocale + t() + métadonnées en fr-FR");
ok(I.t("share.card.gifts") === "DONS" && I.t("share.card.none") === "Aucun", "libellés de la carte de partage en français");
ok(B.store.fe_i18n_locale === "fr-FR", "préférence fr-FR enregistrada dans sa propre clé");
ok(I.setLocale("de-DE") && I.t("settings.language.title") === "Sprache" && I.t("settings.language.desc") === "Spiel-Sprache auswählen" && I.getLocaleMeta().intlLocale === "de-DE", "setLocale + t() + locale metadata in de-DE");
ok(I.t("share.card.gifts") === "GABEN" && I.t("share.card.none") === "Keine", "share-card labels localized in German");
ok(B.store.fe_i18n_locale === "de-DE", "de-DE preference stored in its own key");
ok(I.setLocale("it-IT") && I.t("settings.language.title") === "Lingua" && I.t("settings.language.desc") === "Scegli la lingua del gioco" && I.getLocaleMeta().intlLocale === "it-IT", "setLocale + t() + metadati in it-IT");
ok(I.t("share.card.gifts") === "DONI" && I.t("share.card.none") === "Nessuna", "etichette della scheda di condivisione localizzate in italiano");
ok(B.store.fe_i18n_locale === "it-IT", "preferenza it-IT salvata nella propria chiave");
ok(I.setLocale("nl-NL") && I.t("settings.language.title") === "Taal" && I.t("settings.language.desc") === "Kies de taal van het spel" && I.getLocaleMeta().intlLocale === "nl-NL", "setLocale + t() + locatiemetadata in nl-NL");
ok(I.t("share.card.gifts") === "GAVEN" && I.t("share.card.none") === "Geen", "labels van de deelkaart gelokaliseerd in het Nederlands");
ok(B.store.fe_i18n_locale === "nl-NL", "nl-NL-voorkeur opgeslagen onder eigen sleutel");
ok(!("fe_save" in B.store), "não toca no save principal");
ok(I.setLocale("xx-YY") === false, "idioma não registrado é recusado");

/* fallback + auditoria não ocultada */
B = boot(); I = B.win.FEI18N; B.load("i18n/locales/pt-BR.js");
I.registerLocale("en-US", { meta: { name: "English", nativeName: "English" }, translations: { a: { b: "x {n}" } } });
I.registerLocale("pt-BR", { meta: { name: "P", nativeName: "P" }, translations: { a: { b: "x {n}", c: "só pt", pl: { one: "{count} moeda", other: "{count} moedas" } } } });
I.config.showDrafts = true; I.setLocale("en-US");
ok(I.t("a.c") === "só pt", "fallback para pt-BR em produção");
ok(I.getMissing()["a.c"] === 1, "fallback registra a chave ausente (diagnóstico)");
const rep = I.validateLocales();
ok(rep.locales["en-US"].missing.includes("a.c") && rep.locales["en-US"].missing.includes("a.pl"), "auditoria aponta chaves ausentes apesar do fallback");
ok(rep.ok === false, "relatório geral reprova idioma incompleto");

/* interpolação, plural, formatação */
B = boot(); I = B.win.FEI18N;
I.registerLocale("pt-BR", { meta: { name: "P", nativeName: "P" }, translations: { c: { one: "{count} moeda", other: "{count} moedas" }, g: "Olá, {nome}!" } });
B.load("i18n/locales/es-419.js"); B.load("i18n/locales/fr-FR.js"); B.load("i18n/locales/de-DE.js"); B.load("i18n/locales/it-IT.js"); B.load("i18n/locales/nl-NL.js");
ok(I.t("g", { nome: "Davi" }) === "Olá, Davi!", "interpolação");
ok(I.tPlural("c", 1) === "1 moeda" && I.tPlural("c", 5) === "5 moedas", "plural pt-BR");
I.registerLocale("ru-RU", { meta: { name: "Russian", nativeName: "Русский", status: "draft" }, translations: { c: { one: "{count} монета", few: "{count} монеты", many: "{count} монет", other: "{count} монеты" }, g: "Привет, {nome}!" } });
I.config.showDrafts = true; I.setLocale("ru-RU");
ok(I.tPlural("c", 1).includes("монета") && I.tPlural("c", 3).includes("монеты") && I.tPlural("c", 5).includes("монет"), "plural russo (one/few/many)");
ok(I.t("g", { nome: "Давид" }) === "Привет, Давид!", "Unicode/cirílico");
ok(I.getLocaleMeta().direction === "ltr", "metadados de direção");
I.setLocale("pt-BR");
ok(I.formatNumber(1234.5) === "1.234,5", "formatNumber pt-BR");
I.setLocale("es-419");
ok(I.formatNumber(1234.5) === "1,234.5", "formatNumber es-419 (Intl regional)");
I.setLocale("fr-FR");
ok(I.formatNumber(1234.5).includes("234,5"), "formatNumber fr-FR (Intl régional)");
I.setLocale("de-DE");
ok(I.formatNumber(1234.5) === "1.234,5", "formatNumber de-DE (deutsches Zahlenformat)");
I.setLocale("it-IT");
ok(I.formatNumber(1234.5) === "1234,5" && I.formatNumber(12345.6) === "12.345,6", "formatNumber it-IT (virgola decimale e raggruppamento CLDR)");
I.setLocale("nl-NL");
ok(I.formatNumber(1234.5) === "1.234,5" && I.formatNumber(12345.6) === "12.345,6", "formatNumber nl-NL (Nederlandse notatie)");
I.setLocale("pt-BR");
ok(I.formatPercent(0.25) === "25%", "formatPercent");
ok(I.formatDuration(125) === "2:05" && I.formatDuration(3725) === "1:02:05", "formatDuration");

/* persistência: preferência salva é aplicada quando o arquivo do idioma carrega depois */
B = boot({ fe_i18n_locale: "en-US" }); I = B.win.FEI18N; B.load("i18n/locales/pt-BR.js");
ok(I.getLocale() === "pt-BR", "antes de carregar o arquivo, mantém pt-BR");
I.registerLocale("en-US", { meta: { name: "English", nativeName: "English" }, translations: { settings: { language: { title: "Language" } } } });
ok(I.getLocale() === "en-US", "preferência salva reaplicada ao carregar en-US");

/* listener */
let got = null; const off = I.onChange(c => (got = c)); I.setLocale("pt-BR");
ok(got === "pt-BR", "onChange notifica a troca"); off();
console.log(fails ? `\n${fails} FALHA(S)` : "\nTodos os testes do núcleo passaram");
process.exit(fails ? 1 : 0);
