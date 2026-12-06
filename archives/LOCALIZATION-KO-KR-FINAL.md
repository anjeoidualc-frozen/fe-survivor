# Fé Survivor — relatório final da localização ko-KR

**Status:** `complete` — **2.963/2.963 chaves (100%)**.

## Cobertura e conteúdo

Foram concluídas as 444 chaves pendentes desde a curadoria de 85,02%: 93 campos de evolução de armas, 198 campos de evolução passiva, 90 campos de evolução de habilidades ativas, 60 chaves relacionadas às 20 Evoluções Supremas e três marcos de Maestria. O catálogo inclui interface, menus, configurações, HUD, tutorial, heróis, histórias bíblicas, aparências, armas, passivas, habilidades, inimigos, chefes, conquistas, versículos, biblioteca, perfil, mundos, eventos, dicas, notas de versão e todas as evoluções.

## Terminologia principal

| Conceito | Coreano |
|---|---|
| Fé (recurso) | 신앙 |
| Vida/atributo de sobrevivência | 생명력 |
| Graça | 은혜 |
| Bênção | 축복 |
| Dons/passivas | 은사 |
| Arca da Aliança | 언약궤 |
| Evolução Suprema | 궁극 진화 |
| Maestria | 숙련도 |
| Coroa da Salvação | 구원의 면류관 |
| Recarga | 재사용 대기시간 |

## Integração e tipografia

- `i18n/locales/ko-KR.js`: catálogo de runtime com `meta.status: "complete"`.
- `index.html`: carrega `ko-KR.js` após `zh-TW.js`.
- `i18n/flags.js`: bandeira KR presente.
- `i18n/staging/ko-KR/`: 18 lotes, catálogo plano, manifesto, glossário, README e CSV final.
- `Noto Sans KR` é carregada localmente por `fonts/fonts.css`; glifos Hangul de teste foram confirmados. O jogo permanece offline e não depende de serviço externo de fontes.

## Testes executados nesta etapa

- `node tools/i18n-staging-check.js ko-KR`: aprovado, 18 lotes, 2.963/2.963 valores, zero pendências.
- `node tools/i18n-core-test.js`: aprovado.
- `node tools/i18n-koKR-test.js`: aprovado; idioma completo, seletor de produção, conteúdo real, placeholders, plural e catálogo sem chaves ausentes/extras/vazias.
- `node tools/i18n-ru-test.js`, `node tools/i18n-ro-test.js`, `node tools/i18n-uk-test.js`, `node tools/i18n-zh-CN-test.js` e `node tools/i18n-zh-TW-test.js`: aprovados.
- `node tools/i18n-content-roundtrip-test.js`: aprovado; conteúdo original pt-BR preservado e testes coreanos para Menorá, evolução passiva, Evolução Suprema, referências bíblicas e bônus `+25%`/`+30%`.
- `node tools/i18n-audit.js`: aprovado, 13 catálogos com cobertura estrutural de 100%, zero chaves faltantes/extras/vazias e zero divergências de parâmetros/plural; 1.058 chaves referenciadas no código e zero inexistentes.
- `python tools/i18n-font-audit.py`: aprovado; arquivo Noto Sans KR e conjunto de glifos Hangul disponíveis.
- `python tools/i18n-lint-game.py game.js`: aprovado; zero ocorrência de `i18t(` dentro de string.
- `python -I tools/i18n-check-ui.py . ko-KR <diretório-de-saída>`: aprovado; splash, seletor com 13 catálogos a 100%, modal de aparência em coreano e `pageErrors: []`.

## Limitações

A varredura ampla de possíveis resíduos de português em todas as telas não foi concluída porque excedeu o limite do ambiente; não é contabilizada como aprovada. Os testes de Chromium são smoke tests dirigidos e não substituem uma partida integral com HUD e pausa nem o teste em Android real. Não foi realizado build Android, conforme o escopo combinado. A validação técnica e o glossário não substituem revisão linguística e teológica integral por revisor nativo coreano.

## Próxima etapa

Registro histórico da etapa ko-KR: naquele momento, `ja-JP` era a próxima localização. A etapa japonesa foi concluída posteriormente e está documentada em `LOCALIZATION-JA-JP-FINAL.md`.
