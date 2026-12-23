import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

const repo = 'https://github.com/tanetakumi/programine-docs'
const site = 'https://docs.craftershub.jp'
const sections = [
  ['guide', 'はじめに'],
  ['editor', 'エディタとプロジェクト'],
  ['blocks', 'ブロックの基本'],
  ['recipes', '目的別の作例'],
  ['minecraft', 'Minecraft'],
  ['bots', 'Discord・Slack'],
  ['games', 'その他のゲーム'],
  ['integrations', '外部アプリ・機器連携'],
  ['servers', 'サーバーとセーブ'],
]

export default defineConfig({
  site,
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  integrations: [starlight({
    title: 'Programine Docs',
    favicon: '/favicon.svg',
    logo: {
      src: './src/assets/brand/logo.svg',
      alt: 'Programine Docs',
    },
    lastUpdated: true,
    defaultLocale: 'root',
    locales: { root: { label: '日本語', lang: 'ja' } },
    head: [
      { tag: 'meta', attrs: { property: 'og:image', content: `${site}/og.png` } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/og.png` } },
    ],
    social: [{ icon: 'github', label: 'GitHub', href: repo }],
    editLink: { baseUrl: repo + '/edit/main/' },
    sidebar: sections.map(([directory, label]) => ({
      label,
      collapsed: directory !== 'guide',
      items: [{ autogenerate: { directory } }],
    })),
    customCss: ['./src/theme.css'],
  })],
})
