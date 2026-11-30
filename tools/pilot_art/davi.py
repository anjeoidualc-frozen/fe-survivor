from px import C
W=H=30
OX=7; OY=3    # molde 16x24 colocado na tela 28x28; pés assentam na linha 25 (borda 26)
HEAD=["................",".....hhJhh......","....hhhhhhhW....","...hhJhhhHhWw...","...hhLLLsswhw...","....hLssssshW...","....ssYesYeSw...","....sssssssSw...",".....sssmmS.W...","......SSSS..w..."]
# cabeça: linhas 2..10 do molde original (sem o cajado: colunas 11+ removidas depois)
def head_rows(): 
    rows=["..........","..........","...hhJhh..","..hhhhhhhh","..hhJhhhHh","..hhLLLssh","...hLssssh","...ssYesYe","...sssssss","....sssmmS","....SSSS.."]
    return rows
HD=[".hhJhh.",
    "hhhhhhhh",
    "hhJhhhHh",
    "hhLLLssh",
    ".hLssssh",
    ".ssYesYe",
    ".sssssss",
    "..sssmmS",
    "...SSSS."]
HDW=8
TORSO=["..UUtttT",".UtttttT",".UtttttT",".UtttttT",".BbbgbbB",".UtttppT",".UtttpqT","UTtTtTTT"]
def put_rows(c,rows,x,y,skip=' '):
    for j,r in enumerate(rows):
        for i,ch in enumerate(r):
            if ch not in '. ': c.put(x+i,y+j,ch)
def thick(c,x0,y0,x1,y1,a,b,horiz=None):
    if horiz is None: horiz=abs(x1-x0)>abs(y1-y0)
    c.line(x0,y0,x1,y1,a)
    if horiz: c.line(x0,y0+1,x1,y1+1,b)
    else: c.line(x0+1,y0,x1+1,y1,b)
def draw(p):
    c=C(W,H)
    bx=p.get('bx',0); by=p.get('by',0); lean=p.get('lean',0)
    hx=p.get('hx',0); hy=p.get('hy',0)
    # ---- cajado: relativo à mão (R ou L), desenhado por trás do corpo ----
    sr=p.get('staffHand')
    if sr:
        a=p.get('armR' if sr=='R' else 'armL') or ((1,5,1,6) if sr=='R' else (-1,5,-1,6))
        shx=(OX+12+bx+int(round(lean))-1) if sr=='R' else (OX+3+bx+int(round(lean)))
        hxs=shx+a[2]; hys=OY+12+by+a[3]
        tilt=p.get('staffTilt',0)
        import props as _PR
        _P=_PR.get('davi'); _ax,_ay=_P['aup']
        for (_x,_y),_ch in _P['up'].items():
            _dy=_y-_ay; c.put(hxs+(_x-_ax)+int(round(tilt*(-_dy)/14)) ,hys+_dy,_ch)
    # ---- pernas ----
    for side,(fx,lift) in (('L',p.get('legL',(0,0))),('R',p.get('legR',(0,0)))):
        hipx=(OX+5 if side=='L' else OX+10)+bx; hipy=OY+19+by
        ftx=(OX+4 if side=='L' else OX+10)+fx+bx; fty=OY+22-lift
        if fty<hipy+1: fty=hipy+1
        thick(c,hipx,hipy,ftx+ (1 if side=='L' else 0),fty-1,'s','S',horiz=False)
        c.put(ftx,fty,'f'); c.put(ftx+1,fty,'f'); c.put(ftx+2,fty,'F')
        if p.get('toe'): c.put(ftx+3,fty,'F')
    # ---- tronco (com inclinação por linha) ----
    for j,r in enumerate(TORSO):
        sh=int(round(lean*(len(TORSO)-1-j)/(len(TORSO)-1)))
        put_rows(c,[r],OX+4+bx+sh,OY+11+by+j)
    # ---- braços ----
    sxl=OX+3+bx+int(round(lean)); sxr=OX+12+bx+int(round(lean)); sy=OY+12+by
    for side,key in (('L','armL'),('R','armR')):
        a=p.get(key)
        if a is None: a=(-1,5,-1,6) if side=='L' else (1,5,1,6)
        ex,ey,hx_,hy_=a
        sxp=sxl if side=='L' else sxr-1
        e=(sxp+ex,sy+ey); h=(sxp+hx_,sy+hy_)
        thick(c,sxp,sy,e[0],e[1],'T','U',horiz=abs(e[0]-sxp)>abs(e[1]-sy)); 
        c.line(e[0],e[1],h[0],h[1],'s'); c.put(h[0],h[1],'s'); c.put(h[0]+(1 if side=='R' else 0),h[1]+(0),'S')
        p['_hand'+side]=h
    # ---- cabeça ----
    put_rows(c,HD,OX+4+bx+int(round(lean))+hx,OY+2+by+hy)
    # sobrancelha/dano
    if p.get('wince'):
        cx=OX+4+bx+int(round(lean))+hx; cy=OY+2+by+hy
        c.put(cx+3,cy+5,'e'); c.put(cx+4,cy+5,'e'); c.put(cx+6,cy+5,'e'); c.put(cx+7,cy+5,'e')
        c.put(cx+4,cy+7,'m'); c.put(cx+5,cy+7,'m')
    if p.get('mouthO'):
        cx=OX+4+bx+int(round(lean))+hx; cy=OY+2+by+hy
        c.put(cx+4,cy+7,'e'); c.put(cx+5,cy+7,'m')
    # ---- fundo / pedra ----
    for it in p.get('items',[]):
        k=it[0]
        if k=='line': c.line(it[1],it[2],it[3],it[4],it[5])
        elif k=='px': c.put(it[1],it[2],it[3])
        elif k=='rect': c.rect(it[1],it[2],it[3],it[4],it[5])
    return c
