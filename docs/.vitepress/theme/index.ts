import DefaultTheme from 'vitepress/theme'

import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'

import './custom.css'

/**
 * 全局注册所有 Hn 组件，使 Markdown 页面可直接使用 <HnButton /> 等标签。
 *
 * 注意：VitePress 的 `extends` 只是浅合并 config，会整体覆盖 enhanceApp，
 * 因此必须显式调用 DefaultTheme.enhanceApp，否则默认主题的 App 组件缺失，
 * 表现为 `Property "t" was accessed during render` 并导致页面渲染失败。
 */
export default {
  extends: DefaultTheme,
  enhanceApp(ctx: Parameters<NonNullable<typeof DefaultTheme.enhanceApp>>[0]) {
    DefaultTheme.enhanceApp?.(ctx)
    ctx.app.use(HnUi)
  },
}
