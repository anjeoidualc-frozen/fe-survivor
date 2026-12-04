/* Lista as chaves do pt-BR por prefixo: node tools/i18n-dump.js content.weapons [--missing en-US] */
const fs=require("fs"),vm=require("vm"),path=require("path");
const root=path.join(__dirname,"..");
const w={console,location:{search:"?i18nDrafts"},localStorage:{getItem:()=>null,setItem(){}}};w.window=w;vm.createContext(w);
["i18n/i18n.js","i18n/locales/pt-BR.js","i18n/locales/en-US.js"].forEach(f=>vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),w));
const flat={};(function walk(o,p){Object.keys(o).forEach(k=>{const v=o[k],q=p?p+"."+k:k;if(typeof v==="string"||Array.isArray(v))flat[q]=v;else walk(v,q)})})(JSON.parse(JSON.stringify(vm.runInContext("(function(){var r;FEI18N.registerLocale=FEI18N.registerLocale;return null})()",w)||{})),"");
// acesso direto aos catálogos
function load(loc){const lw={FEI18N:{registerLocale:(c,cfg)=>{lw.cfg=cfg}}};vm.createContext(lw);vm.runInContext(fs.readFileSync(path.join(root,"i18n/locales/"+loc+".js"),"utf8"),lw);const out={};(function walk(o,p){Object.keys(o).forEach(k=>{const v=o[k],q=p?p+"."+k:k;if(v&&typeof v==="object"&&!Array.isArray(v)&&!Object.keys(v).every(x=>["zero","one","two","few","many","other"].includes(x)))walk(v,q);else out[q]=v})})(lw.cfg.translations,"");return out}
const pt=load("pt-BR"),en=load("en-US");
const prefix=process.argv[2]||"";const onlyMissing=process.argv.includes("--missing");
Object.keys(pt).filter(k=>k.startsWith(prefix)&&(!onlyMissing||en[k]===undefined)).forEach(k=>console.log(k+" = "+pt[k]));
