---
sidebar_position: 2
title: Modelo de dados
description: Tipos ReferencePoint e IntersectionPoint e as operações do hook usePoints.
---

# Modelo de dados

Todos os dados da aplicação são definidos em `src/types/index.ts` e ficam em
memória, no estado do *hook* `usePoints`. Não há persistência.

## `ReferencePoint`

Representa um ponto de referência criado pelo usuário.

| Campo | Tipo | Unidade | Descrição |
| --- | --- | --- | --- |
| `id` | `string` | — | Identificador único gerado por `crypto.randomUUID()` |
| `lat` | `number` | graus | Latitude (WGS 84) |
| `lng` | `number` | graus | Longitude (WGS 84) |
| `radius` | `number` | metros | Distância até o alvo; padrão de **1000 m** |

## `IntersectionPoint`

Representa um ponto onde duas circunferências se cruzam. É **derivado**: nunca
é guardado no estado, sempre recalculado a partir dos pontos de referência.

| Campo | Tipo | Unidade | Descrição |
| --- | --- | --- | --- |
| `id` | `string` | — | `inter-<id1>-<id2>-<lat>-<lng>`, único por par e posição |
| `lat` | `number` | graus | Latitude do cruzamento |
| `lng` | `number` | graus | Longitude do cruzamento |

```ts title="src/types/index.ts" {5}
export interface ReferencePoint {
  id: string;
  lat: number;
  lng: number;
  radius: number; // sempre em metros
}

export interface IntersectionPoint {
  id: string;
  lat: number;
  lng: number;
}
```

## Estado do *hook* `usePoints`

| Estado | Tipo | Valor inicial |
| --- | --- | --- |
| `points` | `ReferencePoint[]` | `[]` |
| `unit` | `'km' \| 'm'` | `'km'` |

### Operações

| Função | Parâmetros | Efeito |
| --- | --- | --- |
| `addPoint` | `lat`, `lng` | Cria um ponto com raio de 1000 m no fim da lista |
| `updateRadius` | `id`, `newRadius` (m) | Troca o raio do ponto indicado |
| `updatePosition` | `id`, `lat`, `lng` | Move o ponto (usado ao arrastar o marcador) |
| `removePoint` | `id` | Remove o ponto da lista |
| `setUnit` | `'km'` ou `'m'` | Troca a unidade de exibição |

Todas as operações criam um **novo array** em vez de alterar o existente, o que
permite ao React e ao `useMemo` do `App` detectar a mudança e recalcular as
interseções. Veja o fluxo completo na
[Visão geral da arquitetura](./visao-geral.md).

:::tip[Conversão de unidades]
A conversão entre km e m acontece **apenas na `Sidebar`**: ao digitar, o valor é
multiplicado por 1000 se a unidade for km; ao exibir, é dividido por 1000. Assim,
o restante do sistema trabalha sempre em metros.
:::
