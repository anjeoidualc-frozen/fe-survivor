# Fé Survivor — Română (România) (`ro-RO`)

## Estado da localização

**Catálogo textual completo para revisão: 2.942 de 2.942 chaves (100%).** O idioma permanece com `status: "draft"` porque a verificação de cobertura e integridade não substitui a revisão tipográfica, visual e funcional no Android.

| Área | Chaves | Estado |
|---|---:|---|
| Interface, menus, configurações, notificações e sistemas | 1.041 | Traduzidas e auditadas |
| Conteúdo do jogo: heróis, armas, dons, inimigos, chefes, histórias, aparências, evoluções, conquistas e versículos | 1.901 | Traduzidas e auditadas |
| **Total** | **2.942** | **100% de cobertura** |

### Auditoria realizada

Executado no projeto extraído:

```bash
node tools/i18n-audit.js
```

Resultado para `ro-RO`:

- Cobertura: 100%.
- Chaves ausentes, extras ou vazias: 0.
- Divergências de parâmetros: 0.
- Erros de categorias de plural: 0.
- Chaves referenciadas pelo código sem tradução: 0 (1.037 referências verificadas no projeto).
- Auditoria oficial: **APROVADA**.

Os ramos numéricos foram mantidos como objetos com chaves numéricas em texto, conforme a estrutura real do catálogo do projeto. Não são arrays JavaScript.

## Pacotes e arquivos

- `i18n/locales/ro-RO.js` — catálogo integrado ao mecanismo FEI18N.
- `ro-RO-batch-*.json` — lotes da interface, incluindo a complementação final.
- `ro-RO-content-*.json` — lotes do catálogo de conteúdo.
- `build_ro_locale.py` — script reprodutível que combina os lotes, valida parâmetros e gera o locale.

O arquivo `index.html` inclui o carregamento de `i18n/locales/ro-RO.js`. Como o locale está em `draft`, ele não aparece para jogadores na configuração normal. Para teste local, abra a build com `?i18nDrafts` na URL e escolha **Română (România)**.

## Pendências antes de produção

1. **Fontes Latin Extended:** as fontes incorporadas atualmente são subconjuntos Latin e não cobrem todos os caracteres romenos necessários, sobretudo `ă`, `ș`, `ț` e suas maiúsculas em algumas famílias. Incorporar variantes Latin Extended licenciadas de Pixelify Sans, Inter e Press Start 2P, ou ajustar os fallbacks tipográficos após validar a aparência.
2. **Teste visual:** verificar menus, HUD, Biblioteca, cartões de bênçãos, textos longos, quebras e botões em telas de 16:9 e proporções móveis.
3. **Teste Android WebView:** confirmar diacríticos, fontes, persistência do idioma, troca de locale, funcionamento offline e nenhuma regressão no save.
4. **Revisão nativa:** pedir revisão final a um falante nativo de romeno, especialmente para terminologia bíblica e frases com tom teológico.
5. Só depois dessas etapas alterar `status: "draft"` para `status: "complete"`.

## Política dos textos bíblicos

Os trechos romenos deste pacote foram traduzidos para o jogo a partir dos textos-fonte ingleses existentes no catálogo, mantendo as referências bíblicas e o sentido dos excertos. Eles **não devem ser descritos como transcrições integrais de uma edição romena publicada**. Há páginas de versões romenas com declarações de direitos diferentes; não substituir o conteúdo por cópia de uma edição específica sem confirmar a licença exata dessa versão.

João 3:16 foi usado como referência de estilo durante a retomada, não como autorização para reproduzir uma edição moderna inteira.

## Terminologia-base

| Conceito do jogo | Romeno (`ro-RO`) | Observação |
|---|---|---|
| Faith (XP) | Credință | Experiência do jogador; não confundir com HP |
| Salvation / HP | Viață | Vida/saúde do herói na interface |
| Coins | Monede | Moedas comuns |
| Blessing | Binecuvântare | Carta escolhida ao subir de nível |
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

## Lotes incluídos

- Interface: lotes 01–36.
- Conteúdo: lotes 01–15.

O locale final é gerado diretamente da árvore-base `pt-BR`, com a mesma estrutura de listas, objetos e plurais esperada por `FEI18N`.
