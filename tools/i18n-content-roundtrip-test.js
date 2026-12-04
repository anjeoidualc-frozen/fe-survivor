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
w.FEI18N.setLocale("pt-BR");
ok(ser(w.FE_SURVIVOR_CONTENT) === before, "ro-RO → pt-BR restaurează catalogul original");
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
