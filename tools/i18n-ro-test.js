/* Testes específicos do locale ro-RO. Uso: node tools/i18n-ro-test.js */
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const root = path.join(__dirname, "..");
let failures = 0;
function ok(condition, message) {
  console.log((condition ? "PASS " : "FAIL ") + message);
  if (!condition) failures++;
}
function boot(search) {
  const data = {};
  const win = {
    localStorage: {
      getItem: (key) => (key in data ? data[key] : null),
      setItem: (key, value) => { data[key] = String(value); },
    },
    location: { search },
    console,
  };
  win.window = win;
  const context = vm.createContext(win);
  for (const file of ["i18n/i18n.js", "i18n/locales/pt-BR.js", "i18n/locales/ro-RO.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return { win, data, i18n: win.FEI18N };
}

// Em produção, draft deve continuar oculto e não pode ser selecionado.
let app = boot("");
ok(!app.i18n.getAvailableLocales().some((locale) => locale.code === "ro-RO"), "ro-RO draft fica oculto sem ?i18nDrafts");
ok(app.i18n.setLocale("ro-RO") === false, "ro-RO draft não pode ser ativado sem a opção de teste");

// O modo de teste revela o locale e permite a troca.
app = boot("?i18nDrafts");
const I = app.i18n;
const ro = I.getAvailableLocales().find((locale) => locale.code === "ro-RO");
ok(!!ro, "ro-RO aparece com ?i18nDrafts");
ok(ro && ro.coverage === 100, "cobertura exibida de ro-RO é 100%");
ok(I.setLocale("ro-RO") === true, "FEI18N ativa ro-RO em modo de teste");
ok(I.getLocaleMeta().intlLocale === "ro-RO" && I.getLocaleMeta().direction === "ltr", "metadados regionais e direção LTR corretos");
ok(I.t("settings.language.title") === "Limbă", "interface de idioma traduzida");
ok(I.t("share.card.gifts") === "DARURI", "cartão de compartilhamento traduzido");
ok(I.t("content.verses.home.0.text").startsWith("Fiți tari"), "conteúdo bíblico carrega em romeno");
ok(I.tPlural("xmas.endsIn", 1, { days: 1, hours: 4 }).includes("1 zi"), "plural romeno para um dia");
ok(I.tPlural("xmas.endsIn", 2, { days: 2, hours: 4 }).includes("2 zile"), "plural romeno para poucos dias");
ok(I.formatNumber(1234.5) === "1.234,5", "formatação numérica regional ro-RO");
const localeText = fs.readFileSync(path.join(root, "i18n/locales/ro-RO.js"), "utf8");
const required = "ăâîșțĂÂÎȘȚ";
ok([...required].every((ch) => localeText.includes(ch)), "catálogo preserva os dez caracteres romenos com diacríticos corretos");
ok(app.data.fe_i18n_locale === "ro-RO", "preferência ro-RO usa a chave de idioma própria");

if (failures) {
  console.error(`\n${failures} falha(s) no teste ro-RO`);
  process.exit(1);
}
console.log("\nTodos os testes específicos ro-RO passaram.");
