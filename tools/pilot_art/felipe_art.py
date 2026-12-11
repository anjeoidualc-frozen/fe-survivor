"""Felipe (Atos 8): sprites do herói gerados pelo rig de tools/pilot_art (hero.py/paulo_frames.py). Cabeça, torso e pergaminho
desenhados aqui; poses de ataque próprias (prepara, lança, solta, saca outro da bolsa). Saída: heroArt.felipe do registry."""
import sys; sys.path.insert(0,'..')
import hero as Hh
from common import *
import paulo_frames as PF

PAL={
 'k':'#6b4a2b','K':'#43301e','j':'#8c6538',                # cabelo
 'H':'#ffd9b0','s':'#f0b888','S':'#d9a070','c':'#c8786a',  # pele / rubor
 'w':'#ffffff','e':'#2a1a0c','m':'#a85a4a',                # olho branco / pupila / boca
 'b':'#5b3d24','B':'#3c2816',                              # barba
 't':'#2f7d6b','T':'#4fb094','u':'#1f5a4c',                # túnica verde
 'a':'#f1e6c6','A':'#c9b88a',                              # manto creme
 'x':'#6b4423','y':'#e6b84a','d':'#8a5a1c',                # tira da bolsa / fivela / cinto
 'l':'#d9a070','L':'#b07a48',                              # pernas
 'f':'#6b4423','F':'#3a2410',                              # sandálias
 'o':'#f4ead0','O':'#cdb98a','q':'#8a7040','z':'#e6b84a','v':'#b8453a',  # pergaminho
}
HD=[ "...kkkk...",
     "..kjjkkkK.",
     ".kkjkkkkKK",
     ".kkkkkkkkK",
     ".kHHssssSK",
     ".ksweswesK",
     ".kssssssSK",
     "..bssmmsb.",
     "..bbbbbbB.",
     "...bBBBb.." ]
TORSO=[ ".uaaaaaau.",
        "tTaxaaaTtt",
        "tTtaxaaTtt",
        "tTtaaxaTtt",
        "tdddyydxdt",
        "xdttTTtttt",
        "xxttTttTtu" ]
def grid(rows,anchor_char=None):
    d={}
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.': d[(x,y)]=ch
    return d
UP=[ ".zz.",
     "oooO",
     "oOoO",
     "oooO",
     "oOoO",
     "oooO",
     ".qq.",
     ".zz." ]
ACT=[ ".qoooq.",
      "zqoOoqz",
      ".qoooq." ]
PS=dict(up=grid(UP),act=grid(ACT),aup=(1,4),aact=(0,1))
def setup():
    Hh.CFG['HD']=HD; Hh.CFG['TORSO']=TORSO
    Hh.CFG['hdx'],Hh.CFG['hdy'],Hh.CFG['tx'],Hh.CFG['ty']=3,2,3,12
    Hh.CFG['ps']=PS; Hh.CFG['over']=set(); Hh.CFG['robe']=False
    Hh.CFG['prop']=dict(body='o',tip='z',guard=None,below=0,scale=1.0)
    Hh.CFG['sleeve']=('t','u'); Hh.CFG['legc']=('l','L'); Hh.CFG['footdy']=0
P=PF.P
def poses():
    base=PF.poses()
    S=(0,-8)
    ATTACK=[
      P(lean=-1,by=1,legL=(-2,0),legR=(2,0),armR=(2,-1,2,-4),sword=(-3,-6)),                 # prepara: pergaminho no alto
      P(lean=2,by=1,hx=1,legL=(-2,0),legR=(3,0),armR=(4,0,5,1),sword=(9,0)),                # lança: braço estendido
      P(lean=2,by=1,hx=1,legL=(-2,0),legR=(3,0),armR=(4,2,5,3)),                            # solta: mão aberta, sem pergaminho
      P(lean=1,by=0,legL=(-1,0),legR=(2,0),armR=(2,3,2,6),sword=S)]                         # saca outro da bolsa
    return dict(idle=base['idle'],walk=base['walk'],attack=ATTACK,hurt=base['hurt'],dash=base['dash'])
def build():
    setup(); out={'pal':PAL}
    for k,l in poses().items(): out[k]=[Hh.draw(dict(p)).rows() for p in l]
    return out
# recorte final (px do rig 34x30 → tela 28x23 do jogo): janela x 2..30, y 3..26; pés do "parado" ficam na última linha
X0,X1,Y0,Y1=2,30,3,26
def crop(f): return [r[X0:X1].ljust(X1-X0,'.') for r in f[Y0:Y1]]
def export():
    """Dados no formato de content/registry.js → heroArt.felipe (v2: parado 6, andando 8, ataque 4, dano 1, investida 2)."""
    o=build()
    return {'pal':PAL,'v2':True,'idle':[crop(f) for f in o['idle']],'walk':[crop(f) for f in o['walk']],
            'act':[crop(f) for f in o['attack']],'hurt':crop(o['hurt'][0]),'dash':[crop(f) for f in o['dash'][:2]]}
if __name__=='__main__':
    # uso: cd tools/pilot_art && mkdir -p w && cd w && python3 ../felipe_art.py   (grava felipe_heroArt.json)
    import json
    art=export(); json.dump(art,open('felipe_heroArt.json','w'))
    print('heroArt.felipe: idle',len(art['idle']),'walk',len(art['walk']),'act',len(art['act']),'dash',len(art['dash']),'canvas',len(art['idle'][0][0]),'x',len(art['idle'][0]))
