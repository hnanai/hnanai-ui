# 本地预览与实时调试

这一页说明整个实践中最关键的一条链路：**文档、预览、调试三者为什么永远一致**。

## 一句话结论

文档页与预览页都不消费 `dist`，而是通过 `resolve.alias` 直接指向 `packages/hn-ui/src`，因此它们是同一份源码的两个视图；改源码 → Vite HMR 同时刷新两者。

## 联动链路

```mermaid
sequenceDiagram
  participant Dev as 开发者
  participant Src as packages/hn-ui/src
  participant VP as VitePress Dev Server
  participant Doc as /components/*
  participant PG as /playground/

  Dev->>Src: 修改 HnButton.vue
  Src->>VP: Vite 文件监听触发 HMR
  VP->>Doc: 推送更新模块
  VP->>PG: 推送更新模块
  Doc-->>Dev: 示例区立即刷新（保留页面状态）
  PG-->>Dev: 预览页同步刷新
```

### 三个环节各自做了什么

| 环节 | 配置位置 | 职责 |
| --- | --- | --- |
| 文档手册 | `docs/components/*.md` | 用 Markdown 写示例 + API 表格，示例标签被全局注册为真实组件 |
| 本地预览 | `docs/playground/index.md` | 一页内组合全部组件与全部状态，检查整体视觉与交互 |
| 实时调试 | `docs/.vitepress/config.ts` 的 `vite.resolve.alias` | 把包名解析到源码目录，使 Vite 直接接管源码编译与热更新 |

### 关键配置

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

由于 `hn-ui` 的 `package.json` 中 `exports` 指向 `dist/`，如果不做 alias，文档站就会消费构建产物 —— 改源码必须重新 `build` 才生效，调试体验极差。alias 的作用就是**在开发态把包名"短路"到源码**。

## 为什么不用 `pnpm dev` 监听产物

另一种常见做法是 `vite build --watch`，让文档站一直消费 `dist`。本仓库没有采用，原因：

1. **样式会缺**：源码里 `import './styles/index.css'` 在构建时被抽取成 `style.css`，文档站还需要额外引入产物路径，多一层心智负担。
2. **类型反馈慢**：`dist/index.d.ts` 需要 `vue-tsc` 单独产出，watch 模式下容易滞后。
3. **HMR 粒度粗**：产物是打包后的单文件，任何一处改动都会让文档站整体失效重载，而源码 alias 下 Vue SFC 的热替换是组件级的。

## 可复现验证

仓库提供了脚本校验 alias 是否确实指向源码（而不是漏配后回落到 `node_modules` 中的产物）：

```bash
pnpm verify:alias
```

预期输出：

```
✔ @hnanai/hn-ui        -> packages/hn-ui/src/index.ts
✔ @hnanai/hn-ui/style.css -> packages/hn-ui/src/styles/index.css
✔ 未发现指向 dist 的 alias 回落
```

## 手动验证热更新的步骤

1. 运行 `pnpm docs:dev`，打开 `http://localhost:5173/playground/`
2. 保持页面打开，编辑 `packages/hn-ui/src/components/button/style.css`，把 `.hn-button--primary` 的渐变改成 `#000`
3. 保存后页面按钮**在不刷新的情况下**变黑
4. 同时打开 `http://localhost:5173/components/button`，该页所有按钮示例也已同步变黑

两条 URL 共享同一份修改结果，即为联动的直接证据。
