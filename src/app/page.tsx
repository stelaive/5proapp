import React from 'react'
import { BRAND_NAME, SITE_URL } from '@/lib/seo'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '스카이차 대여·고소작업차 임대 | 간판작업 견적',
  '간판 설치·교체·철거, 외벽 보수에 필요한 스카이차 대여를 상담하세요. 작업 높이와 현장 조건에 맞는 장비, 스카이차비용·가격표와 지역별 배차 안내를 확인할 수 있습니다. 1877-3924.',
  '/',
  ['스카이차 대여', '고소작업차 임대', '간판작업 스카이차', '간판 교체 스카이차', '스카이차비용'],
)

import Navigation from '@/components/Navigation'
import Footer from '@/components/common/Footer'
import FloatingDownload from '@/components/FloatingDownload'
import {
  HeightGuide, MainCta, MainFaq, MainHero, PaybackSection, RegionRow, SiteFeed, StepsSection, TrustStrip,
} from '@/components/home/MainSections'
import styles from '@/components/home/main.module.css'

// 메인 페이지는 Server Component. 클릭 동작이 필요한 곳(앱 버튼·페이백 계산기)만 클라이언트 컴포넌트.
// 섹션 순서(시안 v2 그대로): 히어로 → 신뢰 줄 → 최근 현장 → 높이별 장비 → 5% 계산 → 이용 순서
//   → 지역 링크 한 줄 → 자주 묻는 질문 → 전화 상담
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`,
        name: BRAND_NAME, alternateName: '5프로스카이차', url: SITE_URL,
        inLanguage: 'ko-KR', publisher: { '@id': `${SITE_URL}/#organization` },
      }) }} />
      {/* 히어로 배경이 밝아 투명 내비(흰 글씨)가 보이지 않으므로 isDarkMode로 흰 배경·짙은 글씨 고정 */}
      <Navigation currentPage="home" isDarkMode />

      <main className={`flex-grow ${styles.page}`}>
        <MainHero />
        <TrustStrip />
        <SiteFeed />
        <HeightGuide />
        <PaybackSection />
        <StepsSection />
        <RegionRow />
        <MainFaq />
        <MainCta />
      </main>

      <Footer />
      <FloatingDownload />
    </div>
  )
}
