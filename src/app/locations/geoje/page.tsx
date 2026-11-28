import { GEOJE_DATA } from '@/lib/regionData'
import CityPageTemplate from '@/components/location/CityPageTemplate'

export default function GeojePage() {
  return <CityPageTemplate data={GEOJE_DATA} />
}
