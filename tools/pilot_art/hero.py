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
CFG={'HD':HD,'TORSO':TORSO,'robe':False,'hdx':4,'hdy':2,'tx':4,'ty':11,'sleeve':('T','U'),'legc':('s','S'),'ps':None,'over':set(),'prop':dict(body='W',tip='j',guard='g',below=0,scale=1.0)}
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
        c.line(hxs+tilt,hys-14,hxs,hys+5,'w'); c.line(hxs+1+tilt,hys-14,hxs+1,hys+5,'W')
    # ---- pernas ----
    for side,(fx,lift) in (('L',p.get('legL',(0,0))),('R',p.get('legR',(0,0)))):
        hipx=(OX+5 if side=='L' else OX+10)+bx; hipy=OY+19+by
        ftx=(OX+4 if side=='L' else OX+10)+fx+bx; fty=OY+22-lift+(CFG.get('footdy',0))
        if fty<hipy+1: fty=hipy+1
        if not CFG['robe']: thick(c,hipx,hipy,ftx+ (1 if side=='L' else 0),fty-1,CFG['legc'][0],CFG['legc'][1],horiz=False)
        c.put(ftx,fty,'f'); c.put(ftx+1,fty,'f'); c.put(ftx+2,fty,'F')
        if p.get('toe'): c.put(ftx+3,fty,'F')
    # ---- tronco (com inclinação por linha) ----
    TR=CFG['TORSO']
    for j,r in enumerate(TR):
        sh=int(round(lean*(len(TR)-1-j)/(len(TR)-1)))
        put_rows(c,[r],OX+CFG['tx']+bx+sh,OY+CFG['ty']+by+j)
    # ---- braços ----
    sxl=OX+3+bx+int(round(lean)); sxr=OX+12+bx+int(round(lean)); sy=OY+12+by
    for side,key in (('L','armL'),('R','armR')):
        a=p.get(key)
        if a is None: a=(-1,5,-1,6) if side=='L' else (1,5,1,6)
        ex,ey,hx_,hy_=a
        sxp=sxl if side=='L' else sxr-1
        e=(sxp+ex,sy+ey); h=(sxp+hx_,sy+hy_)
        thick(c,sxp,sy,e[0],e[1],CFG['sleeve'][0],CFG['sleeve'][1],horiz=abs(e[0]-sxp)>abs(e[1]-sy)); 
        c.line(e[0],e[1],h[0],h[1],'s'); c.put(h[0],h[1],'s'); c.put(h[0]+(1 if side=='R' else 0),h[1]+(0),'S')
        p['_hand'+side]=h
    # ---- sobreposição (cabelo/acessórios que ficam por cima dos braços) ----
    if CFG.get('over'):
        TR_=CFG['TORSO']
        for j,r in enumerate(TR_):
            sh=int(round(lean*(len(TR_)-1-j)/(len(TR_)-1)))
            for i,ch in enumerate(r):
                if ch in CFG['over']: c.put(OX+CFG['tx']+bx+sh+i,OY+CFG['ty']+by+j,ch)
    PS=CFG.get('ps'); sw=p.get('sword')
    if PS and sw:
        dx,dy=sw; hand=p['_handR']
        def pts(src,anc): return [(x-anc[0],y-anc[1],ch) for (x,y),ch in src.items()]
        if abs(dx)<=abs(dy)/2:
            P=pts(PS['up'],PS['aup'])
            if dy>0: P=[(x,-y,ch) for x,y,ch in P]
        else:
            if PS['act']: P=pts(PS['act'],PS['aact'])
            else: P=[(-y,x,ch) for x,y,ch in pts(PS['up'],PS['aup'])]
            if dy>abs(dx)/2: P=[(x,-y,ch) for x,y,ch in P]
            if dx<0: P=[(-x,y,ch) for x,y,ch in P]
        for x,y,ch in P: c.put(hand[0]+x,hand[1]+y,ch)
        sw=None
    if sw:
        PR=CFG['prop']; k=PR['scale']
        dx,dy=int(round(sw[0]*k)),int(round(sw[1]*k))
        hx_,hy_=p['_handR']; ex,ey=hx_+dx,hy_+dy
        n=max(abs(dx),abs(dy),1)
        if PR.get('bow'):
            for t in range(-7,8):
                c.put(hx_+1+round(2*(1-(t/7)**2)),hy_+t,PR['body'])
            c.line(hx_+1,hy_-7,hx_+1,hy_+7,PR['guard'] or 'W')
            if abs(dx)>=abs(dy):
                c.line(hx_,hy_,hx_+dx,hy_+dy,'W'); c.put(hx_+dx,hy_+dy,PR['tip'])
            dx=dy=0
            return_after=True
        if PR['below'] and not PR.get('bow'):
            ux,uy=-dx/n,-dy/n
            c.line(hx_,hy_,hx_+ux*PR['below'],hy_+uy*PR['below'],PR['body'])
        if not PR.get('bow'): c.line(hx_,hy_,ex,ey,PR['body']); c.put(ex,ey,PR['tip']); c.put(ex-(1 if dx>0 else 0),ey-(1 if dy<0 and abs(dy)>=abs(dx) else 0),PR['tip'])
        if PR.get('top') and not PR.get('bow'): c.put(ex,ey-1,PR['top']); c.put(ex+1,ey-1,PR['top']); c.put(ex-1,ey-1,PR['top'])
        if PR['guard'] and not PR.get('bow'):
            gx,gy=(0,1) if abs(dy)>abs(dx) else (1,0)
            c.put(hx_-gx,hy_-gy,PR['guard']); c.put(hx_+gx,hy_+gy,PR['guard'])
    # ---- cabeça ----
    put_rows(c,CFG['HD'],OX+CFG['hdx']+bx+int(round(lean))+hx,OY+CFG['hdy']+by+hy)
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
