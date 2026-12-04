"""Auditoria heurística: literais em português que ainda restam no game.js (fora de comentários)."""
import re,sys,collections
s=open('game.js',encoding='utf-8').read().split('\n')
pt=re.compile(r'[À-ÿ]|\b(Derrote|Moedas|Nível|Escolha|Voltar|Continuar|Sobreviva|Salvação|Fé|Jogar|Menu|Música|Efeitos|Limite|Ataque|Idioma|Conta|Sobre|Suporte|Avaliar|Mostrar|Dano|Vida|Velocidade|Inimigos|Chefe|Herói|Arma|Ouro|Compra|Comprar|Resgatar|Fechar|Aceitar|Recompensa|Missão|Mundo)\b')
rx=re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'')
rows=[];inblock=False
for i,l in enumerate(s,1):
    st=l.strip()
    if inblock:
        if '*/' in l: inblock=False
        continue
    if st.startswith('/*') and '*/' not in st: inblock=True; continue
    if st.startswith(('/*','*','//')): continue
    code=re.sub(r'/\*.*?\*/','',l); code=re.sub(r'\s//\s.*$','',code)
    for m in rx.finditer(code):
        v=m.group(1) if m.group(1) is not None else m.group(2)
        if v and len(v)>1 and pt.search(v): rows.append((i,v))
print("restantes:",len(rows))
if len(sys.argv)>1:
    for i,v in rows[:int(sys.argv[1])]: print(i,v[:100])
open('tools/audit/game-pt-literals.tsv','w',encoding='utf-8').write("\n".join(f"{i}\t{v}" for i,v in rows))
