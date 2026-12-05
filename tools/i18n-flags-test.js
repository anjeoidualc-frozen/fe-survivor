/* Validação das bandeiras SVG locais do seletor de idiomas. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(root, "i18n/flags.js"), "utf8"), w);
const checks = [
  ["CN", "Bandeira da China disponível para zh-CN"],
  ["TW", "Bandeira de Taiwan disponível para zh-TW"],
  ["ID", "Bandeira da Indonésia disponível para id-ID"]
];
let failed = 0;
for (const [code, label] of checks) {
  const ok = w.FEFlags.has(code) && w.FEFlags.url(code).startsWith("data:image/svg+xml;charset=utf-8,");
  console.log((ok ? "PASS " : "FAIL ") + label);
  if (!ok) failed++;
}
if (!w.FEFlags.url("TW").includes("000095") || !w.FEFlags.url("CN").includes("de2910")) { console.log("FAIL cores regionais CN/TW"); failed++; }
else console.log("PASS cores regionais CN/TW distintas");
if (!decodeURIComponent(w.FEFlags.url("ID")).includes("#ce1126") || !decodeURIComponent(w.FEFlags.url("ID")).includes("#fff")) { console.log("FAIL cores regionais ID"); failed++; }
else console.log("PASS cores regionais da Indonésia");
process.exit(failed ? 1 : 0);
