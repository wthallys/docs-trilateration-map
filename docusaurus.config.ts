import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Trilateration Map',
  tagline: 'Documentação técnica e guia do usuário do mapa de trilateração',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Endereço final no GitHub Pages
  url: 'https://wthallys.github.io',
  baseUrl: '/docs-trilateration-map/',

  organizationName: 'wthallys', // dono do repositório
  projectName: 'docs-trilateration-map', // nome do repositório
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Link "Editar esta página"
          editUrl:
            'https://github.com/wthallys/docs-trilateration-map/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/wthallys/docs-trilateration-map/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Trilateration Map',
      logo: {
        alt: 'Logo do Trilateration Map',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentação',
        },
        {to: '/blog', label: 'Novidades', position: 'left'},
        {to: '/sobre', label: 'Sobre', position: 'left'},
        {
          href: 'https://github.com/wthallys/docs-trilateration-map',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentação',
          items: [
            {label: 'Visão geral', to: '/docs/intro'},
            {label: 'Guia do Usuário', to: '/docs/category/guia-do-usuario'},
            {label: 'Arquitetura', to: '/docs/category/arquitetura'},
          ],
        },
        {
          title: 'Projeto',
          items: [
            {label: 'Novidades', to: '/blog'},
            {label: 'Sobre', to: '/sobre'},
            {
              label: 'GitHub',
              href: 'https://github.com/wthallys/docs-trilateration-map',
            },
            {
              label: 'Código da aplicação',
              href: 'https://github.com/wthallys/Trilateration-Map',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Thallys Silva, João Paulo — IFAL. Feito com Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'powershell', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
