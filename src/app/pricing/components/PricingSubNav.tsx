import { ArrowUpRight, Download, Phone } from 'lucide-react'
import styles from '../pricing.module.css'

// 가격표 페이지 전용 하위 바 — 사이트 공용 Navigation 바로 아래에 붙어(sticky) 페이지 안 이동만 담당한다.
// 사이트 간 이동(홈·지역·고객센터 등)은 공용 Navigation이 맡는다. 여기에 사이트 메뉴를 복제하지 말 것.
const pageLinks = [
  ['#interactive-calculator', '요금 계산기'],
  ['#equipment-prices', '장비별 가격표'],
  ['#payback', '5% 페이백'],
  ['#site-checklist', '견적 체크리스트'],
  ['#pricing-faq', '자주 묻는 질문'],
]

export default function PricingSubNav() {
  return (
    <div className={styles.subNav}>
      <div className={styles.subNavInner}>
        <nav className={styles.subNavLinks} aria-label="가격 페이지 안내">
          {pageLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className={styles.headerActions}>
          {/* GTM cta_location 값은 기존 헤더 버튼 이름을 그대로 유지(GA4 데이터 연속성) */}
          <a href="#app-download" className={styles.headerDownload} data-cta-location="header_app_download"><Download size={16} />앱 다운로드</a>
          <a href="tel:18773924" data-cta-location="header_phone" className={`tel-raw ${styles.headerPhone}`}><Phone size={15} />견적 상담<ArrowUpRight size={15} /></a>
        </div>
      </div>
    </div>
  )
}
