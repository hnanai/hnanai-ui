---
layout: home

hero:
  name: Hn UI
  text: Vue 3 基础组件库
  tagline: 一套克制、专业、可复用的组件体系 —— 文档、预览与源码实时联动
  image:
    src: /logo.svg
    alt: Hn UI
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quickstart
    - theme: alt
      text: 浏览组件
      link: /components/button
    - theme: alt
      text: 本地预览
      link: /playground/

features:
  - icon: 🧩
    title: 四个稳定基础组件
    details: Button / Input / Card / Tag，覆盖 type、size、disabled、loading、v-model、slot、closable 等常用能力，全部带完整 TypeScript 类型。
  - icon: 🎨
    title: CSS 变量主题
    details: 所有视觉令牌收敛为 --hn-* 变量，业务方覆写变量即可换肤，内置深色模式覆盖，无需引入额外 CSS 框架。
  - icon: ⚡
    title: 文档即源码
    details: 文档站与预览页通过 alias 直连 packages/hn-ui/src，修改组件源码后文档与预览同步热更新，无需重新构建。
  - icon: 📦
    title: 标准库产物
    details: Vite 库模式输出 ES + UMD + 独立 style.css + 完整 d.ts，package.json 使用 exports 条件导出，支持 tree-shaking。
  - icon: 🚀
    title: 一键全量注册
    details: app.use(HnUi) 完成全量注册，也可从包中按需导入单个组件，两种消费方式共用同一份类型定义。
  - icon: 🔍
    title: 可复现验收
    details: 每个阶段配套 verify 脚本，校验 alias 指向源码、dist 产物与 exports 契约一致，保证任何环境下的结果可复现。
---

## 30 秒上手

```bash
pnpm add @hnanai/hn-ui
```

```ts
// main.ts
import { createApp } from 'vue'
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'
import App from './App.vue'

createApp(App).use(HnUi).mount('#app')
```

```vue
<template>
  <HnButton type="primary">开始使用</HnButton>
</template>
```

## 这个仓库里有什么

| 目录 | 作用 |
| --- | --- |
| `packages/hn-ui` | 可发布到 npm 的组件库包（源码 + 构建配置 + 类型声明） |
| `docs` | VitePress 文档站，同时承载本地预览页 `/playground/` |
| `demo-app` | 独立业务仓库，通过 npm 包消费组件库，验证端到端闭环 |

详见 [工程实践 · 本地预览与实时调试](/guide/preview-and-debug)。
