import json
from imp import *
# Quadros desenhados (poses-chave autorais). Cada dicionário é UMA pose.
T0=[(8,17),(6,17),(5,15),(4,13)]
T1=[(8,17),(6,18),(4,17),(3,15)]
T2=[(8,17),(6,16),(5,14),(5,12)]
T3=[(8,17),(6,17),(4,16),(3,14),]
IDLE=[
 dict(tail=T0,armL=(-2,2),armR=(3,1),mouth=0,face=1),
 dict(by=0,hy=-0.0,tail=T1,armL=(-2,2),armR=(3,1),mouth=0,face=1,sq=0),
 dict(by=1,hy=0,hx=0,tail=T1,armL=(-2,1),armR=(3,0),mouth=0,face=1,sq=1),
 dict(by=1,hy=0,hx=1,tail=T2,armL=(-1,1),armR=(3,0),mouth=1,face=1,ear=(0,1),sq=1),
 dict(by=0,hy=0,hx=1,tail=T3,armL=(-2,2),armR=(3,1),mouth=1,face=1,ear=(1,0)),
 dict(by=0,hx=0,tail=T2,armL=(-2,2),armR=(3,2),mouth=0,face=0),
]
RUN=[
 dict(by=1,hx=1,face=1,legL=(-2,0),legR=(2,0),armL=(-2,3),armR=(3,-1),tail=[(8,17),(5,17),(3,16),(1,15)],mouth=1,ear=(1,0)),
 dict(by=1,hx=1,face=1,legL=(-1,0),legR=(1,2),armL=(-2,2),armR=(3,-1),tail=[(8,17),(5,17),(3,15),(1,14)],mouth=1,ear=(1,0)),
 dict(by=0,hx=1,face=1,legL=(0,0),legR=(0,3),armL=(-1,2),armR=(3,0),tail=[(8,17),(5,16),(3,15),(1,14)],mouth=1,ear=(1,1)),
 dict(by=0,hx=1,face=1,legL=(1,0),legR=(-1,1),armL=(0,2),armR=(3,1),tail=[(8,17),(5,16),(3,16),(1,16)],mouth=1,ear=(0,1)),
 dict(by=1,hx=1,face=1,legL=(2,0),legR=(-2,0),armL=(3,-1),armR=(-2,3),tail=[(8,17),(5,17),(3,16),(1,15)],mouth=1,ear=(1,0)),
 dict(by=1,hx=1,face=1,legL=(1,2),legR=(-1,0),armL=(3,-1),armR=(-2,2),tail=[(8,17),(5,17),(3,15),(1,14)],mouth=1,ear=(1,0)),
 dict(by=0,hx=1,face=1,legL=(0,3),legR=(0,0),armL=(3,0),armR=(-1,2),tail=[(8,17),(5,16),(3,15),(1,14)],mouth=1,ear=(1,1)),
 dict(by=0,hx=1,face=1,legL=(-1,1),legR=(1,0),armL=(3,1),armR=(0,2),tail=[(8,17),(5,16),(3,16),(1,16)],mouth=1,ear=(0,1)),
]
IMPACT=[
 dict(by=1,sq=1,hx=-1,hy=1,face=1,legL=(-1,0),legR=(1,0),armL=(-3,-1),armR=(-3,-2),tail=[(8,17),(6,17),(4,16),(3,14)],mouth=1,ear=(1,1)),
 dict(by=0,hx=2,hy=0,face=1,legL=(-2,0),legR=(2,0),armL=(-2,2),armR=(5,-2),tail=[(8,17),(5,17),(3,17),(1,16)],mouth=2,eyes=3,ear=(1,1)),
 dict(by=1,hx=2,hy=1,face=1,legL=(-2,0),legR=(2,0),armL=(-2,2),armR=(5,3),tail=[(8,17),(5,17),(2,17),(0,16)],mouth=2,eyes=3,ear=(0,0)),
 dict(by=1,hx=1,hy=0,face=1,legL=(-1,0),legR=(1,0),armL=(-2,2),armR=(3,2),tail=[(8,17),(6,17),(4,16),(3,14)],mouth=1,ear=(0,1)),
]
HURT=[
 dict(by=1,hx=-2,hy=0,face=-1,eyes=1,mouth=2,armL=(-4,-1),armR=(4,-1),legL=(-1,0),legR=(1,0),tail=[(8,17),(6,16),(5,14),(4,12)],ear=(1,1)),
 dict(by=1,hx=-1,hy=1,face=-1,eyes=1,mouth=1,armL=(-4,0),armR=(3,0),legL=(-2,0),legR=(1,0),tail=[(8,17),(5,16),(4,13),(3,11)],ear=(0,1),sq=1),
 dict(by=0,hx=0,hy=0,face=0,eyes=1,mouth=1,armL=(-3,1),armR=(3,1),legL=(0,0),legR=(0,0),tail=T2,ear=(0,0)),
]
DEATH=[
 dict(by=0,hx=-2,hy=0,face=-1,eyes=1,mouth=2,armL=(-4,-2),armR=(4,-2),legL=(-1,0),legR=(1,0),tail=T2,ear=(1,1)),
 dict(by=1,hx=-2,hy=1,face=-1,eyes=1,mouth=2,armL=(-4,-1),armR=(4,-2),legL=(-2,0),legR=(1,1),tail=T1,ear=(1,1),sq=1),
 dict(by=2,hx=-1,hy=1,eyes=2,mouth=1,armL=(-4,1),armR=(4,0),legL=(-2,0),legR=(2,1),tail=T1,ear=(0,0),sq=1),
 dict(by=2,hx=0,hy=2,eyes=2,mouth=1,armL=(-4,2),armR=(4,2),legL=(-3,0),legR=(3,0),tail=T1,ear=(0,0),sq=2),
 dict(by=3,hx=0,hy=2,eyes=2,mouth=0,armL=(-4,2),armR=(4,2),legL=(-3,0),legR=(3,0),tail=[(8,17),(6,18),(4,18),(3,18)],ear=(-1,-1),sq=2,claws=0),
 dict(by=3,hx=0,hy=3,eyes=2,mouth=0,armL=(-3,2),armR=(3,2),legL=(-3,0),legR=(3,0),tail=[(8,17),(6,18),(4,18)],ear=(-1,-1),sq=2,claws=0,spade=0),
 dict(by=3,hx=0,hy=3,eyes=2,mouth=0,armL=(-2,2),armR=(2,2),legL=(-2,0),legR=(2,0),tail=[(8,17),(6,18)],ear=(-1,-1),sq=2,claws=0,spade=0),
]
if __name__=='__main__':
    import sys; sys.path.insert(0,'..')
    from common import *
    O=json.load(open('../orig.json'));pal=O['imp']['pal']
    fr=[draw(p).rows() for p in IDLE+RUN+IMPACT+HURT+DEATH]
    sheet(fr,pal,6,2,cols=9).save('imp_test.png')
