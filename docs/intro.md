---
sidebar_position: 1
sidebar_label: Visão geral
title: Trilateration Map
description: Visão geral do Trilateration Map, aplicação web para visualizar trilateração em um mapa interativo.
---

# Trilateration Map

O **Trilateration Map** é uma aplicação web que permite visualizar, em um mapa
interativo, o princípio da **trilateração**: a técnica de estimar uma posição a
partir das distâncias até pontos de referência conhecidos. É a mesma ideia usada
pelo GPS, por redes de antenas de celular e por sistemas de localização em
ambientes fechados.

Na aplicação, o usuário clica no mapa para criar pontos de referência, define o
raio (a distância) de cada um e vê, em tempo real, os pontos onde as
circunferências se cruzam.

![Ilustração da tela do Trilateration Map com três pontos e suas interseções](/img/trilateracao-exemplo.svg)

## Principais recursos

| Recurso | Descrição |
| --- | --- |
| Pontos de referência | Criados com um clique no mapa e reposicionados arrastando o marcador |
| Raio ajustável | Cada ponto tem um raio editável na barra lateral |
| Unidades | Os raios podem ser exibidos e editados em quilômetros ou em metros |
| Interseções automáticas | Os cruzamentos entre todas as circunferências são calculados e destacados em vermelho |
| Mapa real | Base cartográfica do OpenStreetMap, centralizada em Maceió (AL) |

## Para quem é esta documentação

- **Usuários:** comece pela [Instalação](./guia-do-usuario/instalacao.mdx) e depois
  veja os [Primeiros passos](./guia-do-usuario/primeiros-passos.md).
- **Desenvolvedores:** leia a [Visão geral da arquitetura](./arquitetura/visao-geral.md)
  e o [Modelo de dados](./arquitetura/modelo-de-dados.md).

:::info[Status do projeto]
O Trilateration Map é um projeto acadêmico, sem *back-end*: todos os dados
ficam apenas na memória do navegador e são perdidos ao recarregar a página.
:::
