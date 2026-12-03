import { withInstall } from '../../utils/withInstall'
import HnCard from './HnCard.vue'

export type { HnCardShadow } from './HnCard.vue'

export const Card = withInstall(HnCard, 'HnCard')
export default Card
