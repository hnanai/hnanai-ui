# 主题定制

Hn UI 的全部视觉令牌都是 CSS 变量，命名统一以 `--hn-` 开头。业务方只需要在任意选择器作用域内覆写变量即可换肤。

## 令牌清单

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--hn-color-primary` | `#2f6bff` | 主色 |
| `--hn-color-primary-hover` | `#4d81ff` | 主色 hover |
| `--hn-color-primary-active` | `#1f4ed8` | 主色 active |
| `--hn-color-primary-soft` | `#eaf0ff` | 主色浅底 |
| `--hn-color-success` | `#12b76a` | 成功色 |
| `--hn-color-warning` | `#f79009` | 警告色 |
| `--hn-color-danger` | `#f04438` | 危险色 |
| `--hn-color-text` | `#1f2329` | 主文本 |
| `--hn-color-text-secondary` | `#5b6270` | 次文本 |
| `--hn-color-border` | `#e5e7eb` | 边框 |
| `--hn-radius` | `8px` | 标准圆角 |
| `--hn-radius-lg` | `12px` | 大圆角（卡片） |
| `--hn-shadow` | `0 4px 16px rgba(16,24,40,.08)` | 标准阴影 |
| `--hn-transition` | `0.2s cubic-bezier(.4,0,.2,1)` | 过渡曲线 |

## 全局换肤

```css
/* src/style.css，需在引入组件库样式之后 */
:root {
  --hn-color-primary: #7c3aed;
  --hn-color-primary-hover: #9366f0;
  --hn-color-primary-active: #6d28d9;
  --hn-color-primary-soft: #f3eeff;
  --hn-radius: 6px;
}
```

## 局部换肤

变量是继承的，因此可以直接作用在某个容器上：

```vue
<template>
  <div class="brand-green">
    <HnButton type="primary">绿色主题范围内的按钮</HnButton>
  </div>
</template>

<style scoped>
.brand-green {
  --hn-color-primary: #12b76a;
  --hn-color-primary-active: #0e9455;
}
</style>
```

## 深色模式

组件库已内置深色变量覆盖，触发条件为 `html.dark` 或任意祖先元素带 `data-hn-theme="dark"`：

```html
<html class="dark">
```

或局部深色：

```vue
<div data-hn-theme="dark">
  <HnCard title="深色卡片">...</HnCard>
</div>
```

## 效果预览

下面的演示容器被覆写为紫色主题，可与上方刚看到的主色按钮对比：

<div class="hn-demo">
  <div class="hn-demo__preview" style="--hn-color-primary: #7c3aed; --hn-color-primary-hover: #9366f0; --hn-color-primary-active: #6d28d9; --hn-color-primary-soft: #f3eeff;">
    <HnButton type="primary">紫色主色</HnButton>
    <HnTag type="primary">跟随主题</HnTag>
  </div>
</div>
