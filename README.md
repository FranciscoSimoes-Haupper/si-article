# SI Article

Revisão de âmbito sobre métodos e protocolos de avaliação do emparelhamento entre movimentos bancários e registos contabilísticos. A meta é 11 páginas de corpo, com um mínimo de 10 páginas de manuscrito.

## Pesquisa

- [Protocolo v1.1](survey/fase-1/protocolo-v1.1.md)
- [Consultas por fonte](survey/fase-1/consultas-v1.0.md)
- [Pesquisa-piloto e mapa de revisões](survey/fase-1/piloto-v1.0.md)
- [Modelo de seleção e extração](survey/fase-1/modelo-extracao-v1.1.md)

Guardar os registos de triagem da fase 2 e as extrações da fase 3 em novas pastas de `survey/`, com origem, data e versão.

## Manuscrito

O ponto de entrada é [artigo/main.tex](artigo/main.tex). As referências estão em [artigo/referencias.bib](artigo/referencias.bib). Para compilar:

```sh
tectonic artigo/main.tex
```

O esqueleto usa a classe `article`. Adotar o modelo da publicação quando o destino editorial estiver definido.

O [anexo de desenvolvimento sobre o RECPAD](artigo/anexos/recpad.tex) aparece depois das referências.
