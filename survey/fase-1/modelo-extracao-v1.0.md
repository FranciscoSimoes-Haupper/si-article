# Modelo de seleção e extração

**Versão 1.0 · Fases 2 e 3 do SI Article**

Cada linha de seleção identifica um relatório. Cada linha de protocolo identifica uma configuração de avaliação com os mesmos dados, etapa, candidatos, regra de decisão e unidade. Cada linha de resultado identifica uma métrica para um método e um subconjunto. Ligar pelos identificadores. Usar listas separadas por barra vertical nos campos que admitem vários valores.

## Fase 2 · Registo da seleção

| Campo | Preenchimento |
| --- | --- |
| report_id, study_id | Identificadores internos estáveis. Atribuir study_id após relacionar versões. |
| identificadores, referência | DOI, ID da base, URL permanente, autores, ano, título, publicação, tipo e idioma. |
| proveniência, run_id | Todas as origens, incluindo A, B, RCAAP, citações e fornecido pelo projeto. Guardar o registo bruto e o relatório a que corresponde. |
| duplicado_de, texto_url | Identificador do registo retido se duplicado. Local do PDF ou texto usado na triagem. |
| ta_r1, ta_r2, ta_final | Incluir para texto integral, excluir ou dúvida. Guardar cada decisão independente. |
| ti_r1, ti_r2, ti_final | Evidência direta, apoio metodológico, revisão de enquadramento, excluir, ou texto não recuperado. |
| motivo_principal, notas | Código do motivo e detalhe curto. Guardar resolução, terceiro revisor quando aplicável e data. |

Códigos de exclusão em texto integral: `DATA`, `IDIOMA`, `TIPO`, `TAREFA_CONTEXTO`, `SEM_AVALIACAO_TRANSFERIVEL`. Usar `DUPLICADO` e `TEXTO_NAO_RECUPERADO` como estados do processo. A ausência de dados públicos ou de detalhes secundários não determina exclusão por si só.

## Fase 3 · Registo de estudo e protocolo

| Campos | O que registar |
| --- | --- |
| study_id, report_id, evidência | Referências, natureza direta ou metodológica, país/setor se reportados, ambiente offline, piloto ou produção, objetivo e artefactos com versão. |
| protocolo_id, etapa, unidade | Geração/filtragem, ranking, classificação de pares, atribuição ou decisão/revisão. Unidade de avaliação: movimento, par, grupo, lote ou decisão humana. Identificar a saída concreta. |
| entradas, cardinalidade_real, cardinalidade_imposta, cardinalidade_avaliada | Dois lados e orientação banco → contabilidade. Fatura inteira ou linha de fatura. Registar cardinalidades separadamente e o número de casos em cada uma. Indicar se existe exclusividade global. |
| dados, dimensões, população_teste | Real, sintético ou híbrido. Fonte, período, entidades, volumes de cada lado, pares/grupos, proporção e tipos de casos sem par, valores em falta, perturbações e casos difíceis. |
| verdade_referência | Origem dos rótulos, cobertura, nível de anotação, validação humana ou operacional, desacordos, rótulos em falta, alternativas corretas e acesso à referência. |
| candidatos_teste, verdade_nos_candidatos | Pré-construídos ou produzidos pelo método; universo, filtro, restrições, k e contagens. Assinalar a inclusão da verdade como garantida, não garantida ou desconhecida. Distinguir movimento sem par de par existente perdido pelo filtro. |
| negativos_treino, negativos_teste | Universo, estratégia, amostragem, proporção, dificuldade, negativos naturais ou construídos. Anotar se os exemplos testados se aproximam de candidatos operacionais. |
| partição, ajuste, dependências | Separação por tempo, entidade, evento ou aleatória, dimensão das partições; ajuste de limiares, seeds e desempenho fora da amostra. Identificar repetições, dependências e possíveis fugas com justificações observáveis. |
| método, comparadores, restrições | Família, sinais, pré-processamento, supervisão, baseline e paridade de candidatos/dados. Restrições de soma, tolerância, moeda e unicidade, quando usadas. |
| regra_decisão, empates, ação_humana | Limiar, alocação local/global, rejeição, abstenção, tratamento de empates e responsabilidade humana. Anotar a política de automação e a disponibilidade de validação humana ou externa. |
| reprodutibilidade, limites, transferência | Código, dados, gerador, versões e alterações. Distinguir limitações descritas das inferidas. Para apoio metodológico, indicar etapa bancária, decisão transferível, condição e fronteira da analogia. |
| origem_verificável | Página, secção, tabela, figura ou caminho e revisão de código para cada dado crítico. Guardar quem extraiu, quem verificou e divergências. |

## Fase 3 · Registo de resultados

| Campos | O que registar |
| --- | --- |
| protocolo_id, método_id, população, cardinalidade | Estrato, operação, cenário, comparação e configuração. |
| métrica, definição, k, regime_de_empates | Nome original, fórmula ou critério, k fixo ou dependente da referência e política de empates. |
| n, denominador, agregação, unidade | Número de decisões e unidades independentes. Indicar se só entram casos com a verdade recuperada, se os valores são micro ou macro e se há exclusões. |
| valor, escala, incerteza | Valor tal como reportado, escala, dispersão, intervalo, replicações, testes e unidade de reamostragem. Preservar numeradores quando disponíveis. |
| comparador, localização, observação | Baseline, página e tabela, limitações do resultado e agência da revisão humana quando relevante. |

Registar `NR` para não reportado ou por confirmar com acesso disponível, `NA` para inaplicável e `NÃO` para ausência explícita. Usar zero apenas para um valor observado ou deduzido de uma regra inequívoca. Separar `REPORTADO`, `DERIVADO` e `INFERIDO` nas notas. Para valores derivados, registar fórmula e origem. Exemplos de métricas a indexar:

| Etapa | Métricas e cuidados |
| --- | --- |
| Geração de candidatos | Cobertura dos pares verdadeiros no universo elegível, redução de candidatos, volume do conjunto e tempo. |
| Ranking | Hit@k, Unique Top-1, MRR, taxa de empate. Registar a política sobre casos em que o candidato correto falta. |
| Classificação de pares | Precisão, cobertura, F1, PR-AUC. Registar universo de pares, proporção de negativos e limiar. |
| Grupos e atribuição | Correspondência exata do grupo, cobertura de ligações, valor reconciliado e taxa de conflitos. Distinguir resultados ao nível de grupo e de ligação. |
| Decisão e operação | Precisão entre decisões automáticas, cobertura automática, erros em casos sem par, tempo e trabalho manual. Indicar os denominadores e a validação. |

## Exemplos preenchidos para calibração

| Campo | RECPAD | Munoz et al. (2025) |
| --- | --- | --- |
| Etapa e unidade | Ordenação por movimento, com uma única correspondência correta por lista. | Predição de ligações e pós-processamento para sugerir ou identificar grupos. A exatidão exige as ligações completas da reconciliação. |
| Candidatos e negativos | Dez por caso, incluindo a verdade garantida. Seis negativos naturais do gerador e três difíceis controlados. | Para avaliação, negativos correspondem a ligações ausentes no universo de nós do instante considerado. As estratégias de amostragem de negativos no treino variam por configuração. |
| Desenho | 500 eventos sintéticos × oito cenários emparelhados. Desenvolvimento com seed 7 e avaliação com seeds 42–46. | Avaliação ao longo de 12 semanas, com resultados agregados e semanais. Registar separadamente todas as reconciliações e a análise 1:N. |
| Resultado de exemplo | M4, Unique Top-1 de 79,80%, média por seed, DP 1,01 pontos percentuais. A verdade tem de ser o único máximo. Cinco seeds, 4 000 casos no total. | Exact match accuracy exige o conjunto completo. Para top-k predictive rate, k depende da verdade de referência de cada reconciliação. Não transpor a métrica para k fixo por movimento. |
| Localização | PDF local, §§ 3.1 e 3.3 e tabela 1. O commit consultado está no protocolo. | Preprint editorial, §§ 3.1 e 4.5 e tabela 1. [Texto de Munoz et al.](https://www.newswise.com/pdf_docs/176364346984800_1-s2.0-S2405918825000224-main.pdf) |

## Cabeçalhos para copiar

Cada linha abaixo é um cabeçalho TSV independente. Usar a grelha acima como dicionário.

```text
report_id	study_id	doi	identificador_base	url	referencia	tipo	idioma	proveniencia	run_id	duplicado_de	texto_url	ta_r1	ta_r2	ta_final	ti_r1	ti_r2	ti_final	motivo_principal	resolucao	data	notas
```

```text
study_id	report_id	protocolo_id	evidencia	contexto	artefactos	etapa	unidade	entradas	saida	cardinalidade_real	cardinalidade_imposta	cardinalidade_avaliada	dados	dimensoes	populacao_teste	verdade_referencia	candidatos_teste	verdade_nos_candidatos	negativos_treino	negativos_teste	particao	ajuste	dependencias	metodo	comparadores	restricoes	regra_decisao	empates	acao_humana	reprodutibilidade	limites	transferencia	origem_verificavel	extraido_por	verificado_por
```

```text
protocolo_id	metodo_id	populacao	cardinalidade	metrica	definicao	k	empates	n	numerador	denominador	agregacao	unidade	valor	escala	incerteza	comparador	localizacao	observacao
```
