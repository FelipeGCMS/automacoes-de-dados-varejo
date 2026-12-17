# Auditoria de promoções por loja

**Problema.** Ao preparar um lote, duas promoções diferentes podem atingir o mesmo produto, na mesma loja e em datas que se sobrepõem. Comparar apenas os títulos ou olhar só o total da rede não resolve o problema.

**Decisão.** Cruzar loja, token completo do produto e intervalo de vigência. Quando houver sobreposição, mostrar os dois registros lado a lado para comparar datas, preço, reembolso e orçamento. Um campo ausente deve aparecer como inconclusivo, não como zero.

## Exemplo fictício

- Oferta A: loja L01, produto X, de 10 a 15.
- Oferta B: mesma loja e produto, de 14 a 18. Sinalizar os dias 14 e 15.
- Oferta C: mesmo produto em L02. Não sinalizar como conflito de L01.

O resultado apoia a conferência de lotes e materiais. Não altera ofertas automaticamente.

[Voltar ao índice](README.md)
