import type { Metadata } from 'next'
import { permanentRedirect, notFound } from 'next/navigation'
import { LOCATIONS_DATA, LIVE_CITY_SLUGS, getRegionData } from '@/lib/regionData'
import { getReadyDong, getReadyDongs, allReadyDongs } from '@/lib/dongData'
import { pageMetadata } from '@/lib/seo'
import DongPage from '@/components/location/DongPage'

// 두 번째 깊이(/locations/{a}/{b})는 이 라우트 하나가 모두 처리한다 (10 §6-3, 08 §10-3).
// 같은 깊이에 동적 세그먼트 폴더를 하나 더 만들 수 없으므로 폴더를 추가하지 않고 여기서 분기한다.
// 세그먼트 이름이 region·city인 것은 기존 폴더 구조를 유지하기 위함이다.
//   1) a=광역 허브(LOCATIONS_DATA: seoul·gyeonggi·incheon·busan·…) & b=그 광역의 라이브 도시 → /locations/{b} 로 308 (기존 동작 그대로 — GSC에 쌓인 주소 보존)
//   2) a=라이브 도시 & b=그 도시의 ready 동                      → 동 상세 페이지
//   3) 그 외                                                     → 404
type Props = {
  params: Promise<{ region: string; city: string }>
}

const LIVE_CITY_SET = new Set(LIVE_CITY_SLUGS)

function citiesOfRegion(regionSlug: string) {
  const parent = LOCATIONS_DATA.find((l) => l.slug === regionSlug)
  return parent?.groups?.flatMap((g) => g.cities) || parent?.cities || []
}

function isRegionCityRedirect(a: string, b: string) {
  return LIVE_CITY_SET.has(b) && citiesOfRegion(a).some((c) => c.slug === b)
}

export async function generateStaticParams() {
  const params: { region: string; city: string }[] = []
  // (1) 광역/도시 → 308
  LOCATIONS_DATA.forEach((loc) => {
    citiesOfRegion(loc.slug).forEach((c) => {
      if (LIVE_CITY_SET.has(c.slug)) params.push({ region: loc.slug, city: c.slug })
    })
  })
  // (2) 도시/동 → 동 페이지 (ready 만)
  allReadyDongs().forEach(({ citySlug, dong }) => {
    if (LIVE_CITY_SET.has(citySlug)) params.push({ region: citySlug, city: dong.slug })
  })
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region: a, city: b } = await params
  const city = LIVE_CITY_SET.has(a) ? getRegionData(a) : null
  const dong = city ? getReadyDong(a, b) : null
  if (!city || !dong) return {}
  return pageMetadata(
    `${dong.name} 스카이차 | ${city.nameKo} ${dong.name} 간판·외벽 작업 장비`,
    `${dong.uniqueFact.split('. ')[0]}. ${dong.name} 현장에 맞는 장비와 요금, 예약 전 확인할 점을 안내합니다. 상담 ${city.phone}.`,
    `/locations/${a}/${b}`,
    [`${dong.name} 스카이차`, `${city.nameShort} ${dong.name} 스카이차`, ...(dong.aliases ?? []).map((x) => `${x} 스카이차`), `${dong.name} 간판작업`],
  )
}

export default async function LocationsSecondLevelPage({ params }: Props) {
  const { region: a, city: b } = await params

  if (isRegionCityRedirect(a, b)) {
    permanentRedirect(`/locations/${b}`)
  }

  const city = LIVE_CITY_SET.has(a) ? getRegionData(a) : null
  const dong = city ? getReadyDong(a, b) : null
  if (!city || !dong) notFound()

  const siblings = getReadyDongs(a).filter((d) => d.slug !== dong.slug).slice(0, 6)
  return <DongPage city={city} dong={dong} siblings={siblings} />
}
