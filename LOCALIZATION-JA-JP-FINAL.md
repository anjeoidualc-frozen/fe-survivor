# Fé Survivor — Localização ja-JP concluída e correção das bandeiras chinesas

**Estado:** `ja-JP` completo — **2.963/2.963 chaves (100%)**.

## Conclusão japonesa

- Catálogo independente `i18n/locales/ja-JP.js`, registrado como `complete` e carregado pelo `index.html`.
- As 2.519 chaves da etapa de curadoria foram preservadas; as 444 restantes de caminhos de evolução foram traduzidas e integradas.
- Metadados: `intlLocale: "ja-JP"`, `flag: "JP"`, `status: "complete"`; pluralização usa a categoria `other`.
- Lotes, catálogo plano, glossário, README, CSV e manifesto estão em `i18n/staging/ja-JP/`.
- Referências bíblicas usam nomes japoneses de livros; capítulos e versículos foram preservados.

## Tipografia japonesa

- `Noto Sans JP` é a família principal para textos com kana e kanji.
- `DotGothic16` permanece como alternativa pixel para elementos curtos e apropriados, não como primeira fonte de texto longo.
- `game.js` e `style.css` seguem a mesma prioridade regional. As fontes são locais/offline.

## Bandeiras chinesas corrigidas

O seletor mostrava `zh-TW` sem bandeira porque o locale já declarava `flag: "TW"`, mas `i18n/flags.js` não tinha esse SVG. Foi acrescentada a bandeira local de Taiwan: campo vermelho, cantão azul e sol branco de 12 raios. `zh-CN` continua com a bandeira da China.

- `zh-CN`: `简体中文（中国）`, `flag: "CN"`, Noto Sans SC.
- `zh-TW`: `繁體中文（台灣）`, `flag: "TW"`, Noto Sans TC.

Os idiomas mantêm catálogos, nomes regionais e fontes independentes. O screenshot do seletor confirmou ambas as bandeiras visíveis.

## Arquivos alterados/adicionados

- `i18n/locales/ja-JP.js` (novo catálogo completo).
- `index.html` (carregamento do locale japonês).
- `i18n/flags.js` (SVG `TW`).
- `game.js`, `style.css` (Noto Sans JP priorizada; DotGothic16 como alternativa pixel).
- `i18n/staging/ja-JP/` (dois lotes, catálogo plano, CSV final, glossário, README e manifesto).
- `i18n/README.md`, `i18n/GLOSSARY.md` e `LOCALIZATION-PROGRESS-REPORT.md` atualizados.
- `tools/i18n-core-test.js`, `tools/i18n-content-roundtrip-test.js`, `tools/i18n-check-ui.py` e `tools/i18n-flags-test.js` atualizados/adicionados.

## Testes realmente executados

- `node tools/i18n-staging-check.js ja-JP`: aprovado — 2.963/2.963, zero pendências, placeholders preservados, sem vazios/duplicados, regra `+N` aprovada.
- `node tools/i18n-audit.js`: aprovado — 14 catálogos (pt-BR + 13 locais) com 100% de cobertura; zero ausências, extras, vazios, divergências de parâmetros/plural; 1.058 chaves referenciadas, zero inexistentes.
- `node tools/i18n-core-test.js`: aprovado — seleção, metadados, plural `other`, conteúdo da interface e regressão.
- `node tools/i18n-content-roundtrip-test.js`: aprovado — conteúdo japonês aplicado ao catálogo real e retorno a pt-BR restaura o catálogo original.
- Testes específicos de `ru-RU`, `uk-UA`, `ro-RO`, `zh-CN`, `zh-TW` e `ko-KR`: aprovados.
- `node tools/i18n-flags-test.js`: aprovado — SVGs `CN` e `TW` disponíveis, distintos e offline.
- `python3 tools/i18n-font-audit.py`: aprovado — arquivos e glifos de teste Noto Sans JP/DotGothic16 confirmados.
- `node --check` para `ja-JP.js`, `flags.js` e `game.js`: aprovado. `python3 tools/i18n-lint-game.py`: `i18t(` dentro de string = 0.
- Chromium: splash japonês, seletor de 14 catálogos (pt-BR + 13 locais), ja-JP 100%, nomes nativos e bandeiras chinesas, modal de aparência japonês; `pageErrors: []`.

## Limitações

- `python3 tools/i18n-leak-scan.py ja-JP` foi tentado, mas excedeu o limite do ambiente e terminou com EPIPE. Não está contabilizado como aprovado. Como verificação complementar, uma varredura estática das 2.963 entradas não encontrou nenhuma das palavras/expressões portuguesas monitoradas; isso não substitui a varredura visual completa.
- A validação técnica não substitui revisão linguística/teológica integral por revisor nativo japonês.
- Não foi realizado build Android nem teste em aparelho físico, conforme o escopo combinado; a compilação ficará a cargo do responsável no Android Studio.
