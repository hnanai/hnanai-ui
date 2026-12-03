# 快速开始

## 方式一：全量注册（推荐用于快速接入）

```ts
// main.ts
import { createApp } from 'vue'
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(HnUi)
app.mount('#app')
```

注册后所有组件在任意模板中可用：

```vue
<template>
  <HnButton type="primary" @click="handleClick">提交表单</HnButton>
</template>

<script setup lang="ts">
function handleClick() {
  console.log('clicked')
}
</script>
```

## 方式二：按需引入（推荐用于控制体积）

```vue
<template>
  <HnCard title="按需引入">
    <HnInput v-model="keyword" placeholder="搜索组件" clearable />
    <HnTag type="success">已启用</HnTag>
  </HnCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { HnCard, HnInput, HnTag } from '@hnanai/hn-ui'

const keyword = ref('')
</script>
```

> 按需引入同样需要引入一次样式：`import '@hnanai/hn-ui/style.css'`。

## 在线试一下

下面这个示例直接渲染的是本仓库源码（不是构建产物），修改 `packages/hn-ui/src` 后会同步热更新：

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnButton type="primary">主要按钮</HnButton>
    <HnButton>默认按钮</HnButton>
    <HnButton type="danger" size="small">删除</HnButton>
  </div>
</div>

## 下一步

- 浏览 [组件手册](/components/button) 了解每个组件的完整 API
- 打开 [本地预览](/playground/) 查看全部组件在真实页面中的组合效果
- 阅读 [主题定制](./theming.md) 了解如何覆写视觉令牌
