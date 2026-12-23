import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

const repo = 'https://github.com/tanetakumi/programine-docs'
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
  site: 'https://docs.craftershub.jp',
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  integrations: [starlight({
    title: 'Programine Docs',
    defaultLocale: 'root',
    locales: { root: { label: '日本語', lang: 'ja' } },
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
