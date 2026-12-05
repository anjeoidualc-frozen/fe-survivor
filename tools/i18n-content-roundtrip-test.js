/* Prova de integridade: em pt-BR o catálogo localizado é IDÊNTICO ao registry.js original,
   e uma tradução de teste só altera campos de texto (nunca IDs, números ou comportamentos). */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
function boot() {
  const w = { console, location: { search: "?i18nDrafts" }, localStorage: { getItem: () => null, setItem() {} } }; w.window = w; vm.createContext(w);
  const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), w, { filename: f });
  return { w, run };
}
const ser = C => JSON.stringify(C, (k, v) => (typeof v === "function" ? undefined : v));
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

let { w, run } = boot();
run("content/registry.js");
const before = ser(w.FE_SURVIVOR_CONTENT);
run("i18n/i18n.js"); run("i18n/locales/pt-BR.js"); run("i18n/content-l10n.js");
const n = w.FEContentL10n.apply();
ok(n > 1500, "pt-BR aplicou " + n + " campos de texto");
ok(ser(w.FE_SURVIVOR_CONTENT) === before, "catálogo em pt-BR idêntico ao original (byte a byte, em JSON)");
ok(w.FE_SURVIVOR_CONTENT.validate().length === 0, "FE_SURVIVOR_CONTENT.validate() sem erros após localizar");

/* tradução de teste: só campos de texto mudam */
run("i18n/locales/en-US.js");
run("i18n/locales/es-419.js");
run("i18n/locales/fr-FR.js");
run("i18n/locales/de-DE.js");
run("i18n/locales/it-IT.js");
run("i18n/locales/nl-NL.js");
run("i18n/locales/ro-RO.js");
run("i18n/locales/ru-RU.js");
run("i18n/locales/uk-UA.js");
run("i18n/locales/zh-CN.js");
run("i18n/locales/zh-TW.js");
run("i18n/locales/ko-KR.js");
run("i18n/locales/ja-JP.js");
run("i18n/locales/id-ID.js");
const releaseNoteLocales = [
  "pt-BR", "de-DE", "en-US", "es-419", "fr-FR", "id-ID", "it-IT", "ja-JP",
  "ko-KR", "nl-NL", "ro-RO", "ru-RU", "uk-UA", "zh-CN", "zh-TW",
];
const ptV072FirstItem = w.FE_SURVIVOR_CONTENT.news.sections[0].items[0];
releaseNoteLocales.forEach(locale => {
  w.FEI18N.setLocale(locale);
  const sections = w.FE_SURVIVOR_CONTENT.news.sections;
  const tags = sections.slice(0, 3).map(section => section.tag);
  ok(
    tags[0].includes("v0.72") && tags[1].includes("v0.71") && tags[2].includes("v0.70") &&
      !tags.some(tag => tag.includes("v0.69")),
    locale + " exibe v0.72, v0.71 e v0.70 em ordem, sem v0.69",
  );
  if (locale !== "pt-BR") {
    ok(sections[0].items[0] !== ptV072FirstItem, locale + " mostra a v0.72 traduzida, sem fallback para pt-BR");
  }
});
w.FEI18N.setLocale("pt-BR");
w.FEI18N.setLocale("es-419");
const ES = w.FE_SURVIVOR_CONTENT;
ok(ES.weapons.sling.name === "Honda de David", "arma traducida al español latinoamericano");
ok(ES.heroes.paulo.name === "Pablo", "nombre del héroe localizado en es-419");
ok(ES.heroProfiles.paulo.name === "Pablo", "perfil del héroe localizado en es-419");
w.FEI18N.setLocale("fr-FR");
const FR = w.FE_SURVIVOR_CONTENT;
ok(FR.weapons.sling.name === "Fronde de David", "arme localisée en français");
ok(FR.heroes.paulo.name === "Paul" && FR.heroProfiles.paulo.name === "Paul", "héros et profil localisés en fr-FR");
ok(w.FEI18N.t("content.verses.home.0.ref") === "Éphésiens 6:10" && w.FEI18N.t("content.verses.home.0.text").includes("Fortifiez-vous"), "verset et référence localisés selon LS1910");
w.FEI18N.setLocale("de-DE");
const DE = w.FE_SURVIVOR_CONTENT;
ok(DE.weapons.sling.name === "Davids Schleuder", "Waffe ins Deutsche lokalisiert");
ok(DE.heroes.paulo.name === "Paulus" && DE.heroProfiles.paulo.name === "Paulus", "Held und Profil ins Deutsche lokalisiert");
ok(w.FEI18N.t("content.verses.home.0.ref") === "Epheser 6,10" && w.FEI18N.t("content.verses.home.0.text").includes("Seid stark in dem HERRN"), "Lutherbibel 1912: Epheser 6,10 korrekt lokalisiert");
ok(w.FEI18N.t("content.verses.home.6.ref") === "2. Korinther 10,4" && w.FEI18N.t("content.verses.home.6.text").includes("Waffen unserer Ritterschaft"), "Lutherbibel 1912: Vers und Referenz bleiben korrekt zugeordnet");
ok(w.FEI18N.t("content.verses.end.lose.0.ref") === "Philipper 4,13" && w.FEI18N.t("content.verses.end.lose.0.text").includes("Ich vermag alles"), "Lutherbibel 1912: Vers nach einer Niederlage korrekt lokalisiert");
w.FEI18N.setLocale("it-IT");
const IT = w.FE_SURVIVOR_CONTENT;
ok(IT.weapons.sling.name === "Fionda di Davide", "arma localizzata in italiano");
ok(IT.heroes.paulo.name === "Paolo" && IT.heroProfiles.paulo.name === "Paolo", "eroe e profilo localizzati in it-IT");
ok(w.FEI18N.t("content.verses.home.0.ref") === "Efesini 6:10" && w.FEI18N.t("content.verses.home.0.text").includes("Fortificatevi nel Signore"), "Diodati 1885: Efesini 6:10 localizzato correttamente");
ok(w.FEI18N.t("content.verses.home.10.ref") === "Filippesi 4:13" && w.FEI18N.t("content.verses.home.10.text").includes("Io posso ogni cosa in Cristo"), "Diodati 1885: Filippesi 4:13 e riferimento correttamente associati");
ok(w.FEI18N.t("content.verses.home.14.ref") === "Salmo 91:1" && w.FEI18N.t("content.verses.home.14.text").includes("nascondimento dell'Altissimo"), "Diodati 1885: Salmo 91:1 localizzato correttamente");
ok(w.FEI18N.t("content.verses.end.lose.0.ref") === "Filippesi 4:13", "Diodati 1885: riferimento della citazione nella schermata di sconfitta");
w.FEI18N.setLocale("nl-NL");
const NL = w.FE_SURVIVOR_CONTENT;
ok(NL.weapons.sling.name === "Slinger van David", "wapennaam gelokaliseerd in het Nederlands");
ok(NL.heroes.paulo.name === "Paulus" && NL.heroProfiles.paulo.name === "Paulus", "held en profiel gelokaliseerd in nl-NL");
ok(w.FEI18N.t("content.verses.home.0.ref") === "Efeziërs 6:10" && w.FEI18N.t("content.verses.home.0.text").includes("krachtig in den Heere"), "SV1917: Efeziërs 6:10 correct gelokaliseerd");
ok(w.FEI18N.t("content.verses.home.6.ref") === "2 Korintiërs 10:4" && w.FEI18N.t("content.verses.home.6.text").includes("wapenen van onzen krijg"), "SV1917: 2 Korintiërs 10:4 en referentie correct gekoppeld");
ok(w.FEI18N.t("content.verses.end.lose.0.ref") === "Filippenzen 4:13" && w.FEI18N.t("content.verses.end.lose.0.text").includes("Ik vermag alle dingen"), "SV1917: Filippenzen 4:13 correct gelokaliseerd");
w.FEI18N.setLocale("ro-RO");
const RO = w.FE_SURVIVOR_CONTENT;
ok(RO.weapons.sling.name === "Praștia lui David", "arma localizată in română (ro-RO)");
ok(RO.heroes.paulo.name === "Pavel" && RO.heroProfiles.paulo.name === "Pavel", "erou și profil localizate în română (ro-RO)");
ok(w.FEI18N.t("content.verses.home.0.ref") === "Efeseni 6:10" && w.FEI18N.t("content.verses.home.0.text").startsWith("Fiți tari în Domnul"), "verset și referință biblică localizate în ro-RO");
ok(RO.validate().length === 0, "catalogul de conținut rămâne valid după localizarea în română");
w.FEI18N.setLocale("uk-UA");
const UK = w.FE_SURVIVOR_CONTENT;
ok(UK.weapons.covenant_bow.name === "Лук Заповіту", "назву зброї перекладено українською");
ok(UK.evolutionTrees.weapon.menorah.paths.burn.name === "Невгасне полум’я", "шлях еволюції світильника локалізовано uk-UA");
ok(UK.evolutionTrees.passive.hope.paths.restoration.name === "Джерело надії", "шлях пасивного дару локалізовано uk-UA");
ok(UK.supremeEvolutions.sword.n === "Меч Духа", "Вища еволюція локалізована uk-UA");
ok(UK.validate().length === 0, "каталог вмісту залишається коректним після локалізації uk-UA");
w.FEI18N.setLocale("zh-CN");
const ZH = w.FE_SURVIVOR_CONTENT;
ok(ZH.weapons.sling.name === "大卫的投石器", "武器名称已本地化为简体中文");
ok(ZH.heroes.davi.name === "大卫" && ZH.heroProfiles.davi.name === "大卫", "英雄与角色档案均已本地化为 zh-CN");
ok(ZH.weapons.menorah.name === "七枝灯台", "七枝灯台武器名称已本地化为 zh-CN");
ok(w.FEI18N.t("content.verses.home.0.ref") === "以弗所书 6:10" && w.FEI18N.t("content.verses.home.0.text").startsWith("你们要靠着主"), "简体中文经文与章节引用正确关联");
ok(w.FEI18N.t("content.worlds.0.n") === "以拉谷", "世界名称已本地化为简体中文");
ok(ZH.validate().length === 0, "zh-CN 内容目录通过验证");
w.FEI18N.setLocale("zh-TW");
const ZHTW = w.FE_SURVIVOR_CONTENT;
ok(ZHTW.weapons.sling.name === "大衛的投石器", "武器名稱已本地化為台灣繁體中文");
ok(ZHTW.weapons.covenant_bow.name === "盟約之弓", "約之弓武器名稱採用台灣繁體用語");
ok(ZHTW.evolutionTrees.passive.hope.paths.restoration.name === "盼望的泉源", "被動能力進化路線已本地化為 zh-TW");
ok(ZHTW.supremeEvolutions.sling.n === "五塊光滑的石子", "究極進化名稱已本地化為 zh-TW");
ok(w.FEI18N.t("content.verses.home.0.ref") === "以弗所書 6:10", "台灣繁體聖經書卷名稱與章節正確關聯");
ok(ZHTW.validate().length === 0, "zh-TW 內容目錄通過驗證");
w.FEI18N.setLocale("ko-KR");
const KO = w.FE_SURVIVOR_CONTENT;
ok(KO.weapons.menorah.name === "메노라", "한국어 무기 이름이 현지화됨");
ok(KO.evolutionTrees.weapon.menorah.paths.radiance.name === "찬란한 빛", "메노라 무기 진화 경로가 ko-KR로 현지화됨");
ok(KO.evolutionTrees.passive.helmet.paths.crown.name === "구원의 면류관", "수동 능력 진화 경로가 ko-KR로 현지화됨");
ok(KO.supremeEvolutions.sling.n === "매끄러운 돌 다섯 개", "궁극 진화 이름이 ko-KR로 현지화됨");
ok(KO.supremeEvolutions.covenant_bow.d.includes("+25%") && KO.supremeEvolutions.covenant_bow.d.includes("+30%"), "궁극 진화 설명의 수치 보너스 보존");
ok(KO.evolutionTrees.weapon.menorah.paths.radiance.ref === "이사야 60:1", "성경 인용이 한국어 책 이름과 연결됨");
ok(KO.validate().length === 0, "ko-KR 콘텐츠 카탈로그 검증 통과");
w.FEI18N.setLocale("ja-JP");
const JA = w.FE_SURVIVOR_CONTENT;
ok(JA.weapons.sling.name === "ダビデの石投げ", "武器名を日本語にローカライズ");
ok(JA.evolutionTrees.weapon.menorah.paths.radiance.name === "輝き", "メノラーの武器進化ルートを日本語にローカライズ");
ok(JA.evolutionTrees.passive.helmet.paths.crown.name === "救いの冠", "パッシブ進化ルートを日本語にローカライズ");
ok(JA.supremeEvolutions.sling.n === "五つの滑らかな石", "究極進化名を日本語にローカライズ");
ok(JA.evolutionTrees.weapon.menorah.paths.radiance.ref === "イザヤ書 60:1", "聖書参照を日本語の書名で保持");
ok(JA.validate().length === 0, "ja-JP コンテンツカタログ検証合格");
w.FEI18N.setLocale("id-ID");
const ID = w.FE_SURVIVOR_CONTENT;
ok(ID.weapons.sling.name === "Umban Daud", "nama senjata diterapkan dalam Bahasa Indonesia");
ok(ID.heroes.davi.name === "Daud" && ID.heroProfiles.davi.name === "Daud", "nama pahlawan dan profil diterapkan dalam id-ID");
ok(ID.evolutionTrees.weapon.sword.paths.pierce.name === "Firman yang Menembus", "jalur evolusi pedang dilokalkan dalam Bahasa Indonesia");
ok(ID.evolutionTrees.weapon.net.paths.cast.node.name === "Dua Perahu", "caminho de evolução da rede localizado em Bahasa Indonesia");
ok(ID.evolutionTrees.weapon.menorah.paths.radiance.name === "Cahaya Gemilang", "evolução da Menorá localizada em Bahasa Indonesia");
ok(ID.evolutionTrees.weapon.menorah.paths.radiance.ref === "Yesaya 60:1", "referência bíblica da evolução localizada em Bahasa Indonesia");
ok(ID.supremeEvolutions.sling.n === "Lima Batu Licin", "Evolução Suprema localizada em Bahasa Indonesia");
ok(ID.supremeEvolutions.covenant_bow.d.includes("+25%") && ID.supremeEvolutions.covenant_bow.d.includes("+30%"), "bônus numéricos da evolução suprema preservados em id-ID");
ok(ID.masteryTiers.labels[2] === "Bertahan hidup selama 10:00", "marco de Maestria localizado em Bahasa Indonesia");
ok(ID.validate().length === 0, "seluruh katalog de conteúdo id-ID permanece válido");
w.FEI18N.setLocale("pt-BR");
ok(ser(w.FE_SURVIVOR_CONTENT) === before, "id-ID → pt-BR відновлює початковий каталог");
w.FEI18N.registerLocale("en-US", { meta: { name: "T", nativeName: "T", status: "draft" }, translations: { content: { weapons: { sling: { name: "Test Sling" } }, heroes: { davi: { name: "David" } } } } });
w.FEI18N.setLocale("en-US");
const C = w.FE_SURVIVOR_CONTENT;
ok(C.weapons.sling.name === "Test Sling", "nome da arma traduzido no objeto do motor");
ok(C.heroes.davi.name === "David" && C.heroProfiles.davi.name === "David", "herói traduzido em heroes e heroProfiles (mesma chave)");
w.FEI18N.setLocale("pt-BR");
ok(ser(C) === before, "voltar para pt-BR restaura o catálogo original");
const nm = ser(C).replace(/"[^"]*"/g, '"s"');
console.log(fails ? "\n" + fails + " FALHA(S)" : "\nIntegridade do catálogo comprovada");
process.exit(fails ? 1 : 0);
