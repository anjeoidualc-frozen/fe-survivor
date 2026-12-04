"""Framework de lotes de migração: substituições exatas no game.js + chaves pt-BR/en-US.
Uso em cada lote:  from i18n_batch import *;  R(old,new);  T(key,pt,en);  finish("01-avisos")"""
import json,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME=os.path.join(ROOT,"game.js")
_src=open(GAME,encoding="utf-8").read()
_tr={"pt-BR":{},"en-US":{}}
_n=0
def R(old,new,count=1,file=None):
    global _src
    c=_src.count(old)
    assert c==count, f"esperava {count} ocorrência(s), achei {c}: {old[:80]!r}"
    _src=_src.replace(old,new); 
def T(key,pt,en):
    for loc,v in (("pt-BR",pt),("en-US",en)):
        node=_tr[loc]; segs=key.split(".")
        for s in segs[:-1]: node=node.setdefault(s,{})
        assert segs[-1] not in node, "chave duplicada no lote: "+key
        node[segs[-1]]=v
def finish(name):
    open(GAME,"w",encoding="utf-8").write(_src)
    json.dump(_tr,open(os.path.join(ROOT,"tools","batches",name+".json"),"w",encoding="utf-8"),ensure_ascii=False,indent=1)
    print("lote",name,"gravado; chaves pt-BR:",sum(1 for _ in _walk(_tr["pt-BR"])))
def _walk(d):
    for v in d.values():
        if isinstance(v,dict): yield from _walk(v)
        else: yield v

def S(pt,key,en,count=None,quote='"'):
    """Troca o literal completo "pt" por tx("key") em todo o game.js (ou `count` ocorrências) e registra pt/en."""
    global _src
    lit=quote+pt+quote
    c=_src.count(lit)
    assert c>=1 and (count is None or c==count), f"literal {pt[:60]!r}: achei {c}, esperava {count}"
    if c>1: print("  [aviso] %dx %r"%(c,pt[:50]))
    _src=_src.replace(lit,'i18t("%s")'%key); T(key,pt.replace('\\"','"'),en)
