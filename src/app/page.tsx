import React from 'react'
import { BRAND_NAME, SITE_URL } from '@/lib/seo'
import { pageMetadata } from '@/lib/seo'

// 네이버 서치어드바이저 권장: 설명 80자 이내.
// pageMetadata는 og:title·twitter:title에 ' | 브랜드'를 붙이고, 루트 page에는 layout의 title.template이
// 적용되지 않으므로 <title>은 absolute로 같은 문구를 지정한다.
const homeMetadata = pageMetadata(
  '스카이차 대여·비용·당일배차',
  '1톤, 3.5톤, 5톤 스카이차 당일배차. 간판·외벽·공장 전 업종 맞춤 장비, 투명한 가격표와 5% 혜택 안내. 1877-3924',
  '/',
  ['스카이차 대여', '고소작업차 임대', '간판작업 스카이차', '간판 교체 스카이차', '스카이차비용'],
)
export const metadata = { ...homeMetadata, title: { absolute: `스카이차 대여·비용·당일배차 | ${BRAND_NAME}` } }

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
