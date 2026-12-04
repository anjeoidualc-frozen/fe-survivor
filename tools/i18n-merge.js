/* Mescla um lote (tools/batches/*.json) nos arquivos de idioma. Recusa sobrescrever chave existente com texto diferente.
   Uso: node tools/i18n-merge.js tools/batches/01-avisos.json */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const batch = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
function merge(dst, src, p) {
  Object.keys(src).forEach(k => {
    const here = p ? p + "." + k : k;
    if (src[k] && typeof src[k] === "object" && !Array.isArray(src[k])) {
      if (typeof dst[k] === "string") throw new Error("ramo sobre folha: " + here);
      merge(dst[k] = dst[k] || {}, src[k], here);
    } else {
      if (dst[k] !== undefined && JSON.stringify(dst[k]) !== JSON.stringify(src[k])) throw new Error("conflito em " + here);
      dst[k] = src[k];
    }
  });
}
Object.keys(batch).forEach(loc => {
  const f = path.join(root, "i18n/locales/" + loc + ".js");
  const lw = { FEI18N: { registerLocale: (c, cfg) => { lw.cfg = cfg; } } }; vm.createContext(lw);
  const text = fs.readFileSync(f, "utf8"); vm.runInContext(text, lw);
  merge(lw.cfg.translations, batch[loc], "");
  const head = text.split("FEI18N.registerLocale")[0];
  fs.writeFileSync(f, head + 'FEI18N.registerLocale("' + loc + '", ' + JSON.stringify(lw.cfg, null, 2) + ");\n");
});
console.log("mesclado:", process.argv[2]);
