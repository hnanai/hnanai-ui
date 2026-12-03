import { withInstall } from '../../utils/withInstall'
import HnTag from './HnTag.vue'

export type { HnTagType, HnTagSize } from './HnTag.vue'

export const Tag = withInstall(HnTag, 'HnTag')
export default Tag
