---
sidebar_position: 1
title: Visão geral da arquitetura
sidebar_label: Visão geral
description: Tecnologias, componentes e fluxo de dados do Trilateration Map.
---

# Visão geral da arquitetura

O Trilateration Map é uma *Single Page Application* (SPA) que roda inteiramente
no navegador. Não há servidor de aplicação nem banco de dados: o estado vive em
memória, dentro de um *hook* React, e o mapa é montado a partir de imagens
(*tiles*) públicas do OpenStreetMap.

## Tecnologias

| Camada | Tecnologia | Papel |
| --- | --- | --- |
| Interface | React 19 + TypeScript | Componentes e tipagem estática |
| Build | Vite 8 | Servidor de desenvolvimento e empacotamento |
| Estilo | Tailwind CSS 4 | Classes utilitárias (tema escuro) |
| Mapa | Leaflet + React Leaflet | Renderização do mapa, marcadores e círculos |
| Geometria | Turf.js | Geração das circunferências e cálculo das interseções |
| Cartografia | OpenStreetMap | Imagens de fundo do mapa |

## Componentes e fluxo de dados

```mermaid
flowchart LR
  U([Usuário]) -- clica / arrasta --> M[MapArea]
  U -- edita raio / unidade / remove --> S[Sidebar]
  M -- addPoint / updatePosition --> H[(usePoints<br/>estado em memória)]
  S -- updateRadius / setUnit / removePoint --> H
  H -- points --> A[App]
  A -- useMemo --> G[calculateIntersections<br/>utils/geoMath.ts]
  G -- intersections --> A
  A -- points + intersections --> M
  A -- points + unit --> S
  M -- tiles --> O[(OpenStreetMap)]
```

O fluxo é **unidirecional**: os componentes visuais nunca alteram o estado
diretamente; eles chamam funções do *hook* `usePoints`. Quando a lista de pontos
muda, o `App` recalcula as interseções e repassa tudo para o mapa e para a
barra lateral.

## Estrutura de pastas

```text title="src/"
src/
├── App.tsx                # Componente raiz: junta estado, cálculo e telas
├── main.tsx               # Ponto de entrada (monta o App no #root)
├── index.css              # Importa Leaflet e Tailwind
├── components/
│   ├── MapArea.tsx        # Mapa, marcadores, círculos e interseções
│   └── Sidebar.tsx        # Seletor de unidade e lista de pontos
├── hooks/
│   └── usePoints.ts       # Estado dos pontos e da unidade
├── types/
│   └── index.ts           # ReferencePoint e IntersectionPoint
└── utils/
    └── geoMath.ts         # Cálculo das interseções com Turf.js
```

## Responsabilidades

- **`App.tsx`**: obtém o estado de `usePoints`, calcula as interseções com
  `useMemo` (só recalcula quando `points` muda) e distribui os dados.
- **`MapArea.tsx`**: desenha o `MapContainer` do Leaflet, registra o clique no
  mapa (`useMapEvents`), cria um `Marker` arrastável e um `Circle` para cada
  ponto e um `CircleMarker` vermelho para cada interseção.
- **`Sidebar.tsx`**: converte o raio digitado para metros antes de enviá-lo ao
  estado e converte de volta para exibir em km.
- **`usePoints.ts`**: guarda a lista de pontos e a unidade escolhida; veja o
  [Modelo de dados](./modelo-de-dados.md).

## Cálculo das interseções {/* #calculo-das-intersecoes */}

A função `calculateIntersections` percorre todos os **pares** de pontos e, para
cada par, transforma as duas circunferências em linhas e pede ao Turf.js os
pontos de cruzamento:

```ts title="src/utils/geoMath.ts" {6-7,12-15}
for (let i = 0; i < points.length; i++) {
  for (let j = i + 1; j < points.length; j++) {
    const p1 = points[i];
    const p2 = points[j];

    const circle1 = turf.circle([p1.lng, p1.lat], p1.radius, { steps: 128, units: 'meters' });
    const circle2 = turf.circle([p2.lng, p2.lat], p2.radius, { steps: 128, units: 'meters' });

    const line1 = turf.polygonToLine(circle1);
    const line2 = turf.polygonToLine(circle2);

    const intersectingPoints = turf.lineIntersect(
      line1 as Feature<LineString>,
      line2 as Feature<LineString>
    );
    // ...cada cruzamento vira um IntersectionPoint
  }
}
```

1. `turf.circle` gera um polígono de **128 vértices** que aproxima a
   circunferência, já considerando a curvatura da Terra.
2. `turf.polygonToLine` converte o polígono em uma linha fechada (só o contorno).
3. `turf.lineIntersect` devolve os pontos onde os dois contornos se cruzam.

:::info[Complexidade]
Com *n* pontos são analisados *n·(n−1)/2* pares. Para 10 pontos são 45 pares,
o que é instantâneo; para centenas de pontos o recálculo a cada alteração pode
ficar perceptível.
:::

:::warning[Limitação conhecida]
Como as circunferências são polígonos, duas circunferências tangentes podem gerar
dois pontos muito próximos em vez de um só, ou nenhum. Aumentar `steps` melhora a
precisão ao custo de desempenho.
:::
