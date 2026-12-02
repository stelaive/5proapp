import { pageMetadata } from '@/lib/seo'
import { defaultPriceData } from '@/lib/priceData'
import { manwon } from './pricing-data'
import Navigation from '@/components/Navigation'
import PricingSubNav from './components/PricingSubNav'
import PricingFooter from './components/PricingFooter'
import styles from './pricing.module.css'

// 톤수별 검색어('3.5톤 스카이차 비용'·'5톤 스카이차 비용')가 제목·설명에 그대로 보이게 한다. 금액은 priceData 단일 소스.
const [small, fiveTon] = defaultPriceData

export const metadata = pageMetadata(
  '스카이차 비용·요금표 | 1톤·3.5톤·5톤·8톤 스카이차 가격',
  `스카이차 요금을 톤수·시간별로 정리했습니다. 3.5톤 스카이차 비용 1시간 ${manwon(small.oneHour)}·하루 ${manwon(small.fullDay)}, 5톤 스카이차 비용 1시간 ${manwon(fiveTon.oneHour)}·하루 ${manwon(fiveTon.fullDay)}, 8톤·17톤·19톤·굴절 스카이차가격과 5% 페이백을 확인하세요. 상담 1877-3924.`,
  '/pricing',
  ['스카이차 비용', '스카이차비용', '스카이차 요금', '스카이차가격', '스카이차 가격표', '3.5톤 스카이차 비용', '5톤 스카이차 비용', '8톤 스카이차 비용', '스카이차 하루 요금', '굴절 스카이차 비용'],
)

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#pricing-content">본문으로 바로가기</a>
      {/* 상단 내비는 사이트 공용(홈과 동일). 첫 화면 배경이 밝아 isDarkMode로 흰 배경·짙은 글씨 고정 */}
      <Navigation currentPage="pricing" isDarkMode />
      <main id="pricing-content">
        <PricingSubNav />
        {children}
      </main>
      <PricingFooter />
    </div>
  )
}
