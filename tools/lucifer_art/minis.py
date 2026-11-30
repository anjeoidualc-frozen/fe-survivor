import math
from px import *
# ---------- paletas ----------
PAL_ANG={'W':'#fffdf0','I':'#f4ead0','C':'#d9c99a','D':'#b8a777','Y':'#ffe27a','G':'#e0b040','g':'#b88a1a','S':'#f2c394','s':'#d49a68','H':'#f2c14e','h':'#c8962c','V':'#8a5cff','E':'#c08bff','K':'#2a1a40','R':'#ff4a7a'}
PAL_SPE={'B':'#0d0716','b':'#1c0f2c','p':'#2e1a4a','P':'#4a2a7a','u':'#7a4fc0','R':'#7a1230','r':'#a3203c','X':'#ff3a2a','x':'#ff8a2a','y':'#ffd05a','A':'#8a8794','N':'#3a3648','E':'#ff3030','W':'#d9c8f0','K':'#12081c'}
# ---------- Serafim Falso (22x24) ----------
def angel(i,mode='loop'):
    w,h=22,24;g=G(w,h);c=11
    if mode=='loop': flap=[0,1,2,1,0,-1][i%6];dy=[0,0,-1,-1,0,0][i%6]
    elif mode=='windup': flap=-2;dy=-1-i
    else: flap=2;dy=0
    # wings (left half then mirror)
    for k in range(4):
        a=math.radians(-100+flap*10+k*30)
        L=7+3*math.sin(math.pi*(k+.5)/4)
        tx=c-2-L*math.cos(a);ty=10+dy+L*math.sin(a)
        g.line(c-2,11+dy,tx,ty,'C',2);g.line(c-2,11+dy,tx,ty,'I');g.p(tx,ty,'Y')
    g.mirror(c)
    # robe
    g.poly([(c-4,12+dy),(c+4,12+dy),(c+5,20+dy),(c,23+dy),(c-5,20+dy)],'I');g.line(c-3,13+dy,c-3,21+dy,'C');g.rect(c,13+dy,c,22+dy,'W')
    g.rect(c-4,15+dy,c+3,15+dy,'G');g.p(c,15+dy,'V')
    # arms
    if mode=='windup':
        g.line(c-4,13+dy,c-6,8+dy,'S',2);g.line(c+3,13+dy,c+5,8+dy,'S',2)
        if i==1: g.ell(c,6+dy,3,3,'Y');g.ell(c,6+dy,1.5,1.5,'W')
    elif mode=='attack':
        g.line(c-4,13+dy,c-8,12+dy,'S',2);g.line(c+3,13+dy,c+8,12+dy,'S',2);g.ell(c,11+dy,2.5,2.5,'Y')
    else:
        g.rect(c-5,13+dy,c-5,17+dy,'S');g.rect(c+4,13+dy,c+4,17+dy,'S')
    # head
    g.ell(c,7+dy,3.6,3.8,'S');g.ell(c,5+dy,4.2,3,'H');g.rect(c-4,5+dy,c-4,10+dy,'H');g.rect(c+3,5+dy,c+3,10+dy,'H')
    g.rect(c-2,7+dy,c+1,8+dy,'S')
    g.p(c-2,8+dy,'K');g.p(c+1,8+dy,'K');g.p(c-2,8+dy,'E');g.p(c+1,8+dy,'E')
    g.line(c-4,1+dy,c+3,1+dy,'Y');g.line(c-3,0+dy,c+2,0+dy,'G') if dy>=0 else g.line(c-3,0,c+2,0,'G')
    return g
# ---------- Espectro do Abismo (22x26) ----------
def spectre(i,mode='loop'):
    w,h=22,26;g=G(w,h);c=11
    if mode=='loop': sw=[0,1,2,1,0,-1][i%6];dy=[0,0,-1,-1,0,0][i%6]
    elif mode=='windup': sw=0;dy=-1-i
    else: sw=0;dy=1
    # tattered tail
    for k in range(9):
        yy=12+k*1.5+dy;x=c+math.sin(k*0.9+sw)*1.6*(1+k/9)
        wd=max(1,5-k*0.5)
        g.rect(x-wd,yy,x+wd-1,yy+1,'b' if k%2 else 'p')
    g.p(c-3,24+dy+(sw%2),'x');g.p(c+2,23+dy,'F') if False else None
    # body/cloak
    g.poly([(c-6,10+dy),(c+6,10+dy),(c+7,18+dy),(c+3,21+dy),(c,19+dy),(c-3,22+dy),(c-7,18+dy)],'p')
    g.poly([(c-6,10+dy),(c,10+dy),(c-1,19+dy),(c-3,22+dy),(c-7,18+dy)],'b')
    g.line(c+2,12+dy,c+4,19+dy,'P')
    g.line(c-6,15+dy,c-4,17+dy,'R')
    # arms (clawed)
    if mode=='windup':
        g.line(c-5,12+dy,c-8,6+dy,'A',1);g.line(c+5,12+dy,c+8,6+dy,'A',1)
        if i==1: g.ell(c,4+dy,3.2,3.2,'x');g.ell(c,4+dy,1.6,1.6,'y')
    elif mode=='attack':
        g.line(c-5,13+dy,c-10,14+dy,'A',1);g.line(c+5,13+dy,c+10,14+dy,'A',1);g.ell(c,12+dy,3,3,'X');g.ell(c,12+dy,1.4,1.4,'y')
    else:
        g.line(c-6,12+dy,c-8,17+dy,'A');g.line(c+6,12+dy,c+8,17+dy,'A');g.p(c-9,18+dy,'W');g.p(c+9,18+dy,'W')
    # hood and face void
    g.ell(c,7+dy,5.5,6,'b');g.ell(c,8+dy,3.6,4,'B');g.rect(c-5,4+dy,c-4,11+dy,'p')
    g.p(c-2,8+dy,'E');g.p(c-1,8+dy,'E');g.p(c+1,8+dy,'E');g.p(c+2,8+dy,'E');g.p(c-2,7+dy,'X');g.p(c+2,7+dy,'X')
    g.p(c,11+dy,'W') if mode=='attack' else None
    # horn flames
    for sg in(-1,1):
        g.line(c+sg*4,3+dy,c+sg*6,-0+dy if dy>0 else 0,'u',1);g.p(c+sg*6,max(0,dy-1),'x')
    return g
if __name__=='__main__':
    L=[angel(i).rows() for i in range(6)]+[angel(0,'windup').rows(),angel(1,'windup').rows(),angel(0,'attack').rows()]
    preview(L,PAL_ANG,'/home/claude/art/p_angel.png',scale=8)
    L=[spectre(i).rows() for i in range(6)]+[spectre(0,'windup').rows(),spectre(1,'windup').rows(),spectre(0,'attack').rows()]
    preview(L,PAL_SPE,'/home/claude/art/p_spectre.png',scale=8)
