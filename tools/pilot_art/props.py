"""Extrai o desenho ORIGINAL das armas/acessórios segurados e o expõe como peça (sprite) para o rig."""
import json,sys
sys.path.insert(0,'..')
from common import unrle
A=json.load(open('../origall.json'))
# nome: (letras da arma | None, coluna mínima no idle, coluna mínima no 'act', letras excluídas)
SPEC={
 'davi':    ({'w','W'},0,0,set()),
 'paulo':   ({'W','j'},11,17,set(),{'W','j','g'}),
 'debora':  ({'v','V','w'},0,0,set()),
 'sansao':  ({'o','O'},13,12,set()),
 'ester':   (None,12,16,{'s','S'}),
 'elias':   ({'y','o','R','w','W'},0,0,set()),
 'mendigo': ({'w','W'},9,8,set()),
 'moises':  ({'w','W','i','I','j'},10,10,set()),
 'gideao':  ({'y','o','R','w','W'},0,0,set()),
 'pedro':   ({'n','N','w','W'},0,0,set()),
 'jonathan':({'w','W','y'},17,26,set()),
 'josue':   ({'o','O','q','z'},19,15,set()),
 'baltasar':({'h','H','y','p','x'},12,10,set()),
}
def grab(fr,letters,cmin,excl):
    pts={}
    for y,r in enumerate(fr):
        for x,ch in enumerate(r):
            if ch=='.' or x<cmin or ch in excl: continue
            if letters is None or ch in letters: pts[(x,y)]=ch
    return pts
def get(name):
    d=A['hero'][name]; sp=SPEC[name]; L,c1,c2,ex=sp[:4]; LA=sp[4] if len(sp)>4 else L
    idle=unrle(d['idle'][0]); act=unrle(d['act'][-1] if isinstance(d['act'],list) else d['act'])
    up=grab(idle,L,c1,ex)
    # âncora da empunhadura: ponto da arma na altura da mão (linha ~15 do molde original)
    ys=sorted({y for _,y in up}); gy=min(ys,key=lambda y:abs(y-15))
    xs=sorted(x for (x,y) in up if y==gy); ax=xs[len(xs)//2]; ay=15
    ac=grab(act,LA,c2,ex); sh=(len(act[0])-len(idle[0]))//2
    if ac:
        b=min(ac,key=lambda p:(p[0]-(ax+sh))**2+(p[1]-ay)**2)
    else: b=None
    return dict(up=up,act=ac,aup=(ax,ay),aact=b)
if __name__=='__main__':
    from PIL import Image
    from common import hexc
    out=[]
    for n in SPEC:
        P=get(n); pal=A['hero'][n]['pal']
        for key in ('up','act'):
            pts=P[key]
            if not pts: continue
            xs=[p[0] for p in pts];ys=[p[1] for p in pts]
            im=Image.new('RGBA',(max(xs)-min(xs)+3,max(ys)-min(ys)+3),(40,34,60,255))
            for (x,y),ch in pts.items():
                if ch in pal: im.putpixel((x-min(xs)+1,y-min(ys)+1),hexc(pal[ch]))
            out.append(im.resize((im.width*8,im.height*8),Image.NEAREST)); 
        print(n,len(P['up']),len(P['act']),P['aup'],P['aact'])
    W=sum(i.width+10 for i in out[:13]);H=max(i.height for i in out)
    S=Image.new('RGBA',(1500,sum(0 for _ in [])+900),(25,20,40,255));x=y=0;rowh=0
    for im in out:
        if x+im.width>1500: x=0;y+=rowh+10;rowh=0
        S.paste(im,(x,y));x+=im.width+10;rowh=max(rowh,im.height)
    S.crop((0,0,1500,y+rowh)).save('props_check.png')
