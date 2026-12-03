# 组件库介绍

Hn UI 是一套面向中后台场景的 **Vue 3 基础组件库**，本仓库同时是一份「组件库从零到被他人使用」的完整工程实践。

## 设计原则

- **不引入额外框架**：样式使用原生 CSS + CSS 变量，不依赖 Tailwind / Element / Ant 等 UI 框架。
- **样式可覆写**：所有视觉令牌收敛为 `--hn-*` CSS 变量，业务侧改变量即可换肤。
- **类型完整**：组件 `props` / `emits` / `slots` 全部使用 TypeScript 定义，并随包发布 `d.ts`。
- **单一源码来源**：文档站、预览页、构建产物都来自 `packages/hn-ui/src`，不存在三份实现各自漂移的问题。

## 组件清单

| 组件 | 说明 | 主要能力 |
| --- | --- | --- |
| `HnButton` | 按钮 | type / size / loading / block / round / icon 插槽 |
| `HnInput` | 输入框 | v-model / clearable / error / size / prefix & suffix 插槽 |
| `HnCard` | 卡片 | title / subtitle / header·extra·footer 插槽 / shadow 变体 |
| `HnTag` | 标签 | type / size / closable / round |

## 仓库结构

```
公共组件库/
├── packages/hn-ui/          # 可发布包 @hnanai/hn-ui
│   ├── src/                 # 源码（唯一真源）
│   ├── vite.config.ts       # 库模式构建配置
│   └── dist/                # 构建产物（ES / UMD / CSS / d.ts）
├── docs/                    # VitePress 文档站 + 本地预览
│   ├── .vitepress/
│   │   ├── config.ts        # alias 双映射到 packages/hn-ui/src
│   │   └── theme/           # 全局注册组件
│   ├── guide/               # 指南
│   ├── components/          # 组件手册
│   └── playground/          # 全量组件预览
├── demo-app/                # 独立业务仓库（消费方）
└── scripts/                 # 可复现验收脚本
```

## 三个角色，一套源码

```mermaid
graph LR
  A["packages/hn-ui/src<br/>组件源码"] -->|alias| B["docs 文档页<br/>/components/*"]
  A -->|alias| C["docs 预览页<br/>/playground/"]
  A -->|vite build + vue-tsc| D["dist 产物"]
  D -->|npm publish| E["@hnanai/hn-ui"]
  E -->|npm install| F["demo-app 业务应用"]
```

这条链路的具体机制见 [工程实践 · 本地预览与实时调试](./preview-and-debug.md)。
