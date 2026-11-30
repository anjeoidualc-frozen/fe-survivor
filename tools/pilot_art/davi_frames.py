import sys; sys.path.insert(0,'..')
from davi import *
# --- helpers de mão para itens (coordenadas absolutas da mão direita) ---
def handR(p):
    a=p.get('armR',(1,5,1,6)); bx=p.get('bx',0); by=p.get('by',0); lean=p.get('lean',0)
    return (OX+12+bx+int(round(lean))-1+a[2], OY+12+by+a[3])
def sling(p,pouch,stone=True,strap='p'):
    hx_,hy_=handR(p); items=list(p.get('items',[]))
    items.append(('line',hx_,hy_,pouch[0],pouch[1],strap))
    items.append(('rect',pouch[0]-1,pouch[1]-1,2,2,'k'))
    if stone: items.append(('px',pouch[0]-1,pouch[1]-1,'j'))
    p['items']=items; return p
STAFF_R=dict(staffHand='R')
IDLE=[
 dict(STAFF_R),
 dict(STAFF_R,by=0,hy=0,armL=(-1,5,-1,6)),
 dict(STAFF_R,by=1,hy=0,armL=(-1,4,-1,6),armR=(1,4,1,6)),     # inspira/relaxa: ombros descem
 dict(STAFF_R,by=1,hy=1,armL=(-1,4,-1,5),armR=(1,4,1,6),lean=0),
 dict(STAFF_R,by=0,hy=0,hx=0,armL=(-1,5,-1,6)),
 dict(STAFF_R,by=0,hy=-1,hx=1,armL=(-1,5,-1,7)),               # olha de lado, atento
]
# ciclo de caminhada: contato, abaixa, passagem, impulso (x2)
def wk(lf,rf,by,al,ar,lean=0):
    return dict(STAFF_R,by=by,legL=lf,legR=rf,armL=al,armR=ar,lean=lean)
WALK=[
 wk((-2,0),(2,0),1,(-1,5,-1,7),(1,5,1,5),0),
 wk((-1,0),(1,1),2,(-1,5,-1,7),(1,5,1,6),0),
 wk((0,0),(0,3),1,(-1,5,-1,6),(1,5,1,6),0),
 wk((1,0),(-1,1),0,(-1,5,-1,5),(1,5,1,7),1),
 wk((2,0),(-2,0),1,(-1,5,-1,5),(1,5,1,7),0),
 wk((1,1),(-1,0),2,(-1,5,-1,6),(1,5,1,6),0),
 wk((0,3),(0,0),1,(-1,5,-1,6),(1,5,1,6),0),
 wk((-1,1),(1,0),0,(-1,5,-1,7),(1,5,1,5),1),
]
LS=dict(staffHand='L')
def A(p,**k): d=dict(p); d.update(k); return d
ATTACK=[]
# 0 antecipação 1: peso para trás, braço da funda desce atrás, strap pende
p=A(LS,lean=-1,by=1,legL=(-1,0),legR=(1,0),armL=(-2,5,-2,6),armR=(3,4,4,8)); ATTACK.append(sling(p,(handR(p)[0]+1,handR(p)[1]+4)))
# 1 antecipação 2: braço sobe, funda gira acima da cabeça
p=A(LS,lean=-1,by=1,legL=(-2,0),legR=(2,0),armL=(-2,5,-2,6),armR=(3,-1,3,-6),hy=0); 
h=handR(p);p=sling(p,(h[0]-3,h[1]-2)); p['items'].append(('px',h[0]-4,h[1]+1,'W')); p['items'].append(('px',h[0]+3,h[1]-1,'W')); ATTACK.append(p)
# 2 soltura: braço estendido à frente, pedra sai
p=A(LS,lean=1,by=1,hx=1,legL=(-2,0),legR=(3,0),armL=(-2,4,-2,6),armR=(5,-1,8,-1),toe=1); 
h=handR(p);p=sling(p,(h[0]+3,h[1]),stone=False); p['items'].append(('px',h[0]+6,h[1],'j')); p['items'].append(('px',h[0]+5,h[1],'W')); ATTACK.append(p)
# 3 follow-through: corpo vai à frente, braço cruza, funda sobra para trás
p=A(LS,lean=2,by=1,hx=1,legL=(-2,0),legR=(3,0),armL=(-2,4,-3,6),armR=(5,2,7,3),toe=1,mouthO=1); 
h=handR(p);p=sling(p,(h[0]-2,h[1]+3),stone=False); ATTACK.append(p)
# 4 recuperação: braço desce, peso volta
p=A(LS,lean=1,by=0,legL=(-1,0),legR=(2,0),armL=(-1,5,-1,6),armR=(3,4,3,7)); 
h=handR(p);p=sling(p,(h[0],h[1]+4),stone=False); ATTACK.append(p)
# 5 assenta: funda recolhida
p=A(LS,lean=0,by=0,armL=(-1,5,-1,6),armR=(1,5,1,6)); 
h=handR(p);p=sling(p,(h[0],h[1]+2),stone=False); ATTACK.append(p)
HURT=[
 A(STAFF_R,lean=-2,by=0,hy=-1,wince=1,legL=(-1,0),legR=(1,0),armL=(-3,3,-4,2),armR=(3,3,4,2)),
 A(STAFF_R,lean=-1,by=1,hy=0,wince=1,legL=(-2,0),legR=(1,1),armL=(-3,4,-4,4),armR=(3,4,4,4)),
 A(STAFF_R,lean=0,by=0,hy=0,wince=0,legL=(-1,0),legR=(1,0),armL=(-2,5,-2,6),armR=(2,5,2,6)),
]
DASH=[
 A(STAFF_R,lean=1,by=1,legL=(-2,0),legR=(2,0),armL=(-2,3,-3,5),armR=(2,3,2,5)),
 A(STAFF_R,lean=3,by=1,hx=1,legL=(-4,1),legR=(1,2),toe=1,armL=(-3,3,-4,5),armR=(3,3,3,7),staffTilt=-3),
 A(STAFF_R,lean=3,by=1,hx=1,legL=(-2,2),legR=(-3,0),toe=1,armL=(-3,4,-4,4),armR=(3,3,3,7),staffTilt=-3),
 A(STAFF_R,lean=1,by=1,legL=(-1,0),legR=(2,0),armL=(-2,4,-2,6),armR=(2,4,2,6),staffTilt=-1),
]
VICTORY=[
 A(STAFF_R,by=1,legL=(-1,0),legR=(1,0),armL=(-1,4,-2,3),armR=(1,5,1,6)),
 A(STAFF_R,by=0,legL=(-1,1),legR=(1,1),armL=(-2,2,-3,0),armR=(2,-1,2,-5)),
 A(STAFF_R,by=-2,legL=(-1,3),legR=(1,3),armL=(-2,1,-3,-3),armR=(2,-2,2,-8)),
 A(STAFF_R,by=-1,legL=(-1,2),legR=(1,2),armL=(-2,1,-3,-3),armR=(2,-2,2,-8)),
 A(STAFF_R,by=1,legL=(-1,0),legR=(1,0),armL=(-2,2,-3,0),armR=(2,-1,2,-5)),
 A(STAFF_R,by=0,legL=(0,0),legR=(0,0),armL=(-1,4,-1,5),armR=(2,2,2,-1)),
]
DEFEAT=[
 A(STAFF_R,lean=-1,by=1,wince=1,legL=(-1,0),legR=(1,0),armL=(-2,3,-3,3),armR=(2,3,3,3)),
 A(STAFF_R,lean=1,by=3,hy=1,wince=1,legL=(-2,1),legR=(2,2),armL=(-2,4,-3,6),armR=(2,4,3,7),staffTilt=2),
 A(STAFF_R,lean=2,by=5,hy=2,wince=1,legL=(-3,1),legR=(2,2),armL=(-2,4,-3,7),armR=(2,4,3,8),staffTilt=3),
 A(STAFF_R,lean=3,by=6,hy=3,wince=1,legL=(-3,0),legR=(2,2),armL=(-2,5,-3,8),armR=(2,5,3,9),staffTilt=4),
 A(STAFF_R,lean=3,by=7,hy=3,wince=1,legL=(-3,0),legR=(3,0),armL=(-2,5,-3,9),armR=(2,5,3,10),staffTilt=5),
 A(STAFF_R,lean=3,by=7,hy=4,wince=1,legL=(-3,0),legR=(3,0),armL=(-2,5,-3,9),armR=(2,5,3,10),staffTilt=5),
]
def render(lst): return [draw(dict(p)).rows() for p in lst]
if __name__=='__main__':
    from common import *
    O=json.load(open('../orig.json'));pal=O['davi']['pal']
    fr=render(IDLE+WALK+ATTACK)
    sheet(fr,pal,5,2,cols=10).save('davi_test.png')
    sheet(render(HURT+DASH+VICTORY+DEFEAT),pal,5,2,cols=10).save('davi_test2.png')
