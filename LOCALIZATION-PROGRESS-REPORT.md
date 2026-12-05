# Fé Survivor — relatório técnico de localização

**Estado geral:** `ro-RO`, `ru-RU` e `uk-UA` estão completos. O romeno foi confirmado pelo responsável; o russo foi testado e aprovado; o ucraniano foi concluído nesta etapa e passou nas auditorias estruturais e de runtime.

## Idiomas no projeto

Os catálogos `pt-BR`, `en-US`, `es-419`, `de-DE`, `fr-FR`, `it-IT`, `nl-NL`, `ro-RO`, `ru-RU` e `uk-UA` estão presentes no projeto. Os nove idiomas não-base aparecem no seletor com `status: "complete"` e cobertura estrutural de 100%. O idioma padrão permanece `pt-BR`.

## Etapa ucraniana — `uk-UA`

| Métrica | Resultado |
|---|---:|
| Total de chaves-base | 2.963 |
| Traduções concluídas | **2.963** |
| Cobertura | **100%** |
| Pendências | **0** |
| Lotes de trabalho preservados | 23 |
| Lote final | 444 entradas de evoluções |
| Estado | `complete` — integrado ao runtime |

A tradução ucraniana foi desenvolvida independentemente; não houve cópia mecânica do catálogo russo. Foram concluídas as 444 entradas restantes de caminhos de evolução, Evoluções Supremas e marcos de Maestria.

### Terminologia principal

- Fé como recurso: `Віра`.
- Saúde/vida do jogo (campo denominado Salvação no catálogo-base): `здоров’я`.
- Partida/run: `забіг`.
- Maestria: `Майстерність`.
- Evolução Suprema: `Вища еволюція`.
- Dons/passivas: `Дари`.
- Arca da Aliança: `Ковчег Завіту`.
- Vigília Eterna: `Вічне чування`.
- Amanhecer: `Світанок`.

### Arquivos principais

- `i18n/locales/uk-UA.js`: catálogo runtime completo, registrado com `status: "complete"`.
- `index.html`: carrega `uk-UA.js` após `ru-RU.js`.
- `i18n/staging/uk-UA/`: preserva os 23 lotes, manifesto, README e glossário.
- `i18n/GLOSSARY.md` e `i18n/README.md`: documentação geral atualizada.
- `tools/i18n-core-test.js` e `tools/i18n-content-roundtrip-test.js`: incluem casos de `uk-UA`.

## Testes e auditorias executados

- `node tools/i18n-staging-check.js uk-UA`: aprovado, 2.963/2.963 (100%), sem pendências, duplicatas, chaves desconhecidas, valores vazios ou divergências detectadas.
- `node tools/i18n-core-test.js`: aprovado; registro, seleção, preferência, metadados regionais e pluralização ucraniana (`one`, `few`, `many`, `other`).
- `node tools/i18n-content-roundtrip-test.js`: aprovado; armas, evoluções, Maestria, catálogo de conteúdo e restauração para `pt-BR`.
- `node tools/i18n-uk-test.js`: aprovado; registro de `uk-UA`, seletor, cobertura, pluralização, bandeira, glifos presentes no catálogo e conteúdo de runtime.
- `node tools/i18n-ru-test.js`: aprovado; regressão do russo.
- `node tools/i18n-ro-test.js`: aprovado; regressão do romeno.
- `node tools/i18n-audit.js`: aprovado; dez catálogos (incluindo `pt-BR`) com 2.963 chaves, sem ausências, excedentes, valores vazios, divergências de parâmetros ou problemas de plural auditados.
- `python3 tools/i18n-font-audit.py`: aprovado; Inter cobre cirílico e as letras ucranianas `Ґ Є І Ї`; fallback de Pixelify Sans para Inter está previsto. Noto Sans SC/TC/KR/JP e demais fontes locais permanecem disponíveis.
- Smoke test Chromium `uk-UA`: splash, Configurações > Idioma e modal de aparência mostraram textos ucranianos; a grade exibiu pt-BR e os nove idiomas localizados, todos com 100%; zero erros JavaScript de página.
- A varredura ampla de possíveis resíduos de português em todas as telas (`i18n-leak-scan.py`) excedeu o limite de execução do ambiente e não foi contabilizada como aprovada.

## Escopo e limitações

- Nenhuma mecânica, balanceamento, IDs, números ou comportamento do jogo foi intencionalmente alterado; as mudanças de runtime são de localização e registro do idioma.
- Não foi feito build Android, conforme orientação do responsável pelo projeto; a compilação será executada por ele no Android Studio.
- A aprovação estrutural e os testes automatizados não equivalem a uma revisão integral por revisor nativo. O teste no jogo e a curadoria linguística final do responsável continuam recomendados.
- Nenhuma localização após `uk-UA` foi iniciada. Próxima etapa da fila: `zh-CN`, somente após autorização.
