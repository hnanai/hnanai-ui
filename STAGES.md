# Hn UI 组件库实践手册 · 七阶段

> 本文档按**渐进式、由浅入深**记录一套 Vue 3 组件库从零到「可被他人 npm 安装使用」的完整实践。
>
> 每个阶段都在前一阶段基础上**增量扩展**，且都能通过仓库根目录命令**独立运行、可复现**。
>
> 技术栈限定 Vue 生态：Vue 3 + TypeScript + Vite + VitePress + pnpm + npm + git / GitHub。未引入题目之外的框架或 UI 库。

## 阶段总览

| 阶段 | 主题 | 核心产出 | 验收命令 |
| --- | --- | --- | --- |
| 一 | 工程搭建 | pnpm workspace + `@hnanai/hn-ui` 包骨架 | `pnpm typecheck` |
| 二 | 组件与文档手册 | 4 个组件 + VitePress 指南与 API 文档 | `pnpm docs:dev` + 浏览器渲染 |
| 三 | 本地预览 | `/playground/` 全量组件预览页 | `pnpm docs:dev` → `http://localhost:5180/playground/` |
| 四 | 实时调试 | 源码 alias → HMR，改源码文档与预览同步刷新 | `pnpm verify:alias` + 手动改动 |
| 五 | 打包构建 | ES/UMD/CSS/d.ts 产物 + 发布契约 | `pnpm build` + `pnpm verify:dist` |
| 六 | 发布 npm | tarball + 真实发布 + git tag | `npm pack` + `npm view` |
| 七 | 安装消费闭环 | 独立业务仓库安装并使用 | `pnpm demo:install` + `pnpm demo:dev` |

## 文档 / 预览 / 调试 的联动机制

这是贯穿二～五阶段的**主轴**，先讲清楚，后面各阶段都引用它。

```mermaid
graph LR
  S["packages/hn-ui/src<br/>唯一源码"] -->|resolve.alias| D["docs/components/*<br/>组件手册页"]
  S -->|resolve.alias| P["docs/playground/<br/>本地预览页"]
  S -->|vite build + vue-tsc| B["dist 产物"]
  B -->|npm pack / publish| N["@hnanai/hn-ui"]
  N -->|npm install| A["demo-app 业务应用"]
  S -.Vite HMR 监听.-> D
  S -.Vite HMR 监听.-> P
```

三者关系：

| 角色 | 位置 | 职责 | 与源码的关系 |
| --- | --- | --- | --- |
| **文档** | `docs/components/*.md`、`docs/guide/*.md` | 说明用法 + 实时渲染示例 + 声明 API | alias 直连 `src`，示例即源码组件 |
| **预览** | `docs/playground/index.md` | 一页组合全部组件与全部状态 | 同上，同一份 alias |
| **调试** | `docs/.vitepress/config.ts` 的 `vite.resolve.alias` | 把包名解析到源码，让 Vite 接管编译与 HMR | 是文档与预览共享的机制 |

**关键点**：`@hnanai/hn-ui` 的 `package.json` `exports` 指向 `dist/`。如果不配 alias，文档站会消费构建产物，改源码必须重新 `build` 才生效。alias 的作用就是在开发态把包名「短路」到源码：

```ts
// docs/.vitepress/config.ts
vite: {
  resolve: {
    alias: [
      { find: /^@hnanai\/hn-ui\/style\.css$/, replacement: resolveSrc('../../packages/hn-ui/src/styles/index.css') },
      { find: /^@hnanai\/hn-ui$/,              replacement: resolveSrc('../../packages/hn-ui/src/index.ts') },
    ],
  },
}
```

因此：**改一处源码 → 文档页与预览页在同一时刻热更新 → 而发布产物来自同一份源码 → 文档所见即发布所得**。这条链路在阶段四被实测验证（见下方「阶段四」）。

---

## 阶段一 · 组件库工程搭建

### 目标

建立一个可容纳「可发布包 + 私有文档站」的 workspace，并为组件库包补齐库模式构建与类型产出的地基。

### 需落地的配置与产出

```
package.json                      # workspace 根，private，聚合脚本
pnpm-workspace.yaml               # packages: packages/*, docs
tsconfig.base.json                # 共享 strict TS 配置
.gitignore                        # 忽略 node_modules / dist / *.tgz / demo-app
packages/hn-ui/
├── package.json                  # name/version/exports/files/peerDependencies
├── vite.config.ts                # 库模式：formats es+umd、external vue
├── tsconfig.json                 # 类型检查（noEmit）
├── tsconfig.build.json           # 声明产出（emitDeclarationOnly）
├── env.d.ts                      # *.vue 模块声明
└── src/
    ├── index.ts                  # 统一导出 + install 插件
    ├── utils/withInstall.ts      # 补 install 方法
    └── styles/index.css          # --hn-* CSS 变量主题
```

**踩坑记录 1：`<script setup>` 组件没有 `name`**

Vite 编译 `<script setup>` 时只注入 `__name` 字面量，运行时 `component.name` 为 `undefined`。若按 `app.component(component.name, component)` 注册，会注册出 `undefined` 名称，页面组件无法解析。因此 `withInstall` 显式接收组件名：

```ts
export function withInstall<T extends Record<string, unknown>>(component: T, name: string) {
  const target = component as SFCWithInstall<T> & { name: string }
  target.name = name
  target.install = (app: App) => app.component(name, target)
  return target
}
// 调用：withInstall(HnButton, 'HnButton')
```

**踩坑记录 2：构建顺序**

`vite build` 会清空 `dist`。若脚本写成 `vue-tsc && vite build`，先产出的 `d.ts` 会被清掉。因此改为 `vite build && vue-tsc -p tsconfig.build.json`。

### 可验证的完成标准

```bash
pnpm install
pnpm typecheck    # 输出为空、退出码 0
```

✅ 实测通过：`pnpm --filter @hnanai/hn-ui typecheck` 退出码 0，无诊断输出。

---

## 阶段二 · 组件与文档手册编写

### 目标

在阶段一骨架内实现 4 个具备真实能力的组件，并配套 VitePress 文档手册（指南 + 组件页 + API 表格）。

### 需落地的配置与产出

```
packages/hn-ui/src/components/
├── button/{HnButton.vue, index.ts, style.css}   # type/size/disabled/loading/block/round/icon slot
├── input/{HnInput.vue, index.ts, style.css}     # v-model/clearable/error/size/prefix&suffix slot
├── card/{HnCard.vue, index.ts, style.css}       # title/subtitle/header·extra·footer slot/shadow
└── tag/{HnTag.vue, index.ts, style.css}         # type/size/closable/round

docs/
├── package.json                    # private 文档站，dev/build/preview
├── .vitepress/config.ts            # nav/sidebar + vite alias + 主题配置
├── .vitepress/theme/index.ts       # 全局注册 HnUi + 引入 style.css
├── .vitepress/theme/custom.css     # 示例卡片、品牌色、微动效
├── public/logo.svg
├── index.md                        # 首页
├── guide/{introduction,installation,quickstart,theming,preview-and-debug,build-and-publish}.md
└── components/{button,input,card,tag}.md
```

组件能力矩阵（实际实现，非占位）：

| 组件 | Props | Events | Slots |
| --- | --- | --- | --- |
| `HnButton` | `type` `size` `disabled` `loading` `block` `round` `nativeType` | `click` | `default` `icon` |
| `HnInput` | `modelValue` `placeholder` `size` `disabled` `readonly` `clearable` `error` `maxlength` | `update:modelValue` `input` `change` `clear` `focus` `blur` | `prefix` `suffix` |
| `HnCard` | `title` `subtitle` `shadow` `bordered` `padding` | — | `default` `header` `extra` `footer` |
| `HnTag` | `type` `size` `closable` `round` | `close` | `default` |

**踩坑记录 3：VitePress `extends` 会覆盖 `enhanceApp`**

`extends: DefaultTheme` 是 config 浅合并，`enhanceApp` 会被整体替换。若直接写自己的 `enhanceApp`，默认主题的 `<VitePressApp>` 等组件不会被注册，表现为页面渲染失败并报 `Property "t" was accessed during render`。正确写法是显式调用默认主题的实现：

```ts
export default {
  extends: DefaultTheme,
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp?.(ctx)   // 必须：先跑默认主题的注册
    ctx.app.use(HnUi)                // 再注册组件库
  },
}
```

**踩坑记录 4：`layout: doc` 页面缺少标题触发 `t` 警告**

frontmatter 只写 `layout: doc` 时页面标题为空，默认主题渲染标题时读到 `undefined` 并告警。补 `title` 即可：

```yaml
---
layout: doc
title: 本地预览
titleTemplate: false
---
```

### 可验证的完成标准

```bash
pnpm docs:dev
```

- 12 个路由全部 HTTP 200
- 浏览器中组件真实挂载，计算样式生效

✅ 实测结果：

| 检查项 | 结果 |
| --- | --- |
| 路由可达 | `/` `/guide/*`(6) `/components/*`(4) `/playground/` 共 12 个，全部 `200` |
| `/components/button` 渲染 | 17 个 `.hn-button`、5 个 `.hn-demo__code` 代码块 |
| 主按钮渐变 | `linear-gradient(135deg, rgb(47,107,255), rgb(31,78,216))` |
| 按钮高度（medium） | `34px` |
| 输入框高度（medium） | `34px` |
| 标签圆角（round） | `999px` |

---

## 阶段三 · 本地预览

### 目标

在文档站内提供一个「全部组件 × 全部状态」的预览页，用于整体视觉与交互检查，而不是零散翻各个组件页。

### 需落地的配置与产出

```
docs/playground/index.md    # 交互演示区 + 组件矩阵 + 交互日志 + 主题切换验证
```

页面结构：

1. **交互演示区**：输入框 → 添加任务 → 生成可关闭标签，带 loading 与事件日志
2. **组件矩阵**：4 个组件各占一格，覆盖全部类型 / 尺寸 / 状态
3. **交互日志**：记录最近 8 条交互，验证事件链路
4. **主题切换验证**：局部覆写 `--hn-color-primary` + `data-hn-theme="dark"`

预览页与文档页共用同一份 alias，因此**它看到的效果就是源码的效果**。

### 可验证的完成标准

```bash
pnpm docs:dev
# 打开 http://localhost:5180/playground/
```

✅ 实测结果（Puppeteer 真实浏览器）：

| 检查项 | 结果 |
| --- | --- |
| 组件挂载数量 | 10 个 `.hn-button`、4 个 `.hn-tag`、3 个 `.hn-input`、2 个 `.hn-card` |
| 局部紫主题按钮 | `linear-gradient(135deg, rgb(124,58,237), rgb(109,40,217))`（来自覆写的 `--hn-color-primary`） |
| 深色区块按钮 | `linear-gradient(135deg, rgb(91,140,255), rgb(63,111,224))`（来自 `data-hn-theme="dark"`） |
| 深色输入框背景 | `rgb(34,38,46)` |
| 交互：添加任务 | 标签 4 → 5，日志「已添加任务：验证热更新」，输入框自动清空 |
| 交互：清空任务 | 出现「暂无任务」空态标签，日志同步记录 |
| 控制台 | 无警告、无错误 |

---

## 阶段四 · 本地调试时实时更新

### 目标

让「改组件源码」这个最高频动作，立刻反映到文档页与预览页，且无需刷新浏览器、无需重新构建。

### 需落地的配置与产出

本阶段**不新增文件**，价值体现在对阶段一～三配置的验证与固化：

- `docs/.vitepress/config.ts` 的 `vite.resolve.alias`（双映射：包名 + 样式）
- `docs/.vitepress/config.ts` 的 `server.fs.allow`（允许访问仓库根，跨包读取源码）
- `scripts/link-verify.mjs`（把「alias 是否指向源码」变成可执行断言）

### 可验证的完成标准

**标准 A：配置断言**

```bash
pnpm verify:alias
```

✅ 实测输出：

```
[1/3] 检查 alias 配置是否指向源码
✔ @hnanai/hn-ui           -> packages/hn-ui/src/index.ts  [ok]
✔ @hnanai/hn-ui/style.css -> packages/hn-ui/src/styles/index.css  [ok]

[2/3] 检查 alias 是否错误地指向 dist 产物
✔ 未发现指向 dist 的 alias 回落

[3/3] 检查文档站是否全局注册组件库
✔ theme 中已全局注册 HnUi（Markdown 可直接使用 <HnButton /> 等）
✔ theme 中已引入组件库样式

全部通过：文档与预览消费的是 packages/hn-ui/src 源码，改源码即热更新。
```

**标准 B：行为实测**

1. 打开 `/components/button`，记录主按钮 `letter-spacing` 为 `normal`
2. 编辑 `packages/hn-ui/src/components/button/style.css`，为 `.hn-button--primary` 加 `letter-spacing: 0.5px`
3. 不刷新页面，重新读取计算样式

✅ 实测结果：

| 步骤 | 观测值 |
| --- | --- |
| 改动前 | `letterSpacing: "normal"`，17 个按钮 |
| 加入 `letter-spacing: 0.5px` 后 | `letterSpacing: "0.5px"`，**未刷新**（HMR 生效） |
| 撤销改动后 | `letterSpacing: "normal"`，17 个按钮（自动还原） |
| `/playground/` 同步 | 同一时刻生效（共享同一源码） |

结论：**文档与预览共享同一份源码，一次修改两处同时更新**。

---

## 阶段五 · 打包构建

### 目标

把源码构建成可被任意工程消费的标准库产物，并让 `package.json` 的发布契约与产物严格一致。

### 需落地的配置与产出

```ts
// packages/hn-ui/vite.config.ts（关键点）
build: {
  cssCodeSplit: false,                        // 样式合并为单文件 style.css
  lib: {
    entry: 'src/index.ts',
    name: 'HnUi',
    formats: ['es', 'umd'],
    fileName: (format) => (format === 'es' ? 'hn-ui.es.js' : 'hn-ui.umd.cjs'),
  },
  rollupOptions: {
    external: ['vue'],                        // 不打包 vue，避免双实例
    output: { globals: { vue: 'Vue' } },
  },
}
```

```jsonc
// packages/hn-ui/package.json（发布契约）
{
  "type": "module",
  "files": ["dist", "README.md"],
  "main": "./dist/hn-ui.umd.cjs",
  "module": "./dist/hn-ui.es.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".":           { "types": "./dist/index.d.ts", "import": "./dist/hn-ui.es.js", "require": "./dist/hn-ui.umd.cjs" },
    "./style.css": "./dist/style.css",
    "./package.json": "./package.json"
  },
  "sideEffects": ["**/*.css"],               // 保证样式不被 tree-shaking 移除
  "peerDependencies": { "vue": "^3.4.0" },
  "publishConfig": { "access": "public" }    // scope 包必须显式声明 public
}
```

### 可验证的完成标准

```bash
pnpm build
pnpm verify:dist
```

✅ 实测构建输出：

```
dist/style.css      8.43 kB │ gzip: 2.04 kB
dist/hn-ui.es.js    6.95 kB │ gzip: 2.17 kB
dist/hn-ui.umd.cjs  6.03 kB │ gzip: 2.00 kB
✓ built in 172ms
```

✅ 实测 `pnpm verify:dist`（全部 21 项通过）：

| 检查组 | 结果 |
| --- | --- |
| `main` / `module` / `types` 字段 | 三项齐全且指向正确 |
| `exports` 各条件指向文件存在 | `.types` `.import` `.require` `./style.css` `./package.json` 全部存在 |
| 产物完整性 | `hn-ui.es.js` `hn-ui.umd.cjs` `style.css` `index.d.ts` + 4 个组件 `index.d.ts` 全部存在 |
| `files` | `["dist","README.md"]` |
| `sideEffects` | `["**/*.css"]` |
| `peerDependencies.vue` | `^3.4.0` |
| `publishConfig.access` | `public` |
| vue 是否被 external | ES 产物首行为 `import {...} from "vue"`，体积 6.95 kB → **已 external** |

---

## 阶段六 · 发布到 npm

### 目标

先以 tarball 完整验证「包内内容正确」，再执行真实发布。

### 需落地的配置与产出

```bash
cd packages/hn-ui
npm pack
```

✅ 实测 tarball 清单（16 个文件，15.6 kB，解包 84.6 kB）：

```
dist/components/button/HnButton.vue.d.ts
dist/components/button/index.d.ts
dist/components/card/HnCard.vue.d.ts
dist/components/card/index.d.ts
dist/components/input/HnInput.vue.d.ts
dist/components/input/index.d.ts
dist/components/tag/HnTag.vue.d.ts
dist/components/tag/index.d.ts
dist/hn-ui.es.js            (7.0 kB)
dist/hn-ui.es.js.map
dist/hn-ui.umd.cjs          (6.0 kB)
dist/hn-ui.umd.cjs.map
dist/index.d.ts             (13.8 kB)
dist/style.css              (8.4 kB)
dist/utils/withInstall.d.ts
package.json
```

**关键结论**：tarball 中**只有 `dist/` 与 `package.json`**，源码与配置未被发布（受 `files` 字段约束）；`README.md` 已补入。

### 可验证的完成标准

```bash
# 真实发布
npm login                       # 或提供 NPM_TOKEN
cd packages/hn-ui
npm publish

# 校验线上包
npm view @hnanai/hn-ui version dist.tarball
```

> ⚠️ **当前状态**：发布前检查 `npm whoami` 返回 `ENEEDAUTH`（本机未登录），且环境未提供 `NPM_TOKEN`。
> 真实发布需要你在本机执行一次 `npm login`（账号已注册）。发布后执行上面两条命令即可校验。
> 发布前已确认 `npm view @hnanai/hn-ui version` 返回 `E404`（包名未被占用）。

### 真实发布操作步骤（需本机登录）

```bash
# 1. 登录 npm（互动式，只需一次）
npm login

# 2. 确认身份
npm whoami          # 应输出你的 npm 用户名

# 3. 进入包目录发布（prepublishOnly 会自动重新构建）
cd packages/hn-ui
npm publish         # publishConfig.access=public 已声明，scope 包可直接发布

# 4. 校验线上包
npm view @hnanai/hn-ui version dist.tarball
```

CI 中可用 token 免登录发布：

```bash
NPM_TOKEN=<你的token> npm publish --//registry.npmjs.org/:_authToken=$NPM_TOKEN
```

> token 只通过环境变量注入，**不要写入仓库任何文件**。`.npmrc` 已在 `.gitignore` 覆盖范围内。

### 替代方案：GitHub Actions 自动发布

仓库已带 `.github/workflows/ci.yml`（类型检查 + 构建 + 契约校验）与 `.github/workflows/docs.yml`（文档站部署 Pages）。
如需自动发包，可新增一个 `on: push: tags: 'v*'` 的工作流，读取 `secrets.NPM_TOKEN` 后执行 `npm publish`。

发布后打 tag（**本阶段已完成**）：

```bash
git tag -a v0.1.0 -m "release: @hnanai/hn-ui@0.1.0"
git push origin main --tags
```

✅ 实测：`v0.1.0` tag 已创建并推送到 GitHub，`git tag -l` 输出 `v0.1.0`。

---

## 阶段七 · 安装消费闭环

### 目标

在一个**独立于组件库仓库的业务项目**中，通过 npm 安装已发布的包，并实际导入使用、验证渲染与类型。

### 需落地的配置与产出

```
demo-app/                        # 独立 git 仓库（独立 .git）
├── package.json                 # 依赖 @hnanai/hn-ui
├── vite.config.ts
├── tsconfig.json
├── index.html
├── .gitignore
└── src/
    ├── main.ts                  # import style.css + app.use(HnUi)
    ├── App.vue                  # 全量注册用法 + 按需引入用法 + 主题覆写
    ├── style.css
    └── env.d.ts
```

两种消费方式在同一页面共存（验证都能工作）：

```ts
// 方式一：全量注册
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'
app.use(HnUi)

// 方式二：按需引入
import { HnButton, HnTag } from '@hnanai/hn-ui'
```

安装来源分两个阶段：

```jsonc
// 发布前：本地 tarball（内容与线上包一致）
"@hnanai/hn-ui": "file:../packages/hn-ui/hnanai-hn-ui-0.1.0.tgz"

// 发布后：线上版本号
"@hnanai/hn-ui": "^0.1.0"
```

### 可验证的完成标准

```bash
cd demo-app
npm install
npx vue-tsc --noEmit    # 类型检查（验证 d.ts 可用）
npx vite build          # 生产构建
npm run dev             # http://localhost:5190
```

✅ 实测结果：

| 检查项 | 结果 |
| --- | --- |
| 安装 | `added 47 packages`；`npm ls @hnanai/hn-ui` → `@hnanai/hn-ui@0.1.0` |
| 解包位置 | `demo-app/node_modules/@hnanai/hn-ui/dist/` 含 `hn-ui.es.js` `hn-ui.umd.cjs` `style.css` `index.d.ts` |
| 类型检查 | `vue-tsc --noEmit` 退出码 **0**（包内 d.ts 被正确解析） |
| 生产构建 | `vite build` 成功：`index.js 77.71 kB (gzip 30.91 kB)`、`index.css 9.94 kB` |
| 页面渲染 | 15 个 `.hn-button`、4 个 `.hn-tag`、2 个 `.hn-input`、4 个 `.hn-card` |
| 样式生效 | 主按钮 `linear-gradient(135deg, rgb(47,107,255), rgb(31,78,216))`，medium 按钮高 `34px` |
| 交互：添加任务 | 标签 4 → 5，事件反馈区显示「已添加任务：端到端验证」 |
| 主题变量 | 点击紫色 → 按钮背景变 `rgb(124,58,237)` |
| 控制台 | 无错误、无警告 |

---

## 端到端验证结果汇总

从「源码」到「他人项目中使用」，完整链路实测：

```
源码 packages/hn-ui/src
   │ ① pnpm build（vite build + vue-tsc）
   ▼
dist ── hn-ui.es.js 6.95kB / hn-ui.umd.cjs 6.03kB / style.css 8.43kB / index.d.ts 13.8kB
   │ ② npm pack
   ▼
hnanai-hn-ui-0.1.0.tgz（16 文件，15.6 kB）
   │ ③ demo-app 安装
   ▼
demo-app/node_modules/@hnanai/hn-ui
   │ ④ import + app.use
   ▼
业务页面渲染成功：15 按钮 / 4 标签 / 2 输入框 / 4 卡片，类型检查 0 错误
```

| 链路环节 | 验证手段 | 结果 |
| --- | --- | --- |
| 源码 → 产物 | `pnpm verify:dist` | 21 项全部通过 |
| 产物 → tarball | `npm pack` 清单 | 只含 `dist/` + `package.json`，无源码泄漏 |
| tarball → 业务安装 | `npm ls` | `@hnanai/hn-ui@0.1.0` 正确解析 |
| 业务类型可用 | `vue-tsc --noEmit` | 退出码 0 |
| 业务运行可用 | Puppeteer 读取真实 DOM | 组件挂载 + 计算样式正确 |
| 交互可用 | 模拟输入 + 点击 | 状态联动正确 |
| 主题可用 | 覆写 `--hn-*` 变量 | 计算样式随之改变 |
| 文档 = 源码 = 产物 | `pnpm verify:alias` + HMR 实测 | alias 指向源码，改源码两页同刷 |

## 复现全部阶段

```bash
# 一次性复现
pnpm install
pnpm verify          # 阶段四 + 阶段五 的断言
pnpm docs:dev        # 阶段二 / 三：http://localhost:5180
pnpm demo:install    # 阶段七：安装 tarball
pnpm demo:dev        # 阶段七：http://localhost:5190
```

各阶段独立可运行：任一阶段失败都不会影响其他阶段命令的执行（`docs`、`packages/hn-ui`、`demo-app` 三者依赖边界清晰）。

## 仓库地址

| 仓库 | 地址 | 状态 |
| --- | --- | --- |
| 组件库（含文档站） | <https://github.com/hnanai/hnanai-ui> | 已推送 `main` + tag `v0.1.0` |
| 业务消费示例 | <https://github.com/hnanai/hnanai-ui-demo> | 已推送 `main` |
| npm 包 | <https://www.npmjs.com/package/@hnanai/hn-ui> | 待 `npm login` 后发布 |

两个仓库相互独立（各自拥有 `.git`），`demo-app/` 被根仓库 `.gitignore` 忽略，避免嵌套仓库。

## 阶段完成度总览

| 阶段 | 状态 | 说明 |
| --- | --- | --- |
| 一 工程搭建 | ✅ 完成 | `pnpm typecheck` 通过 |
| 二 组件与文档手册 | ✅ 完成 | 4 组件 + 12 路由全 200，浏览器渲染验证 |
| 三 本地预览 | ✅ 完成 | `/playground/` 渲染 10 按钮 / 4 标签 / 3 输入框 / 2 卡片 |
| 四 实时调试 | ✅ 完成 | `verify:alias` 全通过 + HMR 实测（改 CSS 不刷新即生效） |
| 五 打包构建 | ✅ 完成 | `verify:dist` 21 项全通过 |
| 六 发布 npm | ⚠️ 部分完成 | tarball 验证完成；真实 `npm publish` 需本机 `npm login` |
| 七 安装消费闭环 | ✅ 完成 | tarball 安装 + 类型检查 0 错误 + 页面渲染 + 交互/主题验证 |
| GitHub 仓库 | ✅ 完成 | 两个公共仓库创建并推送，含 `v0.1.0` tag |
