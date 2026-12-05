# Fé Survivor — relatório técnico de internacionalização

**Estado atual:** os 14 idiomas localizados estão concluídos (`en-US`, `es-419`, `fr-FR`, `de-DE`, `it-IT`, `nl-NL`, `ro-RO`, `ru-RU`, `uk-UA`, `zh-CN`, `zh-TW`, `ko-KR`, `ja-JP` e `id-ID`). Com `pt-BR` como catálogo-base, o projeto totaliza **15 idiomas**, todos com **2.963/2.963 chaves** e `status: "complete"`.

## Estado atual de catálogos

- Total de catálogos registrados: 15 (pt-BR + 14 idiomas localizados).
- Catálogos completos: 15, todos com 2.963/2.963 chaves.
- `id-ID` (Bahasa Indonesia): 2.963 traduções próprias, 0 pendências, 100% de cobertura; disponível no seletor normal.
- Bandeira Indonésia: `ID` em SVG local em `i18n/flags.js`, faixa vermelha sobre branca, testada junto com `CN` e `TW`.

## Etapa zh-CN — chinês simplificado

| Métrica | Resultado |
|---|---:|
| Total de chaves-base | 2.963 |
| Traduções concluídas | **2.963** |
| Cobertura | **100%** |
| Pendências | **0** |
| Lotes preservados | 18 |
| Estado | `complete` — registrado no runtime e visível no seletor |

### Escopo

Menus, configurações, HUD, mensagens, heróis e histórias, aparências, armas, passivas, habilidades ativas, evoluções, inimigos, chefes, conquistas, versículos, biblioteca, perfil, mundos, evento sazonal, dicas e notas de versão. O catálogo de zh-CN foi desenvolvido como chinês simplificado e não será reutilizado como zh-TW.

### Terminologia principal

- Fé como recurso: `信心`.
- Saúde/vida (campo denominado Salvação no catálogo-base): `生命值`.
- Graça: `恩典`.
- Bênção: `祝福`.
- Dons/passivas: `恩赐`.
- Arca da Aliança: `约柜`.
- Pão da Vida: `生命之粮`.
- Evolução Suprema: `至高进化`.
- Maestria: `精通`.
- Vigília Eterna: `永恒守望`.
- Lúcifer: `路西法`.

### Arquivos da etapa

- `i18n/locales/zh-CN.js`: catálogo de runtime, registrado com `status: "complete"`.
- `index.html`: carrega `zh-CN.js` após os demais catálogos.
- `i18n/staging/zh-CN/`: 18 lotes, `manifest.json`, README e glossário.
- `i18n/GLOSSARY.md` e `i18n/README.md`: documentos gerais atualizados.
- `style.css`: incorpora as quatro alterações CSS solicitadas pelo responsável.
- `tools/i18n-core-test.js`, `tools/i18n-content-roundtrip-test.js` e `tools/i18n-check-ui.py`: atualizados para testar zh-CN.

### Alterações CSS solicitadas

- `.skin-card` em telas de baixa altura: `flex-basis: 160px` e `width: 100%`.
- Grade `.subscreen-panel.wide-prep #prepH .hero-list`: três colunas (`repeat(3, minmax(0, 1fr))`).
- `#bootTxt`: `font-size: clamp(11px, 3.4vw, 16px)`, `margin-bottom: 12px`, `font-weight: 800` e `text-shadow: 2px 2px #000`.
- `.boot-tap`: `font-weight: 800` e `text-shadow: 2px 2px #000`, preservando o restante da declaração solicitada.

### Validações executadas

- `node tools/i18n-staging-check.js zh-CN`: aprovado — 18 lotes, 2.963/2.963 chaves, sem duplicatas, ausências, textos vazios, divergências de placeholders ou falhas na regra `+N`.
- `node tools/i18n-core-test.js`: aprovado — registro, seleção, metadados regionais, persistência, `Intl.PluralRules("zh-CN")` (`other`) e regressão dos outros idiomas.
- `node tools/i18n-content-roundtrip-test.js`: aprovado — armas, heróis, perfil, mundo, versículo, validação do catálogo e retorno a `pt-BR`.
- `node tools/i18n-audit.js`: aprovado — 13 catálogos com 100% de cobertura; 1.058 chaves referenciadas sem inexistências.
- `python3 tools/i18n-font-audit.py`: aprovado — arquivos e glifos locais; `Noto Sans SC` validada para chinês simplificado.
- `node tools/i18n-ru-test.js`, `node tools/i18n-uk-test.js` e `node tools/i18n-ro-test.js`: aprovados.
- Smoke test Chromium zh-CN: splash, seletor de idiomas e modal de aparência exibiram chinês simplificado; 13 idiomas (incluindo pt-BR) listados com 100%; `pageErrors: []`.
- CSS solicitado: comparação do `style.css` atualizado com a folha CSS recebida confirmou as quatro modificações.

## Limitações registradas

- A varredura de textos visíveis em múltiplas telas (`python3 tools/i18n-leak-scan.py zh-CN`) excedeu o limite de execução de 60 segundos; não está contabilizada como aprovada. Uma varredura estática do catálogo completo procurou palavras e diacríticos portugueses e encontrou apenas oito ocorrências previstas do nome da marca `Fé Survivor`, sem resíduos de frases em português.
- A revisão estrutural e o smoke test não substituem revisão linguística e teológica integral por revisor nativo de chinês. A curadoria humana no jogo é recomendada, especialmente para nomes bíblicos, textos longos e referências.
- Não foi realizado build Android, conforme combinado; o responsável pelo projeto fará a compilação no Android Studio.

## Próxima etapa (registro histórico após zh-CN)

Naquele momento, `ko-KR` estava previsto e ainda não tinha sido iniciado. O registro foi superado pela conclusão posterior do coreano, documentada ao final deste relatório.


## Etapa zh-TW — marco de curadoria de 90,01% (histórico, superado)

- Estado naquele marco: `draft`; este registro foi superado pela conclusão posterior.
- Cobertura naquele marco: **2,667/2,963 (90.01%)**.
- Pendências: **296** chaves, concentradas no restante dos caminhos de evolução.
- Catálogo naquela etapa: `i18n/locales/zh-TW.js`; depois foi promovido a `complete`.
- Staging: `i18n/staging/zh-TW/`, com lotes, catálogo plano, manifesto, glossário e CSV de curadoria.
- Fonte tipográfica: `Noto Sans TC`; os seletores regionais já existiam no CSS e na pilha de fontes do canvas.
- O catálogo utiliza vocabulário de Taiwan, como 設定、遊戲、帳號、滑鼠、螢幕、網路、軟體、影格率 e 爆擊.
- A etapa foi pausada em 90,01% para curadoria; após a autorização do responsável, as 296 chaves foram concluídas e o catálogo foi promovido a `complete`.


## Etapa zh-TW — concluída

- Estado: `complete`, visível no seletor de idiomas.
- Cobertura: **2.963/2.963 chaves (100%)**; 296 entradas finais de evoluções concluídas.
- Lote adicional: `i18n/staging/zh-TW/batch-19-evolution-completion.json`.
- Fonte: `Noto Sans TC`, instalada localmente.
- Validações: chaves, placeholders, valores não vazios, testes de runtime e interface.
- Ressalva: validação técnica não equivale a revisão integral por tradutor nativo de Taiwan.
- Próxima etapa prevista: `ko-KR`; não iniciada neste pacote.

### Validação final de `zh-TW` (2026-12-05)

- `node tools/i18n-staging-check.js zh-TW`: aprovado — 19 lotes, **2.963/2.963** chaves, sem pendências.
- `node tools/i18n-audit.js`: aprovado — 12 catálogos com 100% de cobertura, zero ausências/extras/vazias/divergências de parâmetros ou plural; 1.058 chaves referenciadas no código, zero inexistentes.
- `node tools/i18n-core-test.js`: aprovado com `zh-TW` registrado e visível em produção, categoria de plural `other` e regressão dos outros idiomas.
- `node tools/i18n-content-roundtrip-test.js`: aprovado; adicionados testes de arma, evolução passiva, Evolução Suprema e referência bíblica em zh-TW; catálogo de conteúdo válido.
- `node tools/i18n-zh-TW-test.js`, `node tools/i18n-ru-test.js`, `node tools/i18n-uk-test.js`, `node tools/i18n-ro-test.js` e `node tools/i18n-zh-CN-test.js`: aprovados.
- `python3 tools/i18n-font-audit.py`: aprovado; Noto Sans TC e conjunto de glifos de teste validados.
- Chromium (`tools/i18n-check-ui.py`, locale `zh-TW`): splash e interface em chinês tradicional, seletor com 12 catálogos exibindo 100%, modal de aparência aberto; `pageErrors: []`.
- As quatro regras CSS solicitadas anteriormente foram verificadas no `style.css` final.

**Limitações:** validação técnica e smoke test não equivalem à revisão integral por tradutor nativo de Taiwan. Não foi feita compilação Android nem teste em aparelho físico, conforme o escopo acordado. A varredura ampla de resíduos de português em múltiplas telas não foi executada nesta etapa.

## Etapa corrente — ko-KR em curadoria (85,02%)

- Estado: `draft`; registrado no runtime, mas oculto do seletor normal.
- Cobertura: **2.519/2.963 chaves (85,02%)**; 444 pendentes, concentradas em caminhos de evolução.
- Staging: `i18n/staging/ko-KR/`, 18 lotes, catálogo plano, manifesto, glossário e tabela CSV.
- Fonte: `Noto Sans KR`; fonte local auditada, @font-face e glifos Hangul de teste aprovados.
- Terminologia: 신앙 (Fé), 생명력 (vida), 은혜 (Graça), 축복 (Bênção), 은사 (dons/passivas), 언약궤 (Arca da Aliança), 궁극 진화 (Evolução Suprema), 숙련도 (Maestria).
- `index.html` carrega `ko-KR.js`; o idioma só fica disponível para testes com `?i18nDrafts`. A bandeira KR foi adicionada a `i18n/flags.js`.
- Validação: staging, runtime de draft, núcleo i18n, ida/volta do conteúdo, regressão dos cinco idiomas anteriores, fontes e smoke test Chromium aprovados.
- Próxima ação: aguardar curadoria; depois, autorização para completar as 444 chaves restantes.


## ko-KR — concluído (100%)

- Status runtime: `complete`; disponível no seletor normal.
- Cobertura: **2.963/2.963 chaves (100%)**; pendências: 0.
- Inclui todas as evoluções de armas, passivas, habilidades ativas, 20 Evoluções Supremas e três marcos de Maestria.
- Staging definitivo: `i18n/staging/ko-KR/`, 18 lotes completos, catálogo plano, manifesto, glossário e README.
- Fonte local: `Noto Sans KR`; sem dependência de internet.
- Termos centrais: 신앙 (Fé), 생명력 (vida), 은혜 (Graça), 축복 (Bênção), 은사 (dons/passivas), 언약궤 (Arca da Aliança), 궁극 진화 (Evolução Suprema), 숙련도 (Maestria).
- Registro histórico: `ja-JP` ainda não havia sido iniciada naquele ponto; sua conclusão está documentada na seção final deste relatório.


## Estado consolidado após ko-KR (2026-12-05)

- Idiomas localizados completos: `en-US`, `es-419`, `fr-FR`, `de-DE`, `it-IT`, `nl-NL`, `ro-RO`, `ru-RU`, `uk-UA`, `zh-CN`, `zh-TW` e `ko-KR` — todos com **2.963/2.963 chaves**.
- Catálogos auditados: 13 no total, incluindo `pt-BR`; zero chaves faltantes, excedentes ou vazias e zero divergências de placeholders/pluralização.
- Localização final da sequência: `ja-JP`, concluída com 2.963/2.963 chaves.
- Não foi realizada compilação Android, conforme escopo acordado.


## Estado consolidado após ja-JP (2026-12-05)

- Idiomas localizados completos: `en-US`, `es-419`, `fr-FR`, `de-DE`, `it-IT`, `nl-NL`, `ro-RO`, `ru-RU`, `uk-UA`, `zh-CN`, `zh-TW`, `ko-KR` e `ja-JP`; todos com 2.963/2.963 chaves e `status: "complete"`.
- Catálogos: 14 no total, contando `pt-BR` como base e 13 idiomas localizados.
- `ja-JP` usa `Noto Sans JP` como fonte principal e `DotGothic16` como alternativa pixel para elementos curtos.
- Bandeiras chinesas: `zh-CN` mantém `CN`; `zh-TW` agora tem o SVG local `TW` em `i18n/flags.js`, com nomes nativos e famílias tipográficas regionais independentes.
- A sequência definida no documento original foi concluída: russo, ucraniano, chinês simplificado, chinês tradicional, coreano e japonês.
- Não foi realizado build Android, conforme o escopo acordado.


## Validação final de ja-JP e bandeiras chinesas (2026-12-05)

- `node tools/i18n-staging-check.js ja-JP`: aprovado — 2 lotes de auditoria, 2.963/2.963 chaves, zero pendências, placeholders preservados e regra `+N` aprovada.
- `node tools/i18n-audit.js`: aprovado — 14 catálogos (pt-BR + treze idiomas localizados) com 100% de cobertura, sem chaves ausentes/excedentes/vazias ou divergências de placeholders/plural; 1.058 chaves referenciadas no código, zero inexistentes.
- `node tools/i18n-core-test.js`: aprovado — japonês registrado, visível em produção, `Intl.PluralRules(ja-JP)` usando `other`, metadados e textos de interface/evolução validados.
- `node tools/i18n-content-roundtrip-test.js`: aprovado — arma, evolução de arma e passiva, Evolução Suprema e referência bíblica japonesa aplicadas ao catálogo real; retorno a pt-BR restaura o catálogo-base.
- Testes específicos `ru-RU`, `uk-UA`, `ro-RO`, `zh-CN`, `zh-TW` e `ko-KR`: aprovados após a inclusão do japonês.
- `node tools/i18n-flags-test.js`: aprovado — `CN` e `TW` têm SVG local e cores regionais distintas. A bandeira `TW` foi adicionada porque o locale `zh-TW` já a referenciava, mas o desenho ainda não existia em `flags.js`.
- `python3 tools/i18n-font-audit.py`: aprovado — fontes locais e glifos de teste de Noto Sans JP e DotGothic16 confirmados. `Noto Sans JP` foi priorizada para leitura geral; DotGothic16 permanece como alternativa pixel.
- `node --check` em `ja-JP.js`, `flags.js` e `game.js`: aprovado. `python3 tools/i18n-lint-game.py`: zero ocorrências de `i18t(` dentro de strings.
- Smoke test Chromium (`python3 -I tools/i18n-check-ui.py . ja-JP ...`): splash japonês, seletor com 14 catálogos (pt-BR + treze idiomas), `ja-JP` 100%, nomes nativos chineses, bandeiras CN/TW visíveis, modal de skin japonês e `pageErrors: []`.

**Limitação:** `python3 tools/i18n-leak-scan.py ja-JP` não concluiu; o processo excedeu o limite do ambiente e terminou com EPIPE. Não contabilizado como aprovado. Não houve build Android nem teste em aparelho físico, conforme escopo. A revisão linguística integral por revisor nativo japonês continua recomendada.

- Checagem estática complementar do catálogo `ja-JP`: 0 ocorrências dos padrões de palavras e diacríticos portugueses verificados; o leak scan visual ampliado, porém, não concluiu e continua marcado como não aprovado.


## Etapa concluída — id-ID (Bahasa Indonesia)

- Locale: `id-ID`; nome nativo: `Bahasa Indonesia`; `status: "complete"`; disponível no seletor normal.
- Cobertura: **2.963/2.963 (100%)**; 0 chaves pendentes.
- 17 lotes preservados: configurações/UI (120), UI/gameplay (140), HUD/heróis/modos/loja (150), loja/perfil (159), biblioteca/ranking/estatísticas (186), runas/desafio/ajuda (175), tutorial/compartilhamento/cloud/Natal (132), heróis (202), armas (160), passivas/ativas (87), inimigos/chefes (157), biblioteca/mundos/dicas (155), conquistas/versículos (228), histórias/aparências (149), notas de versão (52), início das evoluções (267) e conclusão das evoluções (444).
- Terminologia principal: `Iman` (Fé), `Nyawa` (vida), `Anugerah` (Graça), `Berkat` (Bênção), `Karunia` (dons/passivas), `Tabut Perjanjian` (Arca da Aliança), `Evolusi Tertinggi` (Evolução Suprema) e `Penguasaan` (Maestria).
- `Intl.PluralRules("id-ID")`: categoria `other`. Fonte: Inter local e fallback sans-serif; não requer nova família tipográfica.
- Bandeira: `ID` registrada em `i18n/flags.js` como SVG 30×20 local, com vermelho na metade superior e branco na inferior.
- `index.html` carrega `i18n/locales/id-ID.js`; todas as chaves estão traduzidas no catálogo e não dependem de fallback para pt-BR.

### Validações realizadas em id-ID

- `node tools/i18n-staging-check.js id-ID`: aprovado — 17 lotes, 2.963/2.963 (100%), sem duplicatas, valores vazios, placeholders divergentes ou falhas na regra `+N`.
- `node tools/i18n-flags-test.js`: aprovado — CN, TW e ID disponíveis; cores regionais verificadas.
- `node tools/i18n-core-test.js`: aprovado — id-ID completo é oferecido no seletor, usa `other`, aplica textos Bahasa e cobre todas as 2.963 chaves.
- `node tools/i18n-content-roundtrip-test.js`: aprovado — arma, herói, perfil, caminho de evolução, evolução suprema, referências e Maestria aplicados; retorno a pt-BR restaura o catálogo-base.
- `node tools/i18n-audit.js`: aprovado — 15 catálogos (pt-BR + 14 idiomas localizados), todos com cobertura de 100%, sem ausências/extras/vazias ou divergências de parâmetros/pluralização. As 1.058 chaves referenciadas no código existem em todos os catálogos.
- Smoke test visual Chromium: seletor de produção mostra `Bahasa Indonesia` a 100%, bandeira ID visível, modal de aparência em indonésio e `pageErrors: []`.

**Limitações:** validação estrutural e smoke test não substituem revisão linguística integral por falante/revisor nativo de Bahasa Indonesia. Não foi realizada compilação Android, conforme o escopo acordado. A varredura ampla de resíduos em todas as telas não foi executada integralmente nesta etapa.
