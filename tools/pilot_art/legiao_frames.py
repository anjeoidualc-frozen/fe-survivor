import math
from legiao import *
def F(**k): return k
def faces_wave(t,mouths=(0,1,2,1),eye='H',base=None):
    """onda de murmúrio: cada face está em um ponto diferente do ciclo (ordem em volta do anel)"""
    order=[0,1,5,2,4,7,6,3]
    out=[dict() for _ in range(8)]
    for n,i in enumerate(order):
        out[i]=dict(mouth=mouths[(n+t)%len(mouths)],eye=eye)
    return out
# ---------- IDLE (10): respiração com atraso entre partes ----------
GY=[1.0,1.01,1.025,1.035,1.03,1.015,1.0,0.99,0.985,0.99]
IDLE=[]
for i in range(10):
    f=faces_wave(i,(0,1,2,1))
    for n,j in enumerate([0,1,2,5,3,4,6,7]):   # deslocamento vertical defasado (cabeças sobem/descem com atraso)
        ph=((i-n*0.6)%10)/10
        f[j]['oy']=round(1.2*math.sin(ph*2*math.pi)); 
        f[j]['look']=1 if (i+n)%10 in (3,4) else (-1 if (i+n)%10 in (8,9) else 0)
    sway=[0,1,1,0,-1,-1,0,1,0,-1][i]
    fl=[(-22,2,8+(i%3),sway),(-23,-9,6+((i+1)%3),-sway),(22,0,8+((i+2)%3),-sway),(23,-11,6+(i%3),sway)]
    IDLE.append(dict(gy=GY[i],gx=2-GY[i] if GY[i]>1 else 1.0,faces=f,flames=fl,oy=[0,0,-1,-1,-1,0,0,0,0,0][i],nubdy=[0,0,0,-1,-1,0,0,1,1,0][i]))
# ---------- ANTECIPAÇÃO genérica (windup existente, 2 quadros): rosto voltam-se ao centro / corpo contrai ----------
WINDUP=[dict(k=0.88,gx=0.96,gy=0.97,faces=faces_wave(0,(1,0,1,2),'H'),flames=[(-21,2,6,0),(-22,-9,5,0),(21,0,6,0),(22,-11,5,0)]),
        dict(k=0.8,gx=0.93,gy=0.94,faces=[dict(mouth=0,eye='N',glow=1)]*8,flames=[(-20,3,5,0),(-21,-8,4,0),(20,1,5,0),(21,-10,4,0)],lit=0)]
# ---------- RING: liberação radial ----------
def allf(**k): return [dict(k) for _ in range(8)]
RING_REL=[
 dict(k=1.18,gx=1.04,gy=1.04,faces=allf(mouth=3,eye='N',glow=1),flames=[(-24,0,12,-1),(-25,-11,10,-2),(24,-2,12,1),(25,-13,10,2)],flean=0),
 dict(k=1.34,gx=1.08,gy=1.07,faces=allf(mouth=3,eye='N',glow=1),flames=[(-26,-2,14,-2),(-27,-13,12,-3),(26,-4,14,2),(27,-15,12,3)],fr=1.05),
 dict(k=1.28,gx=1.07,gy=1.05,faces=allf(mouth=2,eye='N'),flames=[(-26,-1,12,-2),(-26,-11,10,-2),(26,-3,12,2),(26,-13,10,2)]),
 dict(k=1.16,gx=1.04,gy=1.03,faces=allf(mouth=2,eye='H'),flames=[(-24,0,10,-1),(-24,-9,8,-1),(24,-2,10,1),(24,-11,8,1)]),
]
RING_REC=[
 dict(k=1.04,gx=1.0,gy=0.98,faces=allf(mouth=1,eye='H'),flames=[(-22,2,8,0),(-23,-9,6,0),(22,0,8,0),(23,-11,6,0)]),
 dict(k=0.96,gx=0.99,gy=0.98,faces=allf(mouth=1,eye='H'),flames=[(-21,3,7,1),(-22,-8,6,1),(21,1,7,-1),(22,-10,6,-1)]),
 dict(k=1.0,gx=1.0,gy=1.0,faces=faces_wave(0,(0,1,2,1)),flames=[(-22,2,8,0),(-23,-9,6,0),(22,0,8,0),(23,-11,6,0)]),
]
# ---------- SUMMON: chamada para baixo/fora, bocas abrindo em sequência ----------
def seq(n,eye='N'):
    order=[1,0,2,3,5,4,6,7]
    f=[dict(mouth=1,eye='H') for _ in range(8)]
    for idx,i in enumerate(order):
        f[i]=dict(mouth=3 if idx<n else 1,eye=eye if idx<n else 'H',glow=1 if idx<n else 0,oy=2 if idx<n else 0)
    return f
DOWN=[(-21,6,12,-1),(-22,-4,10,-1),(21,5,12,1),(22,-6,10,1)]
SUM_REL=[
 dict(k=1.0,gx=0.98,gy=1.06,oy=1,faces=seq(3),flames=DOWN,flean=0,nubs=[-12,0,12],nubdy=2),
 dict(k=1.0,gx=0.96,gy=1.12,oy=2,faces=seq(6),flames=[(-20,9,14,-2),(-21,-1,12,-2),(20,8,14,2),(21,-3,12,2)],nubs=[-13,0,13],nubdy=3),
 dict(k=1.02,gx=0.95,gy=1.15,oy=3,faces=seq(8),flames=[(-19,11,16,-3),(-20,2,14,-3),(19,10,16,3),(20,0,14,3)],nubs=[-14,0,14],nubdy=4),
 dict(k=1.0,gx=0.97,gy=1.08,oy=2,faces=seq(8),flames=[(-20,9,12,-2),(-21,0,10,-2),(20,8,12,2),(21,-2,10,2)],nubs=[-13,0,13],nubdy=3),
]
SUM_REC=[
 dict(k=1.0,gx=0.99,gy=1.03,oy=1,faces=seq(4,'H'),flames=DOWN),
 dict(k=1.0,gx=1.0,gy=1.0,faces=faces_wave(0,(1,2,1,0)),flames=[(-22,3,9,0),(-23,-8,7,0),(22,1,9,0),(23,-10,7,0)]),
 dict(k=1.0,gx=1.0,gy=1.0,faces=faces_wave(2,(0,1,2,1)),flames=[(-22,2,8,0),(-23,-9,6,0),(22,0,8,0),(23,-11,6,0)]),
]
# ---------- HURT (3): vozes se calam, corpo comprime ----------
HURT=[
 dict(k=0.92,gx=0.94,gy=1.05,ox=-1,faces=[dict(shut=1)]*8,flames=[(-21,4,5,0),(-22,-7,4,0),(21,2,5,0),(22,-9,4,0)]),
 dict(k=0.96,gx=1.05,gy=0.93,ox=1,faces=[dict(mouth=3,eye='H') for _ in range(8)],flames=[(-23,1,9,-2),(-24,-9,7,-2),(23,-1,9,2),(24,-11,7,2)]),
 dict(k=1.0,gx=1.0,gy=1.0,faces=[dict(mouth=0,eye='H') for _ in range(8)],flames=[(-22,2,7,0),(-23,-9,6,0),(22,0,7,0),(23,-11,6,0)]),
]
# ---------- DEATH (11): faces se calam uma a uma, corpo racha e desfaz ----------
DEATH=[]
dark_order=[5,0,3,4,1,2,6,7]
for i in range(11):
    n=int(i*8/9)
    fs=[]
    for j in range(8):
        r=dark_order.index(j)
        if r<n: fs.append(dict(shut=1,oy=min(3,(n-r))))
        else: fs.append(dict(mouth=3 if i<3 else 2,eye='H',oy=(i%2)))
    sc=1.0 if i<2 else max(0.55,1.0-0.055*(i-1))
    DEATH.append(dict(k=1.0+0.03*i,gx=sc*(1.04 if i<4 else 1),gy=sc*(0.98 if i<4 else 0.94),oy=min(8,i),faces=fs,
        flames=[(-22,2-i,8+i,(-1)**i),(-23,-9-i,6+i,(-1)**(i+1)),(22,0-i,8+i,(1)**i),(23,-11-i,6+i,1)],
        nubs=[-9-i//2,0,9+i//2],lit=0 if i>5 else 1,fr=max(0.5,1-0.04*i)))
def R(lst): return [render(dict(p)).rows() for p in lst]
if __name__=='__main__':
    import sys; sys.path.insert(0,'..')
    from common import *
    O=json.load(open('../orig.json'));pal=O['legiao']['pal']
    sheet(R(IDLE),pal,3,2,cols=10).save('leg_idle.png')
    sheet(R(RING_REL+RING_REC+SUM_REL+SUM_REC),pal,3,2,cols=7).save('leg_acts.png')
    sheet(R(HURT+DEATH),pal,3,2,cols=7).save('leg_hd.png')
