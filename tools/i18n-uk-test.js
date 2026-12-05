/* Testes específicos do locale uk-UA. Uso: node tools/i18n-uk-test.js */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.join(__dirname, '..');
let failures = 0;
function ok(condition, message) {
  console.log((condition ? 'PASS ' : 'FAIL ') + message);
  if (!condition) failures++;
}
const store = {};
const win = {
  localStorage: {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value); },
  },
  location: { search: '' },
  console,
};
win.window = win;
const context = vm.createContext(win);
function load(file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

load('i18n/i18n.js');
load('i18n/flags.js');
load('i18n/locales/pt-BR.js');
load('i18n/locales/ru-RU.js');
load('i18n/locales/uk-UA.js');
load('content/registry.js');
load('heroes_stories.js');
load('art_v2.js');
load('i18n/content-l10n.js');

const I = win.FEI18N;
const uk = I.getAvailableLocales().find((locale) => locale.code === 'uk-UA');
ok(!!uk, 'uk-UA com status complete aparece no seletor sem modo de rascunho');
ok(uk && uk.coverage === 100, 'cobertura efetiva de uk-UA no seletor é 100%');
ok(I.getLocaleMeta('uk-UA').status === 'complete', 'metadados registram uk-UA como complete');
ok(I.getLocaleMeta('uk-UA').intlLocale === 'uk-UA' && I.getLocaleMeta('uk-UA').direction === 'ltr', 'metadados regionais e direção LTR corretos');
ok(I.setLocale('uk-UA') === true, 'FEI18N ativa uk-UA em produção');
ok(I.t('settings.language.title') === 'Мова', 'interface de idioma localizada em ucraniano');
ok(I.t('content.evolutions.supreme.sword.n') === 'Меч Духа', 'Evolução Suprema traduzida');
ok(I.tPlural('xmas.endsIn', 1, { days: 1, hours: 3 }) === 'Завершиться через 1 день і 3 год', 'plural ucraniano categoria one');
ok(I.tPlural('xmas.endsIn', 2, { days: 2, hours: 3 }) === 'Завершиться через 2 дні та 3 год', 'plural ucraniano categoria few');
ok(I.tPlural('xmas.endsIn', 5, { days: 5, hours: 3 }) === 'Завершиться через 5 днів і 3 год', 'plural ucraniano categoria many');
ok(win.FEFlags.has('UA') && !!win.FEFlags.url('UA'), 'bandeira ucraniana disponível');

const localeSource = fs.readFileSync(path.join(root, 'i18n/locales/uk-UA.js'), 'utf8');
ok('ЄІЇєії'.split('').every((ch) => localeSource.includes(ch)), 'catálogo preserva Є/є, І/і e Ї/ї usados no conteúdo');
const applied = win.FEContentL10n.apply();
ok(applied > 1500, 'localização aplicada ao conteúdo do jogo (' + applied + ' campos)');
const C = win.FE_SURVIVOR_CONTENT;
ok(C.weapons.covenant_bow.name === 'Лук Заповіту', 'nome de arma localizado');
ok(C.evolutionTrees.weapon.menorah.paths.burn.name === 'Невгасне полум’я', 'caminho de evolução de arma localizado');
ok(C.evolutionTrees.passive.hope.paths.restoration.name === 'Джерело надії', 'caminho de evolução passiva localizado');
ok(C.supremeEvolutions.sword.n === 'Меч Духа', 'Evolução Suprema aplicada ao objeto do motor');
ok(C.validate().length === 0, 'catálogo de conteúdo continua válido após localização');

I.setLocale('pt-BR');
ok(C.weapons.covenant_bow.name === 'Arco da Aliança', 'retorno ao pt-BR restaura os textos-base');
if (failures) {
  console.error('\n' + failures + ' falha(s) no teste uk-UA');
  process.exit(1);
}
console.log('\nTodos os testes específicos uk-UA passaram.');
