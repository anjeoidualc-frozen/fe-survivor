import math
from px import *
W,H=80,72
CX=40
PAL1={'W':'#fffdf0','I':'#f4ead0','C':'#d9c99a','D':'#b8a777','Y':'#ffe27a','G':'#e0b040','g':'#b88a1a','O':'#7a5410',
      'S':'#f2c394','s':'#d49a68','H':'#f2c14e','h':'#c8962c','V':'#8a5cff','v':'#4a2a84','E':'#c08bff','P':'#e6dcff','K':'#2a1a40'}
PAL2={'B':'#0d0716','b':'#1c0f2c','p':'#2e1a4a','P':'#4a2a7a','u':'#6a3fb0','R':'#7a1230','r':'#a3203c','X':'#ff3a2a','x':'#ff8a2a','y':'#ffd05a',
      'A':'#8a8794','a':'#5e5a6c','N':'#3a3648','S':'#9c8aa8','s':'#6e5c7e','E':'#ff3030','e':'#ffd0a0','F':'#ff6a1a','f':'#ffb040','K':'#12081c','V':'#a04dff','v':'#5a2a9a','W':'#c9b8e0'}

def wing1(g,flap,spread=1.0):
    rx,ry=33,27
    a0=-112+flap*10; a1=34+flap*20
    n=7
    for layer,(Lk,col,hi,edge) in enumerate([(1.0,'D','C','G'),(0.76,'C','I','Y'),(0.5,'I','W','Y')]):
        for k in range(n):
            t=k/(n-1)
            th=math.radians(a0+(a1-a0)*t)
            L=(14+20*math.sin(math.pi*(0.12+0.78*t))+(5 if k in(2,3) else 0))*Lk*spread
            tx=rx-L*math.cos(th); ty=ry+L*math.sin(th)
            nx,ny=-math.sin(th),-math.cos(th)
            wd=5.2-layer*0.8
            mx,my=rx+(tx-rx)*.55,ry+(ty-ry)*.55
            pts=[(rx+nx*2,ry+ny*2),(rx-nx*2,ry-ny*2),(mx-nx*wd,my-ny*wd),(tx-nx*wd*.5,ty-ny*wd*.5),(tx,ty),(tx+nx*wd*.5,ty+ny*wd*.5),(mx+nx*wd,my+ny*wd)]
            g.poly(pts,col)
            g.ell(tx+(rx-tx)*.12,ty+(ry-ty)*.12,wd*.55,wd*.55,col)
            # light cluster along upper half of feather, shaft, gold tip
            g.line(rx+nx,ry+ny,mx+nx*wd*.6,my+ny*wd*.6,hi)
            g.line(mx+nx*wd*.6,my+ny*wd*.6,tx+nx*wd*.3,ty+ny*wd*.3,hi)
            g.line(rx,ry,tx,ty,edge if layer<2 else 'W')
            g.p(tx,ty,edge);g.p(tx+(rx-tx)*.06,ty+(ry-ty)*.06,edge)
    th=math.radians(a0)
    g.line(rx,ry,rx-38*math.cos(th)*spread,ry+38*math.sin(th),'Y')

def body1(g,dy=0,arms='down',glow=0):
    c=CX
    # robe
    g.poly([(c-12,44+dy),(c+12,44+dy),(c+16,56+dy),(c+9,68+dy),(c,71+dy),(c-9,68+dy),(c-16,56+dy)],'I')
    g.poly([(c-12,44+dy),(c-2,44+dy),(c-4,70+dy),(c-9,68+dy),(c-16,56+dy)],'C')
    g.line(c-5,48+dy,c-8,66+dy,'D');g.line(c+4,48+dy,c+6,67+dy,'C');g.line(c,52+dy,c,69+dy,'W')
    g.rect(c-1,45+dy,c,66+dy,'W')
    # gold trim hem
    for i in range(-10,11):
        yy=66+dy+int(abs(i)*-0.3)
    g.line(c-9,67+dy,c,71+dy,'G');g.line(c+9,67+dy,c,71+dy,'G')
    # waist belt
    g.rect(c-11,42+dy,c+11,45+dy,'G');g.rect(c-11,42+dy,c+11,42+dy,'Y');g.rect(c-11,45+dy,c+11,45+dy,'g')
    g.rect(c-2,41+dy,c+1,46+dy,'Y');g.p(c-1,43+dy,'V');g.p(c,43+dy,'V')
    # torso armor
    g.poly([(c-13,27+dy),(c+13,27+dy),(c+11,42+dy),(c-11,42+dy)],'G')
    g.poly([(c-8,28+dy),(c+8,28+dy),(c+6,41+dy),(c-6,41+dy)],'Y')
    g.poly([(c-5,29+dy),(c+5,29+dy),(c+4,40+dy),(c-4,40+dy)],'W')
    g.line(c-12,30+dy,c-10,41+dy,'g');g.line(c+12,30+dy,c+10,41+dy,'g')
    # chest gem (falsa luz)
    g.ell(c,34+dy,2.2,2.6,'V');g.p(c-1,33+dy,'P');g.p(c,36+dy,'v')
    g.line(c-4,38+dy,c+4,38+dy,'g')
    # pauldrons
    for sgn in(-1,1):
        px_=c+sgn*15
        g.ell(px_,28+dy,6,4.2,'G');g.ell(px_,27+dy,5,3,'Y');g.line(px_-4,31+dy,px_+4,31+dy,'g')
        g.p(px_,26+dy,'W')
    # neck
    g.rect(c-2,22+dy,c+1,27+dy,'s')
    # arms
    if arms=='down':
        for sgn in(-1,1):
            ax=c+sgn*19
            g.rect(ax-2,31+dy,ax+1,40+dy,'S');g.rect(ax-2,31+dy,ax-2,40+dy,'s')
            g.rect(ax-3,38+dy,ax+2,41+dy,'G')  # bracer
            g.ell(ax,43+dy,2.2,2.2,'S')
    elif arms=='up':
        for sgn in(-1,1):
            ax=c+sgn*19
            g.line(ax,30+dy,ax+sgn*5,16+dy,'S',3);g.line(ax,30+dy,ax+sgn*5,16+dy,'s',1)
            g.ell(ax+sgn*5,14+dy,2.5,2.5,'S')
            g.rect(ax+sgn*3-1,19+dy,ax+sgn*3+2,22+dy,'G')
            if glow: g.ell(ax+sgn*5,12+dy,4,4,'Y');g.ell(ax+sgn*5,12+dy,2,2,'W')
    elif arms=='out':
        for sgn in(-1,1):
            ax=c+sgn*19
            g.line(ax,30+dy,ax+sgn*13,33+dy,'S',3)
            g.ell(ax+sgn*14,33+dy,2.5,2.5,'S')
            g.rect(ax+sgn*8,31+dy,ax+sgn*10,35+dy,'G')
            if glow: g.ell(ax+sgn*17,33+dy,5,5,'Y');g.ell(ax+sgn*17,33+dy,2.5,2.5,'W')
    # head
    g.ell(c,14+dy,6.5,7.5,'S');g.ell(c,17+dy,5,5,'S')
    g.rect(c-5,19+dy,c+4,21+dy,'S');g.line(c-3,22+dy,c+2,22+dy,'s')
    # hair
    g.ell(c,9+dy,8,5,'H');g.rect(c-8,9+dy,c-5,25+dy,'H');g.rect(c+4,9+dy,c+7,25+dy,'H')
    g.rect(c-8,15+dy,c-7,26+dy,'h');g.rect(c+6,15+dy,c+7,26+dy,'h')
    g.poly([(c-5,8+dy),(c-1,10+dy),(c-4,16+dy)],'H');g.poly([(c+4,8+dy),(c,10+dy),(c+3,15+dy)],'H')
    g.line(c-6,7+dy,c+5,7+dy,'Y')
    g.ell(c,12+dy,5,3,'S',only_empty=False)
    g.rect(c-5,11+dy,c+4,13+dy,'S')
    # face
    g.rect(c-4,14+dy,c-2,15+dy,'K');g.rect(c+1,14+dy,c+3,15+dy,'K')
    g.p(c-3,15+dy,'E');g.p(c+2,15+dy,'E');g.p(c-3,14+dy,'V');g.p(c+2,14+dy,'V')
    g.line(c-5,13+dy,c-2,12+dy,'h');g.line(c+1,12+dy,c+4,13+dy,'h')
    g.p(c-1,17+dy,'s');g.p(c,17+dy,'s');g.line(c-2,19+dy,c+1,19+dy,'s')
    # halo
    for a in range(0,360,6):
        x=c+9.5*math.cos(math.radians(a));y=3.5+dy+2.6*math.sin(math.radians(a))
        if 14<a%360<24 or 190<a%360<200: continue   # rachadura
        g.p(x,y,'Y' if a<180 else 'G')
    g.ell(c,3+dy,6,1.2,'.')
    g.p(c+8,5+dy,'.');g.p(c-9,3+dy,'.')

def scepter1(g,dy=0,ox=-24,top=8,bottom=64):
    x=CX+ox
    g.rect(x,top+dy,x+1,bottom+dy,'G');g.rect(x,top+dy,x,bottom+dy,'Y');g.rect(x+1,top+dy,x+1,bottom+dy,'g')
    g.ell(x+.5,top-3+dy,3.2,4,'Y');g.ell(x+.5,top-3+dy,1.6,2.2,'V');g.p(x,top-4+dy,'P')
    g.poly([(x-3,top+2+dy),(x+4,top+2+dy),(x+.5,top+7+dy)],'G')

def sparkles(g,seed,n=10):
    import random
    r=random.Random(seed)
    for _ in range(n):
        x=r.randint(2,W-3);y=r.randint(2,H-6)
        if g.get(x,y)=='.':
            g.p(x,y,'Y')
            if r.random()<.4:
                for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                    if g.get(x+dx,y+dy)=='.': g.p(x+dx,y+dy,'W')

def frame1(i,mode='loop'):
    g=G(W,H)
    if mode=='loop':
        ph=2*math.pi*i/8; flap=math.sin(ph); dy=round(math.sin(ph+0.6)*1.5); arms='down'; glow=0; spread=1.0
    elif mode=='windup':
        flap=-1.0 if i==0 else -0.6; dy=-2 if i==0 else -3; arms='up'; glow=i; spread=1.05
    elif mode=='attack':
        flap=[0.2,1.0,0.6][i]; dy=[-1,1,0][i]; arms='out'; glow=1; spread=1.0
    else:
        flap=0.9; dy=0; arms='down'; glow=0; spread=0.85
    wing1(g,flap,spread);g.mirror(CX)
    sp=G(W,H);sp.paste(g,0,0)
    # sparkles behind
    body1(g,dy,arms,glow)
    scepter1(g,dy)
    if mode in('windup','attack'):
        # arm with scepter raised look: highlight glow rings
        pass
    sparkles(g,i*7+(0 if mode=='loop' else 50))
    return g
if __name__=='__main__':
    fr=[frame1(i).rows() for i in range(8)]
    preview(fr[:4],PAL1,'/home/claude/art/p_l1_loop.png',scale=5)
    preview([frame1(0,'windup').rows(),frame1(1,'windup').rows(),frame1(0,'attack').rows(),frame1(1,'attack').rows(),frame1(0,'dash').rows()],PAL1,'/home/claude/art/p_l1_act.png',scale=4)
