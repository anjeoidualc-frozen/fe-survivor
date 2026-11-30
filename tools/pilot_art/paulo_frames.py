import sys,json; sys.path.insert(0,'..')
import hero as Hh
from common import *
A=json.load(open('../origall.json'))
HEROES={
 'paulo':dict(h=(2,10,4,12),t=(10,21,4,12),pos=(4,2,4,11),robe=True,prop=dict(body='W',tip='j',guard='g',below=0,scale=1.0),sleeve=('T','U')),
 'debora':dict(h=(2,11,3,12),t=(11,22,3,12),pos=(3,2,3,12),robe=True,prop=dict(body='w',tip='W',guard=None,below=5,scale=1.8,top='v'),sleeve=('T','U')),
 'ester':dict(h=(1,10,3,13),t=(10,22,3,13),pos=(3,1,3,11),robe=True,prop=dict(body='g',tip='G',guard=None,below=4,scale=1.3,top='p'),sleeve=('T','U')),
 'sansao':dict(h=(1,10,5,14),t=(10,18,4,14),pos=(5,1,4,10),robe=False,prop=dict(body='c',tip='C',guard=None,below=1,scale=0.8),sleeve=('S','s')),
}
HEROES['elias']=dict(h=(1,10,4,15),t=(10,21,3,15),pos=(4,1,3,11),robe=True,prop=dict(body='w',tip='y',guard=None,below=5,scale=1.4,top='o'),sleeve=('T','U'))
HEROES['mendigo']=dict(h=(1,9,3,14),t=(9,18,0,13),pos=(3,1,0,10),robe=False,prop=dict(body='w',tip='W',guard=None,below=5,scale=1.5),sleeve=('T','U'),legc=('t','T'))
HEROES['moises']=dict(h=(1,10,3,12),t=(10,21,2,13),pos=(3,1,2,11),robe=True,prop=dict(body='w',tip='W',guard=None,below=5,scale=1.8),sleeve=('T','U'))
HEROES['gideao']=dict(h=(1,10,5,15),t=(10,18,5,15),pos=(3,1,3,11),robe=False,prop=dict(body='w',tip='y',guard=None,below=5,scale=1.3,top='o'),sleeve=('T','U'))
HEROES['pedro']=dict(h=(1,10,3,11),t=(10,18,3,13),pos=(4,1,3,11),robe=False,prop=dict(body='w',tip='n',guard=None,below=5,scale=1.6,top='N'),sleeve=('T','U'))
HEROES['jonathan']=dict(h=(2,11,7,17),t=(11,18,6,18),pos=(3,2,2,12),robe=False,prop=dict(body='w',tip='j',guard='W',below=0,scale=1.0,bow=True),sleeve=('T','U'),legc=('p','q'))
HEROES['josue']=dict(h=(2,12,8,18),t=(12,19,7,19),pos=(3,2,2,12),robe=False,prop=dict(body='O',tip='o',guard=None,below=0,scale=0.8),sleeve=('t','T'),legc=('l','L'))
HEROES['baltasar']=dict(h=(2,11,4,12),t=(11,23,2,13),pos=(4,1,2,10),robe=True,prop=dict(body='h',tip='y',guard=None,below=5,scale=1.8,top='g'),sleeve=('R','q'))
OVER={'sansao':{'H','J','h'},'debora':{'H','J'},'moises':{'H','J','h'},'elias':{'H','h'},'mendigo':{'Q','q'}}
import props as PRP
def setup(name):
    d=A['hero'][name]; g=unrle(d['idle'][0]); C=HEROES[name]
    r0,r1,c0,c1=C['h']; Hh.CFG['HD']=[r[c0:c1] for r in g[r0:r1]]
    r0,r1,c0,c1=C['t']; Hh.CFG['TORSO']=[r[c0:c1] for r in g[r0:r1]]
    Hh.CFG['hdx'],Hh.CFG['hdy'],Hh.CFG['tx'],Hh.CFG['ty']=C['pos']
    Hh.CFG['ps']=PRP.get(name); Hh.CFG['over']=OVER.get(name,set()); Hh.CFG['robe']=C['robe']; Hh.CFG['prop']=C['prop']; Hh.CFG['sleeve']=C['sleeve']; Hh.CFG['legc']=C.get('legc',('s','S')); Hh.CFG['footdy']=0
    return d['pal']
def P(**k): return k
def wk(lf,rf,by,al,ar,lean=0,sw=(0,-8)): return P(by=by,legL=lf,legR=rf,armL=al,armR=ar,lean=lean,sword=sw)
def poses():
    S=(0,-8)
    IDLE=[P(sword=S),P(sword=S,armR=(1,5,1,6)),P(by=1,sword=S,armL=(-1,4,-1,6),armR=(1,4,1,6)),P(by=1,hy=1,sword=(1,-8)),P(sword=S,hx=1),P(sword=(-1,-8),hy=-1)]
    WALK=[wk((-2,0),(2,0),1,(-1,5,-1,7),(1,5,1,5)),wk((-1,0),(1,1),2,(-1,5,-1,7),(1,5,1,6)),wk((0,0),(0,2),1,(-1,5,-1,6),(1,5,1,6)),
          wk((1,0),(-1,1),0,(-1,5,-1,5),(1,5,1,7),1),wk((2,0),(-2,0),1,(-1,5,-1,5),(1,5,1,7)),wk((1,1),(-1,0),2,(-1,5,-1,6),(1,5,1,6)),
          wk((0,2),(0,0),1,(-1,5,-1,6),(1,5,1,6)),wk((-1,1),(1,0),0,(-1,5,-1,7),(1,5,1,5),1)]
    ATTACK=[ # 2 antecipação (sem gancho de cooldown no motor) + 4 golpe
      P(lean=-1,by=1,legL=(-2,0),legR=(2,0),armR=(2,-1,2,-4),sword=(-3,-6)),
      P(lean=-2,by=1,legL=(-2,0),legR=(3,0),armR=(2,-2,1,-6),sword=(-5,-4)),
      P(lean=2,by=1,hx=1,legL=(-2,0),legR=(3,0),armR=(5,0,8,1),sword=(9,0)),
      P(lean=2,by=1,hx=1,legL=(-2,0),legR=(3,0),armR=(5,2,7,4),sword=(5,5)),
      P(lean=1,by=0,legL=(-1,0),legR=(2,0),armR=(3,4,3,7),sword=(3,6)),
      P(lean=0,by=0,sword=(0,-8))]
    HURT=[P(lean=-2,hy=-1,wince=1,sword=(-2,-6),armL=(-3,3,-4,2),armR=(3,3,4,3)),P(lean=-1,by=1,wince=1,sword=(-2,-5),armL=(-3,4,-4,4),armR=(3,4,4,5)),P(sword=(0,-7))]
    DASH=[P(lean=1,by=1,legL=(-2,0),legR=(2,0),sword=(4,-4),armR=(3,3,4,2)),P(lean=3,by=1,hx=1,legL=(-4,1),legR=(1,2),toe=1,sword=(7,-1),armR=(4,2,6,2)),
          P(lean=3,by=1,hx=1,legL=(-2,2),legR=(-3,0),toe=1,sword=(7,-1),armR=(4,2,6,2)),P(lean=1,by=1,legL=(-1,0),legR=(2,0),sword=(4,-4),armR=(3,3,4,2))]
    VICT=[P(by=1,sword=(0,-8)),P(by=0,sword=(0,-9),armR=(2,-1,2,-5)),P(by=-2,legL=(-1,3),legR=(1,3),sword=(0,-9),armR=(2,-2,2,-8)),P(by=-1,legL=(-1,2),legR=(1,2),sword=(0,-9),armR=(2,-2,2,-8)),P(by=1,sword=(0,-9),armR=(2,-1,2,-5)),P(sword=(0,-9),armR=(2,2,2,-1))]
    DEF=[P(lean=-1,by=1,wince=1,sword=(0,-6)),P(lean=1,by=3,hy=1,wince=1,sword=(3,-3),armR=(2,4,3,6)),P(lean=2,by=5,hy=2,wince=1,sword=(6,0),armR=(2,4,3,8)),P(lean=3,by=6,hy=3,wince=1,sword=(7,2),armR=(2,5,3,9)),P(lean=3,by=7,hy=3,wince=1,sword=(8,3),armR=(2,5,3,10)),P(lean=3,by=7,hy=4,wince=1,sword=(8,3),armR=(2,5,3,10))]
    return dict(idle=IDLE,walk=WALK,attack=ATTACK,hurt=HURT,dash=DASH,victory=VICT,defeat=DEF)
def build(name):
    pal=setup(name); out={'pal':pal}
    for k,l in poses().items(): out[k]=['/'.join(rle(r) for r in Hh.draw(dict(p)).rows()) for p in l]
    return out
if __name__=='__main__':
    for n in ('josue','baltasar'):
        o=build(n); fr=[unrle(x) for k in ('idle','walk','attack','hurt','dash') for x in o[k]]
        sheet(fr,o['pal'],4,2,cols=13).save(n+'_test.png')
