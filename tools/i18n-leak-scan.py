"""Detector de vazamento de português: percorre telas no Chromium (Playwright) e lista textos visíveis suspeitos.
Para es-419, fr-FR, de-DE, it-IT e nl-NL, usa padrões específicos do português para evitar falsos positivos de acentuação.
Uso: python3 tools/i18n-leak-scan.py [locale] (padrão en-US)."""
import sys,re,os,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
LOC=sys.argv[1] if len(sys.argv)>1 else "en-US"
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PTW=re.compile(r"[À-ÖØ-öø-ÿ]|\b(de|do|da|dos|das|com|para|que|uma|um|não|você|sua|seu|mais|menos|nível|dano|inimigos?|demônios?|moedas?|herói|heróis|arma|armas|toque|escolha|partida|tempo|poder|heroico|nenhum[ao]?|vida|fé|salvação|jogar|loja|sobre|ao|aos|em|por|ou|já|ainda|quando|cada|todas?|todos?|sem|ser|está|são|dos)\b",re.I)
if LOC.lower()=="es-419":
    PTW=re.compile(r"[ãõçâêô]|\b(não|você|vocês|nível|dano|inimigos?|demônios?|moedas?|herói|heróis|fé|salvação|jogar|loja|estão|são|também|ainda|poderão|configurações|opções|ações|informação|coração|oração|missão|missões|bênção|bênçãos|armazenamento|desempenho|aparelho|celular|celulares|jogue|ganha|ganhou|consegue|último|última|você|seu|sua|seus|suas|nenhum|nenhuma)\b",re.I)
elif LOC.lower()=="de-de":
    # Deutsche Umlaute sind regulär; nur eindeutige portugiesische Muster prüfen.
    PTW=re.compile(r"[ãõç]|\b(não|você|vocês|nível|dano|inimigos?|demônios?|moedas?|herói|heróis|salvação|jogar|loja|estão|também|ainda|poderão|configurações|opções|ações|informação|coração|oração|missão|missões|bênção|bênçãos|armazenamento|desempenho|aparelho|celular|celulares|jogue|ganhou|consegue|último|última|nenhum|nenhuma|partida|vitória|derrota|habilidade|habilidades|melhoria|melhorias)\b",re.I)
elif LOC.lower()=="fr-fr":
    # Détecte des reliquats fréquents du portugais sans signaler les accents français.
    PTW=re.compile(r"\b(não|você|vocês|nível|dano|inimigos?|demônios?|moedas?|herói|heróis|salvação|jogar|loja|estão|também|ainda|poderão|configurações|opções|ações|informação|coração|oração|missão|missões|bênção|bênçãos|armazenamento|desempenho|aparelho|celular|celulares|jogue|ganhou|consegue|último|última|nenhum|nenhuma|partida|vitória|derrota|habilidade|habilidades|melhoria|melhorias)\b|[ãõ]",re.I)
elif LOC.lower()=="it-it":
    # Rileva residui tipici del portoghese senza confondere accenti e parole italiane.
    PTW=re.compile(r"\b(não|você|vocês|nível|dano|inimigos?|demônios?|moedas?|herói|heróis|salvação|jogar|loja|estão|também|ainda|poderão|configurações|opções|ações|informação|coração|oração|missão|missões|bênção|bênçãos|armazenamento|desempenho|aparelho|celular|celulares|jogue|ganhou|consegue|último|última|nenhum|nenhuma|partida|vitória|derrota|habilidade|habilidades|melhoria|melhorias)\b|[ãõ]",re.I)
elif LOC.lower()=="ro-ro":
    # O romeno usa diacríticos próprios (ă, â, î, ș, ț); não tratar esses caracteres como vazamento.
    # Detectar somente palavras e sinais inequívocos de texto português residual.
    PTW=re.compile(r"[ãõç]|\b(não|você|vocês|nível|dano|inimigos?|demônios?|moedas?|heróis?|salvação|jogar|loja|estão|também|poderão|configurações|opções|ações|informação|coração|oração|missões?|bênçãos?|armazenamento|desempenho|aparelho|celulares?|jogue|ganhou|consegue|últimos?|últimas?|nenhum[ao]?|vitória|derrota|habilidades?|melhorias?|iniciar|continuar|retomar|pausar|comprar|selecionar|seleção|carregando|carregamento|dons)\b",re.I)
elif LOC.lower()=="nl-nl":
    # Nederlandse diakritische tekens (ë, ï, é) zijn normaal; alleen duidelijke Portugese resten zoeken.
    PTW=re.compile(r"[ãõç]|\b(não|você|vocês|nível|dano|inimigos?|demônios?|moedas?|herói|heróis|salvação|jogar|loja|estão|também|poderão|configurações|opções|ações|informação|coração|oração|missão|missões|bênção|bênçãos|armazenamento|desempenho|aparelho|celular|celulares|jogue|ganhou|consegue|último|última|nenhum|nenhuma|partida|vitória|derrota|habilidade|habilidades|melhoria|melhorias)\b",re.I)
ALLOW=re.compile(r"^(Fé Survivor|Snow Studio|Peregrino\d*|SFX|PILGRIM|R\$.*|.*Peregrino\d+.*|[\d\W]+)$",re.I)
leaks={}
def collect(pg,tag):
    txt=pg.evaluate("""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
      while(n=w.nextNode()){const el=n.parentElement;if(!el)continue;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;
        if(el.closest('script,style'))continue;const t=n.textContent.trim();if(t.length>1)out.push(t)}
      document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(e=>{['aria-label','title','placeholder','alt'].forEach(a=>{const v=e.getAttribute(a);if(v&&v.length>1)out.push('['+a+'] '+v)})});
      return out}""")
    for t in txt:
        if ALLOW.match(t): continue
        if PTW.search(t): leaks.setdefault(t[:140],set()).add(tag)
def clk(pg,sel,wait=350):
    pg.evaluate("(s)=>{const e=document.querySelector(s);if(e)e.click()}",sel); pg.wait_for_timeout(wait)
def back(pg): clk(pg,"#sBack",200)
def inline_game_html():
    html=Path(ROOT,"index.html").read_text(encoding="utf-8")
    # Inlines local styles and classic scripts so Chromium can test the app without
    # navigating to file:// or localhost (both may be restricted by managed policies).
    def css_replace(match):
        href=match.group(1)
        css=Path(ROOT,href).read_text(encoding="utf-8")
        return "<style>\n"+css+"\n</style>"
    html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',css_replace,html)
    def js_replace(match):
        src=match.group(1)
        code=Path(ROOT,src).read_text(encoding="utf-8").replace("</script>","<\\/script>")
        tag="<script>\n"+code+"\n</script>"
        if src=="i18n/locales/"+LOC+".js": tag+="<script>FEI18N.config.showDrafts=true;FEI18N.setLocale('"+LOC+"');</script>"
        return tag
    html=re.sub(r'<script[^>]+src="([^"]+\.js)"[^>]*></script>',js_replace,html)
    return html

with sync_playwright() as p:
    # Usa o Chromium do Playwright quando instalado; caso contrário, tenta um binário do sistema.
    executable=os.environ.get("CHROMIUM_PATH") or shutil.which("chromium") or shutil.which("google-chrome")
    launch_args={"executable_path":executable} if executable else {}
    if sys.platform.startswith("linux"): launch_args["args"]=["--no-sandbox"]
    b=p.chromium.launch(**launch_args); ctx=b.new_context(viewport={"width":860,"height":430}); pg=ctx.new_page()
    errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:160]))
    pg.add_init_script("Object.defineProperty(window,'localStorage',{value:(()=>{const d={fe_i18n_locale:'%s'};return {getItem:k=>Object.prototype.hasOwnProperty.call(d,k)?d[k]:null,setItem:(k,v)=>{d[k]=String(v)},removeItem:k=>{delete d[k]},clear:()=>{Object.keys(d).forEach(k=>delete d[k])}}})()})"%LOC)
    pg.set_content(inline_game_html(),wait_until="domcontentloaded"); pg.wait_for_timeout(6500)
    pg.evaluate("window.FEI18N && (FEI18N.config.showDrafts=true, FEI18N.setLocale('%s'))"%LOC)
    collect(pg,"tutorial")
    pg.evaluate("[...document.querySelectorAll('a,button,span,div')].find(e=>e.children.length===0&&/Skip tutorial|Pular tutorial/i.test(e.textContent))?.click()"); pg.wait_for_timeout(2500)
    collect(pg,"boas-vindas")
    pg.evaluate("[...document.querySelectorAll('button')].find(e=>/not now|agora n/i.test(e.textContent))?.click()"); pg.wait_for_timeout(400)
    collect(pg,"menu")
    for sel,tag in [("#mShop","tesouros"),("#mAch","conquistas"),("#mRank","ranking"),("#mHero","heroi"),("#mDaily","diario"),("#mWorld","mundos"),("#mStore","loja"),("#mRate","avaliar")]:
        clk(pg,sel,500); collect(pg,tag); back(pg)
    # modal de skin (herói > botão Trocar): textos do modal, botões e preço
    clk(pg,"#mHero",500)
    pg.evaluate("(()=>{const b=document.querySelector('.skin-row-btn'); if(b) b.click();})()"); pg.wait_for_timeout(400)
    collect(pg,"skin-modal")
    pg.evaluate("(()=>{const o=document.querySelector('.skin-close'); if(o) o.click();})()"); pg.wait_for_timeout(200)
    back(pg)
    # configurações: todas as abas
    clk(pg,"#mSet",500)
    n=pg.evaluate("document.querySelectorAll('.set-tab').length")
    for i in range(n):
        pg.evaluate("(i)=>document.querySelectorAll('.set-tab')[i].click()",i); pg.wait_for_timeout(250); collect(pg,"config-aba%d"%i)
    back(pg)
    # loja: todas as abas
    clk(pg,"#mStore",500)
    n=pg.evaluate("document.querySelectorAll('.shop-tab, .st-tab, #sB .tabs button').length")
    for i in range(n):
        pg.evaluate("(i)=>document.querySelectorAll('.shop-tab, .st-tab, #sB .tabs button')[i].click()",i); pg.wait_for_timeout(250); collect(pg,"loja-aba%d"%i)
    back(pg)
    # perfil
    clk(pg,"#profBtn",500); collect(pg,"perfil"); back(pg)
    # biblioteca: 6 abas + detalhe do 1º cartão de cada
    clk(pg,"#mLib",500)
    for t in range(6):
        pg.evaluate("(i)=>document.querySelectorAll('.lib-tabs button')[i].click()",t); pg.wait_for_timeout(300); collect(pg,"lib-aba%d"%t)
        pg.evaluate("document.querySelector('.lc')&&document.querySelector('.lc').click()"); pg.wait_for_timeout(450); collect(pg,"lib-detalhe%d"%t)
        if pg.evaluate("!!document.querySelector('#libDet.on, #libDet.show, #libDet:not([hidden])') && getComputedStyle(document.querySelector('#libDet')).display!=='none'"):
            for _ in range(2):
                clk(pg,".ld-next",250); collect(pg,"lib-detalhe%d"%t)
        pg.evaluate("document.querySelector('#libDet')&&document.querySelector('#libDet').click()"); pg.wait_for_timeout(250)
    back(pg)
    # O HUD de uma partida real não é aberto nesta execução em memória: a preparação
    # do combate pode bloquear o Chromium gerenciado. As telas de menu, loja, perfil,
    # configurações e todas as abas da Biblioteca acima são percorridas normalmente.
    b.close()
print("locale:",LOC,"| erros de página:",errs or "nenhum","| textos suspeitos:",len(leaks))
for t,tags in sorted(leaks.items()): print("  ",repr(t),"<-",sorted(tags)[:3])
