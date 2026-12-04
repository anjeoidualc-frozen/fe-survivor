/* Extrai os textos do catálogo (content/registry.js) usando a MESMA enumeração do runtime
   (i18n/content-l10n.js) e gera/atualiza o bloco "content" do i18n/locales/pt-BR.js.
   Uso: node tools/i18n-extract-registry.js [--write]
   Sem --write apenas relata (conflitos, contagem por categoria). */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const w = { console }; w.window = w; vm.createContext(w);
["content/registry.js", "home-verses.js", "heroes_stories.js", "heroes_skins.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), w, { filename: f }));
vm.runInContext(fs.readFileSync(path.join(root, "i18n/content-l10n.js"), "utf8"), w);
const C = w.FE_SURVIVOR_CONTENT;
const entries = w.FEContentL10n.enumerate(C).concat(w.FEContentL10n.enumerateAux(w));

const byKey = new Map(), conflicts = [];
entries.forEach(e => {
  if (e.key.split(".").some(s => s === "")) throw new Error("segmento vazio: " + e.key);
  if (!byKey.has(e.key)) byKey.set(e.key, { value: e.value, count: 1, sections: new Set([e.section]) });
  else {
    const g = byKey.get(e.key); g.count++; g.sections.add(e.section);
    if (g.value !== e.value) conflicts.push([e.key, g.value, e.value]);
  }
});
const cats = {};
byKey.forEach((g, k) => { const c = k.split(".")[1]; cats[c] = (cats[c] || 0) + 1; });
console.log("campos de texto enumerados:", entries.length, "| chaves únicas:", byKey.size);
console.log("por categoria:", JSON.stringify(cats));
console.log("conflitos (mesma chave, textos diferentes):", conflicts.length);
conflicts.slice(0, 15).forEach(c => console.log("  ", c[0], "\n     A:", c[1].slice(0, 70), "\n     B:", c[2].slice(0, 70)));

/* árvore aninhada: content.a.b.c = valor */
const tree = {};
byKey.forEach((g, k) => {
  const segs = k.split(".").slice(1); let n = tree;
  segs.forEach((s, i) => {
    if (i === segs.length - 1) { if (n[s] !== undefined && typeof n[s] === "object") throw new Error("colisão folha/ramo: " + k); n[s] = g.value; }
    else { if (typeof n[s] === "string") throw new Error("colisão ramo/folha: " + k); n = n[s] = n[s] || {}; }
  });
});
module.exports = { tree, entries, byKey, conflicts };
if (process.argv.includes("--write")) {
  const f = path.join(root, "i18n/locales/pt-BR.js");
  const lw = { FEI18N: { registerLocale: (c, cfg) => { lw.cfg = cfg; } } }; vm.createContext(lw);
  vm.runInContext(fs.readFileSync(f, "utf8"), lw);
  lw.cfg.translations.content = tree;
  const head = fs.readFileSync(f, "utf8").split("FEI18N.registerLocale")[0];
  fs.writeFileSync(f, head + 'FEI18N.registerLocale("pt-BR", ' + JSON.stringify(lw.cfg, null, 2) + ");\n");
  console.log("pt-BR.js atualizado (bloco content).");
}
