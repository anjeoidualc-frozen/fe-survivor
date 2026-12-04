from px import C
import math,json,sys,random
def lerp(a,b,t): return a+(b-a)*t
# ================= GELIDO (golem de gelo) =================
def gelido(p,W=26,H=26):
    c=C(W,H); cx=W/2-0.5+p.get('sx',0); by=p.get('by',0); sq=p.get('sq',0); sw=p.get('swell',0); ph=p.get('ph',0)
    cy=13+by; rx=8.5+sw*0.8+sq*0.6; ry=7.5-sq*0.8+sw*0.4
    sh=p.get('shatter',0)
    # icicles de baixo
    for i,x in enumerate(range(int(cx-6),int(cx+7),3)):
        h=3+((i+int(ph))%3)+ (1 if i%2 else 0)-int(sq)
        for j in range(max(1,h)): c.put(x,cy+ry-1+j,'B' if j<h-1 else 'I'); c.put(x+1,cy+ry-1+j,'D') if j<h-2 else None
    # pés/punhos de gelo
    for s in (-1,1):
        ax=cx+s*(rx+1.2)+p.get('arm',0)*s; ay=cy+1+p.get('army',0)
        c.ell(ax,ay,2.6,3.0,'I'); c.ell(ax-0.6,ay-0.8,1.4,1.4,'W'); c.put(ax+s*1,ay+2.5,'B')
    # corpo facetado
    c.poly([(cx-rx*0.6,cy-ry),(cx+rx*0.6,cy-ry),(cx+rx,cy-ry*0.2),(cx+rx*0.85,cy+ry),(cx-rx*0.85,cy+ry),(cx-rx,cy-ry*0.2)],'B')
    c.poly([(cx-rx*0.6,cy-ry),(cx,cy-ry*0.9),(cx-rx*0.1,cy-ry*0.1),(cx-rx,cy-ry*0.2)],'I')
    c.poly([(cx,cy-ry*0.9),(cx+rx*0.6,cy-ry),(cx+rx,cy-ry*0.2),(cx+rx*0.1,cy-ry*0.1)],'B')
    c.poly([(cx+rx*0.1,cy-ry*0.1),(cx+rx,cy-ry*0.2),(cx+rx*0.85,cy+ry),(cx+rx*0.3,cy+ry)],'D')
    c.line(cx-rx*0.7,cy-ry*0.7,cx-rx*0.2,cy-ry*0.95,'W'); c.line(cx-rx*0.8,cy-ry*0.3,cx-rx*0.7,cy-ry*0.6,'W')
    # espetos no topo
    for i,dx in enumerate((-5,-2.5,0,2.5,5)):
        h=4+(i%2)*2+p.get('spk',0)+(1 if (i+int(ph))%3==0 else 0)
        c.line(cx+dx,cy-ry+1,cx+dx*1.15,cy-ry-h,'W'); c.put(cx+dx*1.15,cy-ry-h-1,'e') if i%2==0 else None; c.put(cx+dx+1,cy-ry+0,'I')
    # rosto
    ey=int(cy-1); e=p.get('eyes',0)
    for s in (-1,1):
        ex=int(round(cx+s*3.2))
        c.rect(ex-1,ey-1,3,3,'K')
        if e==0: c.put(ex,ey,'R'); c.put(ex+s,ey+1,'R')
        elif e==1: c.put(ex,ey+1,'R')
        elif e==2: c.rect(ex-1,ey-1,3,3,'R'); c.put(ex,ey,'P')
        elif e==3: c.put(ex-1,ey-1,'W'); c.put(ex+1,ey+1,'W'); c.put(ex+1,ey-1,'W'); c.put(ex-1,ey+1,'W')
    m=p.get('mouth',0); my=int(cy+3)
    if m==0: c.rect(int(cx)-3,my,7,2,'K'); [c.put(int(cx)-3+i*2,my,'W') for i in range(4)]
    else: c.rect(int(cx)-4,my-1,9,4,'K'); [c.put(int(cx)-4+i*2,my-1,'W') for i in range(5)]; [c.put(int(cx)-3+i*2,my+2,'W') for i in range(4)]
    # rachaduras
    for k in range(p.get('cracks',0)):
        c.line(cx-3+k*2,cy-ry+3,cx-1+k*2.5,cy+ry-3,'K')
    c.outline('N')
    return c
# ================= ANGEL_LIGHT =================
def angel(p,W=30,H=28):
    c=C(W,H); cx=W/2-0.5; by=p.get('by',0); fl=p.get('fl',0); ph=p.get('ph',0); gl=p.get('glow',0); fade=p.get('fade',0)
    # asas: 3 por lado, abertura dada por fl (-1 baixo .. 1 alto)
    for s in (-1,1):
        for k,(ang0,ln) in enumerate(((20,12),(-5,11),(-30,9))):
            a=math.radians(ang0+fl*28-(k*2)); ox=cx+s*3; oy=12+by+k*1.5
            ex=ox+s*ln*math.cos(a)*(1-fade*0.5); ey=oy-ln*math.sin(a)
            c.poly([(ox,oy-1.5),(ex,ey),(ox,oy+2)],'W' if k==0 else 'I')
            c.line(ox,oy,ex,ey,'C')
            for q in range(1,4): c.put(lerp(ox,ex,q/4.0),lerp(oy,ey,q/4.0)+1,'D')
    # manto
    top=14+by; bot=24+by-fade*2
    c.poly([(cx-4,top),(cx+4,top),(cx+5.5,bot),(cx-5.5,bot)],'I')
    c.poly([(cx+1,top),(cx+4,top),(cx+5.5,bot),(cx+2,bot)],'C')
    c.line(cx,top,cx,bot,'W')
    for x in range(int(cx-6),int(cx+7)):
        yy=int(bot)+int(round(1.2*math.sin(x*1.1+ph)))
        for y in range(int(bot),yy+1): c.put(x,y,'I')
        c.put(x,yy+1,'D') if x%2 else None
    c.rect(int(cx)-4,int(top)+4,9,2,'G'); c.put(cx,top+4,'V'); c.put(cx,top+5,'V')
    # mãos
    for s,key in ((-1,'armL'),(1,'armR')):
        dx,dy=p.get(key,(0,0)); hx=cx+s*6+dx*s; hy=top+7+dy
        c.line(cx+s*3.5,top+1,hx,hy,'I'); c.ell(hx,hy+0.5,1.4,1.6,'S'); c.put(hx,hy+1,'s')
    # cabeça
    hy=9+by+p.get('hy',0)
    c.ell(cx,hy,4.6,4.6,'H'); c.ell(cx,hy+0.8,3.4,3.6,'S'); c.ell(cx-1,hy-3,3,1.2,'H')
    for s in (-1,1): c.line(cx+s*4,hy-1,cx+s*4.5,hy+5,'H'); c.line(cx+s*3.5,hy+2,cx+s*4.2,hy+6,'h')
    c.rect(int(cx)-3,int(hy)-2,7,2,'H'); 
    e=p.get('eyes',0); ey=int(hy+1)
    for s in (-1,1):
        ex=int(round(cx+s*1.8))
        if e==0: c.put(ex,ey,'E')
        elif e==1: c.put(ex,ey,'s')
        elif e==2: c.rect(ex,ey-1,1,2,'E'); c.put(ex,ey,'V')
        elif e==3: c.put(ex,ey,'K'); c.put(ex+1,ey+1,'K')
    if p.get('mouth'): c.rect(int(cx),int(hy)+3,2,1,'R')
    # halo
    c.ell(cx,hy-6.5,4.8,1.6,'G'); c.ell(cx,hy-6.5,3.4,0.8,'.' if False else 'Y')
    c.line(cx-4,hy-6.5,cx+4,hy-6.5,'Y'); 
    for k in range(gl):
        c.put(cx-6+k*3,hy-8-(k%2),'Y'); c.put(cx+6-k*3,hy-9+(k%2),'W')
    c.outline('D')
    return c
# ================= ABYSS_SPECTRE =================
def abyss(p,W=30,H=32):
    c=C(W,H); cx=W/2-0.5+p.get('sx',0); by=p.get('by',0); ph=p.get('hem',0); lean=p.get('lean',0); fade=p.get('fade',0)
    top=12+by; bot=26+by-fade*3
    # manto
    c.poly([(cx-5,top),(cx+5,top),(cx+8,bot),(cx-8,bot)],'p')
    c.poly([(cx+1,top),(cx+5,top),(cx+8,bot),(cx+2,bot)],'b')
    c.poly([(cx-5,top),(cx-2,top),(cx-4,bot),(cx-8,bot)],'P')
    c.line(cx-7,bot-6,cx-3,top+3,'r'); c.line(cx-6,bot-4,cx-3,top+6,'R')
    for x in range(int(cx-9),int(cx+10)):
        yy=int(bot)+int(round(2.2*math.sin(x*0.8+ph)))
        for y in range(int(bot)-1,yy+1): 
            if abs(x-cx)<8.5: c.put(x,y,'b' if x>cx else 'p')
        if x%3==0: c.put(x,yy+1,'B')
    # brasas
    for k in range(p.get('embers',3)):
        a=ph*0.9+k*2.1; c.put(cx+10*math.cos(a),bot-3+3*math.sin(a),'x' if k%2 else 'y')
    # braços com garras de osso
    for s,key in ((-1,'armL'),(1,'armR')):
        dx,dy=p.get(key,(0,0)); hx=cx+s*(9+dx); hy=top+8+dy
        c.line(cx+s*5,top+1,hx,hy,'P'); c.line(cx+s*5,top+2,hx,hy+1,'b')
        for f in (-1,0,1): c.line(hx,hy,hx+f*1.3+s*1,hy+3.5,'A'); c.put(hx+f*1.3+s*1,hy+4,'W')
    # capuz
    hx=cx+lean; hy=7+by+p.get('hy',0)
    c.ell(hx,hy,6.2,6.2,'p'); c.ell(hx+1,hy,5.0,5.2,'b'); c.ell(hx,hy+1,4.0,4.4,'B'); c.ell(hx-2,hy-2,2.4,1.8,'P')
    # chifres/espinhos (brasas) no topo
    for s in (-1,1):
        c.line(hx+s*4,hy-3,hx+s*6,hy-8-p.get('spk',0),'u'); c.put(hx+s*6.5,hy-9-p.get('spk',0),'x')
    e=p.get('eyes',0); ey=int(hy+0.5)
    for s in (-1,1):
        ex=int(round(hx+s*2.4))
        if e==0: c.put(ex,ey,'E'); c.put(ex,ey-1,'X'); c.put(ex+s,ey,'E')
        elif e==1: c.put(ex,ey+1,'E')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey-1,2,3,'E'); c.put(ex,ey,'y')
        elif e==3: c.put(ex,ey,'N'); c.put(ex+1,ey+1,'N'); c.put(ex+1,ey,'N'); c.put(ex,ey+1,'N')
    if p.get('mouth'): c.rect(int(hx)-2,int(hy)+3,5,2,'R'); c.put(hx,hy+3,'y')
    c.outline('K')
    return c
def F_gelido():
    I=[dict(by=b,ph=i,eyes=0,sq=s,spk=0) for i,(b,s) in enumerate([(0,0),(0,0.5),(-1,1),(-1,1),(0,.5),(0,0)])]
    R=[dict(by=[1,0,-1,0,1,0,-1,0][i],sx=[0,0,0,0,0,0,0,0][i],sq=[1,.4,-.4,-.8,-.2,.4,.6,0][i],ph=i,eyes=0,arm=[1,0,-1,0,1,0,-1,0][i],spk=1) for i in range(8)]
    Im=[dict(by=2,sq=1.5,eyes=1,mouth=0,arm=-1,spk=0),dict(by=-2,sq=-1,eyes=2,mouth=1,swell=1.5,spk=3,arm=3,army=-3),dict(by=1,sq=-.5,eyes=2,mouth=1,swell=1,spk=2,arm=4,army=2),dict(by=0,eyes=0,spk=1)]
    Hu=[dict(by=1,sq=1,eyes=1,cracks=2,arm=-1,spk=-1),dict(by=2,sq=1.4,eyes=3,cracks=3,mouth=1),dict(by=0,eyes=1,cracks=2)]
    D=[dict(by=min(i*1.5,8),sq=min(i*0.8,3.5),eyes=3 if i else 1,cracks=min(i+2,5),swell=-min(i*0.2,1),spk=-min(i,3),mouth=1 if i<4 else 0,arm=-min(i,2)) for i in range(7)]
    return dict(idle=I,run=R,impact=Im,hurt=Hu,death=D)
def F_angel():
    I=[dict(by=b,fl=f,ph=i,eyes=0,glow=g) for i,(b,f,g) in enumerate([(0,.4,0),(-1,.2,1),(-1,0,1),(0,-.3,0),(1,-.1,1),(1,.2,0)])]
    R=[dict(by=[0,-1,-1,0,1,1,0,-1][i],fl=[1,.6,0,-.6,-1,-.6,0,.6][i],ph=i,eyes=0,glow=i%2,armL=(0,0),armR=(0,0)) for i in range(8)]
    Im=[dict(by=1,fl=-.8,eyes=1,glow=0,armL=(-1,3),armR=(-1,3)),dict(by=-2,fl=1.2,eyes=2,glow=3,armL=(2,-6),armR=(2,-6),mouth=1,hy=-1),dict(by=-1,fl=.6,eyes=2,glow=3,armL=(3,-3),armR=(3,-3),mouth=1),dict(by=0,fl=.2,eyes=0,glow=1)]
    Hu=[dict(by=1,fl=-1.0,eyes=1,glow=0,armL=(-2,2),armR=(-2,2)),dict(by=2,fl=1.2,eyes=3,glow=0,hy=1),dict(by=0,fl=.2,eyes=1)]
    D=[dict(by=min(i,5),fl=-0.4-i*0.25,eyes=3 if i else 1,glow=max(0,3-i),fade=min(i*0.18,1),hy=min(i//2,2),armL=(-1,min(i,3)),armR=(-1,min(i,3))) for i in range(7)]
    return dict(idle=I,run=R,impact=Im,hurt=Hu,death=D)
def F_abyss():
    I=[dict(by=b,hem=i,eyes=0,embers=3) for i,b in enumerate([0,-1,-1,0,1,1])]
    R=[dict(by=[0,-1,-1,0,0,-1,-1,0][i],hem=i*0.8,lean=1,eyes=0,armL=(0,2),armR=(0,2),embers=4) for i in range(8)]
    Im=[dict(by=1,lean=-1,eyes=1,armL=(-1,-2),armR=(-1,-2),hem=1),dict(by=-1,lean=2,eyes=2,mouth=1,armL=(3,-5),armR=(3,-5),hem=2,spk=1),dict(by=0,lean=2,eyes=2,mouth=1,armL=(4,4),armR=(4,4),hem=3),dict(by=0,lean=1,eyes=0,hem=4)]
    Hu=[dict(by=1,lean=-2,eyes=1,armL=(-2,-1),armR=(-2,-1),hem=2),dict(by=2,lean=-1,eyes=3,hem=3),dict(by=0,eyes=1,hem=4)]
    D=[dict(by=min(i,5),eyes=3 if i<5 else 1,hem=i,fade=min(i*0.2,1),lean=-1 if i<3 else 0,armL=(-1,min(i,4)),armR=(-1,min(i,4)),embers=3+i,hy=min(i,3)) for i in range(7)]
    return dict(idle=I,run=R,impact=Im,hurt=Hu,death=D)
FN={'gelido':(gelido,26,26,F_gelido),'angel_light':(angel,30,28,F_angel),'abyss_spectre':(abyss,30,32,F_abyss)}
def build(name,pal):
    from common import rle
    fn,W,H,fr=FN[name]; out={'pal':pal}
    for s,l in fr().items(): out[s]=['/'.join(rle(r) for r in fn(dict(p),W,H).rows()) for p in l]
    return out
if __name__=='__main__':
    sys.path.insert(0,'..')
    from common import *
    from PIL import Image
    A=json.load(open('../origall.json'))['enemy']; ims=[]
    for n in FN:
        o=build(n,A[n]['pal']); fr=[unrle(x) for s in ('idle','run','impact','hurt','death') for x in o[s]]
        ims.append(sheet(fr,o['pal'],3,2,cols=14))
    W=max(i.width for i in ims);S=Image.new('RGBA',(W,sum(i.height for i in ims)),(40,34,60,255));y=0
    for i in ims: S.paste(i,(0,y));y+=i.height
    S.save('misc_test.png')
