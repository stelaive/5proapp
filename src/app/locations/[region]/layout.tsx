import type { Metadata } from 'next'
import { HUB_CONTENT, pageMetadata } from '@/lib/seo'
import { LOCATIONS_DATA, getRegionData } from '@/lib/regionData'
import Navigation from '@/components/Navigation'
import Footer from '@/components/common/Footer'
import FloatingDownload from '@/components/FloatingDownload'

type Props = { params: Promise<{ region: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  const content = HUB_CONTENT[region]
  // 광역 허브가 아니면(예: /locations/gunpo/sanbon-dong 의 'gunpo') 하위 page의 메타데이터를 쓴다.
  // 여기서 notFound()를 부르면 동 페이지가 레이아웃 단계에서 404가 된다. 404 판정은 각 page가 한다.
  if (!content) return {}
  // 지역 상세 페이지(lib/cityMetadata.ts)와 같은 형식: '부산 스카이차 | 부산 스카이 임대·배차'
  const location = LOCATIONS_DATA.find((loc) => loc.slug === region)
  const cities = location ? (location.groups?.flatMap((g) => g.cities) || location.cities || []) : []
  const { label } = content
  // 하위 지역이 하나뿐인 세종은 동·읍 이름으로, 그 외는 상세 페이지 이름('경기 광주시' 등)으로 나열한다
  const single = cities.length === 1 ? getRegionData(cities[0].slug) : null
  const names = single
    ? single.subAreas.slice(0, 4).join('·')
    : cities.slice(0, 4).map((c) => getRegionData(c.slug)?.nameKo ?? c.name).join('·')
  const scope = single ? `${label} 전역` : `${label} ${cities.length}개 지역`
  return pageMetadata(
    `${label} 스카이차 | ${label} 스카이 임대·배차`,
    `${label} 스카이차·스카이 임대 5프로돌려주는스카이차. ${names} 등 ${scope}에 1톤~19톤(75m) 장비 24시간 배차 상담, 이용료 5% 현금 페이백. 상담 1877-3924`,
    `/locations/${region}`,
    [`${label} 스카이차`, `${label} 스카이`, `${label} 스카이차 임대`, `${label} 고소작업차`, `${label} 스카이차 비용`],
  )
}

export default function RegionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation currentPage="locations" isDarkMode />
      <main className="flex-grow">{children}</main>
      <Footer />
      <FloatingDownload />
    </div>
  )
}
