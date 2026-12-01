# Revisão metodológica da fase 3

**28 de novembro de 2026.** O projeto forneceu dois pareceres assistidos por IA, a pedido de um coautor do RECPAD. O extrator cotejou as observações com os textos integrais, os notebooks disponíveis e o histórico Git. O segundo parecer confirmou a codificação de Munoz e Foxcroft e a exclusão do FinRCA-Bench. Concordou com a classificação técnica do RECPAD e questionou a sua via de entrada. Os campos `verificado_por` continuam `PENDENTE` até à verificação humana independente.

## Munoz et al. (2025)

- Foram mantidos os 192 valores das tabelas 1, 2 e 4. O PDF das tabelas 1 e 2 foi conferido visualmente e por formatação. Negrito, itálico e asteriscos estão nas observações das linhas aplicáveis. O campo de incerteza distingue a ausência de variação experimental em Xero da dispersão por reportar para as cinco execuções dos modelos.
- A §5.1 reporta 249 reconciliações. No resultado global de Xero, 211/249 arredonda para 0,8474 e o artigo dá 0,8472. Assim, 249 é o tamanho descrito da população, com denominador efetivo e agregação dentro das 12 semanas por esclarecer. Uma média semanal é uma hipótese. No *top-k predictive rate*, k vem da referência de cada reconciliação. O total de 249 fica na observação e o campo `n` fica `NR` para a contagem de ligações.
- A §4.3 delimita o conjunto de reserva dos atributos aos últimos três meses de treino. A §4.8 menciona a escolha de r=50 em ensaios num conjunto de reserva e a figura 8 mostra uma análise de sensibilidade no teste. A §4.8 não repete a delimitação. A §4.7 menciona resultados preliminares para a escolha do rácio 2:1, com partição por esclarecer. A separação exata do ajuste ficou como incerteza.
- O estrato 1:N é definido face a linhas de fatura e pode ter outra cardinalidade se colapsado por fatura. A cobertura do verdadeiro nos candidatos continua `NR`. O universo temporal disponível e os candidatos enviados pelo pós-processamento são conjuntos diferentes e o artigo não quantifica a retenção do verdadeiro na passagem entre ambos.

[Texto integral, §§3.1, 3.5, 4.2–4.8 e 5](https://www.newswise.com/pdf_docs/176364346984800_1-s2.0-S2405918825000224-main.pdf)

## Foxcroft et al. (2024)

- O parecer confirmou 450 valores de F1 e 150 de precisão e recall nas figuras 2–3. A matriz distingue o reservatório da tabela 1 da amostra de até cinco negativos por positivo. As dimensões médias por fold são aproximações derivadas da amostra e não denominadores observados.
- A leitura inicial do parecer tratava o resultado como uma média de dez valores estimados separadamente. Na revisão `38d53f2`, as funções `get_results` de `random_forest.ipynb`, `svm_rbf.ipynb` e `create_figures.ipynb` iteram sobre os folds sem filtrar a coluna `fold` no cálculo. Para cada par de rácios, repetem o cálculo sobre as mesmas previsões reunidas de validação e teste. F1, precisão e recall correspondem ao conjunto reunido, tal como o limiar decorre da validação reunida. Cada partição roda pelos papéis de validação e teste, pelo que a agregação permite reutilizar rótulos entre papéis. O efeito sobre os valores publicados fica por quantificar.
- Foram transcritas as 30 áreas sob as curvas precisão–recall impressas na figura 4, p. 8. O notebook desenha a curva em degraus e usa `sklearn.metrics.auc` para calcular a área trapezoidal sobre previsões de teste reunidas. A interpolação linear pode produzir uma estimativa mais otimista do que a *average precision*. A diferença nestas curvas fica por calcular. Os pontos comparam pares de rácios iguais no treino/validação e no teste. O contraste entre pontos altera ambos os rácios. [Definição de average precision no scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html)

[Texto integral, §§2.1–2.2 e figuras 2–4](https://users.cecs.anu.edu.au/~Peter.Christen/publications/foxcroft2024ratio.pdf) · [Notebooks na revisão consultada](https://github.com/foxcroftjn/PAKDD-Class-Ratio/tree/38d53f2906e19cefc1131dbadcafafd078bfc297)

## RECPAD e emenda do protocolo

- A v1.0 está no commit `1f975ec`, de 20 de novembro de 2026 às 11:25 em Lisboa. A emenda v1.1 está no commit `c295662`, do mesmo dia às 12:07. Os critérios gerais de elegibilidade e a secção de fontes e execução são idênticos nas duas versões. A emenda centrou o manuscrito na síntese da literatura, passou o RECPAD para anexo e retirou-o da calibração obrigatória. A fase 2 foi executada a 28 de novembro com a v1.0 e contou o RECPAD como fonte do projeto.
- O segundo parecer confirmou a classificação técnica como ranking 1:1 com verdade garantida e condicionou a contagem à via de entrada. A v1.1 prevê que o caso seja avaliado para inclusão se surgir entre as fontes da revisão. Como a única via documentada foi `PROJETO` e a equipa inclui um coautor, a fase 3 revê a inclusão provisória e reserva o caso para o anexo. Os valores e o diagnóstico pós-hoc estão acessíveis pelo mesmo ID. A alteração retira uma avaliação e 80 linhas de resultados dos grupos de síntese. A sensibilidade por via de citações continua documentada. Falta a verificação humana sem autoria no RECPAD.

[Emenda v1.1 no Git](https://github.com/FranciscoSimoes-Haupper/si-article/commit/c2956620af3c18298805caa4f981cedd1f917cc6) · [Registo da fase 2](../fase-2/README.md) · [Decisão RECPAD](decisao-recpad.md)

## FinRCA-Bench

**Decisão do extrator na fase 3 · Excluir por `TAREFA_CONTEXTO`.** Estudo `SI-E-B8F2A2064FD2`, PDF arXiv SHA-256 `953e6a157bf1450ad56e85ef6e01202840b4c3d293a8ebcfa630ae1d679d156f`. O título que o corpus usa consta da folha de rosto. *Separating Retrieval Failure from Reasoning Failure in Financial Reconciliation RCA* é o cabeçalho corrente do PDF. A versão SSRN está ligada ao mesmo estudo no mapa de relatórios.

As §§3.1–3.2 e 6.2–6.3 e as tabelas 4–7 avaliam a classe da causa e a presença de registos de evidência por caso. A §5.5 proíbe inferir arestas entre pagamentos e transações bancárias no percurso TPGR. A §7.6 confirma que F15, a classe de emparelhamento incorreto, é pontuada como diagnóstico. A avaliação de recuperação tem como unidade o registo de evidência. As junções executadas internamente pelas regras SQL não têm uma avaliação de ligações. O estudo fica fora da evidência direta e metodológica da v1.1. Pode servir de referência de enquadramento para distinguir recuperação de evidência e decisão de emparelhamento.

A fase 3 sinaliza a exclusão separadamente da categoria e da nota de triagem v1.0. O FinRCA já tinha zero linhas de protocolo e de resultado. A partir dos 92 estudos da fase 2, a exclusão do FinRCA e a passagem do RECPAD para caso ilustrativo dão 90 estudos no conjunto provisório de síntese, com 18 diretos e 72 de apoio.

[PDF, §§3, 5–7](https://arxiv.org/pdf/2608.18534) · [Registo de estudos](estudos.tsv) · [Relatórios relacionados](../fase-2/relatorios-relacionados.tsv)

## Recuperação complementar de textos integrais

O parecer sobre os 12 relatórios recuperados foi produzido por IA. As decisões do extrator e os localizadores atualizados estão no [registo da recuperação](README.md#recuperação-complementar-de-textos-integrais). A verificação humana independente continua `PENDENTE`. O lote conserva nove relatórios principais de apoio metodológico, dois complementares e uma exclusão.

### Decisões e limites de extração

- **X-TREATS (`SI-R-7153F87ED427`).** O parecer propôs exclusão por `SEM_AVALIACAO_TRANSFERIVEL`. Mantém-se `APOIO` para a ablação da §5.3, tabela 3 (p. 12). A unidade é o par na lista global após o último incremento. O desenho compara a inclusão da componente explicativa no mesmo fluxo para k de 5 a 20. A v1.1 admite avaliação de ranking e a comparação produz evidência mesmo sem diferença estatisticamente significativa. A conclusão fica limitada à precisão da lista global. A tabela deixa por medir a cobertura, o resultado por registo e a equivalência entre variantes. Equidade e explicabilidade ficam fora da extração para Q3. [Texto integral](https://www.sciencedirect.com/science/article/pii/S0020025526007322)
- **Le rapprochement bancaire (`SI-R-F4B218355BF8`).** A exclusão mantém-se. A rubrica didática de uma página é material de ensino de um procedimento contabilístico. O motivo principal passa de `SEM_AVALIACAO_TRANSFERIVEL` a `TIPO`, pela precedência da v1.1. [Texto integral, p. 105](https://www.sciencedirect.com/science/article/pii/S1773035X0970317X)
- **Vo et al. (`SI-R-0258C761DB86`).** Mantém-se `APOIO`. A tabela 5 de seleção de hiperparâmetros e a tabela 6 de teste repetem os F1 de 97,23 para SVM A e 47,78 para LR B. A repetição é compatível com afinação no teste, cuja partição efetiva fica `NR`. A tabela 3 apresenta 2 653 pares verdadeiros no teste B; a §3 indica 1 716 pares verdadeiros no esquema B. Fica por esclarecer se os dois números se referem à mesma população após a filtragem. A tabela 4 reporta PC de 98,63% no esquema B. A alegada discrepância com 95,28% na discussão fica por confirmar. Registar separadamente os resultados de blocking e classificação. [Texto integral, §§2.6–3 e tabelas 3–6](https://www.sciencedirect.com/science/article/pii/S1532046419301388)
- **DynaHash (`SI-R-80389BBB3847`).** A designação da §5.2.2 remete para ranking. A experiência mede tempo e cobertura por faixa de semelhança, pelo que entra em geração de candidatos. A unidade é o par recuperado e o tempo por consulta. Preservar os ajustes por conjunto de dados e as perturbações de NCVR e DBLP nas fichas de extração. [Texto integral, §§5.1–5.2](https://www.sciencedirect.com/science/article/pii/S0306437926000062)
- **JedAI (`SI-R-BD3F95E4375C`, `SI-R-25EE3461B525`).** O texto principal distingue os valores publicados de Magellan e DeepMatcher para Dc1–Dc6 e a reexecução de ambos em Dc7. Separar afinação da melhor configuração e avaliação. O complementar documenta novos tempos por plataforma e F1 corrigido em alguns casos após correções no software. As alterações descritas nos comentários de revisão são dos valores por omissão do ambiente de reprodução. [Relatório principal, §9](https://helios2.mi.parisdescartes.fr/~themisp/publications/is20-jedai3d.pdf) · [Relatório complementar, tabelas 8–9 e §5](https://helios2.mi.parisdescartes.fr/~themisp/publications/is21-jedaiRepro.pdf)

### Relatórios associados fora do lote de 12

| Relatório | Decisão complementar |
| --- | --- |
| [`SI-R-075D4E5C73A0` · GSM, PVLDB 2022](https://www.vldb.org/pvldb/vol15/p1902-gagliardelli.pdf) | Reavaliação em texto integral. A §6 compara podas supervisionadas de pares candidatos. Versão anterior do estudo GSM, com os mesmos autores e decisão de desenho. Associar ao principal `SI-R-977DF1212CE2` na fase 3. Preservar resultados materialmente distintos e identificar a sobreposição antes da extração. |
| [`SI-R-9D3A4C8BA19F` · TREATS](https://www.sciencedirect.com/science/article/pii/S0306437924001649) | Reavaliação em texto integral. `APOIO` pela §4.3, que compara Ditto e GNEM com e sem o ranking do TREATS em listas globais de pares, com k de 5 a 20. A transferência exige a mesma referência, dados, variantes e k. Comparar a proveniência das linhas TREATS com as da tabela 3 de X-TREATS antes de extrair ou contar evidência repetida. |
| [`SI-R-883517AE7730` · ExpBlock, PVLDB 2023](https://www.vldb.org/pvldb/vol16/p2783-karapiperis.pdf) | Texto integral recuperado. `APOIO` para a comparação de cobertura, precisão e tempo em geração de candidatos em fluxo. Partilha NCVR e DBLP perturbados com DynaHash. A relação entre experiências fica por resolver. |
| [`SI-R-00B27FE14B0F` · Suite, TKDE 2024](https://doi.org/10.1109/TKDE.2024.3361022) | Texto integral por recuperar. Relação experimental com ExpBlock e DynaHash por confirmar. |

As reavaliações acima usam os IDs originais. As exclusões em título e resumo de GSM na PVLDB e TREATS pertencem à execução histórica da fase 2. A inclusão na síntese requer resolver as relações e extrair os protocolos aplicáveis na fase 3.
