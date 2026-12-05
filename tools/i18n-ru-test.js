/* Testes específicos do locale ru-RU. Uso: node tools/i18n-ru-test.js */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.join(__dirname, '..');
let failures = 0;
function ok(condition, message) {
  console.log((condition ? 'PASS ' : 'FAIL ') + message);
  if (!condition) failures++;
}
const data = {};
const win = {
  localStorage: {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => { data[key] = String(value); },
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
load('content/registry.js');
load('heroes_stories.js');
load('art_v2.js');
load('i18n/content-l10n.js');

const I = win.FEI18N;
const ru = I.getAvailableLocales().find((locale) => locale.code === 'ru-RU');
ok(!!ru, 'ru-RU com status complete aparece no seletor em produção');
ok(ru && ru.coverage === 100, 'cobertura efetiva do seletor é 100%');
ok(I.getLocaleMeta('ru-RU').status === 'complete', 'metadados do catálogo registram status complete');
ok(I.getLocaleMeta('ru-RU').intlLocale === 'ru-RU' && I.getLocaleMeta('ru-RU').direction === 'ltr', 'metadados regionais e direção LTR corretos');
ok(I.setLocale('ru-RU') === true, 'FEI18N ativa ru-RU sem modo de rascunho');
ok(I.t('settings.language.title') === 'Язык', 'interface de idioma traduzida');
ok(I.t('content.evolutions.weapon.fire.paths.ember.name') === 'Живой уголёк', 'caminho de evolução de arma traduzido');
ok(I.t('content.evolutions.weapon.fire.paths.ember.node.name') === 'Неугасимое пламя', 'nó de maestria traduzido');
ok(I.t('content.evolutions.supreme.sword.n') === 'Меч духовный', 'Evolução Suprema traduzida');
ok(I.t('content.evolutions.masteryTiers.labels.2') === 'Выживите 10:00', 'marco de maestria traduzido');
ok(I.t('content.verses.home.0.ref') === 'Ефесянам 6:10', 'referência bíblica traduzida');
ok(I.formatNumber(1234.5).includes('1') && I.formatNumber(1234.5).includes('234'), 'formatação numérica regional ru-RU');
ok(win.FEFlags.has('RU') && !!win.FEFlags.url('RU'), 'bandeira russa disponível no seletor');

const before = JSON.stringify(win.FE_SURVIVOR_CONTENT);
const changed = win.FEContentL10n.apply();
ok(changed > 1500, 'localização aplicada ao conteúdo do jogo (' + changed + ' campos)');
ok(win.FE_SURVIVOR_CONTENT.evolutionTrees.weapon.fire.paths.ember.name === 'Живой уголёк', 'catálogo real de evoluções atualizado no runtime');
ok(win.FE_SURVIVOR_CONTENT.evolutionTrees.weapon.fire.paths.ember.node.desc === 'Горение длится дольше и наносит больше урона.', 'descrição do nó de maestria aplicada');
ok(win.FE_SURVIVOR_CONTENT.supremeEvolutions.sword.n === 'Меч духовный', 'Evolução Suprema aplicada no catálogo do motor');
ok(win.FE_SURVIVOR_CONTENT.validate().length === 0, 'catálogo de conteúdo continua válido após localização');

I.setLocale('pt-BR');
ok(win.FE_SURVIVOR_CONTENT.heroes.davi.name === 'Davi', 'retorno ao pt-BR restaura textos-base do catálogo');

if (failures) {
  console.error('\n' + failures + ' falha(s) no teste ru-RU');
  process.exit(1);
}
console.log('\nTodos os testes específicos ru-RU passaram.');
