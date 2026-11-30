from px import C
import math,json,sys
def hemline(c,cx,x0,x1,y,ph,amp,ch,ch2=None,step=2):
    for x in range(int(x0),int(x1)+1):
        k=int(round(amp*math.sin((x*0.9)+ph*1.05)))
        yy=y+k
        c.put(x,yy,ch)
        if ch2: c.put(x,yy+1,ch2)
# ---------------- SHADE ----------------
def shade(p,W=20,H=22):
    c=C(W,H); cx=W/2-0.5; by=p.get('by',0); sx=p.get('sx',0); lean=p.get('lean',0)
    ph=p.get('hem',0); sq=p.get('sq',0)
    cx+=sx
    hy=17+by+(-sq)+p.get('hemy',0)
    # manto
    c.poly([(cx-5-lean*0.5,10.5+by),(cx+5-lean*0.5,10.5+by),(cx+6.5,hy),(cx-6.5,hy)],'C')
    c.poly([(cx+1,11+by),(cx+5-lean*0.5,10.5+by),(cx+6.5,hy),(cx+2,hy)],'E')
    for x in range(int(cx-7),int(cx+8)):
        yy=int(hy)+int(round(1.4*math.sin(x*1.1+ph*1.0)))
        for y in range(int(hy)-1,yy+1):
            if c.get(x,y)=='.' and y>10: pass
        c.put(x,yy,'E'); 
        if c.get(x,yy-1)=='C' or c.get(x,yy-1)=='E': pass
    # preencher pontas da barra
    for x in range(int(cx-6),int(cx+7)):
        yy=int(hy)+int(round(1.4*math.sin(x*1.1+ph)))
        for y in range(int(hy),yy+1): c.put(x,y,'E')
    # capuz
    hx=cx+lean; hyy=7+by
    c.ell(hx,hyy,6.3,6.0,'C'); c.ell(hx-1.2,hyy-1.6,4.2,3.2,'B')
    c.ell(hx,hyy,5.2,5.0,'C'); c.ell(hx-1.2,hyy-1.8,3.6,2.4,'B') if p.get('lit',1) else None
    c.ell(hx,hyy+1.2,4.0,3.7,'D')
    ey=int(round(hyy+0.2)); e=p.get('eyes',0)
    for s in (-1,1):
        ex=int(round(hx+s*2))
        if e==0: c.put(ex,ey,'F'); c.put(ex,ey+1,'G'); c.put(ex+s,ey,'F')
        elif e==1: c.put(ex,ey+1,'G'); c.put(ex+s,ey+1,'G')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey-1,2,3,'F'); c.put(ex,ey+2,'G')
        elif e==3: c.put(ex,ey,'H'); c.put(ex+s,ey+1,'H'); c.put(ex+s,ey,'H'); c.put(ex,ey+1,'H')
    if p.get('mouth'): c.rect(int(hx)-2,int(hyy)+3,4,2,'A'); c.put(int(hx)-1,int(hyy)+3,'F')
    # mãos fantasmas
    for s,key in ((-1,'armL'),(1,'armR')):
        dx,dy=p.get(key,(0,0)); mx=cx+s*(8.5-dx*0.5*s*-1)+dx*(1 if s>0 else -1)*0; 
        mx=cx+s*8.3+dx; my=12.5+by+dy
        c.ell(mx,my,2.4,3.2,'I'); c.ell(mx+s*0.6,my+0.8,1.6,2.2,'J')
        for f in (-1,0,1): c.put(mx+f*1.3,my+3.5+(1 if f==0 else 0),'I')
        c.line(cx+s*5.2,11+by,mx-s*1.5,my-1.5,'H')
    c.outline('A')
    return c
# ---------------- WRAITH ----------------
def wraith(p,W=20,H=28):
    c=C(W,H); cx=W/2-0.5+p.get('sx',0); by=p.get('by',0); lean=p.get('lean',0); ph=p.get('hem',0)
    # túnica ciano
    top=12+by; bot=22+by+p.get('hemy',0)
    c.poly([(cx-5,top),(cx+5,top),(cx+7,bot),(cx-7,bot)],'M')
    c.poly([(cx-2.5,top+1),(cx+2.5,top+1),(cx+3.5,bot),(cx-3.5,bot)],'N')
    c.line(cx-6,top+1,cx-7.5,bot,'L'); 
    for x in range(int(cx-7),int(cx+8)):
        yy=int(bot)+int(round(1.8*math.sin(x*1.0+ph)))
        for y in range(int(bot),yy+1): c.put(x,y,'M')
        c.put(x,yy+1,'O') if x%2==0 else c.put(x,yy,'K')
    # costelas/tórax
    c.rect(int(cx)-3,top+2,6,1,'I'); c.rect(int(cx)-3,top+4,6,1,'I'); c.rect(int(cx)-2,top+6,5,1,'I')
    c.rect(int(cx)-1,top,2,9,'E')
    c.ell(cx,top-0.5,5.6,1.8,'E') ; c.rect(int(cx)-5,top-1,10,2,'I')
    # braços longos
    for s,key in ((-1,'armL'),(1,'armR')):
        dx,dy=p.get(key,(0,0))
        sx_=cx+s*5.5; sy_=top+1
        hx=cx+s*(8.5)+dx*s; hy=top+9+dy
        c.line(sx_,sy_,hx,hy,'G'); c.line(sx_+s*1,sy_,hx+s*1,hy,'I'); c.line(sx_-s*1,sy_+1,hx-s*1,hy,'C')
        for f in (-1,0,1): c.put(hx+f,hy+1+(1 if f==0 else 0),'B')
    # cabeça (caveira com chifres)
    hx=cx+lean; hy=5.5+by
    for s in (-1,1):
        c.line(hx+s*3,hy-2,hx+s*6,hy-5,'C'); c.put(hx+s*6.5,hy-6,'B'); c.put(hx+s*5.5,hy-5,'A')
    c.ell(hx,hy,4.2,4.4,'G'); c.ell(hx-1,hy-1.2,2.8,2.4,'F')
    c.rect(int(hx)-2,int(hy)+3,5,2,'D')
    ey=int(round(hy)); e=p.get('eyes',0)
    for s in (-1,1):
        ex=int(round(hx+s*2))
        c.rect(ex-1 if s<0 else ex,ey,2,2,'H')
        if e==0: c.put(ex if s<0 else ex+1,ey,'J'); c.put(ex if s<0 else ex+1,ey+1,'J')
        elif e==1: c.put(ex if s<0 else ex+1,ey+1,'J')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey,2,2,'J')
        elif e==3: c.put(ex,ey,'A'); c.put(ex+1,ey+1,'A')
    if p.get('mouth'): c.rect(int(hx)-2,int(hy)+3,5,3,'H'); c.put(int(hx)-1,int(hy)+3,'B'); c.put(int(hx)+1,int(hy)+3,'B')
    c.outline('A')
    return c
# ---------------- UMBRA ----------------
def umbra(p,W=18,H=22):
    c=C(W,H); cx=W/2-0.5+p.get('sx',0); by=p.get('by',0); ph=p.get('hem',0); st=p.get('st',0); lean=p.get('lean',0)
    cy=11+by
    # tentáculos/trapos da base
    for i,x in enumerate(range(int(cx-6),int(cx+7),3)):
        L=4+(i%2)*2+st
        for j in range(L):
            xx=x+int(round(1.2*math.sin(j*0.9+ph+i*1.7)))
            c.put(xx,cy+5+j,'B' if j<L-1 else 'C'); c.put(xx+1,cy+5+j,'C')
    c.ell(cx,cy,7.4,6.2,'B'); c.ell(cx+1,cy+1,6.2,5,'C'); c.ell(cx-1.5,cy-2,4,2.8,'E')
    for k in range(10):
        a=k*0.628+ph*0.5; r=7.3+1.2*math.sin(k*2.3+ph)
        c.put(cx+r*math.cos(a),cy+0.84*r*math.sin(a),'A')
    # máscara/crânio
    hx=cx+lean
    c.ell(hx,cy-3.2,3.6,2.8,'D'); c.rect(int(hx)-2,int(cy)-2,5,1,'D')
    # antenas
    for s in (-1,1):
        c.line(hx+s*2,cy-5,hx+s*3.5+p.get('ant',0)*s,cy-9,'A'); c.put(hx+s*3.5+p.get('ant',0)*s,cy-9,'E')
    ey=int(round(cy-0.5)); e=p.get('eyes',0)
    for s in (-1,1):
        ex=int(round(hx+s*2.8))
        if e==0: c.put(ex,ey,'G'); c.put(ex+s,ey,'F'); c.put(ex,ey+1,'H')
        elif e==1: c.put(ex,ey+1,'G'); c.put(ex+s,ey+1,'G')
        elif e==2: c.rect(ex-1 if s<0 else ex,ey-1,2,3,'F'); c.put(ex,ey,'G')
        elif e==3: c.put(ex,ey,'A'); c.put(ex+s,ey+1,'A'); c.put(ex+s,ey,'A'); c.put(ex,ey+1,'A')
    if p.get('mouth'): c.rect(int(hx)-2,int(cy)+2,5,2,'A'); c.put(int(hx)-1,int(cy)+2,'F'); c.put(int(hx)+1,int(cy)+2,'F')
    c.outline('A')
    return c
def frames(kind):
    I=[dict(by=b,hem=h,eyes=0) for b,h in zip([0,-1,-1,0,1,1],range(6))]
    R=[dict(by=[0,-1,-1,0,0,-1,-1,0][i],hem=i*0.8,lean=1,sx=0,hemy=1,eyes=0) for i in range(8)]
    Im=[dict(by=1,lean=-1,eyes=1,hem=1,sq=1),dict(by=-1,lean=2,eyes=2,hem=2,mouth=1,armL=(2,-2),armR=(2,-2)),dict(by=0,lean=2,eyes=2,hem=3,mouth=1,armL=(3,2),armR=(3,2)),dict(by=0,lean=1,eyes=0,hem=4)]
    Hu=[dict(by=1,lean=-2,eyes=1,hem=2,sq=1,armL=(-1,-2),armR=(-1,-2)),dict(by=2,lean=-1,eyes=3,hem=3,sq=1),dict(by=0,lean=0,eyes=1,hem=4)]
    D=[]
    for i in range(7):
        D.append(dict(by=i+1 if i<5 else 6,lean=-1 if i<3 else 0,eyes=3 if i<4 else 1,hem=i,sq=min(i,4),hemy=-min(i,4),armL=(-i//2,i//1),armR=(-i//2,i//1),st=-min(i,3),lit=0 if i>3 else 1))
    return dict(idle=I,run=R,impact=Im,hurt=Hu,death=D)
FN={'shade':(shade,20,22),'wraith':(wraith,20,28),'umbra':(umbra,18,22)}
def build(name,pal):
    from common import rle
    fn,W,H=FN[name]; out={'pal':pal}
    for s,l in frames(name).items(): out[s]=['/'.join(rle(r) for r in fn(dict(p),W,H).rows()) for p in l]
    return out
if __name__=='__main__':
    sys.path.insert(0,'..')
    from common import *
    from PIL import Image
    A=json.load(open('../origall.json'))['enemy']
    ims=[]
    for n in FN:
        o=build(n,A[n]['pal']); fr=[unrle(x) for s in ('idle','run','impact','hurt','death') for x in o[s]]
        ims.append(sheet(fr,o['pal'],5,2,cols=14))
    W=max(i.width for i in ims);S=Image.new('RGBA',(W,sum(i.height for i in ims)),(40,34,60,255));y=0
    for i in ims: S.paste(i,(0,y));y+=i.height
    S.save('spirits_test.png')
