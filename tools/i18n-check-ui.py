"""Checagem dirigida no Chromium: splash, grade de idiomas com percentual e modal de skin. Uso: python3 -I tools/i18n-check-ui.py <raizDoJogo> <locale> <pastaDeSaida>"""
"""Checagem dirigida (fr-FR e pt-BR): splash, modal de skin, grade de idiomas com percentual.
Uso: python3 -I check_ui.py <srcDir> <locale> <outDir>"""
import sys, re, os, json, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

SRC, LOC, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)

def inline_html():
    html = Path(SRC, "index.html").read_text(encoding="utf-8")
    def css(m):
        return "<style>\n" + Path(SRC, m.group(1)).read_text(encoding="utf-8") + "\n</style>"
    html = re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>', css, html)
    def js(m):
        code = Path(SRC, m.group(1)).read_text(encoding="utf-8").replace("</script>", "<\\/script>")
        tag = "<script>\n" + code + "\n</script>"
        if m.group(1) == "i18n/locales/" + LOC + ".js":
            tag += "<script>FEI18N.config.showDrafts=true;FEI18N.setLocale('" + LOC + "');</script>"
        return tag
    html = re.sub(r'<script[^>]+src="([^"]+\.js)"[^>]*></script>', js, html)
    return html

result = {}
with sync_playwright() as p:
    exe = os.environ.get("CHROMIUM_PATH") or shutil.which("chromium") or shutil.which("google-chrome")
    kw = {"args": ["--no-sandbox"]}
    if exe: kw["executable_path"] = exe
    b = p.chromium.launch(**kw)
    ctx = b.new_context(viewport={"width": 860, "height": 430})
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.add_init_script("Object.defineProperty(window,'localStorage',{value:(()=>{const d={fe_i18n_locale:'%s','fe-survivor-v1':JSON.stringify({tut:true,prof:{name:'Peregrino',named:true},newsVer:'0.71',runs:1,pid:'123456789012'})};return {getItem:k=>Object.prototype.hasOwnProperty.call(d,k)?d[k]:null,setItem:(k,v)=>{d[k]=String(v)},removeItem:k=>{delete d[k]},clear:()=>{}}})()})" % LOC)
    pg.set_content(inline_html(), wait_until="domcontentloaded")
    pg.wait_for_timeout(250)
    result["splash"] = pg.evaluate("[(document.querySelector('#bootTxt')||{}).textContent||'', (document.querySelector('#bootSub')||{}).textContent||'']")
    pg.screenshot(path=OUT + "/splash.png")
    pg.wait_for_selector("#boot .boot-tap", timeout=18000)
    pg.locator("#boot").dispatch_event("pointerdown")
    pg.wait_for_timeout(1100)
    pg.evaluate("window.FEI18N && (FEI18N.config.showDrafts=true, FEI18N.setLocale('%s'))" % LOC)
    pg.evaluate("document.querySelector('#tutSkip')?.click()")
    pg.wait_for_timeout(2000)
    pg.evaluate("[...document.querySelectorAll('button')].find(e=>/not now|agora n|pas maintenant|nicht jetzt|non ora|ahora no|agora não|niet nu|не зараз|暂不|暫時不要|略過|稍后|跳过|건너뛰기|나중에|다음에|今はしない|nanti saja/i.test(e.textContent))?.click()")
    pg.wait_for_timeout(400)
    # configurações > idioma
    pg.evaluate("document.querySelector('#mSet') && document.querySelector('#mSet').click()")
    pg.wait_for_timeout(600)
    tabs = pg.evaluate("[...document.querySelectorAll('.set-tab')].map(e=>e.textContent.trim())")
    idx = next((i for i, t in enumerate(tabs) if re.search(r"idioma|language|langue|sprache|lingua|Taal|Idioma|мова|мови|语言|語言|言語|언어|bahasa", t, re.I)), None)
    if idx is not None:
        pg.evaluate("(i)=>document.querySelectorAll('.set-tab')[i].click()", idx)
        pg.wait_for_timeout(400)
    result["langButtons"] = pg.evaluate("[...document.querySelectorAll('.lang-btn')].map(b=>({code:b.getAttribute('lang'), name:(b.querySelector('.lang-name')||{}).textContent, pct:(b.querySelector('.lang-pct')||{}).textContent||null}))")
    pg.screenshot(path=OUT + "/langs.png")
    # modal de skin: herói > Trocar
    pg.evaluate("(()=>{const b=document.querySelector('#sBack'); if(b) b.click();})()")
    pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#mHero') && document.querySelector('#mHero').click()")
    pg.wait_for_timeout(700)
    opened = pg.evaluate("(()=>{const b=document.querySelector('.skin-row-btn'); if(!b) return false; b.click(); return true;})()")
    pg.wait_for_timeout(500)
    result["skinModalOpened"] = opened
    result["skinPanel"] = pg.evaluate("(()=>{const p=document.querySelector('.skin-panel'); if(!p) return null; return [...p.querySelectorAll('h2,button,b,small,span')].map(e=>e.textContent.trim()).filter(Boolean)})()")
    pg.screenshot(path=OUT + "/skin.png")
    result["pageErrors"] = errs
    b.close()
print(json.dumps(result, ensure_ascii=False, indent=1))
