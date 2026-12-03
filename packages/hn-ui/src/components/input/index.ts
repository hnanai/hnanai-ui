import { withInstall } from '../../utils/withInstall'
import HnInput from './HnInput.vue'

export type { HnInputSize } from './HnInput.vue'

export const Input = withInstall(HnInput, 'HnInput')
export default Input
