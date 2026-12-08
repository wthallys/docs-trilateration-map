---
sidebar_position: 2
title: Primeiros passos
description: Como criar pontos, ajustar raios e interpretar as interseções no Trilateration Map.
---

# Primeiros passos

Com a aplicação aberta no navegador (veja a [Instalação](./instalacao.mdx)), a
tela é dividida em duas áreas:

- **Barra lateral (à esquerda):** seletor de unidade e a lista de pontos, com o
  raio de cada um.
- **Mapa (à direita):** mapa do OpenStreetMap, inicialmente centralizado em
  Maceió (AL), com zoom 13.

![Ilustração da interface com a barra lateral e o mapa](/img/trilateracao-exemplo.svg)

## 1. Adicione pontos de referência

Clique em qualquer lugar do mapa. Um marcador azul é criado na posição clicada,
junto com uma circunferência de **1 km de raio** (valor padrão). O ponto também
aparece na barra lateral como *Ponto 1*, *Ponto 2* e assim por diante, com a
latitude e a longitude arredondadas para quatro casas decimais.

## 2. Ajuste o raio de cada ponto

Na barra lateral, edite o campo **Raio** do ponto desejado. A circunferência no
mapa é redesenhada imediatamente.

:::tip[Quilômetros ou metros]
Use os botões **Quilômetros (km)** e **Metros (m)** no topo da barra lateral
para trocar a unidade. A troca muda apenas a forma de exibir e digitar o valor:
internamente o raio é sempre guardado em metros. Em km, o campo aceita decimais
de 0,1 em 0,1 (por exemplo, `1.5`).
:::

## 3. Reposicione um ponto

Arraste o marcador para outro lugar do mapa. Ao soltar, a nova posição é salva,
a circunferência acompanha o marcador e as interseções são recalculadas.

## 4. Interprete as interseções

Sempre que existirem dois ou mais pontos, a aplicação calcula onde cada par de
circunferências se cruza e marca esses locais com **círculos vermelhos**.

| Situação entre duas circunferências | Resultado no mapa |
| --- | --- |
| Distantes demais (não se tocam) | Nenhuma interseção |
| Uma dentro da outra, sem se tocar | Nenhuma interseção |
| Tangentes (se tocam em um ponto) | Um ponto vermelho (ou dois muito próximos) |
| Se cruzam | Dois pontos vermelhos |

Com **três ou mais** pontos, a posição procurada é a região onde as interseções
de pares diferentes se agrupam. Na trilateração ideal, as três circunferências
passam pelo mesmo ponto.

:::note[Precisão]
Cada circunferência é aproximada por um polígono de 128 lados. Por isso, as
interseções têm uma pequena margem de erro, proporcional ao raio: cerca de
0,3 m para um raio de 1 km. Detalhes em [Visão geral da arquitetura](../arquitetura/visao-geral.md#calculo-das-intersecoes).
:::

## 5. Remova um ponto

Clique no **✕** no canto do cartão do ponto, na barra lateral. O marcador, a
circunferência e as interseções ligadas a ele desaparecem do mapa.

:::danger[Atenção]
Não há botão de desfazer nem armazenamento permanente: um ponto removido não pode
ser recuperado, e **recarregar a página apaga todos os pontos**.
:::
