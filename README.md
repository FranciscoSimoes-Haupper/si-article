# SI Article

Revisão de âmbito sobre métodos e protocolos de avaliação do emparelhamento entre movimentos bancários e registos contabilísticos. A meta é 11 páginas de corpo, com um mínimo de 10 páginas de manuscrito.

## Pesquisa

- [Protocolo v1.1](survey/fase-1/protocolo-v1.1.md)
- [Consultas por fonte](survey/fase-1/consultas-v1.0.md)
- [Pesquisa-piloto e mapa de revisões](survey/fase-1/piloto-v1.0.md)
- [Modelo de seleção e extração](survey/fase-1/modelo-extracao-v1.1.md)

Guardar os registos de triagem da fase 2 e as extrações da fase 3 em novas pastas de `survey/`, com origem, data e versão.

## Painel de pesquisa

O painel local em React e Go apresenta o protocolo, as consultas, o piloto e o modelo de extração. Permite executar as consultas A, B e R do OpenAlex, filtrar os resultados e descarregar cada execução em JSON. O menu **Método de análise** guia a triagem, a decisão em texto integral e o registo dos motivos.

Com Go 1.25 ou superior e Node.js 22.12 ou superior, executar na raiz do repositório:

```sh
./painel/iniciar.sh
```

Abrir [o painel local](http://127.0.0.1:4173). Cada execução fica em `painel/dados/` com o filtro, as contagens e as páginas recebidas, incluindo pesquisas incompletas. O painel lê as consultas do Markdown ao arrancar. O piloto arquivado continua em `survey/fase-1/`.

Opcionalmente, definir `OPENALEX_API_KEY` no ambiente do servidor para usar a quota da tua conta [OpenAlex](https://help.openalex.org/api/authentication/). O painel usa 100 registos por página e pagina até 10 000. As consultas Scopus, Web of Science e RCAAP estão disponíveis para copiar e executar na fonte correspondente.

## Manuscrito

O ponto de entrada é [artigo/main.tex](artigo/main.tex). As referências estão em [artigo/referencias.bib](artigo/referencias.bib). Para compilar:

```sh
tectonic artigo/main.tex
```

O esqueleto usa a classe `article`. Adotar o modelo da publicação quando o destino editorial estiver definido.

O [anexo de desenvolvimento sobre o RECPAD](artigo/anexos/recpad.tex) aparece depois das referências.
