"""Mini-biblioteca de pixel art: grade de caracteres, primitivas e contorno automático."""
import math
class C:
    def __init__(s,w,h): s.w,s.h=w,h; s.p=[['.']*w for _ in range(h)]
    def put(s,x,y,ch):
        x,y=int(round(x)),int(round(y))
        if 0<=x<s.w and 0<=y<s.h and ch!='.': s.p[y][x]=ch
    def get(s,x,y):
        return s.p[y][x] if 0<=x<s.w and 0<=y<s.h else '.'
    def rect(s,x,y,w,h,ch):
        for j in range(h):
            for i in range(w): s.put(x+i,y+j,ch)
    def ell(s,cx,cy,rx,ry,ch,shade=None):
        for y in range(int(cy-ry-1),int(cy+ry+2)):
            for x in range(int(cx-rx-1),int(cx+rx+2)):
                d=((x-cx)/rx)**2+((y-cy)/ry)**2
                if d<=1.0:
                    c=ch
                    if shade:
                        for thr,sc,fn in shade:
                            pass
                    s.put(x,y,c)
    def line(s,x0,y0,x1,y1,ch):
        n=int(max(abs(x1-x0),abs(y1-y0),1))
        for i in range(n+1): s.put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,ch)
    def poly(s,pts,ch):
        ys=[p[1] for p in pts];
        for y in range(int(min(ys)),int(max(ys))+1):
            xs=[]
            for i in range(len(pts)):
                (x0,y0),(x1,y1)=pts[i],pts[(i+1)%len(pts)]
                if (y0<=y+.5<y1) or (y1<=y+.5<y0):
                    xs.append(x0+(y+.5-y0)*(x1-x0)/(y1-y0))
            xs.sort()
            for k in range(0,len(xs)-1,2):
                for x in range(int(round(xs[k])),int(round(xs[k+1]))): s.put(x,y,ch)
    def outline(s,ch,only=None):
        add=[]
        for y in range(s.h):
            for x in range(s.w):
                if s.p[y][x]!='.': continue
                for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    c=s.get(x+dx,y+dy)
                    if c!='.' and c!=ch and (only is None or c in only): add.append((x,y)); break
        for x,y in add: s.p[y][x]=ch
    def rows(s): return [''.join(r) for r in s.p]
    def stamp(s,o,dx=0,dy=0):
        for y in range(o.h):
            for x in range(o.w):
                if o.p[y][x]!='.': s.put(x+dx,y+dy,o.p[y][x])
    def shift(s,dx,dy):
        n=C(s.w,s.h); n.stamp(s,dx,dy); return n
    def flip(s):
        n=C(s.w,s.h); n.p=[r[::-1] for r in s.p]; return n
