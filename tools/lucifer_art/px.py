import math, random
class G:
    def __init__(s,w,h):
        s.w,s.h=w,h; s.g=[['.']*w for _ in range(h)]
    def p(s,x,y,c):
        x=int(round(x));y=int(round(y))
        if 0<=x<s.w and 0<=y<s.h: s.g[y][x]=c
    def get(s,x,y):
        return s.g[y][x] if 0<=x<s.w and 0<=y<s.h else '.'
    def rect(s,x0,y0,x1,y1,c):
        for y in range(int(y0),int(y1)+1):
            for x in range(int(x0),int(x1)+1): s.p(x,y,c)
    def ell(s,cx,cy,rx,ry,c,only_empty=False):
        for y in range(int(cy-ry)-1,int(cy+ry)+2):
            for x in range(int(cx-rx)-1,int(cx+rx)+2):
                if ((x-cx)/max(rx,.01))**2+((y-cy)/max(ry,.01))**2<=1.0:
                    if not only_empty or s.get(x,y)=='.': s.p(x,y,c)
    def line(s,x0,y0,x1,y1,c,th=1):
        n=int(max(abs(x1-x0),abs(y1-y0)))*2+1
        for i in range(n+1):
            t=i/n; x=x0+(x1-x0)*t; y=y0+(y1-y0)*t
            s.p(x,y,c)
            if th>1:
                for dx in range(th):
                    for dy in range(th): s.p(x+dx-th//2,y+dy-th//2,c)
    def poly(s,pts,c):
        ys=[q[1] for q in pts];xs=[q[0] for q in pts]
        for y in range(int(min(ys)),int(max(ys))+1):
            for x in range(int(min(xs)),int(max(xs))+1):
                if inpoly(x+.5,y+.5,pts): s.p(x,y,c)
    def mirror(s,cx):
        # copy left half onto right (about vertical axis between cx-1 and cx), only fill empty
        for y in range(s.h):
            for x in range(cx):
                mx=2*cx-1-x
                if 0<=mx<s.w and s.g[y][x]!='.' and s.g[y][mx]=='.': s.g[y][mx]=s.g[y][x]
    def rows(s): return [''.join(r) for r in s.g]
    def shift(s,dx,dy):
        n=G(s.w,s.h)
        for y in range(s.h):
            for x in range(s.w):
                if s.g[y][x]!='.': n.p(x+dx,y+dy,s.g[y][x])
        return n
    def paste(s,o,ox,oy,skip='.'):
        for y in range(o.h):
            for x in range(o.w):
                c=o.g[y][x]
                if c!=skip: s.p(ox+x,oy+y,c)
def inpoly(x,y,pts):
    n=len(pts);ins=False;j=n-1
    for i in range(n):
        xi,yi=pts[i];xj,yj=pts[j]
        if ((yi>y)!=(yj>y)) and (x<(xj-xi)*(y-yi)/(yj-yi+1e-9)+xi): ins=not ins
        j=i
    return ins
def rle(rows):
    out=[]
    for r in rows:
        s='';i=0
        while i<len(r):
            j=i
            while j<len(r) and r[j]==r[i]: j+=1
            n=j-i
            s+=(str(n) if n>1 else '')+r[i]
            i=j
        out.append(s)
    return '/'.join(out)
def unrle(s):
    import re
    return [re.sub(r'(\d*)(.)',lambda m:m.group(2)*(int(m.group(1)) if m.group(1) else 1),r) for r in s.split('/')]
def preview(frames_list,pal,path,scale=6,bg=(40,30,60),gap=4):
    from PIL import Image
    imgs=[]
    for rows in frames_list:
        h=len(rows);w=len(rows[0])
        im=Image.new('RGBA',(w+2,h+2),(0,0,0,0))
        for y in range(h):
            for x in range(w):
                c=rows[y][x]
                if c!='.' and c in pal:
                    hx=pal[c].lstrip('#');
                    if len(hx)==3: hx=''.join(ch*2 for ch in hx)
                    im.putpixel((x+1,y+1),(int(hx[0:2],16),int(hx[2:4],16),int(hx[4:6],16),255))
        # outline
        o=Image.new('RGBA',im.size,(0,0,0,0))
        for y in range(h+2):
            for x in range(w+2):
                if im.getpixel((x,y))[3]==0:
                    for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                        xx,yy=x+dx,y+dy
                        if 0<=xx<w+2 and 0<=yy<h+2 and im.getpixel((xx,yy))[3]>0: o.putpixel((x,y),(20,11,34,255));break
        o.alpha_composite(im);imgs.append(o)
    W=sum(i.width*scale+gap for i in imgs);H=max(i.height*scale for i in imgs)
    out=Image.new('RGBA',(W,H),bg+(255,));x=0
    for i in imgs:
        out.alpha_composite(i.resize((i.width*scale,i.height*scale),Image.NEAREST),(x,0));x+=i.width*scale+gap
    out.convert('RGB').save(path)
