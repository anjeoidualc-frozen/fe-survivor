# Fé Survivor — conclusão da localização id-ID

**Idioma:** Bahasa Indonesia (`id-ID`)  
**Estado:** `complete`  
**Cobertura:** 2.963 / 2.963 chaves (100%)  
**Pendências:** 0  
**Catálogos do projeto:** 15, contando o pt-BR como idioma-base.

## Escopo concluído

Foram incorporadas as 444 chaves que restavam no staging de 85,02%, concentradas em caminhos de evolução de armas, passivas e habilidades ativas, Evoluções Supremas e marcos de Maestria. A integração preserva os identificadores, os efeitos, os valores, os placeholders e as referências bíblicas.

O catálogo fica registrado em `i18n/locales/id-ID.js`, com `meta.status: "complete"`, nome nativo `Bahasa Indonesia`, locale regional `id-ID` e bandeira `ID`. A bandeira é um SVG local em `i18n/flags.js`, com faixa vermelha sobre branca. A categoria plural utilizada por `Intl.PluralRules("id-ID")` é `other`; a família local Inter cobre o alfabeto latino.

Os 17 lotes de tradução, o catálogo plano consolidado, o manifesto e o glossário estão preservados em `i18n/staging/id-ID/`.

## Validações executadas

- `node --check i18n/locales/id-ID.js`: aprovado.
- `node tools/i18n-staging-check.js id-ID`: aprovado — 17 lotes, 2.963/2.963 entradas, sem chaves duplicadas/inexistentes, valores vazios, divergências de placeholders ou falhas na regra `+N`.
- `node tools/i18n-core-test.js`: aprovado — 15 idiomas no seletor, `id-ID` com 100%, plural `other` e cobertura integral.
- `node tools/i18n-content-roundtrip-test.js`: aprovado — arma, herói, perfil, evoluções, referências bíblicas, evolução suprema, bônus numéricos e Maestria aplicados; o retorno a pt-BR restaura o catálogo-base.
- `node tools/i18n-flags-test.js`: aprovado — bandeiras CN, TW e ID disponíveis e diferenciadas.
- `python3 -I tools/i18n-font-audit.py`: aprovado — fontes locais e glifos regionais cobertos.
- Testes de regressão `ro-RO`, `ru-RU`, `uk-UA`, `zh-CN`, `zh-TW` e `ko-KR`: aprovados.
- `node tools/i18n-audit.js`: aprovado — 15 catálogos, todos com 2.963/2.963 chaves; nenhuma chave faltante/excedente/vazia ou divergência de parâmetros/pluralização. As 1.058 chaves referenciadas no código existem em todos os catálogos.
- Smoke test Chromium: splash em Bahasa Indonesia, seletor de produção com os 15 idiomas a 100%, bandeira ID visível, modal de aparência em indonésio e `pageErrors: []`.

## Limitações

A validação estrutural e o smoke test de interface não substituem revisão linguística integral por revisor nativo de Bahasa Indonesia. A varredura ampla de todos os textos apresentados durante uma partida não foi concluída nesta etapa. Não houve compilação Android nem teste em aparelho físico, conforme o escopo acordado.

## Estado final

Com `id-ID`, o projeto totaliza 15 idiomas: `pt-BR` como base e 14 localizações completas. O idioma está disponível no seletor normal de produção.
