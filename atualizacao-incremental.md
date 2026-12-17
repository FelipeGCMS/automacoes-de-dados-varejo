# Atualização incremental e virada de mês

**Problema.** Uma fonte chega antes da outra. Na virada de mês, um arquivo disponível ou sincronizado ainda pode conter dados do mês anterior.

**Decisão.** Separar a competência real do arquivo de sua data de modificação. Reprocessar o mês atual e o anterior quando houver insumos válidos, preservando os meses fechados. Mostrar de onde veio cada extração e até que data ela cobre.

## Exemplo fictício

| Situação | Comportamento esperado |
| --- | --- |
| Só o movimento de janeiro chegou | Manter a prévia interna como parcial; não liberar a entrega final de janeiro. |
| Os dois insumos chegaram, mas cobrem datas diferentes | Exibir os dois cortes e conciliar a janela antes de fechar. |
| Janeiro foi fechado | Dezembro segue como mês anterior, mas não entra no acumulado do novo ano. |

**Automação.** A execução registra o que foi atualizado, preservado ou rejeitado. Um cadastro reaproveitado deve trazer a informação de origem; ele não substitui um movimento mensal ausente.

[Voltar ao índice](README.md)
