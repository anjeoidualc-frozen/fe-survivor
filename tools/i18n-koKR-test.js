/* Teste específico do catálogo coreano em staging. Uso: node tools/i18n-koKR-test.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const storage = {};
const win = {
  localStorage: { getItem: k => (k in storage ? storage[k] : null), setItem: (k, v) => { storage[k] = String(v); } },
  location: { search: '' }, console
};
win.window = win;
const ctx = vm.createContext(win);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
load('i18n/i18n.js');
load('i18n/flags.js');
const localeFiles = [
  'pt-BR','en-US','es-419','fr-FR','de-DE','it-IT','nl-NL','ro-RO','ru-RU','uk-UA','zh-CN','zh-TW','ko-KR'
];
for (const code of localeFiles) load(`i18n/locales/${code}.js`);
let fails = 0;
const ok = (cond, label) => { console.log((cond ? 'PASS ' : 'FAIL ') + label); if (!cond) fails++; };
const I = win.FEI18N;
ok(I.getAvailableLocales().length === 13, 'ko-KR complete aparece no seletor de produção');
ok(I.getLocaleMeta('ko-KR').status === 'complete', 'metadados ko-KR registram status complete');
ok(I.getLocaleMeta('ko-KR').nativeName === '한국어 (대한민국)', 'nome nativo coreano e região corretos');
ok(win.FEFlags && win.FEFlags.has('KR'), 'bandeira KR disponível localmente');
I.config.showDrafts = true;
ok(I.getAvailableLocales().length === 13, 'nenhum idioma de rascunho extra é exposto');
ok(I.setLocale('ko-KR') === true, 'setLocale aceita ko-KR para prévia');
ok(I.getLocale() === 'ko-KR' && I.getLocaleMeta().intlLocale === 'ko-KR', 'código regional e preferência coreanos aplicados');
ok(I.getLocaleMeta().flag === 'KR', 'metadado de bandeira coreana');
load('content/registry.js');
load('heroes_stories.js');
load('art_v2.js');
load('i18n/content-l10n.js');
const applied = win.FEContentL10n.apply();
ok(applied > 1500, 'localização coreana aplicada aos campos do conteúdo (' + applied + ')');
ok(win.FE_SURVIVOR_CONTENT.evolutionTrees.weapon.menorah.paths.radiance.name === '찬란한 빛', 'evolução de arma no catálogo real do jogo');
ok(win.FE_SURVIVOR_CONTENT.supremeEvolutions.sling.n === '매끄러운 돌 다섯 개', 'Evolução Suprema aplicada ao catálogo do motor');
ok(win.FE_SURVIVOR_CONTENT.validate().length === 0, 'catálogo do jogo permanece válido após localização coreana');
ok(I.t('settings.language.title') === '언어', 'tradução de interface carregada');
ok(I.t('content.heroes.sansao.name') === '삼손', 'conteúdo bíblico de herói carregado');
ok(I.tPlural('xmas.endsIn', 2, { days: 2, hours: 3 }) === '2일 3시간 후 종료', 'plural coreano usa categoria other e interpola placeholders');
const report = I.validateLocales();
ok(report.locales['ko-KR'].missing.length === 0, 'runtime confirma zero chaves pendentes');
ok(report.locales['ko-KR'].extra.length === 0, 'nenhuma chave extra no catálogo coreano');
ok(report.locales['ko-KR'].empty.length === 0, 'nenhuma tradução vazia no catálogo coreano');
const localeKeys = Object.keys(I.getMissing());
ok(Array.isArray(localeKeys), 'diagnóstico de chaves ausentes continua funcional');
console.log(fails ? `\n${fails} FALHA(S)` : '\nTodos os testes específicos de ko-KR passaram');
process.exit(fails ? 1 : 0);
