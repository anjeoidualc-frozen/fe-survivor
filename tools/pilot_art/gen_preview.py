import json
O=json.load(open('../orig.json'))
src=open('art_pilot.js').read(); N=json.loads(src[src.index('=')+1:].rstrip().rstrip(';'))
# (estado novo, chave no objeto novo, chave antiga ou None)
SPEC={'davi':[('Parado','idle','idle'),('Andar','walk','walk'),('Ação · funda (antecipação + soltura)','attack','act'),('Dano','hurt','hurt'),('Investida','dash','dash'),('Vitória (arte nova)','victory',None),('Derrota (arte nova)','defeat',None)],
 'imp':[('Parado','idle','loop'),('Correr','run','loop'),('Impacto no contato','impact','windup'),('Dano','hurt',None),('Morte','death',None)],
 'legiao':[('Parado','idle','loop'),('Preparo genérico (já existia)','windup','windup'),('Ring · liberação + recuperação','ring','attack'),('Summon · liberação + recuperação','summon','attack'),('Dano','hurt',None),('Morte','death',None)]}
SPEC['paulo']=[('Parado','idle','idle'),('Andar','walk','walk'),('Ação · espada (golpe)','attack','act'),('Dano','hurt','hurt'),('Investida','dash','dash'),('Vitória (arte nova)','victory',None),('Derrota (arte nova)','defeat',None)]
for _h,_w in (('debora','cajado'),('ester','cetro'),('sansao','clava'),('elias','tocha'),('mendigo','cajado'),('moises','cajado'),('gideao','tocha'),('pedro','cajado'),('jonathan','arco'),('josue','trombeta'),('baltasar','cajado')):
    SPEC[_h]=[('Parado','idle','idle'),('Andar','walk','walk'),('Ação · '+_w,'attack','act'),('Dano','hurt','hurt'),('Investida','dash','dash'),('Vitória (arte nova)','victory',None),('Derrota (arte nova)','defeat',None)]
for _e,_ok in (('bat','windup'),('fangbat','attack')):
    SPEC[_e]=[('Voo parado','idle','loop'),('Voo','run','loop'),('Impacto no contato','impact',_ok),('Dano','hurt',None),('Morte','death',None)]
for _e in ('shade','wraith','umbra'):
    SPEC[_e]=[('Flutuar parado','idle','loop'),('Deslocamento','run','loop'),('Impacto no contato','impact','windup'),('Dano','hurt',None),('Morte','death',None)]
for _e in ('bomber','brute','elite','hexer'):
    SPEC[_e]=[('Parado','idle','loop'),('Andar','run','loop'),('Impacto/ataque','impact','windup'),('Dano','hurt',None),('Morte','death',None)]
for _e in ('stalker','scorp'):
    SPEC[_e]=[('Parado','idle','loop'),('Correr/andar','run','loop'),('Impacto/ataque','impact','windup'),('Dano','hurt',None),('Morte','death',None)]
for _e in ('gelido','angel_light','abyss_spectre'):
    SPEC[_e]=[('Parado','idle','loop'),('Deslocamento','run','loop'),('Impacto/ataque','impact','windup'),('Dano','hurt',None),('Morte','death',None)]
OA=json.load(open('../origall.json'))
OLDKEY={'davi':'davi','imp':'imp','legiao':'legiao'}
data={}
for ch,spec in SPEC.items():
    if ch=='paulo': pass
    o=O[ch] if ch in O else (OA['hero'].get(ch) or OA['enemy'][ch]); n=N[ch]
    data[ch]=dict(npal=n['pal'],opal=o['pal'],items=[dict(label=l,new=n[nk],old=(o[ok] if ok else None)) for l,nk,ok in spec])
fps={'Parado':6,'Andar':12,'Correr':12,'Ação':8,'Investida':10,'Dano':8,'Morte':8,'Preparo':6,'Impacto':8,'Ring':8,'Summon':8,'Vitória':8,'Derrota':6}
T=open('preview_tpl.html',encoding='utf8').read()
html=T.replace('__DATA__',json.dumps(data,ensure_ascii=False,separators=(',',':'))).replace('__FPS__',json.dumps(fps,ensure_ascii=False))
open('/mnt/user-data/outputs/preview_piloto.html','w',encoding='utf8').write(html); print(len(html))
