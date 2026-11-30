import math,random
from px import *
from lucifer import W,H,CX,PAL2
def wing2(g,flap,spread=1.0):
    rx,ry=33,27
    a0=-112+flap*10; a1=40+flap*18
    n=6
    tips=[]
    for k in range(n):
        t=k/(n-1)
        th=math.radians(a0+(a1-a0)*t)
        L=(18+22*math.sin(math.pi*(0.1+0.8*t))+(6 if k in(2,3) else 0))*spread
        tx=rx-L*math.cos(th);ty=ry+L*math.sin(th)
        tips.append((tx,ty,th))
    # membrana entre as costelas: borda inferior recortada (asa de morcego)
    for k in range(n-1):
        x0,y0,_=tips[k];x1,y1,_=tips[k+1]
        mx=(x0+x1)/2*0.60+rx*0.40; my=(y0+y1)/2*0.60+ry*0.40
        g.poly([(rx,ry),(x0,y0),(mx,my),(x1,y1)],'P' if k%2==0 else 'p')
        g.poly([(rx,ry),((x0+mx)/2*0.9+rx*0.1,(y0+my)/2*0.9+ry*0.1),((x1+mx)/2*0.9+rx*0.1,(y1+my)/2*0.9+ry*0.1)],'u' if k%2==0 else 'P') if False else None
        hx,hy=rx+(mx-rx)*.45,ry+(my-ry)*.45
        if k%2==0: g.ell(hx,hy,1.4,1.0,'.')
        g.line(x0,y0,mx,my,'r') ; g.line(mx,my,x1,y1,'r')
        g.line(rx+(mx-rx)*.2,ry+(my-ry)*.2,rx+(mx-rx)*.7,ry+(my-ry)*.7,'u')
    # ribs / bones
    for k,(tx,ty,th) in enumerate(tips):
        g.line(rx,ry,tx,ty,'A',1)
        g.line(rx+1,ry,tx+1,ty+1,'a',1)
        g.p(tx,ty,'W');g.p(tx+(rx-tx)*.05,ty+(ry-ty)*.05,'A')
        # claw tip
        g.line(tx,ty,tx-math.cos(th)*2.5,ty+math.sin(th)*2.5-1,'W')
    # joint
    g.ell(rx+1,ry,3,3,'a');g.p(rx,ry-1,'A')
    # wing glow cracks
    for k in range(1,n-1):
        tx,ty,_=tips[k]; g.p(rx+(tx-rx)*.5,ry+(ty-ry)*.5,'X'); g.p(rx+(tx-rx)*.75,ry+(ty-ry)*.75,'x')
def body2(g,dy=0,arms='down',glow=0,t=0):
    c=CX
    # tattered robe / cape
    g.poly([(c-12,44+dy),(c+12,44+dy),(c+17,58+dy),(c+12,64+dy),(c+8,71+dy),(c+3,66+dy),(c,72+dy),(c-4,66+dy),(c-9,71+dy),(c-13,63+dy),(c-17,58+dy)],'b')
    g.poly([(c-12,44+dy),(c-2,44+dy),(c-4,66+dy),(c-9,71+dy),(c-13,63+dy),(c-17,58+dy)],'B')
    for i,x in enumerate((-10,-5,0,5,10)):
        g.line(c+x,48+dy,c+x*1.3,66+dy+(i%2)*3,'p')
    g.line(c-12,60+dy,c-8,64+dy,'R');g.line(c+13,58+dy,c+9,63+dy,'R')
    # wisps at hem (flames)
    for x in (-10,-4,3,9):
        yy=69+dy+ (x%3)
        g.p(c+x,yy,'F');g.p(c+x,yy-1,'f')
    # belt, broken
    g.rect(c-11,42+dy,c+11,45+dy,'a');g.rect(c-11,42+dy,c+11,42+dy,'A');g.rect(c-11,45+dy,c+11,45+dy,'N')
    g.rect(c-2,41+dy,c+1,46+dy,'R');g.p(c-1,43+dy,'X');g.p(c,43+dy,'x')
    g.line(c-7,43+dy,c-5,44+dy,'.')
    # torso armor broken
    g.poly([(c-13,27+dy),(c+13,27+dy),(c+11,42+dy),(c-11,42+dy)],'a')
    g.poly([(c-8,28+dy),(c+8,28+dy),(c+6,41+dy),(c-6,41+dy)],'N')
    g.poly([(c-5,29+dy),(c+5,29+dy),(c+4,40+dy),(c-4,40+dy)],'b')
    g.line(c-12,30+dy,c-10,41+dy,'A');g.line(c+12,30+dy,c+10,41+dy,'N')
    # cracks glowing
    g.line(c-8,31+dy,c-4,36+dy,'X');g.line(c-4,36+dy,c-6,40+dy,'x');g.line(c+7,30+dy,c+3,34+dy,'X');g.line(c+3,34+dy,c+5,39+dy,'r')
    g.ell(c,34+dy,2.4,2.8,'R');g.p(c-1,33+dy,'X');g.p(c,34+dy,'r');g.p(c,36+dy,'b')
    g.rect(c-3,29+dy,c-2,30+dy,'.') ; g.rect(c+4,41+dy,c+5,42+dy,'.')
    # spiked pauldrons
    for sgn in(-1,1):
        px_=c+sgn*15
        g.ell(px_,28+dy,6,4.2,'a');g.ell(px_,27+dy,5,3,'A');g.line(px_-4,31+dy,px_+4,31+dy,'N')
        g.poly([(px_-2,25+dy),(px_+2,25+dy),(px_+sgn*3,17+dy)],'N');g.p(px_+sgn*3,17+dy,'W')
        g.p(px_,26+dy,'W')
    g.rect(c-2,22+dy,c+1,27+dy,'s')
    # arms: grayish skin, clawed
    sk='S';shd='s'
    if arms=='down':
        for sgn in(-1,1):
            ax=c+sgn*19
            g.rect(ax-2,31+dy,ax+1,40+dy,sk);g.rect(ax-2,31+dy,ax-2,40+dy,shd)
            g.rect(ax-3,38+dy,ax+2,41+dy,'a');g.rect(ax-3,38+dy,ax+2,38+dy,'A')
            g.ell(ax,43+dy,2.2,2.2,sk);g.p(ax-1,46+dy,'W');g.p(ax+1,46+dy,'W')
    elif arms=='up':
        for sgn in(-1,1):
            ax=c+sgn*19
            g.line(ax,30+dy,ax+sgn*5,16+dy,sk,3);g.line(ax,30+dy,ax+sgn*5,16+dy,shd,1)
            g.ell(ax+sgn*5,14+dy,2.5,2.5,sk);g.rect(ax+sgn*3-1,19+dy,ax+sgn*3+2,22+dy,'a')
            if glow: g.ell(ax+sgn*5,11+dy,4.5,4.5,'F');g.ell(ax+sgn*5,11+dy,3,3,'f');g.ell(ax+sgn*5,11+dy,1.3,1.3,'y')
    elif arms=='out':
        for sgn in(-1,1):
            ax=c+sgn*19
            g.line(ax,30+dy,ax+sgn*13,33+dy,sk,3)
            g.ell(ax+sgn*14,33+dy,2.5,2.5,sk);g.rect(ax+sgn*8,31+dy,ax+sgn*10,35+dy,'a')
            if glow: g.ell(ax+sgn*17,33+dy,5.5,5.5,'F');g.ell(ax+sgn*17,33+dy,3.5,3.5,'f');g.ell(ax+sgn*17,33+dy,1.6,1.6,'y')
    # head
    g.ell(c,14+dy,6.5,7.5,sk);g.ell(c,17+dy,5,5,sk);g.rect(c-5,19+dy,c+4,21+dy,sk);g.line(c-3,22+dy,c+2,22+dy,shd)
    # dark hair swept back
    g.ell(c,9+dy,8,5,'B');g.rect(c-8,9+dy,c-6,24+dy,'B');g.rect(c+5,9+dy,c+7,24+dy,'B')
    g.rect(c-8,12+dy,c-7,24+dy,'p');g.rect(c+7,12+dy,c+7,24+dy,'p')
    g.poly([(c-5,8+dy),(c,11+dy),(c-4,15+dy)],'B');g.poly([(c+4,8+dy),(c,11+dy),(c+3,14+dy)],'B')
    g.rect(c-5,11+dy,c+4,13+dy,sk)
    # horns
    for sgn in(-1,1):
        hx=c+sgn*5
        g.line(hx,8+dy,hx+sgn*5,max(3+dy,2),'W',2);g.line(hx+sgn*5,max(3+dy,2),hx+sgn*8,max(1+dy,0),'A',1)
        g.line(hx+sgn*1,9+dy,hx+sgn*6,5+dy,'A',1)
        g.p(hx+sgn*5,max(3+dy,2),'W')
    # face: red eyes, scowl
    g.rect(c-4,14+dy,c-2,15+dy,'K');g.rect(c+1,14+dy,c+3,15+dy,'K')
    g.p(c-3,14+dy,'E');g.p(c-2,15+dy,'E');g.p(c+2,14+dy,'E');g.p(c+1,15+dy,'E')
    g.line(c-5,12+dy,c-2,14+dy,'B');g.line(c+4,12+dy,c+1,14+dy,'B')
    g.p(c-1,17+dy,'s');g.p(c,17+dy,'s');g.line(c-2,19+dy,c+1,19+dy,'R');g.p(c-2,20+dy,'W');g.p(c+1,20+dy,'W')
    # broken halo: dark ring with embers
    for a in range(0,360,7):
        if 50<a<130 or 230<a<290: continue
        x=c+9.5*math.cos(math.radians(a));y=3.5+dy+2.6*math.sin(math.radians(a))
        g.p(x,y,'u' if a<180 else 'v')
    g.ell(c,3+dy,6,1.2,'.')
def staff2(g,dy=0,ox=-24,top=9,bottom=64):
    x=CX+ox
    g.rect(x,top+dy,x+1,bottom+dy,'N');g.rect(x,top+dy,x,bottom+dy,'A');g.rect(x+1,top+dy,x+1,bottom+dy,'B')
    g.poly([(x-3,top+dy),(x+4,top+dy),(x+.5,top-8+dy)],'a');g.poly([(x-1,top+dy),(x+2,top+dy),(x+.5,top-6+dy)],'R')
    g.ell(x+.5,top-3+dy,1.6,2.2,'X');g.p(x,top-4+dy,'y')
    for i,yy in enumerate(range(top+4,bottom,9)): g.p(x-1,yy+dy,'R');g.p(x+2,yy+dy+2,'R')
def aura(g,seed,n=14):
    r=random.Random(seed)
    for _ in range(n):
        x=r.randint(3,W-4);y=r.randint(8,H-6)
        if g.get(x,y)=='.':
            g.p(x,y,r.choice(['u','v','F','X']))
            if r.random()<.5 and g.get(x,y-1)=='.': g.p(x,y-1,r.choice(['P','x']))
def frame2(i,mode='loop'):
    g=G(W,H)
    if mode=='loop':
        ph=2*math.pi*i/8; flap=math.sin(ph); dy=round(math.sin(ph+0.6)*1.5); arms='down'; glow=0; spread=1.0
    elif mode=='windup':
        flap=-1.0 if i==0 else -0.6; dy=-2 if i==0 else -3; arms='up'; glow=i; spread=1.05
    elif mode=='attack':
        flap=[0.2,1.0,0.6][i]; dy=[-1,1,0][i]; arms='out'; glow=1; spread=1.0
    else:
        flap=0.9; dy=0; arms='down'; glow=0; spread=0.85
    wing2(g,flap,spread);g.mirror(CX)
    body2(g,dy,arms,glow);staff2(g,dy)
    aura(g,i*5+(0 if mode=='loop' else 60))
    return g
if __name__=='__main__':
    preview([frame2(i).rows() for i in range(4)],PAL2,'/home/claude/art/p_l2_loop.png',scale=5)
    preview([frame2(0,'windup').rows(),frame2(1,'windup').rows(),frame2(0,'attack').rows(),frame2(1,'attack').rows(),frame2(0,'dash').rows()],PAL2,'/home/claude/art/p_l2_act.png',scale=4)
