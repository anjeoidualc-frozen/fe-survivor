import json,re
from PIL import Image
def unrle(s):
    rows=[]
    for r in s.split('/'):
        o=''
        for m in re.finditer(r'(\d*)(.)',r):
            o+=m.group(2)*(int(m.group(1)) if m.group(1) else 1)
        rows.append(o)
    return rows
def rle(row):
    o='';i=0
    while i<len(row):
        j=i
        while j<len(row) and row[j]==row[i]: j+=1
        n=j-i
        o+=(str(n) if n>1 else '')+row[i]
        i=j
    return o
def hexc(h):
    h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))+(255,)
def img(rows,pal,scale=1,bg=None):
    w=max(len(r) for r in rows);h=len(rows)
    im=Image.new('RGBA',(w,h),bg or (0,0,0,0))
    for y,r in enumerate(rows):
        for x,c in enumerate(r):
            if c!='.' and c in pal: im.putpixel((x,y),hexc(pal[c]))
    return im.resize((w*scale,h*scale),Image.NEAREST) if scale>1 else im
def sheet(frames,pal,scale=6,gap=4,bg=(40,34,60,255),cols=None):
    ims=[img(f,pal) for f in frames]
    cols=cols or len(ims)
    rowsn=(len(ims)+cols-1)//cols
    cw=max(i.width for i in ims);ch=max(i.height for i in ims)
    S=Image.new('RGBA',((cw+gap)*cols*scale+gap*scale,(ch+gap)*rowsn*scale+gap*scale),bg)
    for k,im in enumerate(ims):
        r,c=divmod(k,cols)
        big=im.resize((im.width*scale,im.height*scale),Image.NEAREST)
        S.alpha_composite(big,(gap*scale+c*(cw+gap)*scale,gap*scale+r*(ch+gap)*scale))
    return S
