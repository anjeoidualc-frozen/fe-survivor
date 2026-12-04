from px import C
import math,json,sys
def seg(c,x0,y0,x1,y1,w,ch,sh=None):
    horiz=abs(x1-x0)>abs(y1-y0)
    for i in range(int(w)):
        o=i-(w-1)/2
        if horiz: c.line(x0,y0+o,x1,y1+o,ch if sh is None or i<w/2 else sh)
        else: c.line(x0+o,y0,x1+o,y1,ch if sh is None or i<w/2 else sh)
# ============ STALKER (lobo sombrio, voltado p/ direita) ============
def stalker(p,W=36,H=26):
    c=C(W,H); by=p.get('by',0); ph=p.get('ph',0); st=p.get('stride',4); lf=p.get('lift',3); arch=p.get('arch',0)
    gy=23   # chão
    bx=16; by_=11+by
    def legs(c,col1,col2,off,far):
        for hx,hy,pp in ((bx-6,by_+3,ph+off),(bx+7,by_+3,ph+off+0.35)):
            fx=hx+st*math.cos(2*math.pi*pp); fy=gy-lf*max(0,math.sin(2*math.pi*pp))+p.get('legy',0)
            kx=(hx+fx)/2-1.5; ky=(hy+fy)/2+1
            seg(c,hx,hy,kx,ky,2.4,col1,col2); seg(c,kx,ky,fx,fy,2,col1,col2)
            c.rect(int(round(fx))-1,int(round(fy)),4,1,'A'); c.put(fx+2,fy,'J') if not far and p.get('claws',1) else None
    legs(c,'C','E',0.5,True)
    # cauda
    tl=p.get('tail',0)
    c.line(bx-9,by_-1,bx-14,by_+1+tl,'D'); c.line(bx-14,by_+1+tl,bx-17,by_+tl*0.5+3,'D'); c.line(bx-9,by_,bx-14,by_+2+tl,'C')
    # corpo
    c.ell(bx,by_-arch*0.4,10,4.8,'H'); c.ell(bx+1,by_-2-arch*0.4,8,2.2,'F'); c.ell(bx-6,by_+1,4.6,4.6,'H'); c.ell(bx+8,by_+0.5,4.2,4.6,'H')
    c.ell(bx,by_+3,8,1.6,'C')
    for x in range(int(bx-9),int(bx+12)):
        for y in range(int(by_)-3,int(by_)+7):
            if c.get(x,y)=='H' and c.get(x,y+1)=='.' : c.put(x,y,'C')
    # espinhos da juba
    for i in range(7):
        sx=bx-7+i*2.4; h=3+((i+int(p.get('fl',0)))%3)+p.get('spk',0)
        c.line(sx,by_-4.5-arch*0.4,sx+0.5,by_-4.5-h-arch*0.4,'A'); c.put(sx+1,by_-4.5-arch*0.4,'B')
    # pescoço + cabeça
    hx=bx+13+p.get('hx',0); hy=by_-2+p.get('hy',0)
    c.poly([(bx+8,by_-4),(hx,hy-3),(hx+1,hy+3),(bx+8,by_+4)],'H')
    c.ell(hx+1,hy,4.4,3.5,'H'); c.ell(hx,hy-1,2.6,1.6,'F')
    jaw=p.get('jaw',0)
    c.poly([(hx+3,hy-1),(hx+9,hy+1-jaw*0.2),(hx+9,hy+2),(hx+3,hy+2)],'C')
    c.poly([(hx+3,hy+2),(hx+9,hy+2+jaw),(hx+8,hy+3+jaw),(hx+2,hy+4)],'K')
    c.put(hx+8,hy+2+jaw*0.5,'J'); c.put(hx+6,hy+2+jaw*0.5,'J'); c.put(hx+9,hy+1,'A')
    # orelhas
    et=p.get('ear',0)
    c.poly([(hx-1,hy-2),(hx-3,hy-7-et),(hx+1,hy-3)],'A'); c.poly([(hx+1,hy-3),(hx+1,hy-8-et),(hx+3,hy-3)],'B')
    e=p.get('eyes',0)
    if e==0: c.put(hx+3,hy-1,'I'); c.put(hx+4,hy-1,'I')
    elif e==1: c.put(hx+3,hy,'I')
    elif e==2: c.rect(hx+3,hy-2,2,2,'I'); c.put(hx+3,hy-2,'J')
    elif e==3: c.put(hx+3,hy-1,'A'); c.put(hx+4,hy,'A'); c.put(hx+4,hy-1,'A'); c.put(hx+3,hy,'A')
    legs(c,'H','C',0,False)
    c.outline('A')
    return c
# ============ SCORPION ============
def lerp(a,b,t): return a+(b-a)*t
def scorp(p,W=38,H=24):
    c=C(W,H); by=p.get('by',0); ph=p.get('ph',0); gy=19; yb=14+by
    # pernas
    for i in range(4):
        hx=10+i*3.4
        for side,col,off in ((-1,'N',0.5),(1,'O',0)):
            sw=2.0*math.sin(2*math.pi*(ph+i*0.25+off)); lift=max(0,math.cos(2*math.pi*(ph+i*0.25+off)))*1.6
            fx=hx+sw+(2 if side>0 else -1); fy=gy-(lift if side>0 else lift)
            c.line(hx,yb+2,hx+(2 if side>0 else -1.5)+sw*0.4,yb+4.5,col); c.line(hx+(2 if side>0 else -1.5)+sw*0.4,yb+4.5,fx,fy,col)
    # cauda: interpolação entre relaxada e ferroada
    R=[(7,13),(4,10),(4,6),(7,3),(11,3),(14,5)]
    S_=[(7,13),(5,9),(8,5),(14,3),(20,5),(26,9)]
    t=p.get('tl',0); pts=[(lerp(R[i][0],S_[i][0],t),lerp(R[i][1],S_[i][1],t)+by*0.5+(p.get('tw',0))*(i/5.0)) for i in range(6)]
    for i,(x,y) in enumerate(pts[:-1]):
        r=2.4-i*0.18
        c.ell(x,y,r,r,'B'); c.put(x-1,y-1,'H'); c.put(x+1,y+1,'C')
    sx,sy=pts[-1]; px_,py_=pts[-2]; dx,dy=sx-px_,sy-py_; n=max(1e-3,math.hypot(dx,dy)); dx/=n; dy/=n
    c.ell(sx,sy,2.2,2.0,'K'); c.line(sx,sy,sx+dx*3+ -dy*0.0,sy+dy*3+1.5,'D'); c.put(sx+dx*3.2,sy+dy*3.2+1.8,'E')
    # abdômen segmentado
    for i in range(4):
        c.ell(10+i*3.6,yb,2.7,3.4-0.15*i,'B'); c.ell(9.5+i*3.6,yb-1,1.6,1.8,'K'); c.line(8.2+i*3.6,yb-3,8.2+i*3.6,yb+3,'C')
    # carapaça
    hx=25; c.ell(hx,yb+0.5,5.4,4.2,'I'); c.ell(hx-1,yb-0.7,3.4,2.4,'H'); c.line(hx-3,yb+2,hx+3,yb+2,'K')
    e=p.get('eyes',0); ey=int(yb-1)
    if e==0: c.put(hx+3,ey,'D'); c.put(hx+4,ey,'E')
    elif e==1: c.put(hx+3,ey+1,'D')
    elif e==2: c.rect(hx+3,ey-1,2,2,'E'); c.put(hx+3,ey,'D')
    elif e==3: c.put(hx+3,ey,'A'); c.put(hx+4,ey+1,'A'); c.put(hx+4,ey,'A'); c.put(hx+3,ey+1,'A')
    # braços e pinças
    op=p.get('claw',0.5); rc=p.get('reach',0)
    for k,(ay,gyy) in enumerate(((yb-1,yb-3.5),(yb+2,yb+1.5))):
        ax=hx+4; gx=ax+4+rc
        for i in range(2): c.line(ax,ay+i,gx,gyy+i,'B' if i==0 else 'C')
        c.ell(gx+1.5,gyy,3,2.6,'I'); c.ell(gx+1,gyy-0.5,2,1.4,'H')
        o=op*2.4
        c.line(gx+3,gyy-1,gx+6,gyy-1-o,'L'); c.line(gx+3,gyy+1,gx+6,gyy+1+o,'L'); c.put(gx+6,gyy-1-o,'F'); c.put(gx+6,gyy+1+o,'F')
    c.outline('A')
    return c
def frames_stalker():
    G=[dict(ph=i/8,stride=5,lift=3,by=[0,-1,-2,-1,0,-1,-2,-1][i],arch=[0,1,2,1,0,-1,-1,0][i],fl=i,tail=[1,2,1,0,-1,0,1,2][i],jaw=[0,0,1,0,0,0,1,0][i],ear=1,hx=1) for i in range(8)]
    I=[dict(ph=0.1,stride=1,lift=0,by=[0,0,1,1,0,0][i],fl=i,tail=[0,1,2,1,0,-1][i],ear=[0,0,0,2,0,0][i],hy=[1,1,2,2,1,1][i],jaw=0,hx=-1,spk=0) for i in range(6)]
    Im=[dict(ph=0.1,stride=1,lift=0,by=3,arch=3,hx=-2,hy=2,jaw=0,eyes=1,ear=-1,tail=-1,legy=0),
        dict(ph=0.0,stride=7,lift=1,by=-3,arch=-2,hx=3,hy=-1,jaw=5,eyes=2,ear=1,tail=2,spk=1),
        dict(ph=0.4,stride=3,lift=0,by=0,arch=0,hx=4,hy=1,jaw=1,eyes=2,ear=0,tail=1),
        dict(ph=0.1,stride=2,lift=0,by=1,arch=1,hx=1,hy=1,jaw=0,eyes=0,ear=1,tail=0)]
    Hu=[dict(ph=0.2,stride=2,lift=0,by=1,arch=2,hx=-2,hy=-1,jaw=3,eyes=1,ear=-2,tail=-2),dict(ph=0.3,stride=1,lift=0,by=2,arch=3,hx=-3,hy=0,jaw=2,eyes=3,ear=-2,tail=-2),dict(ph=0.1,stride=1,lift=0,by=1,hx=0,jaw=0,eyes=1,ear=-1)]
    D=[dict(ph=0.1,stride=i*-1,lift=0,by=min(i*1.2,6),arch=min(i,3),hx=-min(i,3),hy=min(i,4),jaw=3 if i<4 else 0,eyes=3 if i>0 else 1,ear=-2,tail=-3,legy=0,spk=-min(i,2)) for i in range(7)]
    return dict(idle=I,run=G,impact=Im,hurt=Hu,death=D)
def frames_scorp():
    G=[dict(ph=i/8,by=[0,-1,0,-1,0,-1,0,-1][i],claw=[.4,.5,.6,.5,.4,.3,.3,.4][i],tl=0.05+0.1*math.sin(i),ts=0) for i in range(8)]
    I=[dict(ph=0.0,by=0,claw=[.5,.8,.5,.2,.5,.8][i],tl=[0,.1,.2,.1,0,-.1][i],tw=[0,0,1,1,0,0][i]) for i in range(6)]
    Im=[dict(by=1,claw=1.0,tl=0.0,reach=-1,eyes=1),dict(by=-1,claw=1.0,tl=0.9,reach=2,eyes=2),dict(by=0,claw=0.0,tl=1.0,reach=3,eyes=2),dict(by=0,claw=.5,tl=0.3,reach=0)]
    Hu=[dict(by=1,claw=1.0,tl=0.5,eyes=1,reach=-2),dict(by=2,claw=0.9,tl=-0.2,eyes=3,reach=-2),dict(by=0,claw=.6,tl=0,eyes=1)]
    D=[dict(by=min(i,4),ph=0.2,claw=min(1.0,0.4+i*.15),tl=-0.4-0.1*i,eyes=3 if i else 1,reach=-min(i,3)) for i in range(7)]
    return dict(idle=I,run=G,impact=Im,hurt=Hu,death=D)
FN={'stalker':(stalker,36,26,frames_stalker),'scorp':(scorp,38,24,frames_scorp)}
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
        ims.append(sheet(fr,o['pal'],4,2,cols=14))
    W=max(i.width for i in ims);S=Image.new('RGBA',(W,sum(i.height for i in ims)),(40,34,60,255));y=0
    for i in ims: S.paste(i,(0,y));y+=i.height
    S.save('quads_test.png')
