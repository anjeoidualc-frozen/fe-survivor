"""Lint: acha chamadas tx(/txp( que caíram DENTRO de literais de texto (string corrompida por troca automática).
Léxico simples (comentários, ', ", `). Uso: python3 tools/i18n-lint-game.py [arquivo]"""
import sys,re
f=sys.argv[1] if len(sys.argv)>1 else 'game.js'
s=open(f,encoding='utf-8').read()
i=0;n=len(s);line=1;state=None;bad=[]
start_line=0
while i<n:
    c=s[i]
    if c=='\n': line+=1
    if state is None:
        if c=='/' and s[i+1]=='/': 
            j=s.find('\n',i); i=j if j!=-1 else n; continue
        if c=='/' and s[i+1]=='*':
            j=s.find('*/',i+2); line+=s.count('\n',i,j); i=j+2; continue
        if c in '\'"`': state=c; start_line=line
        elif c=='/':
            # possível regex: heurística — depois de ( , = : [ ! & | ? { } ; return
            k=i-1
            while k>=0 and s[k] in ' \t': k-=1
            if k>=0 and s[k] in '(,=:[!&|?{};' :
                j=i+1; cls=False
                while j<n and s[j]!='\n':
                    if s[j]=='\\': j+=2; continue
                    if s[j]=='[': cls=True
                    elif s[j]==']': cls=False
                    elif s[j]=='/' and not cls: break
                    j+=1
                i=j+1; continue
    else:
        if c=='\\': i+=2; continue
        if c==state: state=None
        elif state in '\'"' and c=='\n': state=None
        elif state in '\'"' and s.startswith(('i18t("','i18tp("'),i):
            bad.append((line,s[max(0,i-40):i+45].replace('\n',' ')))
    i+=1
print("i18t( dentro de string:",len(bad))
for l,t in bad[:40]: print(" ",l,":",t)
