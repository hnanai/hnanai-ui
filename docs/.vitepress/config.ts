import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'

const resolveSrc = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  title: 'Hn UI',
  description: '一套克制、专业的 Vue 3 基础组件库',
  lang: 'zh-CN',
  // GitHub Pages 项目站点部署在 /hnanai-ui/ 子路径下；
  // 本地开发默认根路径，CI 通过 DOCS_BASE 注入，保证本地与线上都能复现
  base: process.env.DOCS_BASE || '/',
  lastUpdated: true,
  cleanUrls: true,

  vite: {
    resolve: {
      alias: [
        // 关键：文档与预览直连组件库源码，实现「改源码即热更新」
        { find: /^@hnanai\/hn-ui\/style\.css$/, replacement: resolveSrc('../../packages/hn-ui/src/styles/index.css') },
        { find: /^@hnanai\/hn-ui$/, replacement: resolveSrc('../../packages/hn-ui/src/index.ts') },
        { find: '@hn-src', replacement: resolveSrc('../../packages/hn-ui/src') },
      ],
    },
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
      fs: {
        allow: [resolveSrc('../..')],
      },
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Hn UI',

    nav: [
      { text: '指南', link: '/guide/introduction', activeMatch: '/guide/' },
      { text: '组件', link: '/components/button', activeMatch: '/components/' },
      { text: '本地预览', link: '/playground/' },
      {
        text: 'GitHub',
        link: 'https://github.com/hnanai/hnanai-ui',
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '组件库介绍', link: '/guide/introduction' },
            { text: '安装', link: '/guide/installation' },
            { text: '快速开始', link: '/guide/quickstart' },
            { text: '主题定制', link: '/guide/theming' },
          ],
        },
        {
          text: '工程实践',
          items: [
            { text: '本地预览与实时调试', link: '/guide/preview-and-debug' },
            { text: '打包与发布', link: '/guide/build-and-publish' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Tag 标签', link: '/components/tag' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/hnanai/hnanai-ui' }],

    docFooter: { prev: '上一篇', next: '下一篇' },
    outline: { label: '本页目录', level: [2, 3] },

    footer: {
      message: '基于 MIT License 发布',
      copyright: 'Hn UI · Vue 3 组件库实践',
    },
  },
})
