from px import C
import math
def draw(p,k=1.0,W=26,H=18):
    c=C(W,H); cx=W/2-0.5; cy=H/2-0.5+p.get('by',0)
    a=p.get('a',0); fold=p.get('fold',0)   # a: 1 asa alta .. -1 asa baixa ; fold: asas recolhidas 0..1
    sp=(11-3*abs(a)-fold*6)*k; 
    for s in (-1,1):
        sx=cx+s*2*k; sy=cy-1.5*k
        tx=cx+s*sp; ty=cy-6.5*a*k+1-fold*(-2)
        bx_=cx+s*2.2*k; by_=cy+3*k
        # membrana: ombro -> ponta -> 3 pontas de dedos -> base do corpo
        pts=[(sx,sy-1),(tx,ty)]
        for i in (1,2,3):
            f=i/4
            px_=tx+(bx_-tx)*f; py_=ty+(by_-ty)*f
            # festão: puxa para dentro entre os dedos
            pts.append((px_-s*0.8, py_+ (1.2 if i%2 else -0.3)))
        pts.append((bx_,by_))
        c.poly(pts,'B')
        c.line(sx,sy-1,tx,ty,'A')                       # osso do braço
        for i in (1,2,3):
            f=i/4
            c.line(tx,ty,tx+(bx_-tx)*f - s*0.8,ty+(by_-ty)*f+(1.2 if i%2 else -0.3),'D')   # dedos
        c.line(sx,sy+0.5,tx*0.5+sx*0.5,ty*0.5+sy*0.5+1,'F')   # reflexo
    # corpo
    c.ell(cx,cy,3.2*k,3.8*k,'B'); c.ell(cx-0.5,cy-0.8,2.0*k,2.2*k,'F'); c.ell(cx,cy+1.6*k,1.6*k,1.5*k,'H')
    # orelhas
    for s in (-1,1):
        c.poly([(cx+s*1.2*k,cy-3*k),(cx+s*3.4*k,cy-6.4*k),(cx+s*3.4*k,cy-2.4*k)],'C'); c.put(cx+s*2.8*k,cy-4*k,'D')
    # rosto
    ey=int(round(cy-1*k)); m=p.get('mouth',0); eyes=p.get('eyes',0)
    for s in (-1,1):
        ex=int(round(cx+s*1.6*k))
        if eyes==0: c.put(ex,ey,'I')
        elif eyes==1: c.put(ex,ey+1,'I'); c.put(ex,ey,'A')
        elif eyes==2: c.put(ex,ey,'A'); c.put(ex+s,ey+1,'A') ; c.put(ex+s,ey,'A'); c.put(ex,ey+1,'A')
        elif eyes==3: c.put(ex,ey,'I'); c.put(ex,ey-1,'I'); c.put(ex+s,ey,'I')
    my=int(round(cy+2*k))
    if m==0:
        c.put(cx-1,my,'J'); c.put(cx+1,my,'J')
    elif m==1:
        c.rect(int(cx)-1,my-1,3,3,'A'); c.put(cx-1,my,'J'); c.put(cx+1,my,'J')
    elif m==2:
        c.rect(int(cx)-2,my-1,5,4,'A'); c.put(cx-2,my-1,'J'); c.put(cx+2,my-1,'J'); c.put(cx-1,my+2,'J'); c.put(cx+1,my+2,'J')
    c.outline('E' if p.get('pal2') else 'A')
    return c
def frames():
    F=[1,.6,0,-.6,-1,-.6,0,.6]
    RUN=[dict(a=a,by=[-1,-1,0,1,1,1,0,-1][i],mouth=0) for i,a in enumerate(F)]
    IDLE=[dict(a=a*0.5,by=[0,0,0,1,1,1][i%6] ,mouth=0) for i,a in enumerate([.5,.25,0,-.5,-.25,0])]
    IMPACT=[dict(a=.9,by=-1,mouth=1,fold=0.2,eyes=3),dict(a=-.2,by=1,mouth=2,eyes=3,fold=0.5),dict(a=-.7,by=1,mouth=2,eyes=3,fold=0.3),dict(a=0,by=0,mouth=1)]
    HURT=[dict(a=.2,by=1,eyes=1,mouth=1,fold=0.7),dict(a=1,by=2,eyes=1,mouth=2,fold=0.2),dict(a=.4,by=0,eyes=1,mouth=0)]
    DEATH=[dict(a=.2,by=0,eyes=1,mouth=2,fold=.4),dict(a=-.2,by=1,eyes=2,mouth=2,fold=.8),dict(a=-.6,by=2,eyes=2,mouth=1,fold=1),dict(a=-1,by=3,eyes=2,mouth=1,fold=1),dict(a=-1,by=4,eyes=2,mouth=0,fold=1),dict(a=-1,by=5,eyes=2,mouth=0,fold=1)]
    return dict(idle=IDLE,run=RUN,impact=IMPACT,hurt=HURT,death=DEATH)
def build(k,W,H,pal):
    out={'pal':pal}
    from common import rle
    for s,l in frames().items(): out[s]=['/'.join(rle(r) for r in draw(p,k,W,H).rows()) for p in l]
    return out
if __name__=='__main__':
    import sys,json; sys.path.insert(0,'..')
    from common import *
    A=json.load(open('../origall.json'))['enemy']
    for n,k,W,H in (('bat',1.0,26,18),('fangbat',1.3,32,22)):
        o=build(k,W,H,A[n]['pal'])
        fr=[unrle(x) for s in ('idle','run','impact','hurt','death') for x in o[s]]
        sheet(fr,o['pal'],5,2,cols=14).save(n+'_test.png')
