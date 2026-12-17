# Engenharia de dados e automações no varejo

Quatro projetos que cobrem da chegada dos arquivos à conferência de uma promoção. Em cada case, mostro o problema, a decisão técnica e um exemplo pequeno que dá para conferir sem acessar dados reais.

| Case | Decisão que o projeto ajuda a tomar |
| --- | --- |
| [Consolidação de CSV, TXT e Excel em Parquet](consolidacao-parquet.md) | O lote está pronto para substituir a base anterior? |
| [Atualização incremental e virada de mês](atualizacao-incremental.md) | Quais arquivos atualizar e quando o mês pode ser fechado? |
| [Planejamento de orçamento promocional](planejamento-promocional.md) | Qual histórico serve de referência quando falta uma comparação direta? |
| [Auditoria de promoções por loja](auditoria-promocional.md) | Quais ofertas têm sobreposição e precisam de revisão? |

### Exemplos verificáveis

```sh
node --test exemplos.test.mjs
```

Os testes usam apenas APIs nativas do Node.js e dados fictícios. Validam exemplos de regras, não executam os sistemas originais. Os cases não contêm dados, código, credenciais, caminhos ou marcas da empresa.

Para ver como o funil é apresentado ao final do processo: [demo de fechamento promocional](https://felipegcms.github.io/fechamento-promocional-demo/).
