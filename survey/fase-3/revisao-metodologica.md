# Revisão metodológica da fase 3

**28 de novembro de 2026.** O Claude (Anthropic) elaborou dois pareceres de revisão metodológica a pedido de Francisco Simões, autor da revisão e coautor do RECPAD. O Codex cotejou as observações com os textos integrais, os notebooks disponíveis e o histórico Git. No segundo parecer, o Claude concordou com a codificação de Munoz e Foxcroft, a exclusão do FinRCA-Bench e a classificação técnica do RECPAD. Questionou a via de entrada do RECPAD. Os campos `verificado_por` continuam `PENDENTE` até à verificação humana independente.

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
- O segundo parecer confirmou a classificação técnica como ranking 1:1 com verdade garantida e condicionou a contagem à via de entrada. A v1.1 prevê que o caso seja avaliado para inclusão se surgir entre as fontes da revisão. Como a única via documentada foi `PROJETO` e o autor da revisão é coautor do estudo, a fase 3 revê a inclusão provisória e reserva o caso para o anexo. Os valores e o diagnóstico pós-hoc estão acessíveis pelo mesmo ID. A alteração retira uma avaliação e 80 linhas de resultados dos grupos de síntese. A sensibilidade por via de citações continua documentada. Falta a verificação humana sem autoria no RECPAD.

[Emenda v1.1 no Git](https://github.com/FranciscoSimoes-Haupper/si-article/commit/c2956620af3c18298805caa4f981cedd1f917cc6) · [Registo da fase 2](../fase-2/README.md) · [Decisão RECPAD](decisao-recpad.md)

## FinRCA-Bench

**Decisão do extrator na fase 3 · Excluir por `TAREFA_CONTEXTO`.** Estudo `SI-E-B8F2A2064FD2`, PDF arXiv SHA-256 `953e6a157bf1450ad56e85ef6e01202840b4c3d293a8ebcfa630ae1d679d156f`. O título que o corpus usa consta da folha de rosto. *Separating Retrieval Failure from Reasoning Failure in Financial Reconciliation RCA* é o cabeçalho corrente do PDF. A versão SSRN está ligada ao mesmo estudo no mapa de relatórios.

As §§3.1–3.2 e 6.2–6.3 e as tabelas 4–7 avaliam a classe da causa e a presença de registos de evidência por caso. A §5.5 proíbe inferir arestas entre pagamentos e transações bancárias no percurso TPGR. A §7.6 confirma que F15, a classe de emparelhamento incorreto, é pontuada como diagnóstico. A avaliação de recuperação tem como unidade o registo de evidência. As junções executadas internamente pelas regras SQL não têm uma avaliação de ligações. O estudo fica fora da evidência direta e metodológica da v1.1. Pode servir de referência de enquadramento para distinguir recuperação de evidência e decisão de emparelhamento.

A fase 3 sinaliza a exclusão separadamente da categoria e da nota de triagem v1.0. O FinRCA já tinha zero linhas de protocolo e de resultado. A partir dos 92 estudos da fase 2, a exclusão do FinRCA e a passagem do RECPAD para caso ilustrativo dão 90 estudos no conjunto provisório de síntese, com 18 diretos e 72 de apoio.

[PDF, §§3, 5–7](https://arxiv.org/pdf/2608.18534) · [Registo de estudos](estudos.tsv) · [Relatórios relacionados](../fase-2/relatorios-relacionados.tsv)

## Recuperação complementar de textos integrais

O Claude elaborou o parecer sobre os 12 relatórios recuperados. As decisões registadas após o parecer e os localizadores atualizados estão no [registo da recuperação](README.md#recuperação-complementar-de-textos-integrais). A verificação humana independente continua `PENDENTE`. O lote conserva nove relatórios principais de apoio metodológico, dois complementares e uma exclusão.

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

As reavaliações acima usam os IDs originais. As exclusões em título e resumo de GSM na PVLDB e TREATS pertencem à execução histórica da fase 2. As relações já confirmadas constam do [registo de estudos](estudos.tsv).

### Integração da recuperação complementar

- **SMBench.** Extraíram-se as tabelas 3 e 4. Na tabela 4, as linhas identificam o filtro de teste e as colunas o filtro de treino. Em D3, o contraste entre os protocolos `-P-CROSS-D3-DB-KJ` e `-P-CROSS-D3-KJ-KJ` conserva os candidatos de teste. O Random Splitter constrói candidatos a partir da referência. [Astappiev et al., §§3.4 e 4.3](https://doi.org/10.1016/j.is.2026.102711)
- **X-TREATS.** Extraíram-se os quatro valores de k para cada um dos quatro conjuntos de dados e as duas variantes. A tabela 3 apresenta precisão de 0,90 para ambos os braços em Walmart–Amazon a k=10. A fonte reporta p>0,05 para a comparação. A equivalência entre variantes fica por avaliar. O artigo TREATS está registado como antecedente. [Araújo et al., §5.3](https://doi.org/10.1016/j.ins.2026.123801)
- **Vo et al.** No esquema A, a tabela 6 indica precisão de 96,97% para o ensemble e o resumo e a discussão indicam 94,85%. Guardaram-se os valores com localizadores distintos. Mantêm-se as reservas sobre o esquema B. [Vo et al., resumo, §3 e tabela 6](https://www.sciencedirect.com/science/article/pii/S1532046419301388)
- **GSM e JedAI.** Cada reprodução foi ligada ao estudo principal. A reprodução do GSM acrescenta, por exemplo, precisão de 0,045 a 0,090 em cinco execuções da poda DP no conjunto D5. As configurações de reprodução de JedAI identificam os valores corrigidos e os tempos por plataforma. [Reprodução do GSM, §4.4](https://www.sciencedirect.com/science/article/pii/S0306437926001031) · [Reprodução do JedAI, tabelas 8–9](https://helios2.mi.parisdescartes.fr/~themisp/publications/is21-jedaiRepro.pdf)

## Fecho dos resultados principais diretos

**1 de dezembro de 2026.** Foram cotejados os sete estudos diretos com extração iniciada. Entraram um protocolo e 74 linhas de resultados. `EXTRAÍDO` indica cobertura dos resultados principais para as perguntas da revisão. Mantêm-se os limites de interpretação e a verificação humana independente em `PENDENTE`.

| Estudo | Conferência |
| --- | --- |
| Sharma (`SI-E-CF7771C2E89C`) | A tabela II distingue número de exceções e p99 por braço. A tabela III compara os pontos selecionados com zero quebras espúrias em tráfego com falhas. Os IC da média usam bootstrap por caso. O ponto é selecionado no cenário avaliado. |
| Soni e Jain (`SI-E-9423884B7750`) | A tabela 6 identifica 1 000 linhas limpas manualmente, 8 500 automaticamente e 500 com o job por iniciar no primeiro lote. Os tempos são 6 h para 10 000 linhas e 12 h para 20 000. As tabelas 7–8 identificam a conta GL como alvo supervisionado. |
| ReconForge (`SI-E-9A7CFE25A963`) | A tabela 3 foi extraída por classe e condição de inferência. A tabela 4 inclui políticas triviais e o oráculo que gerou os rótulos. Estes diagnósticos pertencem à semente 777 de desenvolvimento. |
| Comparação operacional (`SI-E-5A4FD4B43548`) | O resumo e a secção 3 apresentam valores diferentes para taxa de erro, duração e conformidade, sem explicar a ligação entre as populações. Mantiveram-se os valores da secção 3 como indicadores reportados e assinalou-se a divergência. |
| Jamithireddy (`SI-E-E9652C2B8FF5`) | Os dois subfluxos da tabela 3 têm volume e taxa de exceções próprios. Os resultados agregados incluem validações de razão e estornos, pelo que a precisão global não comprova desempenho do subfluxo bancário. |
| Thatikonda (`SI-E-E120E100B3FA`) | As tabelas 4–5 e §5.2 documentam simulação, ablações e sensibilidade ao limiar. A amostra sintética representa operações O2C. Os resultados não isolam o emparelhamento banco–contabilidade. |
| Gondi et al. (`SI-E-4B4A7626E0DF`) | A secção 5.1 menciona 24 milhões de linhas no conjunto descrito. O número efetivo de unidades por indicador e a produção da referência ficam NR. O valor de 68,4% das regras é o comparador declarado da taxa de automatização, com paridade de casos por confirmar. |

## Cobertura dos estudos de apoio

Os 18 estudos que ainda não tinham extração passaram a ter protocolo na matriz. O estudo sobre reciclagem de identificadores apresenta uma análise teórica. O relatório de demonstração JedAI³ descreve a avaliação progressiva e tem uma captura sem identificação completa das configurações. Os dois ficaram com `PROTOCOLO_SEM_VALORES`. [Proposta teórica](https://doi.org/10.5281/zenodo.23543209) · [Demonstração JedAI³](https://doi.org/10.5441/002/edbt.2020.74)

- **Neuhof et al.** A extração usa 48 cenários entre duas fontes e 12 de deduplicação. Cada valor aponta para uma célula dos ficheiros oficiais. Ficam 12 células vazias relativas ao número de candidatos do Random Join em deduplicação. Os níveis L1, L2 e L3 indicam os alvos de recall de 0,85, 0,90 e 0,95. A cobertura efetiva é registada separadamente. [Ficheiros oficiais na revisão consultada](https://github.com/AI-team-UoA/pyJedAI/tree/eb446095f921af3207bbefd570cc65e818194419/docs/results/VLDBJ)
- **O’Hare.** Extraíram-se as tabelas 4.2–4.10 da tese, 3–14 do artigo sobre seleção de bloqueadores e 2–10 do artigo sobre bloqueio não supervisionado. Os protocolos separam a qualidade do filtro do F1 medido após a classificação. A tese e os artigos partilham a linha de investigação e vários benchmarks. [Tese](https://doi.org/10.17034/32631555) · [Seleção de bloqueadores](https://doi.org/10.1016/j.is.2018.06.006) · [Bloqueio não supervisionado](https://doi.org/10.1016/j.datak.2019.06.005)
- **Jaro.** Na §6 da reimpressão, 5 177 casos sobre 5 343 correspondem aos 96,89% reportados. A fórmula indicada na mesma secção, 4 587 + 0,8339 × 660, dá cerca de 5 137 casos. A matriz preserva o total publicado e assinala a discrepância. A auditoria dos pares automáticos tem denominador próprio de 4 587. [Reimpressão, p. 356](https://nces.ed.gov/FCSM/pdf/RLT97.pdf#page=341)

## Fecho dos resultados principais dos estudos de apoio

Foram fechados os resultados principais dos 70 estudos que estavam em `EXTRAÇÃO_INICIADA`. Dos 81 estudos de apoio, 75 têm os resultados principais extraídos, quatro contribuem com protocolos sem valores e dois com famílias de protocolos. A nota de cada estudo indica o alcance da extração. A verificação humana independente continua pendente.

- As leituras das figuras estão marcadas como aproximações e remetem para o painel e a população. No estudo de resolução progressiva, o orçamento é um múltiplo do número de duplicados da base e foram omitidas barras sem leitura fiável. [Maciejewski et al., §7.1, figuras 8–9](https://arxiv.org/pdf/2503.08298)
- As quatro células de F-measure em que os valores publicados divergem da precisão e do recall da própria tabela foram assinaladas. No estudo de agrupamento por similaridade, conservaram-se os valores publicados de F1 de MinCut, 0,913 para erro médio na tabela 4 e 0,721 no grupo Uniform na tabela 5. [Efthymiou et al., entidades Web, tabela 6](https://arxiv.org/pdf/2005.09399) · [Hassanzadeh et al., tabelas 4–5](https://doi.org/10.14778/1687627.1687771)
- O estudo ICE-ID reporta 6 136 pessoas presentes no treino e no teste. Os resultados de classificação por onda são remetidos para um artigo complementar. As tabelas do Ditto distinguem codificação, pesquisa de candidatos e tempo de classificação. [ICE-ID, §§12.2 e 13](https://arxiv.org/abs/2506.13792) · [Li et al., §5 e tabela 9](https://arxiv.org/pdf/2004.00584)
