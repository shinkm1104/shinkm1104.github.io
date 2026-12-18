// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '신경민',
  tagline: '위성영상 변화탐지와 게임 강화학습',
  favicon: 'img/ks.svg',

  future: {
    v4: true,
  },

  url: 'https://shinkm1104.github.io',
  baseUrl: '/',

  organizationName: 'shinkm1104',
  projectName: 'shinkm1104.github.io',

  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},

  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: undefined,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: undefined,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },

      navbar: {
        title: 'Kyoungmin Shin',
        logo: {
          alt: '',
          src: 'img/ks.svg',
        },
        items: [
          {to: '/docs/projects', label: '프로젝트', position: 'right'},
          {to: '/docs/learning-notes', label: '학습노트', position: 'right'},
          {to: '/docs/coding-test', label: '코딩테스트', position: 'right'},
          {
            href: 'https://github.com/shinkm1104',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        links: [
          {label: '프로젝트', to: '/docs/projects'},
          {label: '학습노트', to: '/docs/learning-notes'},
          {label: '코딩테스트', to: '/docs/coding-test'},
          {label: '블로그 관리', to: '/docs/blog-management'},
        ],
        copyright: `© ${new Date().getFullYear()} Kyoungmin Shin`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
