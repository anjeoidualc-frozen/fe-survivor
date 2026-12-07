# Fé Survivor — Internacionalização (i18n)

Sistema de idiomas do jogo. Idioma padrão e _fallback_: **pt-BR**. Idiomas completos: **en-US**, **es-419**, **fr-FR**, **de-DE**, **it-IT**, **nl-NL**, **ro-RO**, **ru-RU**, **uk-UA**, **zh-CN**, **zh-TW**, **ko-KR**, **ja-JP** e **id-ID**. O `id-ID` (Bahasa Indonesia) está completo, com 100% de cobertura (2.963/2.963 chaves), `status: "complete"` e bandeira local `ID`. O `ro-RO` foi revisado e aprovado pelo responsável; `ru-RU` foi testado e aprovado; `uk-UA`, `zh-CN`, `zh-TW`, `ko-KR`, `ja-JP` e `id-ID` estão integralmente traduzidos, integrados ao runtime e aprovados nas auditorias estruturais e técnicas. O `es-419` usa espanhol neutro latino-americano; a bandeira é dividida em diagonal, com a Espanha acima e a Argentina abaixo (`flag: "ES-AR"`, em `flags.js`). O `fr-FR` usa francês da França (`flag: "FR"`). O `de-DE` usa alemão da Alemanha (`flag: "DE"`) e os versículos da Lutherbibel 1912 (L1912, domínio público). O `it-IT` usa italiano da Itália (`flag: "IT"`) e os versículos da Diodati 1885 (DB1885, domínio público). O `nl-NL` usa neerlandês dos Países Baixos (`flag: "NL"`) e os versículos da De Heilige Schrift 1917 (SV1917, domínio público).
Funciona offline, sem módulos ES nem `fetch`: compatível com Capacitor / Android WebView.

## Estrutura

```
i18n/
  i18n.js              núcleo: t(), tPlural(), formatação, troca de idioma, validação
  flags.js             bandeiras em SVG para o seletor de idioma
  content-l10n.js      liga o catálogo (content/registry.js, histórias, skins, versículos) aos idiomas
  locales/pt-BR.js     catálogo-base (todas as chaves)
  locales/en-US.js     inglês (EN-US)
  locales/es-419.js    espanhol latino-americano (ES-419)
  locales/fr-FR.js     francês da França (FR-FR)
  locales/de-DE.js     alemão da Alemanha (DE-DE)
  locales/it-IT.js     italiano da Itália (IT-IT)
  locales/nl-NL.js     neerlandês dos Países Baixos (NL-NL)
  locales/ro-RO.js     romeno da Romênia (RO-RO)
  locales/ru-RU.js     russo da Rússia (RU-RU)
  locales/uk-UA.js     ucraniano da Ucrânia (UK-UA)
  locales/zh-CN.js     chinês simplificado da China (ZH-CN)
  locales/zh-TW.js     chinês tradicional de Taiwan (ZH-TW)
  locales/ko-KR.js     coreano da Coreia do Sul (KO-KR)
  locales/ja-JP.js     japonês do Japão (JA-JP)
  locales/id-ID.js     Bahasa Indonesia (ID-ID, status complete)
  staging/ru-RU/       lotes, glossário e manifesto da localização russa concluída
  staging/uk-UA/       lotes, glossário e manifesto da localização ucraniana concluída
  staging/zh-CN/       lotes, glossário e manifesto da localização chinesa simplificada concluída
  staging/zh-TW/       lotes, glossário e manifesto da localização chinesa tradicional concluída
  staging/ko-KR/       18 lotes, glossário e manifesto da localização coreana concluída
  staging/ja-JP/       lotes, glossário, catálogo plano, CSV e manifesto da localização japonesa concluída
  staging/id-ID/       17 lotes, glossário, catálogo plano e manifesto de Bahasa Indonesia concluído (100%)
  GLOSSARY.md          termos oficiais e regras de tradução
tools/                 auditoria, extração, testes e lotes de migração (não vão para o app)
```

Ordem de carregamento no `index.html`: `i18n.js` → `flags.js` → `locales/*.js` → `android-bridge.js` → … → `content-l10n.js` → `game.js`.

## Como o jogo usa os textos

- **Código (`game.js`, `android-bridge.js`)**: `i18t("chave", { parametro })` (atalho de `FEI18N.t`). Plural: `i18tp("chave", n, { … })`.
- **HTML estático (`index.html`)**: `data-i18n="chave"` (texto) e `data-i18n-attr="aria-label:chave;title:chave"` (atributos). O núcleo usa só `textContent`/`setAttribute`.
- **Catálogo do jogo**: `content/registry.js` mantém IDs, números e comportamentos. Os campos de texto (nomes, descrições, dicas…) são reescritos no lugar a partir do idioma ativo por `content-l10n.js`, com chaves `content.<categoria>.<id>.<campo>`. Versículos congelados são lidos por `FEContentL10n.homeVerse/endVerse`.
- **Chaves** descrevem o significado/ID (`hud.level`, `content.weapons.sling.name`), nunca a frase.
- **Texto visível no `game.js`**: nunca escrever português direto no código (`"Trocar"`, `"Pronto"`, `"+N moedas"`, `"CARREGANDO"`). Use `i18t("ui.…", { parametro })`. Literais em `console.*`, comentários, `SCREEN_SEEDS` e mensagens de depuração ficam de fora.
- **Seletor de idiomas**: cada idioma mostra `N% traduzido`, calculado pela cobertura das chaves do pt-BR (`FEI18N.getAvailableLocales()[i].coverage`).
- **Preferência de idioma**: `localStorage["fe_i18n_locale"]`, separada do save do jogo, gravada quando o jogador escolhe ou confirma um idioma. Sem preferência salva, o jogo usa o **idioma do aparelho** (`navigator.languages`; chinês traduz `zh-TW` para Hant/TW/HK/MO e `zh-CN` para o resto; idioma sem tradução → `en-US`), sem gravar. No primeiro uso (sem preferência, sem progresso) o jogo mostra uma confirmação de idioma entre a splash da marca e o carregamento (`bootLangPick` em game.js); se o jogador trocar, grava, recarrega e pula a splash (`sessionStorage["fe_boot_fast"]`). Se o idioma salvo não existir, volta ao pt-BR.
- **Troca de idioma**: Configurações > Idioma (grade com bandeiras). O jogo grava a preferência, mostra uma transição, **recarrega a tela** e reabre em Configurações > Idioma (as tabelas de texto do motor são montadas no carregamento). O progresso é salvo antes da recarga.

## Adicionar um novo idioma

1. Copie `locales/en-US.js` para `locales/<código>.js` (ex.: `es-419.js`) e ajuste `registerLocale("es-419", …)` e o `meta`:
   ```js
   meta: { name: "Spanish (Latin America)", nativeName: "Español (Latinoamérica)", direction: "ltr", intlLocale: "es-419", flag: "", status: "draft" }
   ```
   `status: "draft"` esconde o idioma do jogador até ele ficar completo. Para testar rascunhos, abra o jogo com `?i18nDrafts` na URL.
2. Traduza todas as chaves, seguindo o `GLOSSARY.md`. Os catálogos `ro-RO`, `ru-RU`, `uk-UA`, `zh-CN`, `zh-TW`, `ko-KR`, `ja-JP` e `id-ID` estão com `status: "complete"`. O responsável pelo projeto confirmou a aprovação do romeno, do russo e dos dois idiomas chineses; ucraniano e coreano passaram pelas auditorias técnicas e estão disponíveis para teste integrado. Veja o que falta nos idiomas em desenvolvimento com `node tools/i18n-dump.js "" --missing es-419`.
   Para gravar lotes planos: `node tools/i18n-merge-flat.js es-419 lote.json` (valida chave, parâmetros e a regra `+N`).
3. Inclua `<script src="i18n/locales/<código>.js"></script>` no `index.html`, depois dos demais catálogos.
4. Se a bandeira não existir em `flags.js`, adicione-a (SVG 30×20) ou deixe `flag` vazio.
5. Rode `node tools/i18n-audit.js` até **APROVADA**, depois `python3 tools/i18n-leak-scan.py es-419`.
6. Após revisão integral e aprovação, troque `status` para `"complete"`. O idioma aparece no seletor. Os locales `ro-RO`, `ru-RU` e `uk-UA` estão publicados com `status: "complete"`.

- **Idiomas com outros sistemas de escrita** (ru, uk, ja, zh, ko…): o pacote já inclui Inter com cirílico/Latin Extended e Noto Sans SC/TC/KR/JP, além de DotGothic16. `fonts/fonts.css`, `style.css` e as pilhas do canvas já selecionam as famílias regionais por caractere/locale. A auditoria `python3 tools/i18n-font-audit.py` verifica os arquivos e conjuntos de glifos. **RTL** (ar, he): `meta.direction: "rtl"` define `dir`, mas o layout do jogo não foi espelhado.
- O validador de nome do jogador já aceita letras de qualquer alfabeto (`\p{L}`).

## Regras de tradução (resumo)

Parâmetros `{x}` intactos · sem HTML nas traduções · descrições que começam com `+N` continuam começando com `+N` (`scaleDesc`) · plural com categorias do idioma · versículos em inglês: KJV · versículos em espanhol: Reina-Valera 1909 (RV1909, domínio público) · versículos em francês: Louis Segond 1910 (LS1910, domínio público) · versículos em alemão: Lutherbibel 1912 (L1912, domínio público) · versículos em italiano: Diodati 1885 (DB1885, domínio público) · versículos em neerlandês: De Heilige Schrift 1917 (SV1917, domínio público) · versículos em romeno: tradução própria dos excertos ingleses do catálogo-base; não são transcrições integrais de uma edição romena publicada. A licença de uma edição específica deve ser confirmada antes de reproduzi-la · detalhes no `GLOSSARY.md`.

## Ferramentas

| Comando                                                  | O que faz                                                                                                                                                                       |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node tools/i18n-staging-check.js id-ID`                 | valida as 17 partes preservadas de Bahasa Indonesia, com placeholders, regra `+N` e ausência de duplicatas                                                                      |
| `python3 tools/i18n-font-audit.py`                       | verifica arquivos de fontes locais e cobertura dos conjuntos de glifos de teste                                                                                                 |
| `node tools/i18n-audit.js`                               | auditoria final: cobertura, parâmetros, plural, chaves usadas no código, regra `+N`, HTML nas traduções                                                                         |
| `python3 tools/i18n-leak-scan.py [idioma]`               | percorre as telas no Chromium (inclui o modal de skin) e lista texto visível que ainda parece português. Falso positivo conhecido em en-US: `\bdo\b` dentro de frases em inglês |
| `python3 tools/i18n-lint-game.py`                        | acha `i18t(` caído dentro de string (HTML quebrado por troca automática)                                                                                                        |
| `python3 tools/i18n-scan-game.py`                        | lista literais em português que sobraram no `game.js` (inclui falsos positivos conhecidos)                                                                                      |
| `node tools/i18n-core-test.js`                           | testes do núcleo (fallback, plural, persistência, formatação)                                                                                                                   |
| `node tools/i18n-flags-test.js`                          | verifica as bandeiras SVG locais de China (CN), Taiwan (TW) e Indonésia (ID)                                                                                                    |
| `node tools/i18n-content-roundtrip-test.js`              | prova que, em pt-BR, o catálogo localizado é idêntico ao `registry.js`                                                                                                          |
| `node tools/i18n-extract-registry.js --write`            | regenera o bloco `content` do `pt-BR.js` a partir do `registry.js` (rode quando o catálogo mudar; depois traduza as chaves novas)                                               |
| `node tools/i18n-dump.js <prefixo> [--missing <idioma>]` | lista chaves e textos em português                                                                                                                                              |
| `python3 tools/i18n-scan-game-broad.py`                  | varredura ampliada do `game.js`: pega palavras comuns sem acento (Trocar, Pronto, moedas, LOJA) que o `i18n-scan-game.py` não vê                                                |
| `python3 -I tools/i18n-check-ui.py . <idioma> <saida>`   | abre o jogo no Chromium e registra splash, grade de idiomas com percentual e modal de skin (com prints)                                                                         |

Ao mudar o `registry.js`: rode `i18n-extract-registry.js --write`, depois `i18n-dump.js content --missing en-US` e traduza o que for novo.

## Exceções documentadas (não são traduzidas)

- Nomes de atributos em português usados como **identificadores internos** no painel de status (`"Dano"`, `"Vel. de ataque"`…): o texto exibido passa por `stLabel()`.
- Textos-semente de telas (`SCREEN_SEEDS`): escolhem o fundo de cada tela; não são exibidos.
- Mensagens de console, comandos de depuração (`lx.win()`, `lx.hp()`, respostas como `"sem chefe"`) e comentários de código.
- Nomes de classes CSS que aparecem como texto no código (`slot a`, `skin-cta`) e a marca `Fé Survivor`.
- Fallback `PORTUGUÊS (BR)` da grade de idiomas, usado só quando nenhum catálogo carrega.
- `web_export_snippet.js`: utilitário de desenvolvedor para exportar o save.
- Preços de reserva em reais (`R$ …`) mostrados só quando a Google Play não responde; com a Play ativa o preço vem na moeda local.
- Nome padrão do jogador (`Peregrino` + número) é gravado no save no idioma em que foi criado.
- Mensagens vindas de plugins nativos do Android (Google Play Games/Billing) aparecem no idioma do plugin.

## Estado específico de `ro-RO`

- O locale foi adicionado ao `index.html`, depois de `nl-NL.js`, está carregado no runtime e possui `meta.status: "complete"`; aparece normalmente no seletor de idiomas.
- `node tools/i18n-audit.js` retorna cobertura estrutural de 100%, sem chaves ausentes/extras/vazias, parâmetros divergentes ou erros de plural. Essa métrica verifica integridade do catálogo; não substitui avaliação linguística.
- O responsável pelo projeto informou que revisou e verificou o romeno e autorizou sua publicação oficial (`status: "complete"`). A auditoria de glifos confirma que Inter contém `ă`, `â`, `î`, `ș`, `ț` e as formas maiúsculas testadas. A verificação em Android/WebView poderá ser repetida com os arquivos de build do projeto.
- Não usar uma edição bíblica romena publicada como fonte literal sem verificar a licença específica. O locale atual traduz os excertos ingleses existentes no projeto.

## Estado específico de `ru-RU`

- O catálogo russo contém **2.963/2.963 entradas (100%)** e está consolidado em `locales/ru-RU.js` com `meta.status: "complete"`.
- O locale foi adicionado ao `index.html` após `ro-RO.js`, aparece no seletor e usa o código regional `ru-RU` para formatação e pilhas tipográficas.
- Os 22 lotes e `merged-translations.json` estão em `staging/ru-RU/`; o manifesto registra 2.963 traduções e zero pendências.
- `node tools/i18n-staging-check.js id-ID`, `node tools/i18n-core-test.js`, `node tools/i18n-content-roundtrip-test.js` e `node tools/i18n-flags-test.js` passaram. `node tools/i18n-audit.js` confirma 15 catálogos (pt-BR + 14 idiomas localizados) com 100% de cobertura estrutural.
- A auditoria estrutural não substitui revisão linguística humana/nativa. O responsável pelo projeto testou e aprovou o pacote russo antes do início de `uk-UA`.

## Localização adicional — id-ID

A sequência original foi concluída com `ja-JP`. Como 15º idioma total (contando `pt-BR`), `id-ID` (Bahasa Indonesia) foi concluído com 2.963/2.963 chaves (100%), `status: "complete"` e bandeira SVG `ID`. As 17 partes de tradução, o catálogo plano e o manifesto estão preservados em `staging/id-ID/`.

## Limitações conhecidas

- `ko-KR`: a varredura ampla de possíveis resíduos de português em múltiplas telas excedeu o limite de execução e não foi contabilizada como aprovada. O smoke test dirigido de Chromium cobriu splash, seletor de idiomas, modal de aparência e erros de página.
- Testado no Chromium (desktop). O smoke test de zh-CN confirmou o splash, Configurações > Idioma, os catálogos disponíveis naquele pacote, modal de aparência com textos em chinês simplificado e tradicional, e ausência de erros JavaScript de página. O smoke test de id-ID em produção mostra Bahasa Indonesia a 100%, bandeira ID, modal de aparência em indonésio e `pageErrors: []`. Uma partida completa com HUD/pausa não foi automatizada neste ambiente de navegador em memória. Não houve teste em aparelho Android real.
- O idioma muda com recarga da tela; troca instantânea exigiria converter as tabelas de texto do motor em leituras sob demanda.

## Estado específico de `ko-KR`

- O catálogo coreano contém **2.963/2.963 entradas (100%)**, com `meta.status: "complete"`, e está integrado ao `index.html` e ao seletor de idiomas.
- Os 18 lotes estão preservados em `i18n/staging/ko-KR/`, com catálogo plano, manifesto, glossário e README; o manifesto registra zero pendências.
- A fonte local `Noto Sans KR` foi auditada: os glifos Hangul e os caracteres de teste são cobertos; o jogo não depende de fontes externas.
- Termos centrais: `신앙` (Fé/recurso), `생명력` (vida), `은혜` (Graça), `축복` (Bênção), `은사` (dons/passivas), `언약궤` (Arca da Aliança), `궁극 진화` (Evolução Suprema), `숙련도` (Maestria).
- Testes de staging, núcleo, conteúdo, regressão dos idiomas anteriores e smoke test no Chromium foram executados e aprovados. A revisão estrutural não substitui a revisão integral por revisor nativo.

## Estado específico de `uk-UA`

- O catálogo ucraniano contém **2.963/2.963 entradas (100%)**, com `meta.status: "complete"`, e está integrado ao `index.html` após `ru-RU.js`.
- Os 23 lotes de tradução estão preservados em `i18n/staging/uk-UA/`; o manifesto registra zero pendências.
- O glossário e as convenções bíblicas estão em `i18n/staging/uk-UA/TERMS.md`.
- Após a curadoria de 85,02%, as 444 entradas finais foram traduzidas e auditadas; o catálogo ucraniano foi integrado com 2.963/2.963 chaves e `status: "complete"`.
- A auditoria estrutural e os testes de runtime não equivalem a revisão integral por um revisor nativo. O pacote fica disponível para o teste do responsável pelo projeto.

## zh-TW — marco de curadoria de 90% (histórico, superado)

Este registro descreve a etapa de curadoria de 90,01%. Posteriormente, as 296 chaves restantes foram concluídas, `zh-TW` foi marcado como `complete` e publicado no seletor normal. O locale usa `Noto Sans TC`.

## zh-TW — 正式完成

`zh-TW` 已完成 2,963/2,963 個鍵（100%），`meta.status` 設為 `complete`，並正式顯示於語言選單。使用 `Noto Sans TC`。技術驗證完成；持續收集台灣玩家的語言回饋。

## Japonês — ja-JP（日本語）

| Conceito         | Termo japonês    | Observação                        |
| ---------------- | ---------------- | --------------------------------- |
| Fé (recurso)     | 信仰             | XP/recurso; distinguir de vida    |
| Vida / HP        | 生命力           | Saúde do herói no HUD             |
| Graça            | 恵み             | Conceito cristão                  |
| Bênção           | 祝福             | Carta/efeito de nível             |
| Dons / passivas  | 賜物             | Categoria de habilidades passivas |
| Habilidade ativa | アクティブスキル | Categoria de habilidade           |
| Arca da Aliança  | 契約の箱         | Forma bíblica                     |
| Evolução Suprema | 究極進化         | Sistema de evolução               |
| Maestria         | 熟練度           | Progressão de caminhos            |
| Vigília Eterna   | 永遠の見張り     | Modo de jogo                      |

`ja-JP` está completo (2.963/2.963), usa `Noto Sans JP` como família principal e `DotGothic16` como alternativa pixel em elementos curtos. Referências bíblicas mantêm livro, capítulo e versículo no padrão japonês.

## Bandeiras dos dois idiomas chineses

- `zh-CN`: `flag: "CN"`, bandeira da China, nome nativo `简体中文（中国）`.
- `zh-TW`: `flag: "TW"`, bandeira de Taiwan (SVG local adicionado a `i18n/flags.js`), nome nativo `繁體中文（台灣）`.

As variantes possuem catálogos e fontes independentes: `Noto Sans SC` para simplificado e `Noto Sans TC` para tradicional. Todas as bandeiras são SVG locais; não há dependência de rede.

## Estado específico de `id-ID` — Bahasa Indonesia

- `id-ID.js` está registrado em `index.html`, com `meta.status: "complete"`, nome nativo `Bahasa Indonesia`, `intlLocale: "id-ID"` e `flag: "ID"`.
- A bandeira ID é um SVG local de 30×20 em `i18n/flags.js`, com vermelho na metade superior e branco na inferior.
- Cobertura própria: 2.963/2.963 (100%); 0 chaves pendentes. Os 17 lotes e o catálogo plano final estão preservados em `staging/id-ID/`.
- `id-ID` aparece no seletor de produção como 100% traduzido.
- O núcleo usa a categoria `other` de `Intl.PluralRules("id-ID")`. Inter local cobre o alfabeto latino; não foi necessário adicionar nova família tipográfica.
- `node tools/i18n-staging-check.js id-ID`, `node tools/i18n-core-test.js`, `node tools/i18n-content-roundtrip-test.js`, `node tools/i18n-flags-test.js` e a auditoria de fontes passaram.
- `node tools/i18n-audit.js` confirma 15 catálogos (pt-BR + 14 idiomas localizados), todos com 100% e sem chaves ausentes ou excedentes.
- Smoke test Chromium: splash, seletor de produção com Bahasa Indonesia a 100%, bandeira vermelha/branca, modal de aparência em indonésio e `pageErrors: []`.
- Limitação: a validação estrutural não substitui revisão integral por revisor nativo de Bahasa Indonesia. Não houve build Android.
