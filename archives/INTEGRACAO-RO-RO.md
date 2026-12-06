# Integração do locale `ro-RO`

Este patch foi montado sobre os arquivos web v0.71 fornecidos no projeto. Ele não inclui os binários de fontes nem altera a pasta `fonts/`.

## Arquivos

- `i18n/locales/ro-RO.js`: catálogo romeno completo (2.942 chaves) com `status: "draft"`.
- `index.html`: inclui o script do locale depois de `nl-NL.js`.
- `i18n/README.md` e `i18n/GLOSSARY.md`: documentação e glossário atualizados.
- `tools/i18n-ro-test.js`: testes isolados de ativação draft, textos, plural e formatação.
- `tools/i18n-content-roundtrip-test.js`: round-trip inclui testes para conteúdo em romeno.
- `tools/i18n-leak-scan.py`: reconhecimento de `ro-RO` na varredura e regex focada em resíduos portugueses.
- `AUDIT-RESULT.txt`: resultado da auditoria oficial.

## Aplicar

Extraia o ZIP na raiz da pasta web (`www/`), preservando a estrutura. Revise os conflitos antes de substituir arquivos. Não sobrescreva nem remova a pasta `fonts/`.

## Testar

Na raiz do projeto web, execute:

```bash
node tools/i18n-audit.js
node tools/i18n-ro-test.js
node tools/i18n-content-roundtrip-test.js
```

Para visualizar o idioma, abra a build de teste com `?i18nDrafts` na URL e selecione **Română (România)**. Sem o parâmetro, o locale draft permanece oculto.

## Antes de liberar

Adicionar/validar fontes com cobertura Latin Extended para os caracteres romenos e testar Android WebView. Só então mudar `status: "draft"` para `status: "complete"`.
