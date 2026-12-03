# Tag 标签

用于标记与分类的小型元素，支持类型、尺寸与可关闭。

## 基础用法

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnTag>默认</HnTag>
    <HnTag type="primary">主要</HnTag>
    <HnTag type="success">成功</HnTag>
    <HnTag type="warning">警告</HnTag>
    <HnTag type="danger">危险</HnTag>
  </div>
  <div class="hn-demo__code">

```vue
<HnTag>默认</HnTag>
<HnTag type="primary">主要</HnTag>
<HnTag type="success">成功</HnTag>
<HnTag type="warning">警告</HnTag>
<HnTag type="danger">危险</HnTag>
```

  </div>
</div>

## 尺寸与形状

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnTag size="small">small</HnTag>
    <HnTag size="medium">medium</HnTag>
    <HnTag :round="false" type="primary">方角</HnTag>
    <HnTag :round="true" type="primary">胶囊</HnTag>
  </div>
  <div class="hn-demo__code">

```vue
<HnTag size="small">small</HnTag>
<HnTag size="medium">medium</HnTag>
<HnTag :round="false" type="primary">方角</HnTag>
<HnTag :round="true" type="primary">胶囊</HnTag>
```

  </div>
</div>

## 可关闭

`closable` 显示关闭按钮，点击后标签自身隐藏并派发 `close` 事件。

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnTag v-for="item in tags" :key="item" type="primary" closable @close="removeTag(item)">
      {{ item }}
    </HnTag>
    <HnButton size="small" @click="resetTags">重置</HnButton>
  </div>
  <div class="hn-demo__code">

```vue
<HnTag v-for="item in tags" :key="item" closable @close="removeTag(item)">
  {{ item }}
</HnTag>
```

  </div>
</div>

<div class="hn-demo__log">
  剩余标签：{{ tags.length }} 个 —— 关闭后减少，点击「重置」恢复
</div>

<script setup>
import { ref } from 'vue'

const initialTags = ['Vue 3', 'TypeScript', 'Vite', 'VitePress', 'npm']
const tags = ref([...initialTags])

function removeTag(tag) {
  tags.value = tags.value.filter((item) => item !== tag)
}

function resetTags() {
  tags.value = [...initialTags]
}
</script>

## Props

<table class="hn-api-table">
  <thead>
    <tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>type</code></td><td><code>'default' | 'primary' | 'success' | 'warning' | 'danger'</code></td><td><code>'default'</code></td><td>标签类型</td></tr>
    <tr><td><code>size</code></td><td><code>'small' | 'medium'</code></td><td><code>'medium'</code></td><td>标签尺寸</td></tr>
    <tr><td><code>closable</code></td><td><code>boolean</code></td><td><code>false</code></td><td>是否可关闭</td></tr>
    <tr><td><code>round</code></td><td><code>boolean</code></td><td><code>true</code></td><td>是否胶囊圆角</td></tr>
  </tbody>
</table>

## Events

<table class="hn-api-table">
  <thead>
    <tr><th>事件</th><th>回调参数</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>close</code></td><td><code>(event: MouseEvent)</code></td><td>点击关闭按钮时触发</td></tr>
  </tbody>
</table>

## Slots

<table class="hn-api-table">
  <thead>
    <tr><th>插槽</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>default</code></td><td>标签内容</td></tr>
  </tbody>
</table>
