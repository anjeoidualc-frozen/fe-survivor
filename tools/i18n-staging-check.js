/* Valida lotes parciais de tradução sem registrá-los no runtime.
   Uso: node tools/i18n-staging-check.js ru-RU */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const locale = process.argv[2];
if (!locale || !/^[a-z]{2,3}-[A-Za-z0-9-]+$/.test(locale)) {
  console.error("Uso: node tools/i18n-staging-check.js <locale>");
  process.exit(2);
}
const root = path.join(__dirname, "..");
const stageDir = path.join(root, "i18n", "staging", locale);
if (!fs.existsSync(stageDir)) {
  console.error("Diretório de staging inexistente: " + stageDir);
  process.exit(2);
}

function loadBase() {
  let cfg = null;
  const context = { FEI18N: { registerLocale: (code, value) => { if (code === "pt-BR") cfg = value; } } };
  vm.createContext(context);
  const file = path.join(root, "i18n", "locales", "pt-BR.js");
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
  if (!cfg) throw new Error("Não foi possível carregar o catálogo pt-BR");
  const flat = {};
  function walk(obj, prefix = "") {
    for (const [key, value] of Object.entries(obj)) {
      const full = prefix ? prefix + "." + key : key;
      if (value && typeof value === "object" && !Array.isArray(value) && !Object.keys(value).every(k => ["zero", "one", "two", "few", "many", "other"].includes(k))) walk(value, full);
      else flat[full] = value;
    }
  }
  walk(cfg.translations);
  return flat;
}
function params(value) {
  return [...String(value).matchAll(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g)].map(m => m[1]).sort();
}

const base = loadBase();
const files = fs.readdirSync(stageDir).filter(f => /^batch-.*\.json$/i.test(f)).sort();
if (!files.length) {
  console.error("Nenhum batch-*.json encontrado em " + stageDir);
  process.exit(2);
}
const seen = new Map();
let errors = 0;
for (const name of files) {
  const full = path.join(stageDir, name);
  let batch;
  try { batch = JSON.parse(fs.readFileSync(full, "utf8")); }
  catch (err) { console.error("FAIL JSON " + name + ": " + err.message); errors++; continue; }
  if (batch.locale !== locale || batch.sourceLocale !== "pt-BR" || !batch.translations || typeof batch.translations !== "object") {
    console.error("FAIL metadados/estrutura: " + name); errors++; continue;
  }
  let checked = 0;
  for (const [key, value] of Object.entries(batch.translations)) {
    checked++;
    if (!(key in base)) { console.error(`FAIL chave inexistente ${key} (${name})`); errors++; continue; }
    if (seen.has(key)) { console.error(`FAIL chave duplicada ${key}: ${seen.get(key)} e ${name}`); errors++; }
    else seen.set(key, name);
    const baseIsPlural = base[key] && typeof base[key] === "object" && !Array.isArray(base[key]);
    const valueIsPlural = value && typeof value === "object" && !Array.isArray(value);
    if (baseIsPlural) {
      if (!valueIsPlural) { console.error(`FAIL pluralização ausente em ${key}`); errors++; continue; }
      const required = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
      const missing = required.filter(category => typeof value[category] !== "string" || !value[category].trim());
      if (missing.length) { console.error(`FAIL categorias de plural ausentes/vazias em ${key}: ${missing.join(",")}`); errors++; }
      const sourceForms = Object.values(base[key]).filter(v => typeof v === "string");
      const sourceParams = sourceForms.length ? params(sourceForms[0]) : [];
      for (const [category, form] of Object.entries(value)) {
        if (typeof form !== "string" || !form.trim()) { console.error(`FAIL forma plural não textual/vazia ${key}.${category}`); errors++; continue; }
        if (JSON.stringify(sourceParams) !== JSON.stringify(params(form))) {
          console.error(`FAIL placeholders ${key}.${category}: origem=${sourceParams.join(",")} destino=${params(form).join(",")}`); errors++;
        }
        if (/<\/?(b|i|br|span|small|div|u|em)\b/i.test(form)) { console.error(`FAIL HTML dentro da tradução ${key}.${category}`); errors++; }
      }
    } else {
      if (typeof value !== "string" || !value.trim()) { console.error(`FAIL tradução vazia/não textual ${key}`); errors++; continue; }
      if (valueIsPlural) { console.error(`FAIL estrutura de plural inesperada em ${key}`); errors++; continue; }
      if (JSON.stringify(params(base[key])) !== JSON.stringify(params(value))) {
        console.error(`FAIL placeholders ${key}: origem=${params(base[key]).join(",")} destino=${params(value).join(",")}`); errors++;
      }
      if (typeof base[key] === "string" && /^\+\d/.test(base[key]) && !/^\+\d/.test(value)) {
        console.error(`FAIL regra +N em ${key}`); errors++;
      }
      if (/<\/?(b|i|br|span|small|div|u|em)\b/i.test(value)) {
        console.error(`FAIL HTML dentro da tradução ${key}`); errors++;
      }
    }
  }
  console.log(`${errors ? "CHECK" : "PASS"} ${name}: ${checked} valores verificados`);
}
const total = Object.keys(base).length;
console.log(`\nStaging ${locale}: ${seen.size}/${total} chaves (${(100 * seen.size / total).toFixed(2)}%) | pendentes: ${total - seen.size}`);
if (errors) {
  console.error(`\nVALIDAÇÃO DO STAGING REPROVADA: ${errors} erro(s)`);
  process.exit(1);
}
console.log("VALIDAÇÃO ESTRUTURAL DO STAGING APROVADA (não equivale à revisão linguística completa)");
