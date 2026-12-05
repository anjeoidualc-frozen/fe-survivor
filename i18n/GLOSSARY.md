# Fé Survivor — Glossário de tradução

Termos oficiais usados no jogo. **Traduza sempre do mesmo jeito**: o mesmo termo aparece em menus, cartas, dicas, Biblioteca e notas de versão.
Idioma-base: `pt-BR`. Idiomas localizados completos: `en-US`, `es-419`, `fr-FR`, `de-DE`, `it-IT`, `nl-NL`, `ro-RO`, `ru-RU` e `uk-UA`. O romeno foi revisado e aprovado pelo responsável pelo projeto; o russo foi testado e aprovado; o ucraniano está integralmente traduzido e aprovado na auditoria técnica. A próxima fila é `zh-CN`, `zh-TW`, `ko-KR` e `ja-JP`, sempre um idioma por vez. Os glossários específicos de russo e ucraniano estão em `staging/ru-RU/TERMS.md` e `staging/uk-UA/TERMS.md`.

## Regras gerais
1. **Versículos bíblicos:** em `en-US`, use a King James Version (KJV, domínio público); em `es-419`, use a Reina-Valera 1909 (RV1909, domínio público); em `fr-FR`, use a Louis Segond 1910 (LS1910, domínio público); em `de-DE`, use a Lutherbibel 1912 (L1912, domínio público); em `it-IT`, use a Diodati 1885 (DB1885, domínio público); em `nl-NL`, use De Heilige Schrift 1917 (SV1917, domínio público). Preserve a mesma referência e o trecho exibido no jogo, usando `…` quando houver omissão. Para referências em espanhol, use os nomes dos livros localizados (`Salmos 91:1`, `1 Reyes 18:46`); em francês, use os nomes franceses (`Psaume 91:1`, `1 Rois 18:46`); em alemão, use os nomes alemães (`Psalm 91,1`, `1. Könige 18,46`); em italiano, use os nomes italianos (`Salmo 91:1`, `1 Re 18:46`); em neerlandês, use os nomes neerlandeses (`Psalm 91:1`, `1 Koningen 18:46`). A NVI não é de domínio público e não deve ser incorporada sem licença. Em `ro-RO`, os excertos atuais foram traduzidos a partir dos textos ingleses existentes no projeto; não são transcrições de uma edição romena publicada. Confirme a licença específica antes de adotar literalmente outra tradução bíblica.
2. **Não traduza:** `Fé Survivor` (marca), `Snow Studio`, `Google Play Games`, `SFX`. O nome nativo do idioma (`Português (Brasil)`, `English (US)`) fica no próprio idioma.
3. **Nomes bíblicos** seguem a forma consagrada do idioma de destino (ex.: Sansão → Samson, Gideão → Gideon, Débora → Deborah, Elias → Elijah, Jônatas → Jonathan, Baltasar → Balthazar).
4. **Parâmetros** `{nome}` nunca são traduzidos nem removidos; podem mudar de posição na frase.
5. **Sem HTML nas traduções.** Negrito, quebras de linha e ícones são montados pelo código e entram como parâmetros (`{br}`, `{ref}`…).
6. **Descrições que começam com `+N`** (ex.: `+10% de dano`) devem continuar começando com `+N`: o jogo escala esse primeiro número (`scaleDesc`). A auditoria reprova se isso for quebrado.
7. **Plural:** use objetos `{ "one": "...", "other": "..." }` com as categorias do idioma (`Intl.PluralRules`); a auditoria confere.
8. Decimais e milhares seguem o idioma (o jogo formata números e datas com `Intl`). Nas traduções, escreva decimais como o idioma pede (`2.5 s` em inglês, `2,5 s` em português).
9. Mantenha o tom: solene e acolhedor, frases curtas; botões em maiúsculas já vêm assim do CSS.

## Termos centrais
| pt-BR | en-US | es-419 | fr-FR | de-DE | it-IT | nl-NL | Observação |
|---|---|---|---|---|---|---|---|
| Fé | Faith | Fe | Foi | Glaube | Fede | Geloof | experiência/“XP” do jogo; barra `FÉ` → `FAITH` / `FE` / `FOI` / `GLAUBE` / `FEDE` |
| Salvação | Salvation | Salvación | Salut | Lebenspunkte | Salute | Levenspunten | “vida” do herói; não confundir com `Glaube` (XP) |
| Moedas / ouro | Coins / gold | Monedas / oro | Pièces / or | Münzen / Gold | Monete / oro | Munten / goud | “ouro” só no Evento de Natal e nas missões |
| Demônio | Demon | Demonio | Démon | Dämon | Demone | Demon |  |
| Chefe | Boss | Jefe | Boss | Boss | Boss | Baas |  |
| Bênção | Blessing | Bendición | Bénédiction | Segen | Benedizione | Zegen | carta de escolha ao subir de nível |
| Arma | Weapon | Arma | Arme | Waffe | Arma | Wapen |  |
| Dom | Gift | Don | Don | Gabe | Dono | Gave | passiva (slot de dons) |
| Habilidade ativa / Ativa | Active ability / Active | Habilidad activa / Activa | Compétence active / Active | Aktive Fähigkeit / Aktiv | Abilità attiva / Attiva | Actieve vaardigheid / Actief |  |
| Evolução Suprema | Supreme Evolution | Evolución Suprema | Évolution suprême | Ultimative Evolution | Evoluzione Suprema | Ultieme Evolutie |  |
| Maestria | Mastery | Maestría | Maîtrise | Meisterschaft | Maestria | Meesterschap | `Maestria Lendária` → `Legendary Mastery` → `Maestría legendaria` → `Legendäre Meisterschaft` → `Maestria leggendaria` |
| Graça / Graça pessoal | Grace / Personal grace | Gracia / Gracia personal | Grâce / Grâce personnelle | Gnade / persönliche Gnade | Grazia / grazia personale | Genade / persoonlijke genade | poder passivo do herói |
| Poder heroico | Heroic power | Poder heroico | Pouvoir héroïque | Heldenkraft | Potere eroico | Heldhaftige kracht |  |
| Pedra-chave | Keystone | Piedra clave | Pierre-clé | Schlüsselrune | Pietra chiave | Sleutelrune | runas |
| Runa / Runas do Reino | Rune / Kingdom Runes | Runa / Runas del Reino | Rune / Runes du Royaume | Rune / Runen des Königreichs | Runa / Rune del Regno | Rune / Koninkrijksrunen |  |
| Vigília Eterna | Eternal Vigil | Vigilia Eterna | Veillée éternelle | Ewige Wacht | Veglia eterna | Eeuwige Wacht | modo; `Vigília` → `Vigil` |
| Amanhecer | Dawn | Amanecer | Aube | Morgengrauen | Alba | Dageraad | modo padrão; `Amanheceu!` → `Dawn has come!` |
| Hora Final | Final Hour | Hora Final | Heure finale | Letzte Stunde | Ora finale | Laatste Uur |  |
| Arca da Aliança | Ark of the Covenant | Arca del Pacto | Arche de l’Alliance | Bundeslade | Arca dell’Alleanza | Ark van het Verbond |  |
| Tesouros do Reino | Treasures of the Kingdom | Tesoros del Reino | Trésors du Royaume | Schätze des Königreichs | Tesori del Regno | Schatten van het Koninkrijk | tela de melhorias permanentes |
| Testemunhos | Testimonies | Testimonios | Témoignages | Zeugnisse | Testimonianze | Getuigenissen | conquistas |
| Biblioteca | Library | Biblioteca | Bibliothèque | Bibliothek | Biblioteca | Bibliotheek |  |
| Loja | Store | Tienda | Boutique | Shop | Negozio | Winkel |  |
| Desafio do Dia | Daily Challenge | Desafío diario | Défi quotidien | Tagesherausforderung | Sfida giornaliera | Dagelijkse uitdaging |  |
| Mundo | World | Mundo | Monde | Welt | Mondo | Wereld |  |
| Aparência / Skin | Appearance / Skin | Apariencia / Apariencia | Apparence / Skin | Erscheinungsbild / Skin | Aspetto / Skin | Uiterlijk / Skin | “Aparências” na tela do herói; “Skins” na Loja |
| Moldura | Frame | Marco | Cadre | Rahmen | Cornice | Kader | perfil |
| Título | Title | Título | Titre | Titel | Titolo | Titel | perfil |
| Pacote inicial | Starter Pack | Paquete inicial | Pack de démarrage | Starterpaket | Pacchetto iniziale | Startpakket |  |
| Remover anúncios | Remove Ads | Quitar anuncios | Supprimer les publicités | Werbung entfernen | Rimuovi annunci | Advertenties verwijderen |  |
| Notas da Versão | Patch Notes | Notas de la versión | Notes de version | Versionshinweise | Note di aggiornamento | Versienotities |  |
## Referências francesas
Éphésiens, 2 Corinthiens, 1 Jean, Jacques, Romains, Philippiens, Josué, Psaume(s), Ésaïe, Timothée, Pierre, Thessaloniciens, Luc, Marc, Matthieu, Hébreux, Proverbes, Deutéronome, Chroniques, Exode, Nahum, Samuel, Rois, Juges, Esther, Nombres, Apocalypse, Ézékiel, Actes, Jean, Genèse, Galates, Job, Jude, Lamentations, Lévitique, Colossiens.


## Referências neerlandesas
De Heilige Schrift 1917 (SV1917, domínio público). Use as formas neerlandesas dos livros bíblicos e o formato capítulo:versículo: Genesis, Exodus, Leviticus, Numeri, Deuteronomium, Jozua, Richteren, Ruth, 1 Samuël, 2 Samuël, 1 Koningen, 2 Koningen, 1 Kronieken, 2 Kronieken, Ezra, Nehemia, Esther, Job, Psalmen, Spreuken, Prediker, Hooglied, Jesaja, Jeremia, Klaagliederen, Ezechiël, Daniël, Hosea, Joël, Amos, Obadja, Jona, Micha, Nahum, Habakuk, Zefanja, Haggaï, Zacharia, Maleachi, Mattheüs, Markus, Lukas, Johannes, Handelingen, Romeinen, 1 Korinthe, 2 Korinthe, Galaten, Efeziërs, Filippenzen, Kolossenzen, 1 Thessalonicenzen, 2 Thessalonicenzen, 1 Timotheüs, 2 Timotheüs, Titus, Filemon, Hebreeën, Jakobus, 1 Petrus, 2 Petrus, 1 Johannes, 2 Johannes, 3 Johannes, Judas, Openbaring.

## Referências alemãs
Epheser, 2. Korinther, 1. Johannes, Jakobus, Römer, Philipper, Josua, Psalm/Psalmen, Jesaja, Timotheus, Petrus, Thessalonicher, Lukas, Markus, Matthäus, Hebräer, Sprüche, 5. Mose, Chronik, 2. Mose, Nahum, Samuel, Könige, Richter, Esther, 4. Mose, Offenbarung, Hesekiel, Apostelgeschichte, Johannes, 1. Mose, Galater, Hiob, Judas, Klagelieder, 3. Mose, Kolosser.

## Mundos
Vale de Elá → Valley of Elah → Valle de Elá · Deserto de Sur → Wilderness of Shur → Desierto de Shur · Vale da Sombra → Valley of the Shadow → Valle de la Sombra · Belém sob a Estrela → Bethlehem Under the Star → Belén bajo la Estrella.

## Inimigos e chefes
Diabrete → Imp → Diablillo · Sombra → Shade → Sombra · Morcego Demoníaco → Demonic Bat → Murciélago demoníaco · Espectro Demoníaco → Demonic Wraith → Espectro demoníaco · Espreitador Sombrio → Shadow Stalker → Acechador sombrío · Bruto → Brute → Bruto · Morcego Sanguinário → Bloodthirsty Bat → Murciélago sediento de sangre · Demônio Explosivo → Explosive Demon → Demonio explosivo · Bruxo das Trevas → Dark Hexer → Hechicero oscuro · Demônio Poderoso → Mighty Demon → Demonio poderoso · Escorpião de Sur → Scorpion of Shur → Escorpión de Sur · Sombra Rastejante → Creeping Shade → Sombra reptante · Rato da Praga → Plague Rat → Rata de la plaga · Espírito Gélido → Frost Spirit → Espíritu gélido · Serafim Falso → False Seraph → Falso serafín · Espectro do Abismo → Wraith of the Abyss → Espectro del abismo.
Legião → Legion → Legión · Belzebu → Beelzebub → Belcebú · Abadom → Abaddon → Abadón · Leviatã → Leviathan → Leviatán · O Dragão → The Dragon → El Dragón · Lúcifer → Lucifer → Lucifer (O Anjo de Luz → The Angel of Light → El Ángel de luz; O Anjo Caído → The Fallen Angel → El Ángel caído).

## Heróis
Davi → David → David · Paulo → Paul → Pablo · Débora → Deborah → Débora · Sansão → Samson → Sansón · Ester → Esther → Ester · Elias → Elijah → Elías · Mendigo de Betesda → Beggar of Bethesda → Mendigo de Betesda · Gideão → Gideon → Gedeón · Pedro → Peter → Pedro · Moisés → Moses → Moisés · Jônatas → Jonathan → Jonatán · Josué → Joshua → Josué · Baltasar → Balthazar → Baltasar · Lúcifer → Lucifer → Lucifer.

## Atributos da partida
Dano → Damage · Vel. de ataque → Attack speed · Vel. de movimento → Move speed · Alcance de ataque → Attack range · Alcance de coleta → Pickup range · Salvação máx. → Max Salvation · Bloqueio → Block · Crítico → Critical · Fé ganha → Faith gained · Redução de dano → Damage reduction · Área dos ataques → Attack area · Duração dos efeitos → Effect duration · Unidades extras → Extra units · Sorte → Luck · Moedas ao fim → Coins at end · Vida/aparição demoníaca → Demon health/spawns · Velocidade demoníaca → Demon speed · Ressurreição → Resurrection.

## Raridades
Comum → Common · Incomum → Uncommon · Rara → Rare · Lendária → Legendary.


## Riferimenti biblici italiani
Diodati 1885 (DB1885, pubblico dominio). Usa le forme italiane dei libri e il formato capitolo:versetto: Genesi, Esodo, Levitico, Numeri, Deuteronomio, Giosuè, Giudici, Rut, 1 Samuele, 2 Samuele, 1 Re, 2 Re, 1 Cronache, 2 Cronache, Esdra, Neemia, Ester, Giobbe, Salmi, Proverbi, Ecclesiaste, Cantico dei Cantici, Isaia, Geremia, Lamentazioni, Ezechiele, Daniele, Osea, Gioele, Amos, Abdia, Giona, Michea, Naum, Abacuc, Sofonia, Aggeo, Zaccaria, Malachia, Matteo, Marco, Luca, Giovanni, Atti, Romani, 1 Corinzi, 2 Corinzi, Galati, Efesini, Filippesi, Colossesi, 1 Tessalonicesi, 2 Tessalonicesi, 1 Timoteo, 2 Timoteo, Tito, Filemone, Ebrei, Giacomo, 1 Pietro, 2 Pietro, 1 Giovanni, 2 Giovanni, 3 Giovanni, Giuda, Apocalisse.

## Nomi italiani di nemici, boss e eroi
Diabrete/Imp → Diavoletto · Shade → Ombra · Demonic Bat → Pipistrello demoniaco · Demonic Wraith → Spettro demoniaco · Shadow Stalker → Inseguitore dell’ombra · Brute → Bruto · Bloodthirsty Bat → Pipistrello assetato di sangue · Explosive Demon → Demone esplosivo · Dark Hexer → Stregone oscuro · Mighty Demon → Demone possente · Scorpion of Shur → Scorpione di Sur · Creeping Shade → Ombra strisciante · Plague Rat → Ratto della peste · Frost Spirit → Spirito del gelo · False Seraph → Falso serafino · Wraith of the Abyss → Spettro dell’abisso.
Legion → Legione · Beelzebub → Belzebù · Abaddon → Abaddon · Leviathan → Leviatano · The Dragon → Il Drago · Lucifer → Lucifero (Angel of Light → Angelo di luce; Fallen Angel → Angelo caduto).
David → Davide · Paul → Paolo · Deborah → Debora · Samson → Sansone · Esther → Ester · Elijah → Elia · Beggar of Bethesda → Mendicante di Betesda · Gideon → Gedeone · Peter → Pietro · Moses → Mosè · Jonathan → Gionatan · Joshua → Giosuè · Balthazar → Baldassarre.

## Attributi della partita in italiano
Damage → Danni · Attack speed → Velocità d’attacco · Move speed → Velocità di movimento · Attack range → Gittata d’attacco · Pickup range → Raggio di raccolta · Max Salvation → Salute massima · Block → Blocco · Critical → Critico · Faith gained → Fede ottenuta · Damage reduction → Riduzione dei danni · Attack area → Area d’attacco · Effect duration → Durata degli effetti · Extra units → Unità aggiuntive · Luck → Fortuna · Coins at end → Monete a fine partita · Demon health/spawns → Salute dei demoni/comparse · Demon speed → Velocità dei demoni · Resurrection → Resurrezione.

## Termos neerlandeses
Faith (XP) → Geloof · Salvation (HP) → Levenspunten · Coins → Munten · Blessing → Zegen · Gift (passiva) → Gave · Active ability → Actieve vaardigheid · Mastery → Meesterschap · Supreme Evolution → Ultieme Evolutie · Eternal Vigil → Eeuwige Wacht · Dawn → Dageraad · Final Hour → Laatste Uur · Ark of the Covenant → Ark van het Verbond · Treasures of the Kingdom → Schatten van het Koninkrijk · Testimonies → Getuigenissen.


## Termos romenos (`ro-RO`)

O locale romeno deve manter estas formas de maneira consistente:

| Conceito | Română (`ro-RO`) | Observação |
|---|---|---|
| Faith (XP) | Credință | Experiência do jogador |
| Salvation / HP | Viață | Vida/saúde do herói na interface |
| Coins | Monede | Moedas comuns |
| Blessing | Binecuvântare | Carta de escolha ao subir de nível |
| Gift / Passive | Dar | Dom/passiva |
| Active ability | Abilitate activă | Habilidade ativa |
| Grace | Har | Graça pessoal do herói |
| Boss | Șef | Chefe de fase |
| Eternal Vigil | Veghea veșnică | Modo de jogo |
| Dawn | Zori | Modo de jogo |
| Supreme Evolution | Evoluție supremă | Evolução de equipamento |
| Mastery | Măiestrie | Maestria |
| Ark of the Covenant | Chivotul Legământului | Nome bíblico |
| Testimonies | Mărturii | Conquistas |
| Library | Bibliotecă | Menu de conteúdo |
| Appearance / Skin | Aspect | Aparência cosmética |

### Referências bíblicas romenas

Usar nomes romenos dos livros e preservar o padrão capítulo:versículo. Formas usadas no catálogo: Geneza, Exodul, Leviticul, Numeri, Deuteronomul, Iosua, Judecători, Rut, 1 Samuel, 2 Samuel, 1 Regi, 2 Regi, 1 Cronici, 2 Cronici, Ezra, Neemia, Estera, Iov, Psalmul/Psalmii, Proverbe, Eclesiastul, Isaia, Ieremia, Plângerile lui Ieremia, Ezechiel, Daniel, Osea, Ioel, Amos, Obadia, Iona, Mica, Naum, Habacuc, Țefania, Hagai, Zaharia, Maleahi, Matei, Marcu, Luca, Ioan, Faptele Apostolilor, Romani, 1 Corinteni, 2 Corinteni, Galateni, Efeseni, Filipeni, Coloseni, 1 Tesaloniceni, 2 Tesaloniceni, 1 Timotei, 2 Timotei, Tit, Filimon, Evrei, Iacov, 1 Petru, 2 Petru, 1 Ioan, 2 Ioan, 3 Ioan, Iuda e Apocalipsa.

**Atenção tipográfica:** preservar os caracteres romenos `ă`, `â`, `î`, `ș`, `ț` e suas maiúsculas. Não substituir `ș` por `ş` nem `ț` por `ţ` (letras com cedilha), pois são caracteres Unicode distintos.


## Termos russos (`ru-RU`)

| Conceito | Русский (`ru-RU`) | Observação |
|---|---|---|
| Fé (experiência) | Вера | XP e barra de fé; distinguir de saúde. |
| Salvação / HP | Здоровье | Barra de vida, não o conceito teológico de salvação. |
| Moedas | Монеты | Moeda comum. |
| Ouro (evento) | Золото | Recurso temático do evento. |
| Bênção | Благословение | Carta escolhida ao subir de nível. |
| Dom / passiva | Дар | Categoria de habilidade passiva. |
| Habilidade ativa | Активная способность | Não confundir com `Дар`. |
| Evolução Suprema | Высшая эволюция | Sistema de evolução. |
| Maestria | Мастерство | Progressão de caminhos. |
| Graça | Благодать | Conceito cristão. |
| Chefe | Босс | Convenção de jogos em russo. |
| Vigília Eterna | Вечное бдение | Modo de jogo. |
| Amanhecer | Рассвет | Nome do modo. |
| Arca da Aliança | Ковчег Завета | Forma bíblica. |
| Tesouros do Reino | Сокровища Царства | Sistema de progressão. |
| Testemunhos | Свидетельства | Seção de conquistas. |
| Biblioteca | Библиотека | Área de consulta. |

## Termos do ucraniano (`uk-UA`)

O glossário detalhado do ucraniano está em `staging/uk-UA/TERMS.md`. Termos centrais: `Віра` (recurso Fé), `здоров’я` (vida/saúde do herói), `забіг` (partida), `Майстерність` (Maestria), `Вища еволюція` (Evolução Suprema), `Благословення` (Bênção), `Ковчег Завіту` (Arca da Aliança) e `Лук Заповіту` (Covenant Bow).
