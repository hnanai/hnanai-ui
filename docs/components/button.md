# Button 按钮

常用的操作按钮，支持多种类型、尺寸、加载态与块级布局。

## 基础用法

类型由 `type` 控制，默认 `default`（白底描边）。

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnButton>默认按钮</HnButton>
    <HnButton type="primary">主要按钮</HnButton>
    <HnButton type="success">成功按钮</HnButton>
    <HnButton type="warning">警告按钮</HnButton>
    <HnButton type="danger">危险按钮</HnButton>
  </div>
  <div class="hn-demo__code">

```vue
<HnButton>默认按钮</HnButton>
<HnButton type="primary">主要按钮</HnButton>
<HnButton type="success">成功按钮</HnButton>
<HnButton type="warning">警告按钮</HnButton>
<HnButton type="danger">危险按钮</HnButton>
```

  </div>
</div>

## 尺寸

`size` 支持 `small` / `medium`（默认）/ `large`。

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnButton size="small">小号</HnButton>
    <HnButton size="medium">中号</HnButton>
    <HnButton size="large">大号</HnButton>
  </div>
  <div class="hn-demo__code">

```vue
<HnButton size="small">小号</HnButton>
<HnButton size="medium">中号</HnButton>
<HnButton size="large">大号</HnButton>
```

  </div>
</div>

## 圆角与块级

`round` 生成胶囊按钮，`block` 让按钮占满父容器宽度。

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--block">
    <div style="display:flex;gap:12px;flex-wrap:wrap;width:100%">
      <HnButton round>胶囊按钮</HnButton>
      <HnButton type="primary" round>胶囊主要按钮</HnButton>
    </div>
    <HnButton type="primary" block style="margin-top:12px">块级按钮</HnButton>
  </div>
  <div class="hn-demo__code">

```vue
<HnButton round>胶囊按钮</HnButton>
<HnButton type="primary" round>胶囊主要按钮</HnButton>
<HnButton type="primary" block>块级按钮</HnButton>
```

  </div>
</div>

## 禁用与加载

`disabled` 与 `loading` 都会阻断点击事件。

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnButton disabled>禁用按钮</HnButton>
    <HnButton type="primary" disabled>禁用主要按钮</HnButton>
    <HnButton type="primary" loading>提交中</HnButton>
    <HnButton loading>加载中</HnButton>
  </div>
  <div class="hn-demo__code">

```vue
<HnButton disabled>禁用按钮</HnButton>
<HnButton type="primary" disabled>禁用主要按钮</HnButton>
<HnButton type="primary" loading>提交中</HnButton>
<HnButton loading>加载中</HnButton>
```

  </div>
</div>

## 图标插槽与点击事件

通过 `#icon` 插槽放置前置图标，`@click` 绑定点击回调。

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnButton type="primary" @click="handleClick">
      <template #icon>✦</template>
      新建任务
    </HnButton>
    <HnButton @click="handleClick">
      <template #icon>↻</template>
      刷新
    </HnButton>
  </div>
  <div class="hn-demo__code">

```vue
<HnButton type="primary" @click="handleClick">
  <template #icon>✦</template>
  新建任务
</HnButton>
```

  </div>
</div>

<script setup>
import { ref } from 'vue'

const clickCount = ref(0)

function handleClick() {
  clickCount.value += 1
}
</script>

<div class="hn-demo__log">
  当前点击次数：<strong>{{ clickCount }}</strong>
</div>

## Props

<table class="hn-api-table">
  <thead>
    <tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>type</code></td><td><code>'default' | 'primary' | 'success' | 'warning' | 'danger'</code></td><td><code>'default'</code></td><td>按钮类型</td></tr>
    <tr><td><code>size</code></td><td><code>'small' | 'medium' | 'large'</code></td><td><code>'medium'</code></td><td>按钮尺寸</td></tr>
    <tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>是否禁用</td></tr>
    <tr><td><code>loading</code></td><td><code>boolean</code></td><td><code>false</code></td><td>加载态，显示旋转指示并阻断点击</td></tr>
    <tr><td><code>block</code></td><td><code>boolean</code></td><td><code>false</code></td><td>是否占满父容器宽度</td></tr>
    <tr><td><code>round</code></td><td><code>boolean</code></td><td><code>false</code></td><td>胶囊圆角</td></tr>
    <tr><td><code>nativeType</code></td><td><code>'button' | 'submit' | 'reset'</code></td><td><code>'button'</code></td><td>原生 button 的 type</td></tr>
  </tbody>
</table>

## Events

<table class="hn-api-table">
  <thead>
    <tr><th>事件</th><th>回调参数</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>click</code></td><td><code>(event: MouseEvent)</code></td><td>点击时触发，禁用/加载态下不触发</td></tr>
  </tbody>
</table>

## Slots

<table class="hn-api-table">
  <thead>
    <tr><th>插槽</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>default</code></td><td>按钮文本内容</td></tr>
    <tr><td><code>icon</code></td><td>按钮前置图标</td></tr>
  </tbody>
</table>
