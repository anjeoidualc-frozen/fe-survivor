from px import C
W=H=22; CX=10.5
PAL=None
def mx(x): return 21-x
def draw(p):
    c=C(W,H)
    by=p.get('by',0); hx=p.get('hx',0); hy=p.get('hy',0)
    ear=p.get('ear',(0,0)); mouth=p.get('mouth',0); eyes=p.get('eyes',0)
    sq=p.get('sq',0)          # achatamento do tronco (px)
    face=p.get('face',0)      # olhar lateral -1..1
    tail=p.get('tail',[(7,17),(5,16),(4,14),(4,12)])
    # ---- cauda (atrás) ----
    tp=[(x,y+by) for x,y in tail]
    for i in range(len(tp)-1): c.line(*tp[i],*tp[i+1],'P')
    tx,ty=tp[-1]
    if len(tp)>1:
        c.put(tx,ty,'F'); c.put(tx,ty-1,'P'); c.put(tx-1,ty-1,'P'); c.put(tx+1,ty-1,'P') if p.get('spade',1) else None
    # ---- pernas ----
    for side,(fx,lift) in (('L',p.get('legL',(0,0))),('R',p.get('legR',(0,0)))):
        bx=7 if side=='L' else 12
        hipx,hipy=bx+1,16+by
        ftx,fty=bx+fx,19-lift
        if fty<hipy+1: fty=hipy+1
        c.line(hipx,hipy,ftx+1,fty-1,'F'); c.line(hipx+1,hipy,ftx+2,fty-1,'P')
        # pé com garras
        c.rect(ftx,fty,3,1,'F'); c.put(ftx,fty,'P'); c.put(ftx+(2 if side=='R' else -1),fty,'B') if p.get('claws',1) else None
        c.put(ftx+1,fty,'O')
    # ---- tronco ----
    ty0=13+by
    c.ell(CX,ty0+1.5,3.9,2.8-sq*0.5,'F')
    c.ell(CX-0.4,ty0+1.0,2.3,1.5,'O')
    c.ell(CX,ty0+1.9,1.7,1.0,'D')
    for x in range(7,14): 
        if c.get(x,ty0+3-sq)=='F': c.put(x,ty0+3-sq,'P')
    for x in range(8,14):
        if c.get(x,ty0+4-sq)=='F': c.put(x,ty0+4-sq,'G')
    # ---- braços ----
    for side,(dx,dy) in (('L',p.get('armL',(-2,2))),('R',p.get('armR',(2,2)))):
        sxp=7 if side=='L' else 14
        syp=14+by
        ex,ey=sxp+dx,syp+dy
        horiz=abs(dx)>abs(dy)
        if horiz: c.line(sxp,syp,ex,ey,'F'); c.line(sxp,syp+1,ex,ey+1,'P')
        else: c.line(sxp,syp,ex,ey,'F'); c.line(sxp+(1 if side=='R' else -1),syp,ex+(1 if side=='R' else -1),ey,'P')
        c.put(ex,ey,'F')
        if p.get('claws',1): c.put(ex+(1 if side=='R' else -1),ey+1,'B'); c.put(ex,ey+1,'B')
    # ---- orelhas ----
    hx0=CX+hx; hy0=8+hy+by
    el,er=ear
    for sgn,lift in ((-1,el),(1,er)):
        bx=hx0+sgn*4.6
        c.poly([(bx,hy0-0.5),(bx+sgn*4.2,hy0-2.2-lift),(bx+sgn*0.6,hy0+2.4)],'J')
        c.line(bx+sgn*0.5,hy0+1.2,bx+sgn*3,hy0-1-lift,'M')
    # ---- cabeça ----
    c.ell(hx0,hy0+0.4,5.4,3.8,'F')
    c.ell(hx0-1.3,hy0-1.0,3.0,1.6,'O')
    c.ell(hx0,hy0+2.3,3.6,1.0,'D') if mouth==0 else None
    for x in range(int(hx0-4),int(hx0+5)):
        if c.get(x,int(hy0+3.8))=='F': c.put(x,int(hy0+3.8),'P')
    # ---- chifres (forma fixa 2px, curva para dentro na ponta) ----
    HL=[(6,5,'EB'),(6,4,'EB'),(5,3,'EB'),(5,2,'EB'),(4,1,'EB'),(4,0,'EC')]
    for (ox,oy,cs) in HL:
        y=oy+(hy0-8); xl=ox+int(hx0-CX+0.5)
        xr=21-ox+int(hx0-CX+0.5)
        c.put(xl,y,cs[0]); c.put(xl+1,y,cs[1])
        c.put(xr,y,cs[0]); c.put(xr-1,y,cs[1])
    # ---- rosto ----
    ey=int(round(hy0+0.2)); 
    for sgn in (-1,1):
        ex=hx0+sgn*2.6
        xs=[int(round(ex-0.5)),int(round(ex+0.5))]
        if eyes==0:
            c.put(xs[0],ey,'H'); c.put(xs[1],ey,'H'); c.put(xs[0],ey+1,'H'); c.put(xs[1],ey+1,'H')
            pu=xs[0] if (sgn*-1+face)<=0 and face<=0 else xs[1]
            pu=xs[1] if face>0 else (xs[0] if face<0 else (xs[1] if sgn<0 else xs[0]))
            c.put(pu,ey+1,'L')
            # sobrancelha brava
            c.put(xs[0] if sgn<0 else xs[1],ey-1,'G'); c.put(xs[1] if sgn<0 else xs[0],ey-1,'G')
            c.put(xs[0]-1 if sgn<0 else xs[1]+1,ey-2,'G')
        elif eyes==1: # apertado (dano)
            c.put(xs[0],ey+1,'H'); c.put(xs[1],ey+1,'H'); c.put(xs[0],ey,'G'); c.put(xs[1],ey,'G')
            c.put(xs[0]-1 if sgn<0 else xs[1]+1,ey-1,'G')
        elif eyes==2: # X
            c.put(xs[0],ey,'L'); c.put(xs[1],ey+1,'L'); c.put(xs[1],ey,'L'); c.put(xs[0],ey+1,'L')
        elif eyes==3: # arregalado
            c.rect(xs[0],ey-1,2,3,'H'); c.put(xs[0] if sgn>0 else xs[1],ey,'L')
            c.put(xs[0]-1 if sgn<0 else xs[1]+1,ey-2,'G')
    my=int(round(hy0+2.8))
    mxc=int(round(hx0))
    if mouth==0:
        c.rect(mxc-2,my,5,1,'L'); c.put(mxc-1,my,'N'); c.put(mxc+1,my,'N')
    elif mouth==1:
        c.rect(mxc-2,my,5,2,'L'); c.put(mxc-2,my,'N'); c.put(mxc,my,'N'); c.put(mxc+2,my,'N'); c.put(mxc,my+1,'G')
    elif mouth==2:
        c.rect(mxc-3,my-1,7,3,'L'); c.put(mxc-3,my-1,'N'); c.put(mxc-1,my-1,'N'); c.put(mxc+1,my-1,'N'); c.put(mxc+3,my-1,'N'); c.rect(mxc-1,my+1,3,1,'G')
    c.outline('L')
    return c
