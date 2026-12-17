# Consolidação de CSV, TXT e Excel em Parquet

**Problema.** Bases que chegam de fontes diferentes não seguem necessariamente o mesmo delimitador, codificação ou tipo de coluna. Tratar um identificador como número pode fazer duas tabelas deixarem de se cruzar.

**Decisão.** Separar a leitura e a padronização da consolidação. Usar Python e Polars para selecionar as colunas necessárias cedo na leitura e gravar o resultado em Parquet. A saída anterior só deve ser substituída depois de validar o novo lote.

## Fluxo

1. Identificar formato, separador e codificação; se o arquivo não puder ser lido, registrar a causa.
2. Padronizar nomes e tipos. Identificadores entram como texto; valores monetários são tratados separadamente.
3. Conferir colunas obrigatórias e contagens, consolidar e gravar em um arquivo temporário.
4. Após a validação, publicar o novo arquivo. Registrar as contagens e as exclusões do lote.

**Exemplo fictício.** A loja `000417` precisa continuar `000417`. Se a origem já entregou `417` sem máscara nem cadastro de referência, não inventar zeros. Uma questão diferente é um valor monetário americano como `1,234.56`: ele precisa ser convertido de acordo com o formato declarado da origem.

[Voltar ao índice](README.md)
