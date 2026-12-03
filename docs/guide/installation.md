# 安装

## 环境要求

| 依赖 | 版本 |
| --- | --- |
| Node.js | >= 18 |
| Vue | ^3.4.0（peerDependency，需由业务方提供） |

## 从 npm 安装

```bash
# pnpm（推荐）
pnpm add @hnanai/hn-ui

# npm
npm i @hnanai/hn-ui

# yarn
yarn add @hnanai/hn-ui
```

## 从本地 tarball 安装（发布前验证）

`npm pack` 生成的 tarball 与线上包内容完全一致，可用于在不发布的情况下验证闭环：

```bash
# 1. 在组件库仓库构建并打包
pnpm build
cd packages/hn-ui && npm pack
# 产出：hnanai-hn-ui-0.1.0.tgz

# 2. 在业务仓库安装该 tarball
pnpm add /绝对路径/packages/hn-ui/hnanai-hn-ui-0.1.0.tgz
```

## 包内包含什么

```
@hnanai/hn-ui/
├── dist/
│   ├── hn-ui.es.js      # ES Module（import 使用）
│   ├── hn-ui.umd.cjs    # UMD/CommonJS（require 使用）
│   ├── style.css        # 组件样式（需单独引入）
│   └── index.d.ts       # 类型声明
├── package.json
└── README.md
```

包的 `exports` 字段约定了外部可访问路径：

| 引入路径 | 解析到 | 用途 |
| --- | --- | --- |
| `@hnanai/hn-ui` | `dist/hn-ui.es.js` + `dist/index.d.ts` | 组件与类型 |
| `@hnanai/hn-ui/style.css` | `dist/style.css` | 样式 |

> `vue` 被声明为 `peerDependencies` 且构建时已 external，因此不会打进产物，业务方的 Vue 版本即为运行时版本，避免双实例问题。

## 在本仓库内开发

```bash
pnpm install      # 安装全部工作区依赖
pnpm docs:dev     # 启动文档站 + 本地预览（http://localhost:5173）
pnpm build        # 构建组件库
pnpm verify       # 校验 alias 与 dist 契约
```
