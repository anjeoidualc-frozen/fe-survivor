from px import C
import math,json,sys
def limb(c,x0,y0,x1,y1,w,ch,sh=None):
    horiz=abs(x1-x0)>abs(y1-y0)
    for i in range(int(w)):
        o=i-(w-1)/2
        if horiz: c.line(x0,y0+o,x1,y1+o,ch if (sh is None or i<w/2) else sh)
        else: c.line(x0+o,y0,x1+o,y1,ch if (sh is None or i<w/2) else sh)
def mix(c,fn): fn(c)
# -------- decorações por criatura --------
def deco_bomber(c,p,x,y):   # y = centro do corpo
    f=p.get('fz',0); e=p.get('eyes',0); m=p.get('mouth',0); sw=p.get('swell',0)
    c.ell(x-2.5,y-2.8,3.5,2.4,'C')
    for s in (-1,1):
        ex=int(round(x+s*3)); ey=int(round(y-1.5))
        if e==0: c.rect(ex-1 if s<0 else ex,ey,2,2,'E'); c.put(ex if s<0 else ex,ey,'G')
        elif e==1: c.rect(ex-1 if s<0 else ex,ey+1,2,1,'E')
        elif e==2: c.rect(ex-1 if s<0 else ex-0,ey-1,3,3,'E'); c.put(ex,ey,'K')
        elif e==3: c.put(ex,ey,'H'); c.put(ex+1,ey+1,'H'); c.put(ex+1,ey,'H'); c.put(ex,ey+1,'H')
        c.line(x+s*5,y-3.5,x+s*1.5,y-2.5,'E')
    my=int(round(y+2))
    if m==0: c.rect(int(x)-3,my,7,2,'I'); [c.put(int(x)-3+i*2,my,'J') for i in range(4)]
    elif m==1: c.rect(int(x)-4,my-1,9,4,'I'); c.rect(int(x)-3,my,7,2,'J'); [c.put(int(x)-3+i*2,my-1,'K') for i in range(4)]
    elif m==2: c.rect(int(x)-4,my-1,9,4,'K'); c.rect(int(x)-3,my,7,2,'R')
    # pavio
    fx=int(x)+1; fy=int(y-7-sw)
    c.rect(fx-1,fy,2,2,'B'); 
    cord=[(fx,fy-1),(fx+1,fy-2),(fx+1,fy-3),(fx,fy-4)] if f%2==0 else [(fx,fy-1),(fx-1,fy-2),(fx-1,fy-3),(fx,fy-4)]
    for q in cord: c.put(q[0],q[1],'A')
    tip=cord[-1]; c.put(tip[0],tip[1]-1,['K','G','J','Q'][f%4]); c.put(tip[0]+1,tip[1]-1,'J') if f%2 else c.put(tip[0]-1,tip[1],'S')
def deco_brute(c,p,x,y,hx,hy):
    e=p.get('eyes',0); m=p.get('mouth',0)
    for s in (-1,1):
        # chifres grossos
        bx=hx+s*4; by_=hy-2
        for i,(dx,dy) in enumerate([(0,0),(1,-1),(2,-2),(3,-3),(3.5,-5),(3,-7)]):
            c.rect(int(round(bx+s*dx))-(1 if s<0 else 0),int(round(by_+dy)),2,2,'C')
            c.put(int(round(bx+s*dx))+(0 if s<0 else 1)*0,int(round(by_+dy)),'B')
        c.put(bx+s*3,by_-8,'B')
    ey=int(round(hy-0.5))
    for s in (-1,1):
        ex=int(round(hx+s*2.2))
        if e==0: c.rect(ex-1 if s<0 else ex,ey,2,1,'I'); c.put(ex-1 if s<0 else ex+1,ey-1,'H')
        elif e==1: c.put(ex,ey+1,'I')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey-1,2,2,'I')
        elif e==3: c.put(ex,ey,'H'); c.put(ex+1,ey+1,'H')
    my=int(round(hy+2.2))
    c.rect(int(hx)-3,my,7,2 if m==0 else 4,'H')
    for i in range(3): c.put(int(hx)-3+i*3,my,'K'); 
    if m: c.put(int(hx)-2,my+3,'K'); c.put(int(hx)+2,my+3,'K')
def deco_elite(c,p,x,y,hx,hy):
    e=p.get('eyes',0); m=p.get('mouth',0)
    # coroa
    c.rect(int(hx)-4,int(hy)-5,9,2,'F'); 
    for i,dx in enumerate((-4,-2,0,2,4)): c.put(hx+dx,hy-6-(1 if i%2==0 else 0),'D'); c.put(hx+dx,hy-7-(1 if i%2==0 else 0),'F') if i%2==0 else None
    c.put(hx,hy-4,'J')
    ey=int(round(hy)); 
    for s in (-1,1):
        ex=int(round(hx+s*2))
        if e==0: c.rect(ex-1 if s<0 else ex,ey,2,1,'J')
        elif e==1: c.put(ex,ey+1,'J')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey-1,2,2,'J'); c.put(ex,ey,'W')
        elif e==3: c.put(ex,ey,'J'); c.put(ex+1,ey+1,'J')
    if m: c.rect(int(hx)-2,int(hy)+2,5,2,'O')
    # ombreiras com chifre
    for s in (-1,1):
        sx=x+s*8.5; sy=y-4
        c.ell(sx,sy,3.8,3.0,'L'); c.ell(sx,sy+0.5,3.0,2.2,'N'); c.ell(sx-s*0.5,sy-1,2,1.2,'R')
        c.line(sx,sy-2.5,sx+s*1,sy-5,'E'); c.put(sx+s*1,sy-5.5,'A')
    c.ell(x,y+1,3.5,3,'F'); c.ell(x-0.5,y+0.5,2.2,1.6,'P') ;c.put(x,y+1,'J')
def deco_hexer(c,p,x,y,hx,hy):
    e=p.get('eyes',0); m=p.get('mouth',0); orb=p.get('orb',0)
    for s in (-1,1):
        for i,(dx,dy) in enumerate([(3,-1),(4,-2),(5,-4),(5.5,-6),(5,-8)]):
            c.rect(int(round(hx+s*dx))-(0 if s>0 else 1),int(round(hy+dy)),2,2,'B'); c.put(int(round(hx+s*dx)),int(round(hy+dy)),'A')
    c.ell(hx,hy,4.0,4.2,'G'); c.ell(hx,hy+0.8,3.2,3.4,'H')
    ey=int(round(hy+0.2))
    for s in (-1,1):
        ex=int(round(hx+s*1.8))
        if e==0: c.rect(ex-1 if s<0 else ex,ey,2,2,'J')
        elif e==1: c.put(ex,ey+1,'J')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey-1,2,3,'J'); c.put(ex,ey,'P')
        elif e==3: c.put(ex,ey,'D'); c.put(ex+1,ey+1,'D')
    my=int(round(hy+2.8)); 
    for i in range(-2,3): c.put(hx+i,my,'B' if i%2==0 else 'H')
    if m: c.rect(int(hx)-2,my,5,2,'H'); c.put(hx,my,'B')
    # orbe
    r=2.6+orb*0.8; oy=y+1
    c.ell(x,oy,r+0.8,r+0.8,'K'); c.ell(x,oy,r,r,'M'); c.ell(x-0.5,oy-0.5,r*0.6,r*0.6,'N'); c.put(x-1,oy-1,'P')
    if orb>=1: 
        for a in range(0,360,60): c.put(x+(r+2)*math.cos(math.radians(a+orb*30)),oy+(r+2)*math.sin(math.radians(a+orb*30)),'L')
SPEC={
 'bomber':dict(W=22,H=24,cx=10.5,foot=22,torso=('ell',8.0,7.0,12.5),head=None,arm=(2.5,2,'F','O',2.5),leg=(3.0,3,'N','M'),hip=3,sho=7.0,fill=('D','C','N')),
 'brute':dict(W=30,H=28,cx=14.5,foot=26,torso=('ell',8.5,6.8,16),head=(5.0,4.4,8),arm=(8,4,'G','J',7),leg=(6,4,'J','M'),hip=4.5,sho=9.5,fill=('G','L','J')),
 'elite':dict(W=30,H=30,cx=14.5,foot=28,torso=('ell',7.0,6.8,17),head=(4.6,4.2,9),arm=(8,3.6,'N','M',6),leg=(7,3.6,'S','Q'),hip=3.8,sho=8,fill=('N','P','M')),
 'hexer':dict(W=20,H=26,cx=9.5,foot=24,torso=('robe',5.0,9.0,15),head=(4,4.2,6),arm=(6,2,'B','A',5),leg=None,hip=3,sho=5.5,fill=('G','K','I')),
}
def draw(name,p):
    S=SPEC[name]; c=C(S['W'],S['H']); cx=S['cx']+p.get('sx',0); by=p.get('by',0); lean=p.get('lean',0); sq=p.get('sq',0)
    kind,rx,ry,cy=S['torso']; cy=cy+by; ry=ry-sq*0.6; rx=rx+p.get('swell',0)*0.8+sq*0.4
    base,hi,sh=S['fill']
    # pernas
    if S['leg']:
        L,w,lc,ls=S['leg']
        for side,key in ((-1,'legL'),(1,'legR')):
            fx,lift=p.get(key,(0,0)); hx_=cx+side*S['hip']; hy_=cy+ry*0.6; ft=(hx_+fx+side*0.3, S['foot']-lift-(0 if name!='bomber' else 0))
            limb(c,hx_,hy_,ft[0],ft[1]-1,w,lc,ls); c.rect(int(round(ft[0]-w/2)),int(ft[1]),int(w)+1,1,ls)
    # torso
    if kind=='ell':
        c.ell(cx+lean*0.4,cy,rx,ry,base); c.ell(cx+lean*0.4-rx*0.25,cy-ry*0.3,rx*0.6,ry*0.55,hi); 
        for x in range(int(cx-rx),int(cx+rx)+1):
            for y in range(int(cy+ry*0.5),int(cy+ry)+1):
                if c.get(x,y)==base: c.put(x,y,sh)
    else:
        top=cy-ry; bot=cy+ry+p.get('hemy',0)
        c.poly([(cx-rx,top),(cx+rx,top),(cx+rx+2.2,bot),(cx-rx-2.2,bot)],base)
        c.poly([(cx+1,top),(cx+rx,top),(cx+rx+2.2,bot),(cx+2,bot)],sh)
        c.line(cx,top+2,cx,bot,'I')
        for x in range(int(cx-rx-2),int(cx+rx+3)):
            yy=int(bot)+int(round(1.2*math.sin(x*1.2+p.get('hem',0)))); 
            for y in range(int(bot),yy+1): c.put(x,y,sh)
    # braços
    if S['arm']:
        AL,aw,ac,as_,hand=S['arm']
        for side,key in ((-1,'armL'),(1,'armR')):
            dx,dy=p.get(key,(side*1,AL*0.8)); sx_=cx+side*S['sho']+lean*0.4; sy_=cy-ry*0.5
            ex,ey=sx_+dx,sy_+dy
            limb(c,sx_,sy_,ex,ey,aw,ac,as_)
            c.ell(ex,ey+0.5,aw*0.65,aw*0.65,'E' if name=='brute' else ('R' if name=='elite' else ('B' if name=='hexer' else as_)))
    # cabeça + decoração
    hxp=cx+lean+p.get('hx',0)
    if name=='bomber': deco_bomber(c,p,cx+lean*0.4,cy)
    else:
        hrx,hry,hcy=S['head']; hyp=hcy+by+p.get('hy',0)
        if name=='hexer': pass
        else:
            skin={'brute':('G','L','J'),'elite':('I','K','M')}[name]
            c.ell(hxp,hyp,hrx,hry,skin[0]); 
            if name=='brute': c.ell(hxp-1.2,hyp-1.3,hrx*0.6,hry*0.5,skin[1])
        {'brute':deco_brute,'elite':deco_elite,'hexer':deco_hexer}[name](c,p,cx+lean*0.4,cy,hxp,hyp)
    c.outline('E' if name=='bomber' else ('D' if name=='brute' else ('V' if name=='elite' else 'D')))
    return c
def frames(name):
    big=name in('brute','elite')
    I=[dict(by=b,sq=-s,hem=i,eyes=0,fz=i,orb=o) for i,(b,s,o) in enumerate([(0,0,0),(0,.5,0),(-1,1,1),(-1,1,1),(0,.5,0),(0,0,0)])]
    R=[]
    ph=[(-2,0,2,0),(-1,0,1,2),(0,0,0,3),(1,0,-1,1),(2,0,-2,0),(1,2,-1,0),(0,3,0,0),(-1,1,1,0)]
    for i,(lf,ll,rf,rl) in enumerate(ph):
        R.append(dict(by=[1,0,-1,0,1,0,-1,0][i],lean=1,legL=(lf,ll),legR=(rf,rl),armL=(-2+(i%4-1) if False else (-1,6+(0 if i<4 else 1)) ),armR=(1,6+(1 if i<4 else 0)),eyes=0,fz=i,hem=i*0.8,hemy=1,orb=0))
    Im=[dict(by=1,sq=1,lean=-1,eyes=1,mouth=0,armL=(-3,-2),armR=(3,-2),swell=0.5,orb=1,fz=1),
        dict(by=-2,lean=0,eyes=2,mouth=1,armL=(-3,-7),armR=(3,-7),swell=1.2,orb=2,fz=2),
        dict(by=2,sq=-1,lean=1,eyes=2,mouth=1,armL=(-2,5),armR=(2,5),swell=1.8,orb=3,fz=3),
        dict(by=1,lean=0,eyes=0,mouth=0,armL=(-1,6),armR=(1,6),swell=0.3,orb=1,fz=0)]
    Hu=[dict(by=1,lean=-2,eyes=1,mouth=1,sq=1,armL=(-4,3),armR=(4,3),fz=2),dict(by=2,lean=-1,eyes=3,mouth=1,sq=1,armL=(-4,2),armR=(4,2),fz=3),dict(by=0,eyes=1,mouth=0,fz=0)]
    D=[dict(by=min(i*1,4),lean=-1 if i<3 else 1,eyes=3 if i<5 else 1,mouth=1,sq=min(i,4),hem=i,hemy=-min(i,3),legL=(-i//2,0),legR=(i//2,0),armL=(-3,min(8,2+i*1)),armR=(3,min(8,2+i*1)),swell=(1.5 if i<2 else 0),fz=i,orb=0 if i>2 else 1,hy=min(i,4)) for i in range(7)]
    return dict(idle=I,run=R,impact=Im,hurt=Hu,death=D)
def build(name,pal):
    from common import rle
    out={'pal':pal}
    for s,l in frames(name).items(): out[s]=['/'.join(rle(r) for r in draw(name,dict(p)).rows()) for p in l]
    return out
if __name__=='__main__':
    sys.path.insert(0,'..')
    from common import *
    from PIL import Image
    A=json.load(open('../origall.json'))['enemy']; ims=[]
    for n in SPEC:
        o=build(n,A[n]['pal']); fr=[unrle(x) for s in ('idle','run','impact','hurt','death') for x in o[s]]
        ims.append(sheet(fr,o['pal'],4,2,cols=14))
    W=max(i.width for i in ims);S=Image.new('RGBA',(W,sum(i.height for i in ims)),(40,34,60,255));y=0
    for i in ims: S.paste(i,(0,y));y+=i.height
    S.save('bipeds_test.png')
