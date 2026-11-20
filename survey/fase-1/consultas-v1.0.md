# Consultas por fonte

**Versão 1.0 · Protocolo SI Article**

A identifica reconciliação bancária e aplicação de pagamentos. B identifica protocolos de avaliação transferíveis de record linkage. Usar OR dentro de cada conceito e AND apenas onde indicado. Pesquisar separadamente e conservar a origem de cada resultado. A triagem aplica os idiomas e tipos elegíveis. A data final é 20 de novembro de 2026, sem limite inicial.

## OpenAlex · API Works

Método GET em `https://api.openalex.org/works`. O campo `title_and_abstract.search` pesquisa título e resumo. A ordenação predefinida é por relevância. Os seguintes comandos obtêm a primeira página. Repetir com `page=2`, `page=3` e seguintes, até exportar todos os resultados. Para volumes acima de 10 000, usar paginação por cursor se tiver acesso, ou dividir a consulta por intervalos de data sem sobreposição. Guardar as páginas brutas, o total e o número de IDs únicos. Manter os filtros iguais. O comando omite `select` para exportar os metadados disponíveis, incluindo o índice invertido do resumo. [Documentação OpenAlex](https://help.openalex.org/api/searching/) · [Referência da API](https://help.openalex.org/api/)

### A · Reconciliação bancária e pagamento–fatura

```bash
curl -fsS -G 'https://api.openalex.org/works' \
  --data-urlencode 'filter=title_and_abstract.search:("bank reconciliation" OR "bank account reconciliation" OR "bank statement reconciliation" OR "reconciliação bancária" OR "conciliação bancária" OR "conciliación bancaria" OR "rapprochement bancaire" OR "réconciliation bancaire") OR (("bank transaction" OR "bank statement" OR "bank feed" OR "extrato bancário" OR "extracto bancario" OR "relevé bancaire" OR payment OR remittance) AND (invoice OR "ledger entry" OR "accounting record" OR "registo contabilístico" OR "asiento contable" OR "écriture comptable" OR receivables OR "open items") AND (matching OR match OR reconciliation OR allocation OR "cash application")) OR ("payment-to-invoice" OR "invoice-to-payment" OR "payment invoice matching" OR "matching invoices to payments") OR ("financial reconciliation" OR "automated account reconciliation" OR "general ledger reconciliation") OR ("account reconciliation" AND (transaction OR accounting OR ledger OR payment OR invoice) AND (matching OR linkage OR allocation)) OR (("cash application" OR "open item clearing" OR "reconciliação de pagamentos" OR "conciliação de pagamentos" OR "conciliación de pagos" OR "rapprochement des paiements" OR "lettrage comptable") AND (invoice OR receivables OR fatura OR factura OR facture OR pagamento OR pago OR paiement)),to_publication_date:2026-11-20' \
  --data-urlencode 'per_page=200' \
  --data-urlencode 'page=1'
```

### B · Avaliação de record linkage

```bash
curl -fsS -G 'https://api.openalex.org/works' \
  --data-urlencode 'filter=title_and_abstract.search:("record linkage" OR "entity resolution" OR "entity matching" OR "record matching" OR "data linkage") AND ("candidate generation" OR blocking OR ranking OR "one-to-one matching" OR "bipartite matching" OR "global assignment" OR "group linkage" OR "negative sampling" OR "hard negatives" OR "unmatched records" OR abstention OR "synthetic data" OR "pair classification" OR "pairwise classification" OR "pairwise matching" OR "matching algorithms" OR "synthetic identifiers" OR "end-to-end evaluation") AND (benchmark OR benchmarking OR "evaluation protocol" OR "evaluation framework" OR "empirical evaluation" OR "comparative evaluation" OR "evaluation metrics" OR "experimental evaluation"),to_publication_date:2026-11-20' \
  --data-urlencode 'per_page=200' \
  --data-urlencode 'page=1'
```

### R · Pesquisa exploratória de revisões próximas

```bash
curl -fsS -G 'https://api.openalex.org/works' \
  --data-urlencode 'filter=title_and_abstract.search:("bank reconciliation" OR "bank transaction matching" OR "cash application" OR "payment invoice matching" OR "general ledger reconciliation") AND (review OR survey OR "state of the art" OR "literature review"),to_publication_date:2026-11-20' \
  --data-urlencode 'per_page=200'
```

Complementar com pesquisas exploratórias na web por `bank reconciliation matching systematic literature review`, `bank reconciliation payment invoice matching automated literature review` e `entity resolution survey end-to-end evaluation benchmark`. Procurar nas páginas da editora e em repositórios institucionais. R serve ao mapa de revisões e à descoberta por citações.

## Scopus · Advanced Search

Executar A e B separadamente. O campo inclui título, resumo e palavras-chave. O filtro por ano conserva todo 2026. Na triagem de data, confirmar publicação até ao dia de corte para os registos de 2026. Exportar metadados bibliográficos com resumo, palavras-chave e DOI. [Ajuda Scopus](https://www.elsevier.support/scopus/answer/how-can-i-best-use-the-advanced-search)

**A**

```text
TITLE-ABS-KEY(("bank reconciliation" OR "bank account reconciliation" OR "bank statement reconciliation" OR "reconciliação bancária" OR "conciliação bancária" OR "conciliación bancaria" OR "rapprochement bancaire" OR "réconciliation bancaire") OR (("bank transaction" OR "bank statement" OR "bank feed" OR "extrato bancário" OR "extracto bancario" OR "relevé bancaire" OR payment OR remittance) AND (invoice OR "ledger entry" OR "accounting record" OR "registo contabilístico" OR "asiento contable" OR "écriture comptable" OR receivables OR "open items") AND (matching OR match OR reconciliation OR allocation OR "cash application")) OR ("payment-to-invoice" OR "invoice-to-payment" OR "payment invoice matching" OR "matching invoices to payments") OR ("financial reconciliation" OR "automated account reconciliation" OR "general ledger reconciliation") OR ("account reconciliation" AND (transaction OR accounting OR ledger OR payment OR invoice) AND (matching OR linkage OR allocation)) OR (("cash application" OR "open item clearing" OR "reconciliação de pagamentos" OR "conciliação de pagamentos" OR "conciliación de pagos" OR "rapprochement des paiements" OR "lettrage comptable") AND (invoice OR receivables OR fatura OR factura OR facture OR pagamento OR pago OR paiement))) AND PUBYEAR < 2027
```

**B**

```text
TITLE-ABS-KEY(("record linkage" OR "entity resolution" OR "entity matching" OR "record matching" OR "data linkage") AND ("candidate generation" OR blocking OR ranking OR "one-to-one matching" OR "bipartite matching" OR "global assignment" OR "group linkage" OR "negative sampling" OR "hard negatives" OR "unmatched records" OR abstention OR "synthetic data" OR "pair classification" OR "pairwise classification" OR "pairwise matching" OR "matching algorithms" OR "synthetic identifiers" OR "end-to-end evaluation") AND (benchmark OR benchmarking OR "evaluation protocol" OR "evaluation framework" OR "empirical evaluation" OR "comparative evaluation" OR "evaluation metrics" OR "experimental evaluation")) AND PUBYEAR < 2027
```

## Web of Science Core Collection · Advanced Search

Usar as edições disponíveis da Core Collection e identificar quais foram pesquisadas. O campo Topic cobre título, resumo, palavras-chave de autor e Keywords Plus. Nas duas consultas, manter todos os anos disponíveis até 2026 inclusive e confirmar em texto integral a elegibilidade das publicações de 2026. Exportar o registo completo com identificação e resumo disponíveis. [Ajuda Web of Science](https://webofscience.help.clarivate.com/Content/wos-core-collection/woscc-search-field-tags.htm)

**A**

```text
TS=(("bank reconciliation" OR "bank account reconciliation" OR "bank statement reconciliation" OR "reconciliação bancária" OR "conciliação bancária" OR "conciliación bancaria" OR "rapprochement bancaire" OR "réconciliation bancaire") OR (("bank transaction" OR "bank statement" OR "bank feed" OR "extrato bancário" OR "extracto bancario" OR "relevé bancaire" OR payment OR remittance) AND (invoice OR "ledger entry" OR "accounting record" OR "registo contabilístico" OR "asiento contable" OR "écriture comptable" OR receivables OR "open items") AND (matching OR match OR reconciliation OR allocation OR "cash application")) OR ("payment-to-invoice" OR "invoice-to-payment" OR "payment invoice matching" OR "matching invoices to payments") OR ("financial reconciliation" OR "automated account reconciliation" OR "general ledger reconciliation") OR ("account reconciliation" AND (transaction OR accounting OR ledger OR payment OR invoice) AND (matching OR linkage OR allocation)) OR (("cash application" OR "open item clearing" OR "reconciliação de pagamentos" OR "conciliação de pagamentos" OR "conciliación de pagos" OR "rapprochement des paiements" OR "lettrage comptable") AND (invoice OR receivables OR fatura OR factura OR facture OR pagamento OR pago OR paiement)))
```

**B**

```text
TS=(("record linkage" OR "entity resolution" OR "entity matching" OR "record matching" OR "data linkage") AND ("candidate generation" OR blocking OR ranking OR "one-to-one matching" OR "bipartite matching" OR "global assignment" OR "group linkage" OR "negative sampling" OR "hard negatives" OR "unmatched records" OR abstention OR "synthetic data" OR "pair classification" OR "pairwise classification" OR "pairwise matching" OR "matching algorithms" OR "synthetic identifiers" OR "end-to-end evaluation") AND (benchmark OR benchmarking OR "evaluation protocol" OR "evaluation framework" OR "empirical evaluation" OR "comparative evaluation" OR "evaluation metrics" OR "experimental evaluation"))
```

## RCAAP · Teses e outros trabalhos em português

Executar cada linha como pesquisa independente na caixa principal do Portal RCAAP, com aspas para a expressão. Registar a expressão reconhecida e a contagem apresentada. Aplicar os critérios de data, tipo de fonte e idioma em triagem. [Ajuda RCAAP](https://portal.rcaap.pt/Content/help)

```text
"reconciliação bancária"
"conciliação bancária"
"reconciliação de pagamentos"
"conciliação de pagamentos"
"emparelhamento de faturas"
"emparelhamento de registos"
"ligação de registos"
```

## Citações e registo de execução

1. Para cada referência de partida, recolher as referências bibliográficas no texto publicado ou preprint, e pesquisar os trabalhos citantes no OpenAlex. Pelo API, obter a lista `referenced_works` em `/works/{id}` e usar `filter=cites:{id},to_publication_date:2026-11-20` em `/works`. Registar o ID e a versão utilizados. Fazer uma ronda retrospetiva e prospetiva. Repetir uma vez a partir de novos estudos diretos elegíveis encontrados nessa ronda.
2. Confirmar entidades, DOI e versões, incluindo o preprint de Munoz et al. em SSRN. Preservar os registos citados e citantes que entram em triagem e identificar a sua origem.
3. Registar por execução `run_id`, data/hora e fuso, fontes/edições, consulta integral, filtros, ordenação, total indicado, total exportado, ficheiro, modo de paginação e erros. Repetir os controlos de recuperação do piloto nas fontes disponíveis. Quando um controlo não surgir, verificar se a fonte indexa a versão e registar o resultado da verificação por identificador. Se o acesso falhar, prosseguir com as fontes acessíveis e explicitar a lacuna de cobertura no manuscrito. [TARCiS](https://www.bmj.com/content/385/bmj-2023-078384)
