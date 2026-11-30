import json
def _skip_str(t,i):
    i+=1
    while t[i]!='"':
        i+=2 if t[i]=='\\' else 1
    return i+1
def _val_end(t,i):
    c=t[i]
    if c=='"': return _skip_str(t,i)
    if c in '{[':
        d=0
        while True:
            c=t[i]
            if c=='"': i=_skip_str(t,i);continue
            if c in '{[': d+=1
            elif c in '}]':
                d-=1
                if d==0: return i+1
            i+=1
    j=i
    while t[j] not in ',}]\n': j+=1
    return j
def members(t,s):
    """t[s]=='{' -> dict key->(vstart,vend), plus end index of object"""
    out={};i=s+1
    while True:
        while t[i] in ' \n\t,': i+=1
        if t[i]=='}': return out,i
        ks=i;i=_skip_str(t,i);k=json.loads(t[ks:i])
        while t[i] in ' :\n\t': i+=1
        ve=_val_end(t,i);out[k]=(i,ve);i=ve
def locate(t,s,path):
    for k in path:
        m,_=members(t,s)
        s,_e=m[k]
    return s
def add_member(t,s,path,key,val):
    """add key:val into object at path (relative to object starting at s)"""
    o=locate(t,s,path);m,end=members(t,o)
    assert key not in m,('exists',key)
    frag=json.dumps(key,ensure_ascii=False)+':'+(val if isinstance(val,str) else json.dumps(val,ensure_ascii=False,separators=(',',':')))
    pre=',' if m else ''
    return t[:end]+pre+frag+t[end:]
def arr_end(t,i):
    return _val_end(t,i)-1
def arr_add(t,s,path,val,at=None):
    o=locate(t,s,path);e=arr_end(t,o)
    frag=val if isinstance(val,str) else json.dumps(val,ensure_ascii=False,separators=(',',':'))
    empty=t[o+1:e].strip()==''
    return t[:e]+('' if empty else ',')+frag+t[e:]
def replace_value(t,s,path,newval):
    o=locate(t,s,path);e=_val_end(t,o)
    return t[:o]+(newval if isinstance(newval,str) else json.dumps(newval,ensure_ascii=False,separators=(',',':')))+t[e:]
