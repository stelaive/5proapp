// /locations — 전국 지역 허브 (서버 컴포넌트)
// 상단 내비 '전국 스카이차 찾기'를 클릭하면 도착하는 페이지.
//
// 주의: 이 폴더에 layout.tsx를 두면 /locations/{region}·/locations/{city} 전체를 감싸
// 내비·푸터가 두 번 렌더된다. 그래서 내비·푸터·플로팅 바를 이 페이지 안에 직접 둔다.
//
// 데이터 원칙: LOCATIONS_DATA(광역·도시 목록)와 LIVE_CITY_SLUGS(상세 페이지가 있는 도시)만 쓴다.
// 상세 페이지가 없는 도시는 링크하지 않고, 요금 숫자는 여기에 쓰지 않는다(요금은 priceData 단일 소스).
import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/common/Footer'
import FloatingDownload from '@/components/FloatingDownload'
import { LOCATIONS_DATA, LIVE_CITY_SLUGS, getRegionData, type City, type Location } from '@/lib/regionData'
import { HUB_CONTENT, SITE_URL, pageMetadata } from '@/lib/seo'

const liveSet = new Set(LIVE_CITY_SLUGS)

function citiesOf(loc: Location): City[] {
  return loc.isGrouped ? (loc.groups ?? []).flatMap((g) => g.cities) : (loc.cities ?? [])
}

function liveCitiesOf(loc: Location): City[] {
  const seen = new Set<string>()
  return citiesOf(loc).filter((c) => {
    if (!liveSet.has(c.slug) || seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  })
}

const seoulLive = liveCitiesOf(LOCATIONS_DATA.find((l) => l.slug === 'seoul')!)
const gyeonggiLive = liveCitiesOf(LOCATIONS_DATA.find((l) => l.slug === 'gyeonggi')!)
const gyeonggiNames = gyeonggiLive.map((c) => c.name.replace(/시$/, '')).join('·')
const incheonLive = liveCitiesOf(LOCATIONS_DATA.find((l) => l.slug === 'incheon')!)

const DESCRIPTION = `서울 ${seoulLive.length}개 구, 경기 ${gyeonggiNames}, 인천 ${incheonLive.length}개 군·구의 지역별 스카이차 비용·배차 안내 페이지를 모았습니다. 간판작업·외벽 보수 현장의 구·시를 골라 요금과 준비사항을 확인하세요.`

export const metadata: Metadata = pageMetadata(
  '전국 스카이차 지역 안내',
  DESCRIPTION,
  '/locations',
  ['지역별 스카이차', '스카이차 지역', '서울 스카이차', '경기 스카이차', '인천 스카이차', '스카이차 대여 지역'],
)

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: '지역별 스카이차', item: `${SITE_URL}/locations` },
  ],
}

export default function LocationsHubPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation currentPage="locations" isDarkMode />
      <main className="flex-grow bg-gray-50">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
          <nav aria-label="현재 위치" className="mb-6 text-sm text-gray-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">홈</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-gray-800">지역별 스카이차</li>
            </ol>
          </nav>

          <header className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">전국 스카이차 지역 안내</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
              현재 서울 {seoulLive.length}개 구, 경기 {gyeonggiLive.length}개 시({gyeonggiNames}), 인천 {incheonLive.length}개 군·구의 지역별 안내 페이지가 있습니다.
              그 밖의 경기 지역은 경기 안내 페이지에서 확인하시거나 1877-3924로 배차 가능 여부를 상담해 주세요.
            </p>
          </header>

          <div className="space-y-12">
            {LOCATIONS_DATA.map((loc) => {
              const live = liveCitiesOf(loc)
              const label = HUB_CONTENT[loc.slug]?.label ?? loc.name
              return (
                <section key={loc.id} aria-labelledby={`region-${loc.slug}`}>
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-gray-200 pb-3">
                    <h2 id={`region-${loc.slug}`} className="text-2xl font-bold text-gray-900">
                      {loc.name}
                      <span className="ml-2 text-base font-medium text-gray-500">상세 안내 {live.length}곳</span>
                    </h2>
                    <Link href={`/locations/${loc.slug}`} className="text-sm font-semibold text-orange-600 hover:text-orange-700">
                      {label} 지역 안내 전체 보기 →
                    </Link>
                  </div>

                  {live.length > 0 ? (
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {live.map((city) => {
                        const subAreas = getRegionData(city.slug)?.subAreas.slice(0, 3) ?? []
                        return (
                          <li key={city.slug}>
                            <Link
                              href={`/locations/${city.slug}`}
                              className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                            >
                              <span className="text-lg font-bold text-gray-900">{city.name}</span>
                              {subAreas.length > 0 && (
                                <span className="mt-1 text-sm text-gray-500">{subAreas.join(' · ')}</span>
                              )}
                              <span className="mt-4 text-sm font-semibold text-orange-600">비용·배차 보기 →</span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-6 text-sm leading-relaxed text-gray-600">
                      {label}은 구·군별 상세 안내 페이지가 없습니다.{' '}
                      <Link href={`/locations/${loc.slug}`} className="font-semibold text-orange-600 hover:text-orange-700">
                        {label} 지역 안내
                      </Link>
                      에서 배차 상담 방법을 확인해 주세요.
                    </p>
                  )}
                </section>
              )
            })}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingDownload />
    </div>
  )
}
