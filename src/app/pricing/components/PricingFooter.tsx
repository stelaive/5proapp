import Link from 'next/link'
import { ArrowUpRight, Download, Phone, Smartphone } from 'lucide-react'
import { appStores } from '../pricing-data'
import styles from '../pricing.module.css'
import { BUSINESS_INFO, BUSINESS_INFO_ROWS, BUSINESS_PHONE_TEL, GOOGLE_BUSINESS_URL, NAVER_PLACE_URL, YOUTUBE_CHANNEL_URL } from '@/lib/businessInfo'

// 대표번호·문자번호는 위 "상담 및 이용 안내"에 이미 크게 표시하므로 하단 사업자 정보에서는 뺀다
const BIZ_ROWS = BUSINESS_INFO_ROWS.filter((row) => row.key !== 'phone' && row.key !== 'textNumber')

export default function PricingFooter() {
  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div><Link href="/" className={styles.footerBrand}>5프로돌려주는스카이차<span>5PRO SKY</span></Link><p>간판작업부터 외벽 보수까지.<br />필요한 장비는 편하게, 이용료의 5%는 다시 돌려받으세요.</p><span className={styles.footerBadge}>5% PAYBACK</span><div className={styles.footerLinks}><a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener" data-cta-location="footer_youtube">유튜브 채널</a><a href={NAVER_PLACE_URL} target="_blank" rel="noopener" data-cta-location="footer_naver_place">네이버 플레이스</a><a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener" data-cta-location="footer_google_business">구글 지도</a></div></div>
            <div><h2>상담 및 이용 안내</h2><a href={BUSINESS_PHONE_TEL} className={`tel-raw ${styles.footerPhone}`} data-cta-location="footer_phone">{BUSINESS_INFO.phone}</a><p>문자수신전용 {BUSINESS_INFO.textNumber}</p><div className={styles.footerLinks}><Link href="/pricing" aria-current="page">가격표</Link><Link href="/support">고객센터</Link><Link href="/whyhere">서비스 소개</Link></div></div>
            <div id="app-download"><h2><Smartphone size={16} />앱에서 더 편리하게</h2><p>작업 내역과 페이백 적립을 확인하세요.</p><div className={styles.storeLinks}><a href={appStores.ios} data-cta-location="footer_app_ios" target="_blank" rel="noopener noreferrer">App Store<ArrowUpRight size={16} /></a><a href={appStores.android} data-cta-location="footer_app_android" target="_blank" rel="noopener noreferrer">Google Play<ArrowUpRight size={16} /></a></div></div>
          </div>
          <dl className={styles.footerBizInfo}>{BIZ_ROWS.map((row) => (<div key={row.key}><dt>{row.label}</dt><dd>{row.value}</dd></div>))}</dl>
          <div className={styles.footerBottom}><span>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</span><Link href="/">홈으로 돌아가기<ArrowUpRight size={13} /></Link></div>
        </div>
      </footer>
      <div className={styles.mobileDock} role="navigation" aria-label="빠른 메뉴">
        <a href="#app-download" className={styles.dockDownload} data-cta-location="floating_app_download"><Download size={20} /><span>앱 다운로드</span></a>
        <a href="tel:18773924" className={`tel-raw ${styles.dockPhone}`} data-cta-location="floating_phone"><Phone size={19} /><span>내 현장 견적 상담</span><ArrowUpRight size={18} /></a>
      </div>
    </>
  )
}
