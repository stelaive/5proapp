'use client'

import React from 'react'
import Link from 'next/link'
import AnswerSummary from '@/components/seo/AnswerSummary'
import WorkGuide from '@/components/seo/WorkGuide'
import { LOCATIONS_DATA, LIVE_CITY_SLUGS, getRegionData } from '@/lib/regionData'
import type { Location } from '@/lib/regionData'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { RegionData } from '@/lib/regionData'
import PriceCalculator from '@/components/common/PriceCalculator'
import LocationJsonLd from '@/components/seo/LocationJsonLd'
import { buildCityFaq } from '@/lib/cityFaq'
import { getReadyDongs } from '@/lib/dongData'

const HERO_BADGES = ['현장 조건별 장비 상담', '시간별 요금 안내', '배차 일정 확인']

const BRAND = '#F97316'
const BRAND_HOVER = '#EA580C'

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: '-80px' },
}

// 인근 지역 링크: data.nearby(실제 인접 시·구)를 우선 쓰고, 없으면 같은 광역의 다른 시·구 6곳을
// 자기 위치 다음 순서부터 골라 페이지마다 링크 묶음이 달라지게 한다.
function getNearbyLinks(data: RegionData, parent: Location | undefined): { slug: string; name: string }[] {
  if (data.nearby && data.nearby.length > 0) {
    return data.nearby
      .map((slug) => getRegionData(slug))
      .filter((d): d is RegionData => d !== null)
      .map((d) => ({ slug: d.slug, name: d.nameKo }))
  }
  const siblings = parent ? (parent.groups?.flatMap((group) => group.cities) || parent.cities || []) : []
  const live = siblings.filter((city) => LIVE_CITY_SLUGS.includes(city.slug))
  const idx = live.findIndex((city) => city.slug === data.slug)
  if (idx < 0) return []
  const rotated = [...live.slice(idx + 1), ...live.slice(0, idx)]
  return rotated.slice(0, 6).map((city) => ({ slug: city.slug, name: getRegionData(city.slug)?.nameKo ?? city.name }))
}

export default function CityPageTemplate({ data }: { data: RegionData }) {
  const parent = LOCATIONS_DATA.find((location) => (location.groups?.flatMap((group) => group.cities) || location.cities || []).some((city) => city.slug === data.slug))
  const nearbyLinks = getNearbyLinks(data, parent)
  const telHref = `tel:${data.phone.replace(/-/g, '')}`
  const readyDongs = getReadyDongs(data.slug)
  const standardFaq = data.faq && data.faq.length > 0 ? data.faq : buildCityFaq(data)
  // 구별 특화 FAQ가 있으면 표준 FAQ 앞에 병합 (FAQPage 스키마·화면 모두 반영)
  const faq = data.localFaq && data.localFaq.length > 0 ? [...data.localFaq, ...standardFaq] : standardFaq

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
    <div className="bg-white">
      {/* 구조화 데이터: Breadcrumb + Service/Offer */}
      <LocationJsonLd data={data} />
      {/* 구조화 데이터: FAQPage (AEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. 히어로 */}
      <section aria-labelledby="city-hero" className="relative overflow-hidden bg-[#0B0B0C] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/sky-car-visual-4.png"
            alt={`${data.nameKo} 스카이차 고소작업 현장`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/85 to-[#0B0B0C]/50" />
        </div>

        <div className="container relative z-10 mx-auto px-4 pt-28 pb-16 md:pt-32 md:pb-20">
          <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1.5 text-sm font-semibold text-orange-300">
              <span className="h-2 w-2 rounded-full bg-orange-400 motion-safe:animate-pulse" />
              {data.nameKo} 스카이차 견적 상담
            </span>
            <h1 id="city-hero" className="mt-5 font-jalnan text-[2rem] font-bold leading-[1.25] md:text-5xl md:leading-[1.2]">
              {data.nameShort}스카이차 대여,
              <br />
              <span style={{ color: BRAND }}>5%</span> 돌려받고 부르세요
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-300 md:text-lg">
              {data.subAreas.slice(0, 3).join('·')} 등 {data.nameKo} 간판작업·외벽 보수 장비 상담
              <br className="hidden sm:block" /> 작업 후 5% 포인트 적립, 앱에서 출금 신청하면 계좌로 지급합니다.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={telHref}
                data-cta-location="hero_phone"
                aria-label={`${data.nameKo} 스카이차 전화 예약`}
                className="tel-raw inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/70 active:scale-[0.98]"
                style={{ backgroundColor: BRAND, textDecoration: 'none' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = BRAND_HOVER }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = BRAND }}
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {data.phone} 전화 예약
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-400">
              {HERO_BADGES.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 shrink-0" style={{ color: BRAND }} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 지역 소개 — 히어로 바로 아래. 지역 고유 문장을 애니메이션 없이 초기 HTML에 그대로 노출한다. */}
      {data.localIntro && (
        <section aria-labelledby="city-intro" className="border-b border-gray-100 bg-white py-10 md:py-12">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="city-intro" className="text-xl font-bold text-gray-900 md:text-2xl">
              {data.nameKo} 스카이차 현장 특성
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-700 md:text-lg">{data.localIntro}</p>
            <p className="mt-4 text-sm text-gray-600">
              주요 작업 권역: {data.subAreas.slice(0, 5).join(' · ')}
            </p>
          </div>
        </section>
      )}

      {/* 섹션 2. 요금 (계산기 + 요금표) — 하나의 회색존으로 통합 */}
      <AnswerSummary kind="region" data={data} />
      <nav aria-label="현재 위치" className="mx-auto max-w-5xl px-4 py-5 text-sm text-gray-600">
        <Link href="/" className="underline">홈</Link>
        {parent && <> / <Link href={`/locations/${parent.slug}`} className="underline">{parent.name} 스카이차</Link></>}
        {' / '}<span aria-current="page">{data.nameKo} 스카이차 대여</span>
      </nav>
      <PriceCalculator />
      <section aria-labelledby="city-price" className="bg-gray-50 pt-0 pb-16">
        <div className="container mx-auto px-4">
          <motion.div className="mx-auto max-w-3xl text-center" {...fadeInUp}>
            <p className="mb-3 text-sm font-bold" style={{ color: BRAND }}>투명한 요금</p>
            <h2 id="city-price" className="font-jalnan text-2xl font-bold text-gray-900 md:text-3xl">
              {data.nameShort} 스카이차 비용·가격표
            </h2>
          </motion.div>
          <div className="mx-auto mt-8 max-w-2xl overflow-x-auto">
            <table className="w-full overflow-hidden rounded-2xl border border-gray-100 text-center text-sm shadow-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="px-3 py-4 font-bold">차종</th>
                  <th className="px-3 py-4 font-bold">30분</th>
                  <th className="px-3 py-4 font-bold">1시간</th>
                  <th className="px-3 py-4 font-bold">반나절</th>
                  <th className="px-3 py-4 font-bold">하루</th>
                </tr>
              </thead>
              <tbody>
                {data.pricing.items.map((item, i) => (
                  <tr key={item.tonnage} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-3 py-4 font-bold text-gray-900">{item.tonnage}</td>
                    <td className="px-3 py-4 text-gray-600">{item.thirtyMin ? won(item.thirtyMin) : '—'}</td>
                    <td className="px-3 py-4 text-gray-600">{won(item.oneHour)}</td>
                    <td className="px-3 py-4 text-gray-600">{won(item.halfDay)}</td>
                    <td className="px-3 py-4 font-bold" style={{ color: BRAND }}>{won(item.fullDay)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-gray-600">반나절 4시간·하루 8시간 기준. {data.pricing.notice}</p>
          <p className="mt-5 text-center"><Link href="/pricing#cost-guide" className="font-semibold text-orange-800 underline underline-offset-4">전체 장비 스카이차비용·추가요금 확인</Link></p>
        </div>
      </section>

      <WorkGuide region={data.nameKo} />

      {/* 섹션 3. 이용 방법 + 5% 페이백 강조 카드 */}
      <section aria-labelledby="city-steps" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <motion.div className="mx-auto max-w-2xl text-center" {...fadeInUp}>
            <h2 id="city-steps" className="font-jalnan text-2xl font-bold text-gray-900 md:text-3xl">이용 방법</h2>
          </motion.div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-3">
            {data.bookingSteps.map((step, i) => (
              <motion.div
                key={step.step}
                className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full text-lg font-black text-white" style={{ backgroundColor: BRAND }}>
                  {step.step}
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{step.description}</p>
              </motion.div>
            ))}
          </div>

          {/* 5% 페이백 — 전체폭 밴드 → 강조 카드로 축소 */}
          <motion.div
            className="mx-auto mt-8 max-w-4xl rounded-3xl px-6 py-8 text-center text-white shadow-lg"
            style={{ background: `linear-gradient(135deg, ${BRAND}, ${BRAND_HOVER})` }}
            {...fadeInUp}
          >
            <h3 className="font-jalnan text-xl font-bold md:text-2xl">
              {data.nameKo}에서도 이용료의 5%, 현금으로!
            </h3>
            <p className="mt-2 text-sm text-white/90 md:text-base">
              작업이 끝나면 이용료의 5%가 앱에 포인트로 적립돼요. 앱에서 출금하면 계좌로 현금 지급.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 섹션 4. 우리 동네 커버리지 (지역소개 + 동네 리스트 + 작업 사례) */}
      <section aria-labelledby="city-coverage" className="bg-gray-50 py-16 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <motion.div className="mx-auto max-w-3xl text-center" {...fadeInUp}>
            <h2 id="city-coverage" className="font-jalnan text-2xl font-bold text-gray-900 md:text-3xl">
              {data.nameKo} 전 지역 신속 배차
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
              아래 동네 외에도 {data.nameKo} 현장 주소를 알려주시면 장비 일정과 진입 조건을 확인해 배차 가능 여부를 안내합니다.
            </p>
          </motion.div>

          {/* 동네 칩 */}
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
            {data.subAreas.map((area) => {
              // 동 상세 페이지(status: ready)가 있는 동만 링크로 — 없는 동은 기존처럼 텍스트 칩
              const dong = readyDongs.find((d) => d.name === area)
              const chipClass = "rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-[#F97316] hover:text-[#F97316]"
              return dong ? (
                <Link key={area} href={`/locations/${data.slug}/${dong.slug}`} className={`${chipClass} border-orange-200 text-orange-700`}>
                  {area} 안내 →
                </Link>
              ) : (
                <span key={area} className={chipClass}>
                  {area}
                </span>
              )
            })}
          </div>
          <p className="mt-6 text-center text-sm text-gray-500">
            * {data.nameKo} 현장 위치와 장비 일정에 따라 배차 가능 시간은 달라집니다.
          </p>

          {/* 작업 사례 (이미지 있을 때만) */}
          {data.gallery && data.gallery.length > 0 && (
            <div className="mx-auto mt-12 max-w-5xl">
              <h3 className="mb-6 text-center text-lg font-bold text-gray-900">{data.nameKo} 실제 현장 작업 사례</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.gallery.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="group relative overflow-hidden rounded-2xl bg-gray-100 shadow-sm"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="bg-white p-4">
                      <p className="font-bold text-gray-900">{image.alt}</p>
                      {(image.location || image.date) && (
                        <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                          {image.location && <span>{image.location}</span>}
                          {image.date && <span>{image.date}</span>}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 인근 지역 내부 링크 — data.nearby 우선, 없으면 같은 광역의 다른 시·구 */}
      {nearbyLinks.length > 0 && (
        <section aria-labelledby="city-nearby" className="border-t border-gray-100 bg-white py-12">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 id="city-nearby" className="text-xl font-bold text-gray-900 md:text-2xl">
              {data.nameKo} 인근 지역 스카이차
            </h2>
            <p className="mt-3 text-sm text-gray-600">
              현장이 경계에 걸쳐 있거나 여러 곳을 이어서 작업한다면 인근 지역 안내도 함께 확인하세요.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {nearbyLinks.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/locations/${n.slug}`}
                    className="inline-block rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    {n.name} 스카이차
                  </Link>
                </li>
              ))}
              {parent && (
                <li>
                  <Link
                    href={`/locations/${parent.slug}`}
                    className="inline-block rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-800 transition-colors hover:border-[#F97316]"
                  >
                    {parent.name} 전체 지역 보기
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </section>
      )}

      {/* 섹션 5. FAQ */}
      <section aria-labelledby="city-faq" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <motion.div className="mx-auto max-w-2xl text-center" {...fadeInUp}>
            <h2 id="city-faq" className="font-jalnan text-2xl font-bold text-gray-900 md:text-3xl">자주 묻는 질문</h2>
          </motion.div>
          <div className="mx-auto mt-8 max-w-2xl space-y-3">
            {faq.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-gray-100 bg-gray-50 px-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold text-gray-900 outline-none focus-visible:rounded-lg focus-visible:ring-4 focus-visible:ring-orange-300/60">
                  <span>{item.q}</span>
                  <svg className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180" style={{ color: BRAND }} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-gray-600 md:text-base">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 마무리 CTA (다크 북엔드) */}
      <section aria-labelledby="city-cta" className="bg-[#0B0B0C] py-14">
        <div className="container mx-auto px-4 text-center">
          <motion.div className="mx-auto max-w-2xl" {...fadeInUp}>
            <h2 id="city-cta" className="font-jalnan text-2xl font-bold text-white md:text-3xl">
              {data.nameShort}스카이차, 지금 전화 한 통이면 끝
            </h2>
            <p className="mt-4 text-base text-gray-400">전화 또는 앱으로 바로 예약하세요. 이용료의 5%는 사장님 겁니다.</p>
            <div className="mt-8">
              <a
                href={telHref}
                data-cta-location="cta_banner_phone"
                aria-label={`${data.nameKo} 스카이차 전화 예약`}
                className="tel-raw inline-flex items-center justify-center gap-2 rounded-full px-10 py-4 text-lg font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/70 active:scale-[0.98]"
                style={{ backgroundColor: BRAND, textDecoration: 'none' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = BRAND_HOVER }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = BRAND }}
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {data.phone} 전화 예약
              </a>
            </div>
            <p className="mx-auto mt-8 max-w-xl text-xs leading-relaxed text-gray-500">※ {data.footerNotice.exclusion}</p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
