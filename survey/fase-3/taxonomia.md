# Taxonomia das tarefas e da avaliação

A unidade de síntese é **etapa × cardinalidade avaliada × desenho**. A cardinalidade lê-se de movimento bancário para registo contabilístico. Designa o número de elementos efetivamente ligados, não o tamanho da lista de candidatos. Começa pela saída medida. Uma cadeia pode ter várias saídas com referências e denominadores próprios.

| Etapa | Saída e unidade | Cardinalidade e desenho de avaliação | Medidas e fronteira da inferência |
| --- | --- | --- | --- |
| Geração e filtragem | Lista por movimento ou conjunto de pares elegíveis | Qualquer cardinalidade com referência de ligações. Regras, bloqueio lexical/estruturado ou vizinhos vetoriais. k fixo, redução fixa ou k calibrado numa validação. | Cobertura sobre ligações verdadeiras da população, volume e custo. Distinguir pares recuperados de grupos integralmente recuperados. Um filtro pode conservar parte de um grupo e inviabilizar a solução completa. |
| Ranking | Ordem de candidatos ou conjuntos por consulta | 1:1 local com uma verdade fixa, ou vários relevantes por consulta. Listas pré-construídas, candidatos recuperados e consultas sem correspondência são desenhos distintos. | Hit@k com k declarado, MRR, Unique Top-1, empates. Registar se o verdadeiro é garantido e como se contam ausentes e empates. |
| Classificação de pares | Rótulo ou decisão por par | Um par pré-construído por teste, ou pares gerados por filtros. A classificação independente não impõe unicidade global. Regras, similaridades, aprendizagem supervisionada ou LLM. | Precisão, recall, F1, PR-AUC e calibração. Documentar a composição dos negativos, mecanismo de bloqueio, partição e limiar. Testes só sobre pares retidos condicionam o resultado ao filtro. |
| Atribuição e grupos | Pares mutuamente exclusivos, alocação de pagamentos ou grupos | 1:1 global quando existe unicidade, 1:N para agregação de itens, N:1 em pagamentos parciais, N:M em combinações. Grafos, restrições de montante ou regras sequenciais. | Exatidão de grupos, cobertura de ligações, valor conciliado e conflitos. Definir se um grupo parcialmente certo conta e se alternativas contabilisticamente válidas são aceites. |
| Decisão e revisão | Aceitar, rejeitar, adiar ou propor para revisão, por movimento, lote ou sessão | Mistura real de casos, incluindo 1:0 sem par ou, do outro lado, 0:1. Simulação, *backtest*, estudo de campo ou teste com operadores. | Precisão entre aceitações, cobertura em todos os movimentos e nos elegíveis, erros em casos sem par, tempo e esforço. A taxa de automatização mede volume aceite e exige uma medida de correção para avaliar segurança. |

## Dimensões que delimitam a comparação

1. **Referência e população.** Registar unidade, entidade, período, versões, exclusões e se os rótulos vêm de verificação humana, logs operacionais ou gerador sintético.
2. **Candidatos e negativos.** Fixar a garantia da verdade, a prevalência e as fontes de negativos. Distinguir não correspondências naturais, confusores criados, pares previamente bloqueados, movimento sem par e verdadeiro perdido pelo filtro.
3. **Divisão e ajuste.** Separar ajuste e teste por tempo, entidade, caso ou semente conforme a dependência. Documentar seleção da configuração, sobreposição de entidades e pseudorreplicação de variantes.
4. **Regra e unidade.** Fixar a métrica, a fórmula, os empates, a exclusividade, os limiares e o tratamento de abstenções. Registar os denominadores para taxas, as unidades independentes para intervalos e a disponibilidade de código/dados.

O apoio metodológico transfere decisões sobre o desenho e a interpretação. A aplicação bancária depende de referências, populações, cardinalidades e custos compatíveis. Consultar as condições por protocolo na [matriz](protocolos.tsv).
