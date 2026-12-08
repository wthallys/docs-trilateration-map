import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Pontos com um clique',
    Svg: require('@site/static/img/recurso-pontos.svg').default,
    description: (
      <>
        Clique no mapa para criar pontos de referência e arraste os marcadores
        para reposicioná-los quando quiser.
      </>
    ),
  },
  {
    title: 'Raio em km ou metros',
    Svg: require('@site/static/img/recurso-raio.svg').default,
    description: (
      <>
        Ajuste a distância de cada ponto na barra lateral e veja a
        circunferência ser redesenhada na hora.
      </>
    ),
  },
  {
    title: 'Interseções automáticas',
    Svg: require('@site/static/img/recurso-intersecoes.svg').default,
    description: (
      <>
        Os cruzamentos entre todas as circunferências são calculados com
        Turf.js e destacados em vermelho no mapa.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
