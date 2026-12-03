import type { App, Plugin } from 'vue'

export type SFCWithInstall<T> = T & Plugin

/**
 * 为单个组件补上 install 方法，支持 app.use(HnButton) 与按需注册。
 *
 * 注意：<script setup> 单文件组件不会自动携带 name，Vite 的 SFC 编译产物中
 * `__name` 只是字面量字段，运行时读取 component.name 可能为 undefined。
 * 因此这里显式接收组件名，避免注册出 undefined 名称导致模板解析失败。
 */
export function withInstall<T extends Record<string, unknown>>(
  component: T,
  name: string,
): SFCWithInstall<T> {
  const target = component as SFCWithInstall<T> & { name: string }
  target.name = name
  target.install = (app: App) => {
    app.component(name, target)
  }
  return target
}
