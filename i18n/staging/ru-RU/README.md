# Localização russa — ru-RU (100% concluída nesta etapa)

## Estado

- Locale: `ru-RU` — **2.963/2.963 chaves (100%)**.
- Idioma-base de significado: `pt-BR`; os demais catálogos existentes foram usados apenas como apoio de contexto/terminologia.
- `ro-RO` permanece oficialmente `complete`, conforme aprovação do responsável pelo projeto.
- O russo está consolidado em `i18n/locales/ru-RU.js`, com `meta.status: "complete"`, e foi adicionado ao seletor de idiomas para permitir o teste do responsável pelo projeto.
- O responsável pelo projeto testou e aprovou o russo. As etapas `uk-UA` e `zh-CN` também foram concluídas; a fila agora segue para `zh-TW`.
- Não foi realizado build Android; o projeto será compilado posteriormente pelo responsável no Android Studio.

## Escopo traduzido

A localização inclui todas as 2.963 entradas do catálogo: interface/sistema, biblioteca, heróis, histórias, skins, armas, dons/passivas, habilidades ativas, inimigos, chefes, eventos, conquistas, referências bíblicas, versículos, notas de versão, dicas e **todas as evoluções** (caminhos básicos, nós de maestria e Evoluções Supremas).

Os 21 lotes anteriores contêm 2.372 chaves; `batch-22-final-evolutions.json` contém as 591 chaves finais. O catálogo foi consolidado e refinado, mantendo 2.963 chaves únicas sem pendências. `merged-translations.json` consolida exatamente as 2.963 entradas.

## Terminologia

Consulte `TERMS.md`. Termos centrais: `Вера` para a mecânica de Fé; `Здоровье` para a barra de vida (Salvação no texto-base); `Монеты` para moedas; `Высшая эволюция` para Evolução Suprema; `Вечное бдение` para Vigília Eterna. Nomes e referências bíblicas seguem as formas russas consagradas e a convenção de referências já usada no catálogo.

## Validações executadas

- `node tools/i18n-staging-check.js ru-RU` — 2.963/2.963, sem chave duplicada/inexistente, texto vazio, divergência de placeholders ou erro estrutural detectado.
- `node tools/i18n-audit.js` — cobertura integral dos catálogos registrados, incluindo `ru-RU` e `ro-RO`.
- `node tools/i18n-core-test.js` — testes do núcleo, incluindo pluralização russa e Unicode/cirílico.
- `node tools/i18n-content-roundtrip-test.js` — integridade do catálogo de conteúdo e aplicação de localização em runtime.
- `node tools/i18n-ro-test.js` — testes específicos do romeno aprovado.
- `node tools/i18n-ru-test.js` — testes específicos do runtime russo, seletor, atributos regionais, campos de conteúdo e evoluções.
- Chromium desktop — smoke test da tela principal e Configurações > Idioma; nove idiomas localizados mais pt-BR, todos com 100%, e sem erros JavaScript de página.

A auditoria estrutural confirma integridade, presença de chaves e placeholders; ela não substitui revisão humana nativa. Recomenda-se que o responsável teste o idioma no jogo e reporte correções de naturalidade/terminologia antes de iniciar `uk-UA`.

## Compilação Android

Fora do escopo desta etapa. O pacote contém os arquivos do projeto web e as fontes locais; não inclui build APK nem a pasta `android/` necessária ao Android Studio.
