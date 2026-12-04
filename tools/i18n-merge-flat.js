/* Grava traduções planas { "content.weapons.sling.name": "Texto" } no idioma indicado.
   Valida: chave existe no pt-BR, parâmetros {x} iguais, texto não vazio, regra "+N" iniciais (scaleDesc).
   Uso: node tools/i18n-merge-flat.js en-US tools/batches/en-01.json */
const fs=require("fs"),vm=require("vm"),path=require("path");
const root=path.join(__dirname,"..");const loc=process.argv[2],file=process.argv[3];
function load(l){const lw={FEI18N:{registerLocale:(c,cfg)=>{lw.cfg=cfg}}};vm.createContext(lw);const text=fs.readFileSync(path.join(root,"i18n/locales/"+l+".js"),"utf8");vm.runInContext(text,lw);return {cfg:lw.cfg,text}}
function flatten(o,p,out){Object.keys(o).forEach(k=>{const v=o[k],q=p?p+"."+k:k;if(v&&typeof v==="object"&&!Array.isArray(v)&&!Object.keys(v).every(x=>["zero","one","two","few","many","other"].includes(x)))flatten(v,q,out);else out[q]=v});return out}
const pt=flatten(load("pt-BR").cfg.translations,"",{});
const batch=JSON.parse(fs.readFileSync(file,"utf8"));
const params=s=>(String(s).match(/\{([A-Za-z_]\w*)\}/g)||[]).filter(x=>x!=="{count}").sort().join();
const errs=[];
Object.keys(batch).forEach(k=>{
  if(!(k in pt)){errs.push("chave inexistente no pt-BR: "+k);return}
  const v=batch[k]; if(typeof v!=="string"&&!Array.isArray(v)){errs.push("tipo inválido: "+k);return}
  if(typeof v==="string"){
    if(!v.trim())errs.push("vazio: "+k);
    if(typeof pt[k]==="string"){
      if(params(v)!==params(pt[k]))errs.push("parâmetros divergem em "+k+": "+params(pt[k])+" vs "+params(v));
      if(/^\+\d/.test(pt[k])&&!/^\+\d/.test(v))errs.push("deve começar com +N (scaleDesc): "+k);
      if(/\s{2,}/.test(v)||/^\s|\s$/.test(v)&&!/^\s|\s$/.test(pt[k]))errs.push("espaços estranhos: "+k);
    }
  } else if(!Array.isArray(pt[k])||v.length!==pt[k].length)errs.push("lista com tamanho diferente: "+k);
});
if(errs.length){console.log("REJEITADO ("+errs.length+" erros):");errs.slice(0,40).forEach(e=>console.log("  "+e));process.exit(1)}
const {cfg,text}=load(loc);
Object.keys(batch).forEach(k=>{const segs=k.split(".");let n=cfg.translations;segs.forEach((s,i)=>{if(i===segs.length-1)n[s]=batch[k];else n=n[s]=(n[s]&&typeof n[s]==="object")?n[s]:{}})});
const head=text.split("FEI18N.registerLocale")[0];
fs.writeFileSync(path.join(root,"i18n/locales/"+loc+".js"),head+'FEI18N.registerLocale("'+loc+'", '+JSON.stringify(cfg,null,2)+");\n");
console.log("gravadas",Object.keys(batch).length,"chaves em",loc);
