# Protocolo de revisão de âmbito sobre o emparelhamento na reconciliação bancária

**Versão 1.0 · 20 de novembro de 2026 · Fase 1 do SI Article**

A revisão vai mapear como se avaliam métodos que ligam movimentos bancários a registos contabilísticos. A unidade de comparação é a tarefa avaliada sob um protocolo definido. Um resultado de ordenação entre candidatos conhecidos, uma decisão sobre um par e a reconciliação integral de um grupo respondem a perguntas diferentes.

Condução segundo o capítulo de revisões de âmbito do **JBI Manual for Evidence Synthesis**. Reporte segundo o **PRISMA-ScR**, com estratégias completas, datas, fluxograma de seleção e motivos de exclusão em texto integral. O registo das pesquisas segue os elementos aplicáveis do PRISMA-S. [JBI, capítulo 10](https://jbi-global-wiki.refined.site/space/MANUAL/355862619/10.2%2BHow%2Bto%2Bconduct%2Ba%2Bscoping%2Breview) · [PRISMA-ScR](https://www.prisma-statement.org/scoping) · [PRISMA-S](https://doi.org/10.1186/s13643-020-01542-z)

## Âmbito e perguntas

| Elemento PCC | Definição |
| --- | --- |
| População | Movimentos individuais ou agrupados de extratos, feeds bancários ou pagamentos observados, e registos de contraparte no razão, sub-razão, faturas, linhas de fatura ou itens em aberto. |
| Conceito | Métodos e protocolos de avaliação da geração de candidatos, pontuação e ordenação, classificação de pares, alocação ou atribuição local/global, e decisão final com ou sem revisão humana. |
| Contexto | Reconciliação bancária organizacional e aplicação de pagamentos a itens contabilísticos. Sem restrição geográfica, setorial ou de dimensão da entidade. Estudos de record linkage fora deste contexto entram como apoio metodológico quando cumprem os critérios abaixo. |

1. **Tarefas.** Que entradas, saídas, etapas e cardinalidades são avaliadas? Quando há pagamentos parciais, agregação, casos sem par, ambiguidade ou decisões interdependentes?
2. **Métodos.** Que famílias de métodos, sinais, restrições e comparadores são usados em cada tarefa? Incluem regras, similaridade, modelos probabilísticos, aprendizagem supervisionada ou não supervisionada, grafos, otimização e combinações.
3. **Evidência.** Como se constroem a verdade de referência, os candidatos e os negativos? Como se definem os conjuntos de avaliação, as métricas e os seus denominadores? Que conclusões permitem estes desenhos sobre recuperação, ranking, equivalência exata, cobertura, robustez e desempenho operacional?

A cardinalidade é orientada do **lado bancário para o lado contabilístico**. Registar `1:1`, `1:N` (um movimento para vários registos), `N:1` (vários movimentos para um registo), `N:M` e `1:0` (movimento sem par). Registar `0:1` quando o estudo avalia itens contabilísticos sem movimento. Distinguir a cardinalidade real da imposta pelo método e da efetivamente medida. Uma lista de dez candidatos com uma única correspondência certa continua a ser uma tarefa de ranking 1:1 por movimento. A existência de um único par certo por movimento e a imposição de exclusividade global são propriedades distintas.

## Elegibilidade

| Decisão | Regra |
| --- | --- |
| Evidência direta | O estudo liga registos financeiros dos dois lados e descreve uma avaliação empírica de pelo menos uma etapa, ou fornece um benchmark com referência e procedimento de avaliação aplicáveis. Para pagamento–fatura, o pagamento tem de ser observado como movimento, liquidação ou registo de pagamento independente do lado contabilístico. Incluir estudos de campo, offline e sintéticos. |
| Apoio metodológico | Incluir trabalhos de record linkage ou resolução de entidades com comparação empírica, benchmark ou proposta de avaliação explícita e transferível para uma etapa da Q3. Exigir que o texto permita identificar a etapa, a unidade, a decisão de desenho que pode ser transferida e a condição necessária para a transferência. Uma semelhança nominal ou a presença do termo “matching” é insuficiente. |
| Tipos de fonte | Artigos de revista e conferência, teses, preprints e relatórios técnicos com método e evidência auditáveis. Uma revisão secundária alimenta o mapa de revisões e a pesquisa de citações. Uma avaliação original dentro de uma revisão pode entrar com extração da contribuição original. Repositórios de código e dados ligam-se ao estudo quando documentam o protocolo. |
| Fora do recorte | Reconciliação de saldos sem ligação ao nível de movimento ou grupo, conciliação razão–razão sem pagamento observado, previsão de pagamento ou atraso, codificação de contas, extração OCR, deduplicação de faturas, fraude, correspondência ordem de compra–receção–fatura e ligações de identidade sem protocolo transferível. Um destes componentes pode entrar se o estudo medir a sua contribuição para uma etapa coberta. Excluir material promocional, patentes sem avaliação elegível e propostas sem evidência ou benchmark utilizável. |
| Idiomas e datas | Texto integral em inglês, português, espanhol ou francês, desde o início de cobertura de cada fonte até **20 de novembro de 2026**, inclusive. Escolha pragmática de idiomas e sem corte inferior para manter trabalhos fundacionais. Aplicar idioma no texto integral e confirmar a data da primeira versão pública elegível quando a data indexada for ambígua. Registar outros idiomas e data indeterminada como decisões distintas. |
| Texto integral | Procurar na editora, num repositório e por DOI ou título. Usar acesso institucional quando disponível. Manter o estado `texto não recuperado` no fluxograma enquanto a elegibilidade não puder ser verificada. A partilha pública dos dados é uma variável de extração. |

Exemplos de fronteira. Um classificador de tipo de movimento entra se houver avaliação da sua função como filtro de candidatos com referência de pares. Um algoritmo de subset sum entra se formar e avaliar grupos de pagamentos e itens contabilísticos. Uma comparação de atribuição bipartida em catálogos pode apoiar decisões de avaliação 1:1. As pontuações obtidas nos catálogos ficam no mapa metodológico.

## Fontes e execução

Executar as duas famílias de consultas em **OpenAlex** como pesquisa principal de acesso aberto, e em **Scopus** e **Web of Science Core Collection** quando houver acesso. Pesquisar o **RCAAP** para a vertente em português. Usar citações retrospetivas e prospetivas a partir de Munoz et al., dos estudos metodológicos de referência e dos estudos diretos incluídos. Usar as revisões mais próximas para localizar estudos primários, com registo do caminho de descoberta.

Aplicar a sequência JBI. A exploração inicial encontrou estudos de referência e permitiu ajustar o vocabulário. A fase 2 começa com a execução e exportação por fonte, mantendo a pesquisa de citações como passo complementar. Ver [consultas por base](consultas-v1.0.md) e [registo do piloto e mapa de revisões](piloto-v1.0.md). [JBI, pesquisa](https://jbi-global-wiki.refined.site/space/MANUAL/355862749/10.2.6%2BSearching%2Bfor%2Bthe%2Bevidence) · [TARCiS](https://www.bmj.com/content/385/bmj-2023-078384)

## Fase 2 · Seleção

1. Arquivar as exportações integrais por fonte e consulta. Guardar data, interface, string, filtros, ordenação, contagem e erros. Consolidar por DOI normalizado, depois por identificador persistente e título normalizado com autor e ano. Resolver correspondências incertas manualmente. Manter a proveniência de todos os registos.
2. Agrupar relatórios do mesmo estudo sob um `study_id`. Preferir a versão publicada para citação. Usar versões suplementares para detalhes e preservar resultados de experiências materialmente distintas. Um preprint e um artigo podem ter dois `report_id` para o mesmo `study_id`.
3. Calibrar dois revisores com **25 registos** de ambas as pesquisas, incluindo fronteiras previstas. Discutir divergências e iniciar a seleção após pelo menos **75% de concordância** no exercício. Repetir a calibração se necessário. Cada revisor decide de forma independente na triagem de título/resumo e de texto integral. Encaminhar casos duvidosos para texto integral e resolver divergências por consenso ou com terceiro revisor.
4. Registar um motivo principal por exclusão após texto integral. Precedência para casos com vários motivos: data fora do intervalo, idioma, tipo de fonte, tarefa/contexto, ausência de avaliação ou de protocolo transferível. Tratar relatórios duplicados e textos não recuperados nos estados próprios. Se a equipa só tiver um revisor, registar o desvio antes da triagem e reportar quais decisões tiveram verificação independente.
5. Reportar registos identificados por fonte, duplicados removidos, registos triados, relatórios procurados e não recuperados, exclusões por motivo e estudos incluídos. Contar os estudos de apoio e de evidência direta de forma explícita. A pertinência temática detetada no piloto é provisória.

[JBI, seleção](https://jbi-global-wiki.refined.site/space/MANUAL/355862769/10.2.7%2BSelecting%2Bthe%2Bevidence) · [JBI, calibração](https://jbi-global-wiki.refined.site/space/MANUAL/2049540102/10.2.7.1%2BPiloting%2Bthe%2Bselection%2Bof%2Bstudies)

## Fase 3 · Extração e síntese

Calibrar a extração com Munoz et al., um estudo de apoio e o caso RECPAD. O segundo revisor verifica as extrações e os respetivos localizadores. Fixar o dicionário após a calibração e registar alterações posteriores com data, motivo e impacto. A ausência de informação, a inaplicabilidade e uma opção de desenho ausente têm códigos próprios. Ver [modelo de extração](modelo-extracao-v1.0.md). [JBI, formulário de extração](https://jbi-global-wiki.refined.site/space/MANUAL/2051637250/10.2.9.1%2BDeveloping%2Bthe%2Bextraction%2Bform)

Mapear por **etapa × cardinalidade × desenho de avaliação**. Descrever resultados por unidade de análise, população de teste, verdade de referência, regime de candidatos, denominador e regra de empate. Usar contagens e síntese narrativa. Mostrar comparações numéricas dentro de um estudo ou entre protocolos equivalentes quando a equivalência puder ser demonstrada. Preservar valores e unidades originais. Uma taxa top-k com k variável por grupo tem significado diferente de uma taxa top-k com k fixo por movimento.

Caracterizar limites de evidência por dimensão: proveniência e representatividade dos dados, construção dos negativos, risco de fuga de informação, cobertura de casos difíceis, avaliação fora da amostra, comparadores, incerteza e acesso a artefactos. Usar estes campos para delimitar as inferências. Sem pontuação global de qualidade ou meta-análise planeada.

## Caso RECPAD

O RECPAD é um caso fornecido pelo projeto. Mapear o seu protocolo na mesma grelha e assinalar a origem. Contabilizá-lo uma vez. Se for recuperado pelas pesquisas, preservar ambas as proveniências. O PDF local de Simões e Areias descreve 500 eventos sintéticos avaliados em oito cenários emparelhados, com 4 000 casos. Cada caso contém dez candidatos: um correto garantido, seis negativos naturais do gerador e três negativos difíceis controlados. Os candidatos permanecem fixos entre cenários do mesmo evento. As métricas são Unique Top-1, MRR com posição média em caso de empate e taxa de empate no primeiro lugar.

Usar o caso para mostrar a diferença entre posição do candidato correto e identificação única. A unidade é o movimento com um conjunto de candidatos pré-construído. A cobertura de casos sem par, a recuperação do candidato certo, a atribuição global e o desempenho em dados reais não são medidos. Os cenários são dependentes dentro de cada evento. O efeito observado nas comissões bancárias depende da construção dos negativos no gerador. [Repositório RECPAD na revisão consultada](https://github.com/franciscoSimoes15/bank-reconciliation-benchmark/tree/b828606ecf018a223ab3c7638690684d18c06860)

## Manuscrito e controlo de versão

Meta de 11 páginas de corpo, com mínimo de 10 páginas de manuscrito. Usar a síntese das tarefas, o mapa dos métodos, a comparação dos protocolos e o caso RECPAD como estrutura. Colocar as consultas completas, o dicionário e o detalhe da seleção em suplemento conforme o formato editorial.

| Versão | Data | Alteração |
| --- | --- | --- |
| 1.0 | 2026-11-20 | Âmbito fixado após piloto exploratório. Consultas, critérios, plano de seleção e modelo de extração definidos antes da triagem formal. |
