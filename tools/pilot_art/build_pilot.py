import sys,json
sys.path.insert(0,'..')
from common import *
import davi_frames as D, imp_frames as I, legiao_frames as L, imp as IMP
O=json.load(open('../orig.json'))
def enc(rows): return '/'.join(rle(r) for r in rows)
def E(lst): return [enc(r) for r in lst]
impR=lambda lst:[IMP.draw(p).rows() for p in lst]
out={
 'davi':dict(pal=O['davi']['pal'],idle=E(D.render(D.IDLE)),walk=E(D.render(D.WALK)),
   attack=E(D.render(D.ATTACK)),hurt=E(D.render(D.HURT)),dash=E(D.render(D.DASH)),
   victory=E(D.render(D.VICTORY)),defeat=E(D.render(D.DEFEAT))),
 'imp':dict(pal=O['imp']['pal'],idle=E(impR(I.IDLE)),run=E(impR(I.RUN)),impact=E(impR(I.IMPACT)),hurt=E(impR(I.HURT)),death=E(impR(I.DEATH))),
 'legiao':dict(pal=O['legiao']['pal'],idle=E(L.R(L.IDLE)),windup=E(L.R(L.WINDUP)),
   ring=E(L.R(L.RING_REL+L.RING_REC)),summon=E(L.R(L.SUM_REL+L.SUM_REC)),hurt=E(L.R(L.HURT)),death=E(L.R(L.DEATH))),
}
js0='/* Fé Survivor — arte do piloto de reanimação (Davi, Diabrete, Legião). Gerado por tools/pilot_art/build_pilot.py */\nwindow.ART_PILOT='+json.dumps(out,separators=(',',':'))+';\n'

import paulo_frames as PF
for _h in ('paulo','debora','ester','sansao','elias','mendigo','moises','gideao','pedro','jonathan','josue','baltasar'): out[_h]=PF.build(_h)
import bat as BAT
out['bat']=BAT.build(1.0,26,18,O['imp']['pal'] if False else json.load(open('../origall.json'))['enemy']['bat']['pal'])
out['fangbat']=BAT.build(1.3,32,22,json.load(open('../origall.json'))['enemy']['fangbat']['pal'])
import spirits as SP
for _n in ('shade','wraith','umbra'): out[_n]=SP.build(_n,json.load(open('../origall.json'))['enemy'][_n]['pal'])
import bipeds as BP
for _n in ('bomber','brute','elite','hexer'): out[_n]=BP.build(_n,json.load(open('../origall.json'))['enemy'][_n]['pal'])
import quads as QD
for _n in ('stalker','scorp'): out[_n]=QD.build(_n,json.load(open('../origall.json'))['enemy'][_n]['pal'])
import misc as MS
for _n in ('gelido','angel_light','abyss_spectre'): out[_n]=MS.build(_n,json.load(open('../origall.json'))['enemy'][_n]['pal'])
# folhas de comparação
def sh(k,lst,s,cols,name):
    from common import sheet
    sheet([unrle(x) for x in lst],out[k]['pal'],s,2,cols=cols).save(name)
sh('davi',out['davi']['idle']+out['davi']['walk']+out['davi']['attack']+out['davi']['hurt']+out['davi']['dash']+out['davi']['victory']+out['davi']['defeat'],4,12,'sheet_davi.png')
sh('imp',out['imp']['idle']+out['imp']['run']+out['imp']['impact']+out['imp']['hurt']+out['imp']['death'],4,12,'sheet_imp.png')
sh('legiao',out['legiao']['idle']+out['legiao']['windup']+out['legiao']['ring']+out['legiao']['summon']+out['legiao']['hurt']+out['legiao']['death'],2,10,'sheet_legiao.png')

js='/* Fé Survivor — arte do piloto e expansão (gerado por tools/pilot_art/build_pilot.py) */\nwindow.ART_PILOT='+json.dumps(out,separators=(',',':'))+';\n'
open('art_pilot.js','w').write(js); print(len(js),'bytes')
