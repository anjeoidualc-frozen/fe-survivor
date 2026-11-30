import math
from px import *
HW,HH=20,28;C=10
PAL_HL={'W':'#fffdf0','I':'#f4ead0','C':'#d9c99a','Y':'#ffe27a','G':'#e0b040','g':'#b88a1a','S':'#f2c394','s':'#d49a68','H':'#f2c14e','h':'#c8962c','V':'#8a5cff','E':'#c08bff','K':'#2a1a40','B':'#5a3a1a'}
PAL_HF={'W':'#c9b8e0','I':'#3a3648','C':'#2e1a4a','Y':'#ff8a2a','G':'#7a1230','g':'#a3203c','S':'#9c8aa8','s':'#6e5c7e','H':'#1c0f2c','h':'#2e1a4a','V':'#ff3a2a','E':'#ff3030','K':'#12081c','B':'#0d0716','A':'#8a8794','N':'#4a2a7a','F':'#ff6a1a'}
def hero(form,pose,i=0):
    g=G(HW,HH);L=(form=='luz')
    wc1,wc2,wedge=('I','C','Y') if L else ('N','C','g')
    dy=0;lp=0;arm='d';flap=0
    if pose=='idle': dy=[0,0,-1,-1,0,0][i%6];flap=[0,0,1,1,0,0][i%6]
    elif pose=='walk':
        dy=[0,-1,0,0,-1,0,0,0][i%8]*1;lp=[0,1,2,1,0,-1,-2,-1][i%8];flap=[1,2,1,0,1,2,1,0][i%8]
    elif pose=='act': arm=['u','u','o','o'][i%4];flap=[-1,-2,1,0][i%4];dy=[-1,-2,0,0][i%4]
    elif pose=='hurt': dy=0;flap=-2;arm='h'
    elif pose=='dash': flap=3;dy=0;lp=3 if i==0 else -3;arm='b'
    # wings (left half mirrored)
    for k in range(4):
        a=math.radians(-95+flap*9+k*24)
        Ln=8+3*math.sin(math.pi*(k+.5)/4)
        tx=C-2-Ln*math.cos(a);ty=12+dy+Ln*math.sin(a)
        g.line(C-2,12+dy,tx,ty,wc2,2);g.line(C-2,12+dy,tx,ty,wc1);g.p(tx,ty,wedge)
    g.mirror(C)
    # legs / boots
    for sg,off in((-1,lp),(1,-lp)):
        x=C+sg*2+(sg*0);yo=abs(off)>1
        g.rect(x-1,21+dy,x,24+dy-(1 if off>0 and sg<0 else 0)+(1 if off<0 and sg<0 else 0),'S' if False else ('I' if L else 'I'))
        g.rect(x-1,25+dy-(1 if abs(off)>1 and sg*off>0 else 0),x,26+dy,'G' if L else 'G')
        if abs(off)>=2: g.p(x+sg*off//3,26+dy,'G')
    # robe
    g.poly([(C-4,13+dy),(C+4,13+dy),(C+5,22+dy),(C+3,23+dy),(C-3,23+dy),(C-5,22+dy)],'I')
    g.line(C-3,14+dy,C-3,22+dy,'C');g.rect(C,14+dy,C,22+dy,'W' if L else 'N')
    # armor
    g.rect(C-4,12+dy,C+3,17+dy,'G');g.rect(C-3,13+dy,C+2,16+dy,'Y' if L else 'g');g.p(C-1,14+dy,'V');g.p(C,14+dy,'V')
    g.rect(C-4,18+dy,C+3,18+dy,'g' if L else 'g');g.p(C-1,18+dy,'Y');g.p(C,18+dy,'Y')
    g.ell(C-5,13+dy,1.8,1.6,'G');g.ell(C+4,13+dy,1.8,1.6,'G')
    if not L: g.p(C-6,11+dy,'W');g.p(C+5,11+dy,'W')
    # arms
    sk='S'
    if arm=='d':
        g.rect(C-6,14+dy,C-6,18+dy,sk);g.rect(C+5,14+dy,C+5,18+dy,sk);g.p(C-6,19+dy,sk);g.p(C+5,19+dy,sk)
    elif arm=='u':
        g.line(C-5,13+dy,C-7,8+dy,sk,2);g.line(C+4,13+dy,C+6,8+dy,sk,2)
        if i%4>=1: g.ell(C-7,6+dy,2.5,2.5,'Y' if L else 'F');g.ell(C+6,6+dy,2.5,2.5,'Y' if L else 'F');g.p(C-7,6+dy,'W');g.p(C+6,6+dy,'W')
    elif arm=='o':
        g.line(C-5,14+dy,C-9,14+dy,sk,2);g.line(C+4,14+dy,C+8,14+dy,sk,2)
        g.ell(C-9,14+dy,2.2,2.2,'Y' if L else 'F');g.ell(C+8,14+dy,2.2,2.2,'Y' if L else 'F')
    elif arm=='h':
        g.line(C-5,13+dy,C-8,10+dy,sk,2);g.line(C+4,13+dy,C+7,10+dy,sk,2)
    elif arm=='b':
        g.line(C-5,14+dy,C-8,16+dy,sk,2);g.line(C+4,14+dy,C+7,16+dy,sk,2)
    # head
    hy=dy+(1 if pose=='hurt' else 0)
    g.ell(C,7+hy,3.8,4,sk if L else 'S');g.ell(C,5+hy,4.4,3.2,'H');g.rect(C-4,5+hy,C-4,11+hy,'H');g.rect(C+3,5+hy,C+3,11+hy,'H')
    g.rect(C-2,7+hy,C+1,9+hy,sk if L else 'S')
    if L: g.p(C-2,8+hy,'E');g.p(C+1,8+hy,'E')
    else:
        g.p(C-2,8+hy,'E');g.p(C+1,8+hy,'E');g.p(C-2,7+hy,'K');g.p(C+1,7+hy,'K')
        g.line(C-4,3+hy,C-5,0+hy,'W');g.line(C+3,3+hy,C+4,0+hy,'W')
    g.p(C-1,10+hy,'s' if L else 's');g.p(C,10+hy,'s')
    if L: g.line(C-4,1+hy,C+3,1+hy,'Y');g.line(C-3,0+hy,C+2,0+hy,'G')
    return g
def jesus(i):
    w,h=26,46;g=G(w,h);c=13
    sw=[0,1,0,-1][i%4];dy=[0,-1,-1,0][i%4]
    # glow rays handled in engine; sprite itself
    g.poly([(c-5,17+dy),(c+5,17+dy),(c+8,30+dy),(c+9+sw,43),(c-9+sw,43),(c-8,30+dy)],'W')
    g.poly([(c-5,17+dy),(c-1,17+dy),(c-3,43),(c-9+sw,43),(c-8,30+dy)],'C')
    g.line(c+4,20+dy,c+6,42,'I');g.line(c+1,22+dy,c+1,43,'I')
    # sash gold
    g.line(c-5,19+dy,c+5,30+dy,'G');g.line(c-5,20+dy,c+5,31+dy,'g')
    # arms open
    g.line(c-5,19+dy,c-11,26+dy,'W',3);g.line(c+5,19+dy,c+11,26+dy,'W',3)
    g.line(c-6,20+dy,c-11,25+dy,'C',1)
    g.ell(c-12,27+dy,1.8,1.8,'S');g.ell(c+12,27+dy,1.8,1.8,'S')
    # head, hair, beard
    g.ell(c,10+dy,3.8,4.6,'S');g.rect(c-4,6+dy,c-4,16+dy,'B');g.rect(c+3,6+dy,c+3,16+dy,'B')
    g.ell(c,6+dy,4.4,2.8,'B');g.rect(c-2,8+dy,c+1,8+dy,'s')
    g.p(c-2,9+dy,'K');g.p(c+1,9+dy,'K')
    g.ell(c,13+dy,2.6,2.2,'B');g.p(c-1,11+dy,'s');g.p(c,11+dy,'s');g.rect(c-1,12+dy,c,12+dy,'s')
    g.rect(c-1,15+dy,c,17+dy,'S')
    # halo with cross
    for a in range(0,360,8):
        g.p(c+7*math.cos(math.radians(a)),2+dy+2*math.sin(math.radians(a)),'Y')
    g.rect(c-1,-0+0,c,4+dy+1,'Y') if False else None
    g.line(c-1,1+dy,c-1,3+dy,'W');g.line(c,1+dy,c,3+dy,'W');g.line(c-3,2+dy,c+2,2+dy,'W')
    return g
PAL_J={'W':'#fffdf5','C':'#d9d2b8','I':'#efe6c8','G':'#e0b040','g':'#b88a1a','S':'#f2c394','s':'#d49a68','B':'#6b4a2a','K':'#3a2410','Y':'#ffe27a'}
if __name__=='__main__':
    F=[hero('luz','idle',0),hero('luz','walk',1),hero('luz','walk',3),hero('luz','act',1),hero('luz','act',2),hero('luz','hurt'),hero('luz','dash',0)]
    preview([f.rows() for f in F],PAL_HL,'/home/claude/art/p_hero_luz.png',scale=8)
    F=[hero('caido','idle',0),hero('caido','walk',1),hero('caido','walk',3),hero('caido','act',1),hero('caido','act',2),hero('caido','hurt'),hero('caido','dash',0)]
    preview([f.rows() for f in F],PAL_HF,'/home/claude/art/p_hero_caido.png',scale=8)
    preview([jesus(i).rows() for i in range(4)],PAL_J,'/home/claude/art/p_jesus.png',scale=7)
