"""Auxiliar para as árvores de evolução: gera chaves EN a partir de listas (name, desc, nodeName, nodeDesc) por caminho;
as referências (.ref) são convertidas automaticamente do pt-BR para a KJV."""
import json,subprocess,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from i18n_refs import ref
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def pt_flat(prefix):
    out=subprocess.run(["node",os.path.join(ROOT,"tools","i18n-dump.js"),prefix],capture_output=True,text=True,cwd=ROOT).stdout.strip().split("\n")
    return dict(l.split(" = ",1) for l in out if " = " in l)
def build(prefix,table,kind):
    """table: {weapon: {path: (name, desc, nodeName, nodeDesc)}}; kind: 'weapon'|'passive'|'active'"""
    pt=pt_flat(prefix); d={}
    for w,paths in table.items():
        for p,(n,desc,nn,nd) in paths.items():
            b="content.evolutions.%s.%s.paths.%s."%(kind,w,p)
            d[b+"name"]=n;d[b+"desc"]=desc;d[b+"node.name"]=nn;d[b+"node.desc"]=nd
            for r in ("ref","node.ref"):
                if b+r in pt: d[b+r]=ref(pt[b+r])
    return d
