# Fé Survivor — Internacionalização (i18n)

Sistema de idiomas do jogo. Idioma padrão e *fallback*: **pt-BR**. Idiomas completos: **en-US**, **es-419**, **fr-FR**, **de-DE**, **it-IT** e **nl-NL** (100% das chaves). **ro-RO** está integrado com 100% do catálogo traduzido e auditado. O `es-419` usa espanhol neutro latino-americano; a bandeira é dividida em diagonal, com a Espanha acima e a Argentina abaixo (`flag: "ES-AR"`, em `flags.js`). O `fr-FR` usa francês da França (`flag: "FR"`). O `de-DE` usa alemão da Alemanha (`flag: "DE"`) e os versículos da Lutherbibel 1912 (L1912, domínio público). O `it-IT` usa italiano da Itália (`flag: "IT"`) e os versículos da Diodati 1885 (DB1885, domínio público). O `nl-NL` usa neerlandês dos Países Baixos (`flag: "NL"`) e os versículos da De Heilige Schrift 1917 (SV1917, domínio público).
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
- **Preferência de idioma**: `localStorage["fe_i18n_locale"]`, separada do save do jogo. O idioma do aparelho **não** é usado. Se o idioma salvo não existir, volta ao pt-BR.
- **Troca de idioma**: Configurações > Idioma (grade com bandeiras). O jogo grava a preferência, mostra uma transição, **recarrega a tela** e reabre em Configurações > Idioma (as tabelas de texto do motor são montadas no carregamento). O progresso é salvo antes da recarga.

## Adicionar um novo idioma
1. Copie `locales/en-US.js` para `locales/<código>.js` (ex.: `es-419.js`) e ajuste `registerLocale("es-419", …)` e o `meta`:
   ```js
   meta: { name: "Spanish (Latin America)", nativeName: "Español (Latinoamérica)", direction: "ltr", intlLocale: "es-419", flag: "", status: "draft" }
   ```
   `status: "draft"` esconde o idioma do jogador até ele ficar completo. Para testar rascunhos, abra o jogo com `?i18nDrafts` na URL.
2. Traduza todas as chaves, seguindo o `GLOSSARY.md`. Para `ro-RO`, o catálogo já está preenchido em 100%; mantenha `status: "draft"` até cumprir as pendências de fonte e Android descritas em `i18n/README.md` e no pacote de localização. Veja o que falta com `node tools/i18n-dump.js "" --missing es-419`.
   Para gravar lotes planos: `node tools/i18n-merge-flat.js es-419 lote.json` (valida chave, parâmetros e a regra `+N`).
3. Inclua `<script src="i18n/locales/<código>.js"></script>` no `index.html`, depois dos demais catálogos.
4. Se a bandeira não existir em `flags.js`, adicione-a (SVG 30×20) ou deixe `flag` vazio.
5. Rode `node tools/i18n-audit.js` até **APROVADA**, depois `python3 tools/i18n-leak-scan.py es-419`.
6. Troque `status` para `"complete"`. O idioma aparece no seletor.
- **Idiomas que exigem fonte própria** (ru, uk, ja, zh, ko, ar…): as fontes atuais do jogo são Latin. O núcleo marca `<html lang>` e `data-locale`; adicione `@font-face`/`font-family` por `html[data-locale="ru-RU"]` no CSS. **RTL** (ar, he): `meta.direction: "rtl"` define `dir`, mas o layout do jogo não foi espelhado.
- O validador de nome do jogador já aceita letras de qualquer alfabeto (`\p{L}`).

## Regras de tradução (resumo)
Parâmetros `{x}` intactos · sem HTML nas traduções · descrições que começam com `+N` continuam começando com `+N` (`scaleDesc`) · plural com categorias do idioma · versículos em inglês: KJV · versículos em espanhol: Reina-Valera 1909 (RV1909, domínio público) · versículos em francês: Louis Segond 1910 (LS1910, domínio público) · versículos em alemão: Lutherbibel 1912 (L1912, domínio público) · versículos em italiano: Diodati 1885 (DB1885, domínio público) · versículos em neerlandês: De Heilige Schrift 1917 (SV1917, domínio público) · versículos em romeno: tradução própria dos excertos ingleses do catálogo-base; não são transcrições integrais de uma edição romena publicada. A licença de uma edição específica deve ser confirmada antes de reproduzi-la · detalhes no `GLOSSARY.md`.

## Ferramentas
| Comando | O que faz |
|---|---|
| `node tools/i18n-audit.js` | auditoria final: cobertura, parâmetros, plural, chaves usadas no código, regra `+N`, HTML nas traduções |
| `python3 tools/i18n-leak-scan.py [idioma]` | percorre as telas no Chromium (inclui o modal de skin) e lista texto visível que ainda parece português. Falso positivo conhecido em en-US: `\bdo\b` dentro de frases em inglês |
| `python3 tools/i18n-lint-game.py` | acha `i18t(` caído dentro de string (HTML quebrado por troca automática) |
| `python3 tools/i18n-scan-game.py` | lista literais em português que sobraram no `game.js` (inclui falsos positivos conhecidos) |
| `node tools/i18n-core-test.js` | testes do núcleo (fallback, plural, persistência, formatação) |
| `node tools/i18n-content-roundtrip-test.js` | prova que, em pt-BR, o catálogo localizado é idêntico ao `registry.js` |
| `node tools/i18n-extract-registry.js --write` | regenera o bloco `content` do `pt-BR.js` a partir do `registry.js` (rode quando o catálogo mudar; depois traduza as chaves novas) |
| `node tools/i18n-dump.js <prefixo> [--missing <idioma>]` | lista chaves e textos em português |
| `python3 tools/i18n-scan-game-broad.py` | varredura ampliada do `game.js`: pega palavras comuns sem acento (Trocar, Pronto, moedas, LOJA) que o `i18n-scan-game.py` não vê |
| `python3 -I tools/i18n-check-ui.py . <idioma> <saida>` | abre o jogo no Chromium e registra splash, grade de idiomas com percentual e modal de skin (com prints) |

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
- O locale foi adicionado ao `index.html`, depois de `nl-NL.js`, e está carregado no runtime. Como `meta.status` é `draft`, não aparece na seleção normal; `?i18nDrafts` libera o idioma para teste.
- `node tools/i18n-audit.js` retorna cobertura de 100%, sem chaves ausentes/extras/vazias, parâmetros divergentes ou erros de plural.
- A revisão visual ainda é obrigatória. As fontes incorporadas no pacote têm subconjuntos Latin sem todos os glifos romenos; testar `ă`, `â`, `î`, `ș`, `ț` e maiúsculas em Pixelify Sans, Inter e Press Start 2P. Adicionar fontes Latin Extended licenciadas ou configurar fallbacks antes de liberar.
- Não usar uma edição bíblica romena publicada como fonte literal sem verificar a licença específica. O locale atual traduz os excertos ingleses existentes no projeto.

## Limitações conhecidas
- Testado no Chromium (desktop). A varredura visual percorre tutorial, menus, configurações, loja, perfil e Biblioteca; o início de uma partida com HUD/pausa não é automatizado neste ambiente de navegador em memória. Não houve teste em aparelho Android real.
- O idioma muda com recarga da tela; troca instantânea exigiria converter as tabelas de texto do motor em leituras sob demanda.
