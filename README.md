# Hn UI

一套用 **Vue 3 + TypeScript + Vite** 从零搭建、可发布到 npm 并被真实业务消费的组件库，同时是一份「组件库完整工程实践」的可复现记录。

- 组件：`HnButton` / `HnInput` / `HnCard` / `HnTag`
- 文档站：VitePress，示例直接消费源码，改源码即热更新
- 产物：ES Module + UMD + 独立 `style.css` + 完整 `.d.ts`
- 消费验证：`demo-app` 作为独立业务仓库，通过 npm 包安装使用

## 仓库结构

```
公共组件库/
├── packages/hn-ui/        # 可发布包 @hnanai/hn-ui
├── docs/                  # VitePress 文档站 + 本地预览 (/playground/)
├── demo-app/              # 独立业务仓库，消费发布包（独立 .git）
├── scripts/               # 可复现验收脚本
└── STAGES.md              # 七阶段实践手册（目标/配置/产出/验收/联动/端到端结果）
```

## 快速开始

```bash
pnpm install        # 安装工作区依赖
pnpm docs:dev       # 文档站 + 本地预览 -> http://localhost:5180
pnpm build          # 构建组件库 -> packages/hn-ui/dist
pnpm verify         # 校验 alias 指向源码 + dist 与发布契约一致
pnpm pack           # 构建并生成 tarball
```

业务消费验证：

```bash
pnpm demo:install   # 在 demo-app 中安装 tarball 形式的组件库
pnpm demo:dev       # -> http://localhost:5190
```

## 使用组件库

```bash
pnpm add @hnanai/hn-ui
```

```ts
import { createApp } from 'vue'
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'
import App from './App.vue'

createApp(App).use(HnUi).mount('#app')
```

## 脚本说明

| 命令 | 说明 |
| --- | --- |
| `pnpm docs:dev` | 启动文档站（端口 5180，strictPort） |
| `pnpm docs:build` | 构建文档站静态产物 |
| `pnpm docs:preview` | 预览文档站构建产物（端口 4180） |
| `pnpm build` | 构建组件库（`vite build` → `vue-tsc` 产出 d.ts） |
| `pnpm typecheck` | 组件库类型检查 |
| `pnpm verify:alias` | 校验文档/预览的 alias 是否指向源码 |
| `pnpm verify:dist` | 校验 dist 产物与 `exports` 契约一致 |
| `pnpm pack` | 构建并用 `npm pack` 生成 tarball |

## 完整实践手册

七个阶段的目标、需落地的配置与产出、可验证的完成标准、文档/预览/调试的联动机制，以及从发布到安装消费的端到端验证结果，见 **[STAGES.md](./STAGES.md)**。

## License

MIT
