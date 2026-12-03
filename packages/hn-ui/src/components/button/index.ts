import { withInstall } from '../../utils/withInstall'
import HnButton from './HnButton.vue'

export type { HnButtonType, HnButtonSize, HnButtonNativeType } from './HnButton.vue'

export const Button = withInstall(HnButton, 'HnButton')
export default Button
