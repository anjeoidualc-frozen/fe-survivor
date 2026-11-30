import math
from px import C
W,H=54,50; CX,CY=27,25
# faces: (dx,dy,raio) relativos ao centro do corpo; base do desenho original (8 faces: 3 no topo, 2 laterais, 1 central, 2 embaixo)
FACES=[(0,-13,5.4),(-9,-10,4.0),(9,-10,4.0),(-16,1,5.0),(16,1,5.0),(0,0,5.6),(-6,10,4.6),(6,10,4.6)]
def face(c,cx,cy,r,mouth=1,eye='H',look=0,shut=0,glow=0):
    cx=int(round(cx));cy=int(round(cy))
    c.ell(cx,cy,r,r*0.95,'E'); c.ell(cx,cy,r-1,(r-1)*0.95,'G')
    c.ell(cx-0.8,cy-1.2,r-2.2,(r-2.2)*0.9,'F') if r>4 else None
    for x in range(cx-int(r),cx+int(r)+1):
        if c.get(x,cy+int(r*0.8))=='G': c.put(x,cy+int(r*0.8),'I')
    ex=1 if r<4.5 else 2
    ey=cy-1
    for s in (-1,1):
        x=cx+s*ex+(look if s>0 else look)
        if shut: c.put(x,ey,'J'); c.put(x+(1 if s>0 else -1)*0,ey,'J')
        else: c.put(x,ey,eye); c.put(x,ey+1,'J') if glow else None
    if shut: return
    my=cy+2
    if mouth==0: c.rect(cx-1,my,3,1,'J')
    elif mouth==1: c.rect(cx-1,my,3,2,'J')
    elif mouth==2: c.rect(cx-2,my,5,2,'J'); c.rect(cx-1,my+2,3,1,'J')
    elif mouth==3: c.rect(cx-2,my-1,5,3,'J'); c.rect(cx-1,my+2,3,2,'J'); c.rect(cx-1,my+1,3,1,'L')
def flame(c,x,y,h,sway=0,lean=0):
    for j in range(h):
        t=j/max(1,h-1)
        w=max(1,int(round(4*(1-t)**0.8+0.6)))
        xx=x+int(round(sway*t*t))+int(round(lean*t))
        yy=y-j
        for i in range(w): c.put(xx-w//2+i,yy,'A')
        if j<h-2 and j>0: c.put(xx,yy,'B')
def render(p):
    c=C(W,H)
    k=p.get('k',1.0)               # expansão radial das faces
    gx=p.get('gx',1.0); gy=p.get('gy',1.0)   # escala do corpo (compressão/expansão)
    oy=p.get('oy',0); ox=p.get('ox',0)
    # chamas atrás (laterais)
    for (fx,fy,h,sw) in p.get('flames',[(-22,2,9,0),(-23,-9,7,1),(22,0,9,0),(23,-11,6,-1)]):
        flame(c,CX+fx+ox,CY+fy+oy,h,sw,p.get('flean',0))
    # pés/nubs
    nb=p.get('nubs',[-9,0,9])
    for i,x in enumerate(nb):
        y=CY+14*gy+oy+p.get('nubdy',0)
        c.rect(int(CX+x*gx+ox)-2,int(y),4,3,'K'); c.rect(int(CX+x*gx+ox)-2,int(y)+2,4,1,'L')
    # corpo
    rx,ry=17.2*gx,16.2*gy
    c.ell(CX+ox,CY+oy,rx+1,ry+1,'C'); c.ell(CX+ox,CY+oy,rx,ry,'K')
    c.ell(CX+ox-1,CY+oy-2,rx-4,ry-4,'D') if p.get('lit',1) else None
    c.ell(CX+ox,CY+oy,rx-2,ry-2,'K')
    for yy in range(int(CY+oy-ry),int(CY+oy+ry)+1):
        for xx in range(int(CX+ox-rx),int(CX+ox+rx)+1):
            if c.get(xx,yy)=='K':
                d=((xx-(CX+ox-2.2))/(rx*0.98))**2+((yy-(CY+oy-2.4))/(ry*0.98))**2
                if d>1.0: c.put(xx,yy,'L')
                elif d>0.8: c.put(xx,yy,'I')
    # cristas/espinhos de sombra no topo
    for sx_,sy_ in p.get('spikes',[(-12,-14),(12,-14)]):
        c.put(CX+sx_+ox,CY+sy_+oy,'E'); c.put(CX+sx_+ox,CY+sy_+oy+1,'K')
    # faces
    fs=p.get('faces')
    for i,(dx,dy,r) in enumerate(FACES):
        f=dict(mouth=1,eye='H',look=0,shut=0,glow=0,ox=0,oy=0)
        if fs: f.update(fs[i])
        fxp=CX+ox+dx*k*gx+f['ox']; fyp=CY+oy+dy*k*gy+f['oy']
        face(c,fxp,fyp,r*p.get('fr',1.0),f['mouth'],f['eye'],f['look'],f['shut'],f['glow'])
    # chamas da frente
    for (fx,fy,h,sw) in p.get('flamesF',[(-14,16,8,-1),(14,16,8,1)]):
        flame(c,CX+fx+ox,CY+fy+oy,h,sw,p.get('flean',0))
    return c
