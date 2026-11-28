import { SOKCHO_DATA } from '@/lib/regionData'
import CityPageTemplate from '@/components/location/CityPageTemplate'

export default function SokchoPage() {
  return <CityPageTemplate data={SOKCHO_DATA} />
}
