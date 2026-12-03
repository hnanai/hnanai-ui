# Card 卡片

承载信息与操作的容器，支持标题、副标题、头部额外区与底部操作区插槽。

## 基础用法

通过 `title` 与 `subtitle` 快速构建标题区。

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--grid">
    <HnCard title="月度用量" subtitle="统计周期：2026 年 12 月">
      本月组件调用量较上月增长 <strong>18.4%</strong>，主要来自按钮与输入框两个组件。
    </HnCard>
  </div>
  <div class="hn-demo__code">

```vue
<HnCard title="月度用量" subtitle="统计周期：2026 年 12 月">
  本月组件调用量较上月增长 18.4%。
</HnCard>
```

  </div>
</div>

## 带底部操作区

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--grid">
    <HnCard title="发布新版本" subtitle="v0.1.0 已通过全部验收项">
      发布后可通过 <code>npm i @hnanai/hn-ui</code> 安装，导出 ES / UMD 双格式产物。
      <template #extra>
        <HnTag type="success">已就绪</HnTag>
      </template>
      <template #footer>
        <HnButton size="small">取消</HnButton>
        <HnButton type="primary" size="small" @click="handlePublish">立即发布</HnButton>
      </template>
    </HnCard>
  </div>
  <div class="hn-demo__code">

```vue
<HnCard title="发布新版本" subtitle="v0.1.0 已通过全部验收项">
  发布后可通过 npm 安装。
  <template #extra>
    <HnTag type="success">已就绪</HnTag>
  </template>
  <template #footer>
    <HnButton size="small">取消</HnButton>
    <HnButton type="primary" size="small">立即发布</HnButton>
  </template>
</HnCard>
```

  </div>
</div>

## 阴影变体

`shadow` 支持 `always`（默认）/ `hover`（悬浮增强）/ `never`。

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--grid">
    <HnCard title="always" shadow="always">常驻阴影，适合信息卡片。</HnCard>
    <HnCard title="hover" shadow="hover">悬浮时阴影加深并上浮 2px。</HnCard>
    <HnCard title="never" shadow="never">无阴影，仅保留边框。</HnCard>
  </div>
  <div class="hn-demo__code">

```vue
<HnCard title="always" shadow="always">...</HnCard>
<HnCard title="hover" shadow="hover">...</HnCard>
<HnCard title="never" shadow="never">...</HnCard>
```

  </div>
</div>

## 完全自定义头部

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--grid">
    <HnCard :bordered="false" shadow="hover">
      <template #header>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="width:8px;height:8px;border-radius:50%;background:#12b76a;display:inline-block"></span>
          <strong style="color:var(--hn-color-text)">自定义头部</strong>
        </div>
      </template>
      通过 <code>#header</code> 插槽完全可以替换默认标题区结构。
    </HnCard>
  </div>
  <div class="hn-demo__code">

```vue
<HnCard :bordered="false" shadow="hover">
  <template #header>
    <strong>自定义头部</strong>
  </template>
  内容
</HnCard>
```

  </div>
</div>

<script setup>
function handlePublish() {
  console.log('publish')
}
</script>

## Props

<table class="hn-api-table">
  <thead>
    <tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>title</code></td><td><code>string</code></td><td><code>''</code></td><td>卡片标题</td></tr>
    <tr><td><code>subtitle</code></td><td><code>string</code></td><td><code>''</code></td><td>卡片副标题</td></tr>
    <tr><td><code>shadow</code></td><td><code>'always' | 'hover' | 'never'</code></td><td><code>'always'</code></td><td>阴影显示策略</td></tr>
    <tr><td><code>bordered</code></td><td><code>boolean</code></td><td><code>true</code></td><td>是否显示边框</td></tr>
    <tr><td><code>padding</code></td><td><code>string</code></td><td><code>'20px'</code></td><td>内容区内边距</td></tr>
  </tbody>
</table>

## Slots

<table class="hn-api-table">
  <thead>
    <tr><th>插槽</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>default</code></td><td>卡片内容</td></tr>
    <tr><td><code>header</code></td><td>替换整个头部（标题 + 副标题）</td></tr>
    <tr><td><code>extra</code></td><td>头部右上角额外内容</td></tr>
    <tr><td><code>footer</code></td><td>底部操作区，默认右对齐</td></tr>
  </tbody>
</table>
