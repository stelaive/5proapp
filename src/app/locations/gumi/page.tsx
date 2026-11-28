import { GUMI_DATA } from '@/lib/regionData'
import CityPageTemplate from '@/components/location/CityPageTemplate'

export default function GumiPage() {
  return <CityPageTemplate data={GUMI_DATA} />
}
