import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'My site',
  tagline: 'A practical robotics book',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // ✅ REQUIRED FOR DEPLOYMENT
  url: 'https://sabzsals.github.io/',          // GitHub username/org
  baseUrl: '/Physical_-AI_Humanoid_Book/humanoid-robotics-ai-book/',                   // Repo name (should start with /)

  organizationName: 'SABZSALS',               // GitHub username/org
  projectName: 'Physical_-AI_Humanoid_Book',                    // Repo name

  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
         docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/SABZSALS/Physical_-AI_Humanoid_Book/tree/main/packages/humanoid-robotics-ai-book/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/SABZSALS/Physical_-AI_Humanoid_Book/tree/main/packages/humanoid-robotics-ai-book/',
          // Useful options to enforce blogging best practices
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
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Robotic Book',
      logo: {
        alt: 'Robotics Logo',
        src: 'img/logo.svg',
      },
     items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Tutorial',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          href: 'https://github.com/SABZSALS/Physical_-AI_Humanoid_Book',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright:
        `Copyright © ${new Date().getFullYear()} Robotic Book`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
