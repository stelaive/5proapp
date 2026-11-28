import { YEOSU_DATA } from '@/lib/regionData'
import CityPageTemplate from '@/components/location/CityPageTemplate'

export default function YeosuPage() {
  return <CityPageTemplate data={YEOSU_DATA} />
}
