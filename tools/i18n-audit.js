/* Auditoria final de internacionalização. Uso: node tools/i18n-audit.js
   1) Integridade dos idiomas: chaves faltando/sobrando, vazias, parâmetros {x}, plurais (FEI18N.validateLocales)
   2) Toda chave usada no código (game.js, index.html, content-l10n.js, android-bridge.js) existe em TODOS os idiomas
   3) Regra do scaleDesc: descrições que começam com "+N" no pt-BR também começam com "+N" no inglês
   4) Marcação indevida: chaves traduzidas contendo HTML (<b>, <br>) — o HTML deve ficar no código, em parâmetros
   5) Chaves órfãs (existem no pt-BR e nunca são referenciadas): apenas informativo
   Sai com código 1 se houver erro (1 a 4). */
const fs=require("fs"),vm=require("vm"),path=require("path");
const root=path.join(__dirname,"..");
const w={console,location:{search:"?i18nDrafts"},localStorage:{getItem:()=>null,setItem(){}}};w.window=w;vm.createContext(w);
const locFiles=fs.readdirSync(path.join(root,"i18n/locales")).filter(f=>f.endsWith(".js"));
["i18n/i18n.js"].concat(locFiles.map(f=>"i18n/locales/"+f)).forEach(f=>vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),w));
const I=w.FEI18N;let errors=0;const err=(m)=>{errors++;console.log("  ERRO: "+m)};
function flat(loc){const lw={FEI18N:{registerLocale:(c,cfg)=>{lw.cfg=cfg}}};vm.createContext(lw);vm.runInContext(fs.readFileSync(path.join(root,"i18n/locales/"+loc+".js"),"utf8"),lw);const out={};(function walk(o,p){Object.keys(o).forEach(k=>{const v=o[k],q=p?p+"."+k:k;if(v&&typeof v==="object"&&!Array.isArray(v)&&!Object.keys(v).every(x=>["zero","one","two","few","many","other"].includes(x)))walk(v,q);else out[q]=v})})(lw.cfg.translations,"");return {out,meta:lw.cfg.meta}}
const codes=locFiles.map(f=>f.replace(".js",""));const L={};codes.forEach(c=>L[c]=flat(c));
console.log("1) Integridade dos idiomas");
const rep=I.validateLocales();
codes.forEach(c=>{const r=rep.locales[c];console.log("  "+c+": cobertura "+r.coverage+"% | faltando "+r.missing.length+" | sobrando "+r.extra.length+" | vazias "+r.empty.length+" | params "+r.paramMismatch.length+" | plural "+r.pluralMissing.length+" | status "+L[c].meta.status);
  if(!r.complete){err(c+" incompleto");r.missing.slice(0,5).forEach(k=>console.log("     falta "+k))}});
console.log("2) Chaves usadas no código existem em todos os idiomas");
const ns=new Set(Object.keys(L["pt-BR"].out).map(k=>k.split(".")[0]));
const keyRe=new RegExp('"((?:'+[...ns].join("|")+')(?:\\.[A-Za-z0-9_]+)+)"',"g");
const used={};
[["game.js"],["content/registry.js"],["i18n/content-l10n.js"],["android-bridge.js"],["web_export_snippet.js"]].forEach(([f])=>{if(!fs.existsSync(path.join(root,f)))return;const t=fs.readFileSync(path.join(root,f),"utf8");let m;while((m=keyRe.exec(t)))used[m[1]]=(used[m[1]]||0)+1});
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");let m;const hre=/data-i18n(?:-attr)?="([^"]+)"/g;
while((m=hre.exec(html)))m[1].split(";").forEach(p=>{const k=p.includes(":")?p.split(":")[1].trim():p.trim();if(k)used[k]=(used[k]||0)+1});
const known=Object.keys(L["pt-BR"].out);const prefixes=new Set(known);
/* rótulos de diagnóstico do android-bridge.js que parecem chaves mas não são texto */
["cloud.save","cloud.load"].forEach(k=>delete used[k]);
let miss=0;Object.keys(used).forEach(k=>{const exact=known.includes(k);const isPrefix=known.some(x=>x.startsWith(k+"."));if(!exact&&!isPrefix){miss++;err("chave usada e inexistente: "+k)}else if(exact)codes.forEach(c=>{if(!(k in L[c].out))err("chave "+k+" ausente em "+c)})});
console.log("  chaves referenciadas:",Object.keys(used).length,"| inexistentes:",miss);
console.log("3) Regra +N (scaleDesc) e 4) marcação HTML nas traduções");
codes.forEach(c=>{if(c==="pt-BR")return;Object.keys(L["pt-BR"].out).forEach(k=>{const a=L["pt-BR"].out[k],b=L[c].out[k];if(typeof a==="string"&&typeof b==="string"){if(/^\+\d/.test(a)&&!/^\+\d/.test(b))err(c+": "+k+" deve começar com +N");}})});
codes.forEach(c=>Object.keys(L[c].out).forEach(k=>{const v=L[c].out[k];const s=typeof v==="string"?v:JSON.stringify(v);if(/<\/?(b|i|br|span|small|div|u|em)\b/i.test(s)&&!/^(hud\.slot\.|lib\.tree\.)/.test(k))err(c+": HTML dentro da tradução em "+k)}));
console.log("5) Chaves órfãs (informativo)");
const orphan=known.filter(k=>!k.startsWith("content.")&&!(k in used)&&!Object.keys(used).some(u=>k.startsWith(u+".")));
console.log("  não referenciadas literalmente (podem ser dinâmicas):",orphan.length);
console.log(errors?("\nAUDITORIA REPROVADA: "+errors+" erro(s)"):"\nAUDITORIA APROVADA");
process.exit(errors?1:0);
