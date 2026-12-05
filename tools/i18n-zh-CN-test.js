/* Teste específico do catálogo zh-CN. Uso: node tools/i18n-zh-CN-test.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const win = { console, location: { search: '' }, localStorage: { getItem: () => null, setItem() {} } };
win.window = win; vm.createContext(win);
function load(file) { vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), win, { filename: file }); }
load('i18n/i18n.js');
load('i18n/locales/pt-BR.js');
load('i18n/locales/zh-CN.js');
const I = win.FEI18N;
let fails = 0;
const ok = (condition, message) => { console.log((condition ? 'PASS ' : 'FAIL ') + message); if (!condition) fails++; };
const meta = I.getLocaleMeta('zh-CN');
ok(!!meta && meta.status === 'complete', 'zh-CN registrado como complete');
ok(meta && meta.intlLocale === 'zh-CN' && meta.direction === 'ltr' && meta.flag === 'CN', 'metadados regionais e bandeira corretos');
ok(I.getAvailableLocales().find(x => x.code === 'zh-CN')?.coverage === 100, 'cobertura de zh-CN exibida como 100%');
ok(I.setLocale('zh-CN'), 'FEI18N ativa zh-CN em produção, sem modo de rascunho');
ok(I.t('settings.language.title') === '语言', 'interface do seletor traduzida');
ok(I.t('settings.about.desktopDemoHeading') === '在桌面端游玩 - 浏览器演示版', 'título da demonstração web traduzido para chinês simplificado');
ok(I.t('content.achievements.entries.h5.desc') === '解锁 {n} 名额外英雄', 'placeholder {n} preservado no texto chinês');
ok(I.tPlural('xmas.endsIn', 7, { days: 7, hours: 2 }) === '还剩 7 天 2 小时', 'plural zh-CN utiliza categoria other');
ok(I.t('content.verses.home.0.ref') === '以弗所书 6:10', 'referência bíblica localizada');
ok(I.t('content.versionNotes.sections.0.tag') === '新增内容 · v0.72 · 多语言支持与改进', 'v0.72 release notes are translated into Simplified Chinese');
ok(I.t('content.versionNotes.sections.0.items.0').includes('15种语言'), 'v0.72 lists all supported languages in Simplified Chinese');
ok(I.t('content.versionNotes.sections.1.items.8').includes('环形敌潮'), 'nota da v0.71 distingue a onda de inimigos em anel de uma aura');
const report = I.validateLocales();
ok(report.ok === true, 'validação FEI18N sem chaves ausentes ou inconsistências');
console.log(fails ? `\n${fails} FALHA(S)` : '\nTodos os testes específicos zh-CN passaram.');
process.exit(fails ? 1 : 0);
