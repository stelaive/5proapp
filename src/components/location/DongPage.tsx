// 동 상세 페이지 (/locations/{citySlug}/{dongSlug}) — 서버 컴포넌트
// 화면 구성 정본: 08-데이터-스키마-설계 §10-2
//   H1+전화 / 고유 서술 / 랜드마크 칩 / 추천 장비+공용 가격표 / 5% 밴드 / 동 FAQ+표준 FAQ / 형제 동 / breadcrumb / JSON-LD
// 동네 서술은 JSON(src/content/dong)에서만 오고, 요금 숫자는 EquipmentPriceTable(defaultPriceData)에서만 온다.
import Link from 'next/link'
import type { DongData, Landmark } from '@/content/dong/types'
import type { RegionData } from '@/lib/regionData'
import { SERVICE_FAQ } from '@/lib/cityFaq'
import EquipmentPriceTable from '@/components/common/EquipmentPriceTable'
import AppDownloadButton from '@/components/common/AppDownloadButton'
import LocationJsonLd from '@/components/seo/LocationJsonLd'

const LANDMARK_TYPE: Record<Landmark['type'], string> = {
  station: '역',
  commercial: '상권',
  apartment: '단지',
  public: '공공시설',
  park: '자연·공원',
  industrial: '산업지역',
  school: '학교',
}

export default function DongPage({ city, dong, siblings }: { city: RegionData; dong: DongData; siblings: DongData[] }) {
  const telHref = `tel:${city.phone.replace(/-/g, '')}`
  // 화면 FAQ = JSON-LD FAQ (동 FAQ 먼저, 그 뒤 서비스 공통 FAQ)
  const faq = [...(dong.localFaq ?? []), ...SERVICE_FAQ(city.phone)]
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <div className="bg-white text-gray-900">
      <LocationJsonLd data={city} dong={{ name: dong.name, slug: dong.slug }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* 히어로 */}
      <section className="bg-gray-50 pb-12 pt-24 sm:pt-28">
        <div className="mx-auto max-w-5xl px-4">
          <nav aria-label="현재 위치" className="mb-6 text-sm text-gray-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">홈</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/locations" className="hover:text-orange-600">지역별 스카이차</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={`/locations/${city.slug}`} className="hover:text-orange-600">{city.nameKo}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-gray-800">{dong.name}</li>
            </ol>
          </nav>
          <p className="text-sm font-bold text-orange-600">{city.nameKo} · 행정동 {dong.adminDongs.join('·')}</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{dong.name} 스카이차</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-gray-700 sm:text-lg">{dong.uniqueFact}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={telHref}
              data-cta-location="dong_hero_phone"
              className="tel-raw inline-flex items-center justify-center rounded-full bg-orange-600 px-8 py-4 text-lg font-bold text-white hover:bg-orange-700"
            >
              {dong.name} 현장 전화 상담 {city.phone}
            </a>
            <Link
              href={`/locations/${city.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-800 hover:border-orange-400"
            >
              {city.nameKo} 전체 안내 보기
            </Link>
          </div>
        </div>
      </section>

      {/* 랜드마크·현장 특징 */}
      <section aria-labelledby="dong-area" className="py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 id="dong-area" className="text-2xl font-bold">{dong.name} 작업 현장 특징</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {dong.landmarks.map((l) => (
              <li key={l.name} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm">
                <span className="mr-1 text-xs font-bold text-orange-600">{LANDMARK_TYPE[l.type]}</span>
                <span className="font-semibold">{l.name}</span>
                {l.note && <span className="ml-1 text-gray-500">· {l.note}</span>}
              </li>
            ))}
          </ul>
          {dong.complexes && dong.complexes.length > 0 && (
            <p className="mt-4 text-sm text-gray-600">주요 단지: {dong.complexes.join(', ')}</p>
          )}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
              <h3 className="font-bold">{dong.name} 주요 작업 유형</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
                {dong.specialWork.map((w) => <li key={w}>{w}</li>)}
              </ul>
            </div>
            {dong.obstacles && dong.obstacles.length > 0 && (
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="font-bold">예약 전에 함께 확인할 것</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
                  {dong.obstacles.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 추천 장비 + 공용 가격표 */}
      <section aria-labelledby="dong-price" className="bg-gray-50 py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 id="dong-price" className="text-2xl font-bold">{dong.name} 추천 장비와 비용</h2>
          <p className="mt-3 text-gray-700">
            {dong.name} 현장 특성에 맞춰 먼저 검토하는 장비입니다: <strong>{dong.recommendedTonnage.join(', ')}</strong>.
            최종 장비는 작업 높이와 차량을 세울 위치를 확인한 뒤 정합니다.
          </p>
          <div className="mt-6">
            <EquipmentPriceTable equipment={dong.recommendedTonnage} caption={`${dong.name} 추천 장비 요금`} />
          </div>
        </div>
      </section>

      {/* 5% 페이백 밴드 */}
      <section aria-labelledby="dong-payback" className="bg-orange-600 py-12 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="dong-payback" className="text-2xl font-bold">작업 후 이용료의 5%를 돌려드립니다</h2>
            <p className="mt-2 text-orange-50">작업이 완료되면 5%가 앱에 포인트로 적립되고, 출금 신청 시 계좌로 지급합니다. 전화 예약도 동일합니다.</p>
          </div>
          <AppDownloadButton
            ctaLocation="dong_app_download"
            className="whitespace-nowrap rounded-full bg-white px-8 py-4 font-bold text-orange-700 hover:bg-orange-50"
          >
            앱 다운로드
          </AppDownloadButton>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="dong-faq" className="py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 id="dong-faq" className="text-2xl font-bold">{dong.name} 스카이차 자주 묻는 질문</h2>
          <div className="mt-6 space-y-3">
            {faq.map((item) => (
              <details key={item.q} className="group rounded-xl border border-gray-200 bg-white">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span aria-hidden="true" className="text-gray-400 transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p className="border-t px-5 pb-5 pt-4 leading-relaxed text-gray-700">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 형제 동 + 상위 링크 */}
      <section aria-labelledby="dong-siblings" className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 id="dong-siblings" className="text-xl font-bold">{city.nameKo}의 다른 동 안내</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link href={`/locations/${city.slug}/${s.slug}`} className="inline-block rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold hover:border-orange-400 hover:text-orange-700">
                  {s.name} 스카이차
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/locations/${city.slug}`} className="inline-block rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-100">
                {city.nameKo} 전체 안내 →
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
