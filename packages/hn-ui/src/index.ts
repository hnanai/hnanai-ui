import type { App, Plugin } from 'vue'

import HnButton from './components/button'
import HnInput from './components/input'
import HnCard from './components/card'
import HnTag from './components/tag'

import './styles/index.css'

export { HnButton, HnInput, HnCard, HnTag }

export type { HnButtonType, HnButtonSize, HnButtonNativeType } from './components/button'
export type { HnInputSize } from './components/input'
export type { HnCardShadow } from './components/card'
export type { HnTagType, HnTagSize } from './components/tag'

export const components = {
  HnButton,
  HnInput,
  HnCard,
  HnTag,
}

/** 一键全量注册：app.use(HnUi) */
export const HnUi: Plugin = {
  install(app: App) {
    for (const component of Object.values(components)) {
      app.use(component)
    }
  },
}

export default HnUi
