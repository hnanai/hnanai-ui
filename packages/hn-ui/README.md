# @hnanai/hn-ui

一套克制、专业的 **Vue 3** 基础组件库：Button / Input / Card / Tag。

- 纯 Vue 3 + TypeScript，无运行时依赖（`vue` 为 peerDependency）
- 样式使用原生 CSS + `--hn-*` CSS 变量，可整体换肤、内置深色模式
- 输出 ES Module / UMD 双格式 + 独立 `style.css` + 完整 `.d.ts`
- 支持全量注册与按需引入，两种方式共用同一份类型定义

## 安装

```bash
pnpm add @hnanai/hn-ui
# 或 npm i @hnanai/hn-ui
```

## 全量注册

```ts
import { createApp } from 'vue'
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'
import App from './App.vue'

createApp(App).use(HnUi).mount('#app')
```

```vue
<template>
  <HnButton type="primary" @click="handleClick">提交</HnButton>
</template>

<script setup lang="ts">
function handleClick() {
  console.log('clicked')
}
</script>
```

## 按需引入

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { HnButton, HnInput, HnTag } from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'

const keyword = ref('')
</script>

<template>
  <HnInput v-model="keyword" placeholder="搜索" clearable />
  <HnTag type="success">已启用</HnTag>
  <HnButton type="primary">确认</HnButton>
</template>
```

## 组件

| 组件 | Props | Events | Slots |
| --- | --- | --- | --- |
| `HnButton` | `type` `size` `disabled` `loading` `block` `round` `nativeType` | `click` | `default` `icon` |
| `HnInput` | `modelValue` `placeholder` `size` `disabled` `readonly` `clearable` `error` `maxlength` | `update:modelValue` `input` `change` `clear` `focus` `blur` | `prefix` `suffix` |
| `HnCard` | `title` `subtitle` `shadow` `bordered` `padding` | - | `default` `header` `extra` `footer` |
| `HnTag` | `type` `size` `closable` `round` | `close` | `default` |

## 主题

所有视觉令牌均为 CSS 变量，覆写即可换肤：

```css
:root {
  --hn-color-primary: #7c3aed;
  --hn-color-primary-active: #6d28d9;
  --hn-radius: 6px;
}
```

深色模式：为 `html` 添加 `.dark` 类，或在任意容器上使用 `data-hn-theme="dark"`。

## 包结构

```
dist/
├── hn-ui.es.js     # ESM
├── hn-ui.umd.cjs   # UMD / CJS
├── style.css       # 样式
└── index.d.ts      # 类型声明
```

## License

MIT
