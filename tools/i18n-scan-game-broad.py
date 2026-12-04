"""Auditoria ampliada: literais em português no game.js (fora de comentários), incluindo palavras comuns sem acento (Trocar, Pronto, moedas). Uso: python3 tools/i18n-scan-game-broad.py [game.js]. Saída: contagem e linhas."""
import re,sys
path=sys.argv[1] if len(sys.argv)>1 else "game.js"
s=open(path,encoding='utf-8').read().split('\n')
words=r"(o|a|os|as|de|do|da|dos|das|para|com|sem|em|no|na|nos|nas|seu|sua|seus|suas|você|voce|ao|aos|e|ou|um|uma|não|nao|por|que|até|pelo|pela|moeda|moedas|Trocar|trocar|Equipar|equipar|Equipada|equipada|Equipado|Pronto|pronto|Continuar|Voltar|Fechar|Comprar|LOJA|Loja|Sair|Menu|Jogar|Carregando|CARREGANDO|Preparando|Desbloquear|Comprado|Adquirido|Grátis|Gratis|Selecionado|Bloqueado|Desbloqueado|Verrouillé|Início|Mundo|Herói|Heróis|Aparência|Aparências|Skin|skin|Salvar|Cancelar|Confirmar|Sim|Não|Ok|Vida|Fé|Dano|Nível|Pausa|Partida|Tempo|Atributos|Configurações|Idioma|Conta|Sobre|Ajuda|Fim|Recomeçar|Reviver|Próximo|Anterior|Escolha|Escolher|Ativar|Ativo|Ativas|Ver|Abrir|Fechar)"
rx=re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`((?:[^`\\\n]|\\.)*)`')
tr=re.compile(r'\b'+words+r'\b')
inblock=False; out=[]
for i,l in enumerate(s,1):
    st=l.strip()
    if inblock:
        if '*/' in l: inblock=False
        continue
    if st.startswith('/*') and '*/' not in st: inblock=True; continue
    if st.startswith(('/*','*','//')): continue
    code=re.sub(r'/\*.*?\*/','',l); code=re.sub(r'\s//\s.*$','',code)
    for m in rx.finditer(code):
        v=next(g for g in m.groups() if g is not None)
        if len(v)>1 and tr.search(v) and not re.match(r'^[\w./#-]+$',v) and '.' not in v[:2]:
            out.append((i,v))
print(len(out))
for i,v in out: print(i, v[:110])
