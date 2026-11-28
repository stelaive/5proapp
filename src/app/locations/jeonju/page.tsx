import { JEONJU_DATA } from '@/lib/regionData'
import CityPageTemplate from '@/components/location/CityPageTemplate'

export default function JeonjuPage() {
  return <CityPageTemplate data={JEONJU_DATA} />
}
