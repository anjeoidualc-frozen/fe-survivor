"""Converte referências bíblicas pt-BR para os nomes de livros da King James Version (em inglês)."""
import re
BOOKS={"Gênesis":"Genesis","Êxodo":"Exodus","Levítico":"Leviticus","Números":"Numbers","Deuteronômio":"Deuteronomy","Josué":"Joshua","Juízes":"Judges","Rute":"Ruth",
"1 Samuel":"1 Samuel","2 Samuel":"2 Samuel","1 Reis":"1 Kings","2 Reis":"2 Kings","1 Crônicas":"1 Chronicles","2 Crônicas":"2 Chronicles","Esdras":"Ezra","Neemias":"Nehemiah","Ester":"Esther","Jó":"Job",
"Salmos":"Psalm","Provérbios":"Proverbs","Eclesiastes":"Ecclesiastes","Cantares":"Song of Solomon","Isaías":"Isaiah","Jeremias":"Jeremiah","Lamentações":"Lamentations","Ezequiel":"Ezekiel","Daniel":"Daniel",
"Oseias":"Hosea","Joel":"Joel","Amós":"Amos","Obadias":"Obadiah","Jonas":"Jonah","Miqueias":"Micah","Naum":"Nahum","Habacuque":"Habakkuk","Sofonias":"Zephaniah","Ageu":"Haggai","Zacarias":"Zechariah","Malaquias":"Malachi",
"Mateus":"Matthew","Marcos":"Mark","Lucas":"Luke","João":"John","Atos":"Acts","Romanos":"Romans","1 Coríntios":"1 Corinthians","2 Coríntios":"2 Corinthians","Gálatas":"Galatians","Efésios":"Ephesians",
"Filipenses":"Philippians","Colossenses":"Colossians","1 Tessalonicenses":"1 Thessalonians","2 Tessalonicenses":"2 Thessalonians","1 Timóteo":"1 Timothy","2 Timóteo":"2 Timothy","Tito":"Titus","Filemom":"Philemon",
"Hebreus":"Hebrews","Tiago":"James","1 Pedro":"1 Peter","2 Pedro":"2 Peter","1 João":"1 John","2 João":"2 John","3 João":"3 John","Judas":"Jude","Apocalipse":"Revelation"}
_keys=sorted(BOOKS,key=len,reverse=True)
def ref(pt):
    out=pt
    for k in _keys:
        out=re.sub(r'(?<![\wÀ-ÿ])'+re.escape(k)+r'(?![\wÀ-ÿ])',BOOKS[k],out)
    return out
