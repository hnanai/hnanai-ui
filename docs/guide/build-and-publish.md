# 打包与发布

## 构建

```bash
pnpm build
```

构建脚本为 `vite build && vue-tsc -p tsconfig.build.json`，顺序不能颠倒：`vite build` 会清空 `dist`，如果先生成 `d.ts` 会被清掉。

产物：

| 文件 | 说明 |
| --- | --- |
| `dist/hn-ui.es.js` | ES Module 产物，`import` 使用 |
| `dist/hn-ui.umd.cjs` | UMD 产物，`require` / script 标签使用 |
| `dist/style.css` | 合并后的样式文件 |
| `dist/index.d.ts` | 入口类型声明（连同 `components/**/*.d.ts`） |

## 库模式配置要点

```ts
// packages/hn-ui/vite.config.ts
build: {
  cssCodeSplit: false,           // 样式合并为单个 style.css
  lib: {
    entry: 'src/index.ts',
    name: 'HnUi',
    formats: ['es', 'umd'],
    fileName: (format) => (format === 'es' ? 'hn-ui.es.js' : 'hn-ui.umd.cjs'),
  },
  rollupOptions: {
    external: ['vue'],           // 不打进产物
    output: { globals: { vue: 'Vue' } },
  },
}
```

## 发布前校验

提供的两个脚本保证「构建产物」与「发布契约」一致：

```bash
pnpm verify:alias   # alias 是否指向源码
pnpm verify:dist    # exports 中每个路径是否真实存在，d.ts 是否齐全
```

## 打包预览（不发布也能验证）

```bash
cd packages/hn-ui
npm pack
```

`npm pack` 输出的文件清单应只包含 `dist/` 与 `README.md`（由 `package.json` 的 `files` 字段控制）。

## 发布到 npm

```bash
npm login                       # 或设置 NPM_TOKEN
cd packages/hn-ui
npm publish                     # publishConfig.access = public，scope 包需显式 public
```

发布后校验：

```bash
npm view @hnanai/hn-ui version dist.tarball
```

## 版本与回滚

```bash
npm version patch    # 0.1.0 -> 0.1.1，同时打 git tag
git push && git push --tags
```

由于组件库无运行时依赖，回滚只需 `npm deprecate` 旧版本并发布新版本，不涉及额外基础设施。
