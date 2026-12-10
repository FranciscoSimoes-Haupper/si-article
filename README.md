# SI Article

Revisão de âmbito sobre métodos e protocolos de avaliação do emparelhamento entre movimentos bancários e registos contabilísticos. A meta é 11 páginas de corpo, com um mínimo de 10 páginas de manuscrito.

## Fases da revisão

| Fase | Estado | Entrega |
| --- | --- | --- |
| [1 · Protocolo e piloto](survey/fase-1/README.md) | Concluída em 20 de novembro de 2026 | Protocolo v1.1, consultas, pesquisa-piloto e modelo de extração. |
| [2 · Pesquisa e seleção](survey/fase-2/README.md) | Concluída em 28 de novembro de 2026 para as fontes acessíveis | Execução segundo a v1.0, com 92 estudos no corpus, decisões de triagem, contagens PRISMA e desvios documentados. |
| [3 · Extração e síntese](survey/fase-3/README.md) | Resultados principais extraídos | Mapa provisório de 99 estudos, com 2 291 linhas de protocolo e 52 195 linhas de resultados. |
| [4 · Redação e revisão](survey/fase-4/README.md) | Rascunho provisório revisto | Manuscrito, matriz de evidência, fluxo de seleção, taxonomia e reprodução do RECPAD. |

## Painel de pesquisa

O painel local em React e Go apresenta o protocolo, as consultas, o piloto e o modelo de extração. Permite executar as consultas A, B e R do OpenAlex, filtrar os resultados e descarregar cada execução em JSON. O menu **Método de análise** guia a triagem, a decisão em texto integral e o registo dos motivos.

Com Go 1.25 ou superior e Node.js 22.12 ou superior, executar na raiz do repositório:

```sh
./painel/iniciar.sh
```

Abrir [o painel local](http://127.0.0.1:4173). Cada execução fica em `painel/dados/` com o filtro, as contagens e as páginas recebidas, incluindo pesquisas incompletas. O painel lê as consultas do Markdown ao arrancar. O piloto arquivado continua em `survey/fase-1/`.

Opcionalmente, definir `OPENALEX_API_KEY` no ambiente do servidor para usar a quota da tua conta [OpenAlex](https://help.openalex.org/api/authentication/). O painel usa 100 registos por página e pagina até 10 000. As consultas Scopus, Web of Science e RCAAP estão disponíveis para copiar e executar na fonte correspondente.

## Manuscrito

O manuscrito em inglês destina-se a uma unidade curricular de mestrado e usa o template LaTeX da IEEE Access. O ponto de entrada é [artigo/main.tex](artigo/main.tex) e as referências estão em [artigo/referencias.bib](artigo/referencias.bib). Para compilar a partir da raiz, usar LaTeX, Latexmk, `curl` e `unzip`:

```sh
bash artigo/build.sh
```

Na primeira compilação, o script descarrega o template oficial de 13 de maio de 2026, verifica o SHA-256 e guarda os ficheiros necessários em `artigo/build/ieeeaccess-template/`. O PDF é gerado em `artigo/build/main.pdf`.

Francisco Simões assina o rascunho com a afiliação ISEC, Universidade Politécnica de Coimbra, e coassinou o estudo RECPAD com Cristiana Areias. O [anexo sobre o RECPAD](artigo/anexos/recpad.tex) aparece antes das referências. O rascunho usa os dados provisórios da fase 3.
