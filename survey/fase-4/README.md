# Fase 4 · Redação e verificação do rascunho

**1 de dezembro de 2026.** Rascunho em inglês para uma unidade curricular de mestrado. O [LaTeX](../../artigo/main.tex) parte de `cad2504` e a [compilação](../../artigo/build.sh) gera `artigo/build/main.pdf`. A conclusão fica na página 11 e o anexo começa na 12. O PDF usa o template IEEE Access em duas colunas.

## Rastreabilidade

O fluxo PRISMA descreve a execução original. A síntese usa as matrizes provisórias da fase 3, identificadas por `study_id` e `protocolo_id`. Os localizadores abaixo permitem conferir os exemplos numéricos e os limites das inferências. A tabela de contagens do manuscrito deduplica cada estudo dentro da respetiva etapa.

| Afirmação no manuscrito | Suporte e condição |
| --- | --- |
| 1 953 registos, 131 duplicados, 1 822 triados, 340 relatórios procurados, 170 avaliados, 95 incluídos e 92 estudos. | Somar os ramos `BASE` e `OUTROS` do [PRISMA](../fase-2/prisma.tsv). Dos 170 avaliados, 69 foram excluídos e seis foram classificados à parte. Os 95 relatórios de evidência agrupam-se em 92 estudos. |
| 99 estudos provisórios, 18 diretos e 81 de apoio. A sensibilidade à via de citações reduz o total a 97, com 18 diretos. | [Decisões e proveniência](../fase-3/decisao-recpad.md) e [registo de estudos](../fase-3/estudos.tsv). Ao conjunto inicial de 90 somam-se nove estudos da recuperação complementar. FinRCA-Bench saiu pelo âmbito e RECPAD entra no anexo. Jaro e Winkler dependem exclusivamente da pesquisa de citações a partir do RECPAD. |
| Mapa dos 99 estudos, com 2 291 linhas de protocolo e 52 195 de resultados. | [Protocolos](../fase-3/protocolos.tsv) e [resultados](../fase-3/resultados.tsv), ligados por `protocolo_id`, com categorias `DIRETA` e `APOIO`. As 739 configurações de Papadakis et al. são do estudo `SI-E-3BAC1F072F6F`. O RECPAD acrescenta um protocolo e 80 linhas às matrizes completas. |
| Geração/filtragem 1/38, ranking 0/7, classificação 2/41, atribuição 2/21 e decisão/revisão 15/14, em estudos diretos/de apoio. | [Grupos de síntese](../fase-3/grupos-sintese.tsv). Contar IDs distintos por categoria e etapa nos protocolos. Uma proposta com protocolo e sem valores pode contribuir para esta tabela. Um estudo pode contribuir para várias etapas. |
| 12 textos recuperados posteriormente. Nove relatórios principais elegíveis como apoio, dois complementares e uma exclusão provisória. | [Registo da recuperação complementar](../fase-3/README.md#recuperação-complementar-de-textos-integrais). Os nove estudos têm extração na matriz. Os relatórios de reprodução acrescentam resultados aos respetivos estudos. |
| Gondi et al. reportam pelo menos 99% de cobertura com 50 candidatos. | `SI-E-4B4A7626E0DF-P-RECUP`, §5.2. A referência, o denominador e a cobertura de grupos ficam por esclarecer. |
| SC-Block no WDC-B large passa de 56,7% de recall a k=5 para 89,5% a k=50, com cerca de cinco milhões de candidatos nesta última configuração. | `SI-E-75476BAF7A50-P-3-6` e `SI-E-75476BAF7A50-P-4-6`, tabelas 3 e 4. A segunda experiência escolhe k em validação. O contraste compara o mesmo filtro em dois orçamentos. |
| Foxcroft et al. reportam F1 de 0,90 e 0,74 no Abt-Buy, com Random Forest treinado a 1:1 e teste a 1:1 e 1:5. | `SI-E-177E87412622-P-abt-buy-1-1` e `SI-E-177E87412622-P-abt-buy-1-5`, figura 2. A [revisão dos notebooks](../fase-3/revisao-metodologica.md#foxcroft-et-al-2024) regista o cálculo sobre previsões agregadas das rotações e a separação por papéis. Os valores foram lidos na figura. |
| No SMBench, o F1 passa de 0,000 a 0,672 ao mudar o filtro de treino, com teste fixo. O X-TREATS mede precisão dos k primeiros pares de uma lista global. | SMBench, `SI-E-ACEECD811FFC-P-CROSS-D3-DB-KJ` e `-KJ-KJ`, tabela 4. X-TREATS, `SI-E-7153F87ED427`, §5.3 e tabela 3. As medidas são condicionais ao conjunto de pares de cada desenho. |
| ReconForge reporta 0,9007 e 0,8719 na semente 777 e 0,9401 e 0,9689 com o protocolo exploratório comum, para Qwen e DeepSeek, respetivamente. | `SI-E-9A7CFE25A963-P-DEV777` e `SI-E-9A7CFE25A963-P-PROMPT`, tabelas 1 e 5. Recall ponderado pelas exceções. O conjunto congelado de teste ficou por pontuar. |
| Lam et al. reportam omissão de 4,59%, 4,72% e 0,05% com o método determinístico. | `SI-E-570102143BDE-P-ALSPAC-0`, `-1` e `-2`, tabela 4. A comparação liga um conjunto real a dois cenários de geração com diferentes mecanismos de erro. |
| Munoz et al. reportam correspondência exata de 0,8472 e 0,9270 no total, e 0,8125 e 0,8475 no estrato 1:N, em Xero e G-LogReg a USD 100. | `SI-E-547E9D42D476-P-XERO` e `SI-E-547E9D42D476-P-TBR-100-BASE`, tabela 1. O total declarado, 249 reconciliações em 12 semanas, não esclarece a agregação efetiva. O estrato usa linhas de fatura e tem tamanho por confirmar. |
| BenchRec fornece taxas e uma função de custo. Sharma usa 848 e 383 obrigações liquidadas como denominadores. No ponto de zero quebras espúrias, o fecho médio foi de 221,6 e 253,8 ticks. | `SI-E-28CEA5EC2233-P-ICAIF`, critérios da competição. A fonte consultada especifica métricas sem resultados de submissões extraídos. `SI-E-CF7771C2E89C-P-CALMO`, `-FALHAS` e `-SEM-QUEBRAS-ESPURIAS`, tabelas II–III. O replay é sintético. Cada parâmetro foi escolhido no cenário com falhas para o respetivo braço. |
| Ghory reporta 42% e 71% de automatização, com 98,1% e 97,8% de precisão entre lançamentos automáticos. | `SI-E-D2E5FFF8531F-P-SIM`, tabela 3. Simulação com histórico anonimizado. Cada braço tem o seu conjunto de aceitações. O denominador da taxa de lançamentos automáticos errados fica por esclarecer. |
| BaliMed reporta 354 ligações automáticas em 480 exposições, ou 384 elegíveis. O contraste de exceções reporta −1,48 minutos e −5,21 pontos percentuais, com os respetivos intervalos. | `SI-E-83EE9E3B069E-P-OPER`, tabela 5, e `SI-E-83EE9E3B069E-P-EXCECOES`, tabelas 3 e 4. A unidade dos contrastes é o participante emparelhado, com n=24. A fonte assinala reservas sobre dados e equivalência dos pacotes. |

A formulação das tarefas e o exemplo da coorte de 100 movimentos são construções explicativas. As experiências sintéticas, os backtests, as simulações com histórico e os estudos com operadores têm alcances distintos. As contagens de etapa descrevem a extração atual. A ausência de uma célula nesta matriz fica em aberto para o corpus completo.

## Reprodução do RECPAD

Foi reexecutada a [revisão de arquivo `1ec98d3`](https://github.com/franciscoSimoes15/bank-reconciliation-benchmark/tree/1ec98d353fcb94ad0397262cf696ba8fa21afc66) com Python 3.12.3 e as dependências do arquivo, num checkout destacado limpo. O [manifesto novo](recpad/experiment_manifest.json) regista as sementes 42–46, a configuração e o SHA-256 do código usado. O [verificador](recpad/verification.json) passou os dez controlos. Os seis JSONL coincidem byte a byte. As três tabelas CSV e o relatório coincidem após normalização de fins de linha. As figuras e os instantes de execução dependem do ambiente.

| Medida, média de cinco sementes | M4 | M4-D |
| --- | ---: | ---: |
| Unique top-1 | 79,80% | 74,95% |
| MRR | 0,8850 | 0,8887 |
| Empate no topo | 1,23% | 14,18% |

O [resumo regenerado](recpad/summary.csv) contém os seis métodos e os desvios-padrão amostrais. As médias e os desvios-padrão globais foram recalculados a partir das 24 000 linhas por caso e método. Confirmou-se a composição de 4 000 listas emparelhadas de 500 eventos e a presença de um verdadeiro, seis negativos naturais e três negativos construídos em cada lista. O [diagnóstico por operação](recpad/operation_diagnostics.csv) confirma os 237 acertos extra do M4 nas comissões e os 43 a menos nas outras operações. O [diagnóstico emparelhado](recpad/amount_pair_diagnostics.csv) confirma os 500 pares natural–montante sem mudança de posição média do verdadeiro, acerto isolado ou tamanho do empate no topo para M4. Ambos os diagnósticos coincidem com o arquivo após normalização de fins de linha.

O PDF final do estudo RECPAD usado para cotejar as tabelas 1 e 2 tem SHA-256 `cbf406d13857bd76438c3e0bd5b11f2af276e695ae1e639ac4f94af2b245e568`. A [decisão da fase 3](../fase-3/decisao-recpad.md) documenta a proveniência e a relação de autoria.

Para repetir, clonar o [repositório RECPAD](https://github.com/franciscoSimoes15/bank-reconciliation-benchmark) e executar na sua raiz:

```sh
git checkout --detach 1ec98d353fcb94ad0397262cf696ba8fa21afc66
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-lock.txt
.venv/bin/python scripts/reproduce_frozen.py \
  --revision 1ec98d353fcb94ad0397262cf696ba8fa21afc66 \
  --output-root ../recpad-reproduction
```

O diretório de saída tem de estar vazio ou ser novo. Para conferir as cópias entregues, executar `sha256sum -c sha256.txt` dentro de [recpad/](recpad/).

## Estado para entrega na unidade curricular

Francisco Simões é o autor e foi o único revisor humano. É também coautor do estudo RECPAD com Cristiana Areias. O Codex apoiou a extração e a redação. O Claude (Anthropic) produziu os [pareceres metodológicos](../fase-3/revisao-metodologica.md). A secção de Métodos do manuscrito descreve os papéis na revisão.

A recuperação complementar foi integrada. A síntese provisória tem protocolos para os 99 estudos. Foram fechados os resultados principais dos 70 estudos de apoio que tinham extração parcial. As notas por estudo registam as aproximações e os limites de cobertura. A reprodução do RECPAD está documentada no anexo.
