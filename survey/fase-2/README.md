# Fase 2 · Pesquisa e seleção

**Execução em 28 de novembro de 2026, hora de Lisboa.** Aplicou-se o [protocolo v1.0 arquivado](https://github.com/FranciscoSimoes-Haupper/si-article/blob/protocolo-v1.0/survey/fase-1/protocolo-v1.0.md), com data de corte em 20 de novembro de 2026. O corpus e as contagens documentam essa execução. O [plano da fase 3](../fase-3/README.md) regista a decisão pendente sobre o RECPAD segundo a v1.1.

## Entrega para a fase 3

- [Corpus](corpus.tsv) com um `study_id` por estudo e DOI ou URL. A coluna `report_ids` liga os relatórios de evidência e as versões ou artefactos associados. O campo `ti_final` da seleção indica o estado de cada relatório.
- [Seleção](triagem.tsv), [exclusões após texto integral](exclusoes-texto-integral.tsv), [textos não recuperados](textos-nao-recuperados.tsv) e [tentativas de recuperação](recuperacao.tsv).
- [Registo da pesquisa](registo-pesquisa.tsv), [pedidos à API](execucoes.jsonl), [exportações](exportacoes/), [somas SHA-256](exportacoes.sha256) e [controlos de recuperação](controlos.tsv).
- [Proveniência](proveniencia.tsv), [duplicados removidos](duplicados.tsv), [relatórios e versões relacionadas](relatorios-relacionados.tsv) e [fontes complementares](fontes-complementares.tsv).
- [Contagens PRISMA](prisma.tsv), [amostra de verificação](verificacao-triagem.tsv) e [desvios](desvios.md).

Os TSV usam UTF-8 e separador de tabulação. `SI-R` identifica um relatório e `SI-E` identifica o estudo. Os IDs foram derivados do DOI normalizado ou de um identificador persistente. As versões associadas partilham o ID do estudo. A edição de revista é a referência primária quando existe e a sua relação com as outras versões ficou estabelecida.

Na pasta `survey/fase-2/`, executar `sha256sum -c exportacoes.sha256` para verificar a integridade das exportações.

## Pesquisa

A pesquisa principal no OpenAlex exportou **1 070 registos em A** e **193 em B**, cada conjunto sem repetição interna. A consulta R devolveu **68 registos** para a pesquisa de revisões. Os IDs e DOI repetidos foram consolidados com preservação de cada origem. Em duplicados entre as pesquisas principais e complementares, o relatório fica contado na via principal.

A expansão retrospetiva começou por Munoz (artigo e SSRN), Chew e os três controlos metodológicos do piloto. As citações prospetivas usaram cada versão separadamente. Repetiu-se a verificação em estudos diretos adicionais com identificador disponível. A via complementar também regista as descobertas provenientes do mapa de revisões, de bibliografias, da pesquisa web dirigida e o caso fornecido pelo projeto. A coluna `sementes` indica os IDs da bibliografia ou do trabalho citado quando a relação vem da API.

Scopus, Web of Science e RCAAP ficaram indisponíveis nesta sessão. As expressões planeadas estão no registo. A pesquisa web restrita ao domínio RCAAP e a pesquisa em repositórios recuperaram fontes locais, com cobertura parcial. As contagens nativas das três fontes ficam sem valor.

## Seleção

A triagem inicial considerou título, resumo disponível, tipo de publicação e sinais de avaliação relacionados com o protocolo. Para A e para a literatura financeira complementar, as regras de encaminhamento procuram ligações entre movimento e contraparte, ou avaliação de uma etapa que as use. Para B e para referências metodológicas, procuram estudos de recuperação de candidatos, ranking, classificação, atribuição, agrupamento, referência, amostragem ou validação de métricas. A decisão de incluir apoio metodológico exige a etapa, o desenho transferível e a condição de transferência.

O mesmo revisor examinou os textos recuperados e reviu uma amostra de exclusões iniciais. A amostra usou a semente `20261128`, com 18 registos de A, oito de B e dez também recuperados por citações. Os casos em que a amostra identificou uma possível omissão foram reencaminhados. `ENQUADRAMENTO` identifica revisão secundária separada na fase inicial. `DUVIDA` encaminha para texto integral. `VERSAO` e `ARTEFACTO` são documentos associados que não entram como estudo autónomo.

Cada exclusão de texto integral tem um motivo principal. Os casos `TEXTO_NAO_RECUPERADO` continuam com elegibilidade por verificar. A coluna `idioma` usa o idioma verificado quando este foi registado. Em alternativa, preserva a indicação do índice. A data em que cada relatório foi disponibilizado pode divergir da data do número editorial. As correções confirmadas foram registadas na ficha do relatório.

Os estudos diretos incluem avaliações de pares, decisões de grupos, resolução de exceções e tempos de trabalho. O RECPAD mede ranking com candidato correto garantido. Os estudos de apoio fundamentam escolhas de desenho e interpretação, com condições de transferência nas notas.

## Fluxo PRISMA

| Etapa | A/B | Outras fontes | Total |
| --- | ---: | ---: | ---: |
| Registos identificados | 1 263 | 690 | 1 953 |
| Duplicados removidos | 7 | 124 | 131 |
| Registos triados | 1 256 | 566 | 1 822 |
| Excluídos em título/resumo, incluindo revisões encaminhadas | 988 | 494 | 1 482 |
| Relatórios procurados | 268 | 72 | 340 |
| Textos não recuperados | 137 | 33 | 170 |
| Relatórios avaliados | 131 | 39 | 170 |
| Excluídos depois de obter o texto | 62 | 7 | 69 |
| Versões/artefactos relacionados classificados à parte | 5 | 1 | 6 |
| Relatórios de evidência incluídos | 64 | 31 | 95 |

**92 estudos incluídos, 20 diretos e 72 de apoio metodológico.** Os relatórios de evidência agrupados sob o mesmo estudo são contados uma vez no total de estudos. O RECPAD conta uma vez pela via complementar. As fichas de consulta de indexação e a recuperação técnica do piloto ficam fora do fluxo.

## Caso RECPAD

A seleção do estudo `SI-E-05965B750F23` baseou-se na versão final do PDF fornecido pelo projeto, de Francisco Simões e Cristiana Areias, com o título *Transparent Pattern Matching for Candidate Ranking in Bank Reconciliation: A Controlled Synthetic Benchmark*. A referência `README.md#caso-recpad` no campo `texto_url` identifica o PDF no arquivo local do projeto. O campo `url` aponta para o repositório do benchmark.

- Ficheiro `RECPAD2026_Transparent_Pattern_Matching_for_Candidate_Ranking_in_Bank_Reconciliation__A_Controlled_Synthetic_Benchmark.pdf`.
- SHA-256 `cbf406d13857bd76438c3e0bd5b11f2af276e695ae1e639ac4f94af2b245e568`.
- [Revisão do código e dados consultados](https://github.com/franciscoSimoes15/bank-reconciliation-benchmark/tree/b828606ecf018a223ab3c7638690684d18c06860).
