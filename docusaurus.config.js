// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '경민\'s Blog',
  tagline: '코딩테스트, 학습노트, 프로젝트 기록',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://shinkm1104.github.io',
  baseUrl: '/',

  organizationName: 'shinkm1104',
  projectName: 'shinkm1104.github.io',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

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
      image: 'img/docusaurus-social-card.jpg',

      colorMode: {
        respectPrefersColorScheme: true,
      },

      navbar: {
        title: '경민\'s Blog',
        logo: {
          alt: 'Kyoungmin Blog Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            to: '/docs/coding-test',
            label: '코딩테스트',
            position: 'left',
          },
          {
            to: '/docs/learning-notes',
            label: '학습노트',
            position: 'left',
          },
          {
            to: '/docs/projects',
            label: '프로젝트',
            position: 'left',
          },
          {
            to: '/docs/blog-management',
            label: '블로그관리',
            position: 'left',
          },
          {
            href: 'https://github.com/shinkm1104',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: '문서',
            items: [
              {
                label: '코딩테스트',
                to: '/docs/coding-test',
              },
              {
                label: '학습노트',
                to: '/docs/learning-notes',
              },
              {
                label: '프로젝트',
                to: '/docs/projects',
              },
              {
                label: '블로그관리',
                to: '/docs/blog-management',
              },
            ],
          },
          {
            title: '링크',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/shinkm1104',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Kyoungmin Blog.`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
