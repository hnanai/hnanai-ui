# Input 输入框

通过鼠标或键盘输入内容，支持 `v-model` 双向绑定、清空、错误态与前后缀插槽。

## 基础用法

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--block">
    <HnInput v-model="basic" placeholder="请输入内容" style="max-width:360px" />
    <div class="hn-demo__log" style="margin-top:12px">当前值：{{ basic || '（空）' }}</div>
  </div>
  <div class="hn-demo__code">

```vue
<HnInput v-model="basic" placeholder="请输入内容" />
```

  </div>
</div>

## 可清空

设置 `clearable` 后，有值时右侧出现清除按钮。

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--block">
    <HnInput v-model="clearableValue" clearable placeholder="输入后右侧可一键清空" style="max-width:360px" />
    <div class="hn-demo__log" style="margin-top:12px">长度：{{ clearableValue.length }}</div>
  </div>
  <div class="hn-demo__code">

```vue
<HnInput v-model="value" clearable placeholder="输入后右侧可一键清空" />
```

  </div>
</div>

## 尺寸

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--block">
    <HnInput size="small" placeholder="small 28px" style="max-width:360px" />
    <HnInput size="medium" placeholder="medium 34px" style="max-width:360px;margin-top:10px" />
    <HnInput size="large" placeholder="large 40px" style="max-width:360px;margin-top:10px" />
  </div>
  <div class="hn-demo__code">

```vue
<HnInput size="small" placeholder="small" />
<HnInput size="medium" placeholder="medium" />
<HnInput size="large" placeholder="large" />
```

  </div>
</div>

## 错误态与禁用态

<div class="hn-demo">
  <div class="hn-demo__preview">
    <HnInput error placeholder="格式不正确" style="max-width:200px" />
    <HnInput disabled placeholder="不可编辑" style="max-width:200px" />
    <HnInput readonly model-value="只读内容" style="max-width:200px" />
  </div>
  <div class="hn-demo__code">

```vue
<HnInput error placeholder="格式不正确" />
<HnInput disabled placeholder="不可编辑" />
<HnInput readonly model-value="只读内容" />
```

  </div>
</div>

## 前后缀插槽

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--block">
    <HnInput v-model="withPrefix" placeholder="搜索组件" style="max-width:360px">
      <template #prefix>🔍</template>
      <template #suffix>
        <HnTag type="primary" size="small">⌘K</HnTag>
      </template>
    </HnInput>
  </div>
  <div class="hn-demo__code">

```vue
<HnInput v-model="keyword" placeholder="搜索组件">
  <template #prefix>🔍</template>
  <template #suffix>
    <HnTag type="primary" size="small">⌘K</HnTag>
  </template>
</HnInput>
```

  </div>
</div>

<script setup>
import { ref } from 'vue'

const basic = ref('')
const clearableValue = ref('Hn UI 组件库')
const withPrefix = ref('')
</script>

## Props

<table class="hn-api-table">
  <thead>
    <tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>modelValue</code></td><td><code>string | number</code></td><td><code>''</code></td><td>绑定值，支持 v-model</td></tr>
    <tr><td><code>placeholder</code></td><td><code>string</code></td><td><code>''</code></td><td>占位文本</td></tr>
    <tr><td><code>size</code></td><td><code>'small' | 'medium' | 'large'</code></td><td><code>'medium'</code></td><td>输入框尺寸</td></tr>
    <tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>是否禁用</td></tr>
    <tr><td><code>readonly</code></td><td><code>boolean</code></td><td><code>false</code></td><td>是否只读</td></tr>
    <tr><td><code>clearable</code></td><td><code>boolean</code></td><td><code>false</code></td><td>是否显示清空按钮</td></tr>
    <tr><td><code>error</code></td><td><code>boolean</code></td><td><code>false</code></td><td>错误态（红色描边）</td></tr>
    <tr><td><code>maxlength</code></td><td><code>number</code></td><td><code>-</code></td><td>最大输入长度</td></tr>
  </tbody>
</table>

## Events

<table class="hn-api-table">
  <thead>
    <tr><th>事件</th><th>回调参数</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>update:modelValue</code></td><td><code>(value: string)</code></td><td>输入时触发，v-model 依赖此事件</td></tr>
    <tr><td><code>input</code></td><td><code>(value: string)</code></td><td>输入过程中触发</td></tr>
    <tr><td><code>change</code></td><td><code>(value: string)</code></td><td>失焦或回车后值变化时触发</td></tr>
    <tr><td><code>clear</code></td><td><code>-</code></td><td>点击清空按钮时触发</td></tr>
    <tr><td><code>focus</code> / <code>blur</code></td><td><code>(event: FocusEvent)</code></td><td>聚焦 / 失焦</td></tr>
  </tbody>
</table>

## Slots

<table class="hn-api-table">
  <thead>
    <tr><th>插槽</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>prefix</code></td><td>输入框头部内容</td></tr>
    <tr><td><code>suffix</code></td><td>输入框尾部内容</td></tr>
  </tbody>
</table>
