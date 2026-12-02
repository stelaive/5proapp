// 메인 페이지 섹션 (시안: 5prosky-메인시안-v2.html)
// 서버 컴포넌트. 클릭 동작이 필요한 부분만 AppStoreButton·PaybackCalculator(클라이언트)로 분리.
import Image from 'next/image'
import Link from 'next/link'
import { BUSINESS_INFO, BUSINESS_PHONE_TEL } from '@/lib/businessInfo'
import { LOCATIONS_DATA } from '@/lib/regionData'
import AppStoreButton from './AppStoreButton'
import PaybackCalculator from './PaybackCalculator'
import {
  EQUIPMENT_COUNT, HEIGHT_BARS, HOME_FAQS, MAX_HEIGHT, SITE_FEED, STARTING_PRICE, STEPS,
} from './homeContent'
import styles from './main.module.css'

export function MainHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`${styles.in} ${styles.heroIn}`}>
        <div>
          <span className={styles.pill}>전화 예약도 똑같이 5% 적립</span>
          <h1 id="hero-heading" className={styles.heroTitle}>
            스카이차 쓰고,<br /><em>5%는 현금</em>으로 받으세요
          </h1>
          <p className={styles.heroLead}>
            간판 설치·교체, 외벽 보수까지. 스카이차 대여는 현장에 맞는 장비로 보내드리고, 작업이 끝나면 이용료의 5%를 돌려드려요.
          </p>
          <div className={styles.ctas}>
            <a href={BUSINESS_PHONE_TEL} className={`tel-raw ${styles.btn} ${styles.btnOr}`} data-cta-location="hero_phone">
              {BUSINESS_INFO.phone} 전화하기
            </a>
            <AppStoreButton className={`${styles.btn} ${styles.btnSoft}`} ctaLocation="hero_app_download">
              앱 받기
            </AppStoreButton>
          </div>
          <p className={styles.phoneSm}>
            문자 상담 <span className={styles.num}>{BUSINESS_INFO.textNumber}</span> · 대표번호 <span className={styles.num}>{BUSINESS_INFO.phone}</span>
          </p>
        </div>
        <div className={styles.shot}>
          <div className={styles.shotImg}>
            <Image
              src="/images/sky-car-visual-4.png"
              alt="스카이차 작업대에서 작업자 두 명이 건물 지붕을 보수하는 현장"
              fill
              priority
              sizes="(max-width: 860px) 92vw, 560px"
            />
          </div>
          <span className={styles.tag}>실제 작업 현장</span>
          <div className={styles.toast} role="img" aria-label="예시 알림: 페이백 27,500원 적립">
            <i aria-hidden="true">%</i>
            <div>
              <small>작업 완료 · 페이백 적립<em>예시</em></small>
              <b className={styles.num}>+27,500원</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TrustStrip() {
  const items = [
    { badge: '전국', title: '전국 출장', sub: '제주 제외 · 지역별 배차' },
    { badge: `${EQUIPMENT_COUNT}종`, title: '1톤 ~ 19톤', sub: '굴절 장비까지' },
    { badge: `${MAX_HEIGHT}m`, title: '최대 작업 높이', sub: '19톤 기준' },
    { badge: '5%', title: '현금 페이백', sub: '작업 후 앱 적립' },
  ]
  return (
    <section className={styles.trust} aria-label="서비스 요약">
      <ul className={styles.in}>
        {items.map((it) => (
          <li key={it.title}>
            <span aria-hidden="true">{it.badge}</span>
            <div>{it.title}<small>{it.sub}</small></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function SiteFeed() {
  return (
    <section className={styles.band} id="feed" aria-labelledby="feed-heading">
      <div className={styles.in}>
        <h2 id="feed-heading" className={styles.h2}>최근 다녀온 현장</h2>
        <p className={styles.lead}>사장님 현장과 비슷한 작업이 있는지 보세요.</p>
        <ul className={styles.feed}>
          {SITE_FEED.map((item) => (
            <li key={item.src} className={styles.card}>
              <div className={styles.cardImg}>
                <Image src={item.src} alt={`${item.region} 스카이차 ${item.title} 현장`} fill sizes="(max-width: 860px) 46vw, 370px" />
              </div>
              <b>{item.title}</b>
              <span>{item.region}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function HeightGuide() {
  return (
    <section className={`${styles.band} ${styles.hgt}`} aria-labelledby="height-heading">
      <div className={`${styles.in} ${styles.hgrid}`}>
        <div>
          <h2 id="height-heading" className={styles.h2}>작업 높이만 알면<br />장비가 정해져요</h2>
          <p className={styles.lead}>건물 층수나 간판 높이를 알려주시면 맞는 장비를 골라드려요. 골목이 좁거나 장애물이 있으면 1~3.5톤이나 굴절 장비로 들어가요.</p>
          <p className={styles.priceLine}>
            1~3.5톤 반나절 <b className={styles.num}>{(STARTING_PRICE / 10000).toLocaleString('ko-KR')}만원</b>부터
          </p>
          <Link className={styles.link} href="/pricing#equipment-prices">장비별 전체 가격표 보기 →</Link>
        </div>
        <ul className={styles.bars} aria-label="장비별 최대 작업 높이">
          {HEIGHT_BARS.map((bar) => (
            <li key={bar.name} className={styles.bar}>
              <b>{bar.name}</b>
              <div className={styles.track}>
                {bar.height ? (
                  <div className={styles.fill} style={{ width: `${Math.max((bar.height / MAX_HEIGHT) * 100, 30)}%` }}>
                    {bar.label ?? `${bar.height}m`}
                  </div>
                ) : (
                  <div className={`${styles.fill} ${styles.fillSoft}`}>{bar.note}</div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PaybackSection() {
  return (
    <section className={styles.band} id="pay" aria-labelledby="pay-heading">
      <div className={`${styles.in} ${styles.pay}`}>
        <div>
          <h2 id="pay-heading" className={styles.h2}>이용료를 넣어보면<br />돌려받을 돈이 보여요</h2>
          <ul className={styles.checks}>
            <li>작업이 끝나면 이용료의 5%가 앱에 포인트로 쌓여요</li>
            <li>출금 신청하면 등록한 계좌로 현금이 들어가요</li>
            <li>전화로 예약해도 똑같이 5%예요 (적립·출금은 앱에서)</li>
          </ul>
        </div>
        <PaybackCalculator />
      </div>
    </section>
  )
}

export function StepsSection() {
  return (
    <section className={`${styles.band} ${styles.noTop}`} aria-labelledby="steps-heading">
      <div className={styles.in}>
        <h2 id="steps-heading" className={styles.h2}>예약은 이렇게 해요</h2>
        <p className={styles.lead}>처음이어도 3분이면 충분해요.</p>
        <ol className={styles.steps}>
          {STEPS.map((s) => (
            <li key={s.title} className={styles.step}><b>{s.title}</b><p>{s.body}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// 지역 페이지로 가는 내부 링크 한 줄 (검색엔진이 지역 페이지를 찾는 길)
export function RegionRow() {
  return (
    <nav className={styles.regionWrap} aria-labelledby="region-heading">
      <div className={styles.in}>
        <div className={styles.regionBox}>
          <h2 id="region-heading" className={styles.regionTitle}>지역별 스카이차 대여</h2>
          <ul className={styles.regionList}>
            {LOCATIONS_DATA.map((loc) => (
              <li key={loc.slug}><Link href={`/locations/${loc.slug}`}>{loc.name}</Link></li>
            ))}
            <li><Link href="/locations" className={styles.regionAll}>전체 지역 보기 →</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export function MainFaq() {
  // 화면과 같은 문답을 제공하는 구조화 데이터. 검색 기능이나 AI 인용을 보장하지 않는다.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
  return (
    <section className={styles.band} id="faq" aria-labelledby="faq-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className={`${styles.in} ${styles.faq}`}>
        <h2 id="faq-heading" className={styles.h2}>자주 묻는 질문</h2>
        {HOME_FAQS.map((item) => (
          <details key={item.q} className={styles.details}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function MainCta() {
  return (
    <section className={`${styles.in} ${styles.ctaWrap}`} aria-labelledby="cta-heading">
      <div className={styles.cta}>
        <div>
          <h2 id="cta-heading" className={styles.h2}>오늘 작업, 지금 상담하세요</h2>
          <p>주소와 높이만 알려주시면 바로 배차 가능 여부를 알려드려요.</p>
        </div>
        <div className={styles.ctaActions}>
          <a href={BUSINESS_PHONE_TEL} className={`tel-raw ${styles.big} ${styles.num}`} data-cta-location="cta_banner_phone">
            {BUSINESS_INFO.phone}
          </a>
          <a href={BUSINESS_PHONE_TEL} className={`tel-raw ${styles.btn} ${styles.btnWhite}`} data-cta-location="cta_banner_phone">전화 걸기</a>
          <AppStoreButton className={`${styles.btn} ${styles.btnGhost}`} ctaLocation="cta_banner_app_download">앱 받기</AppStoreButton>
        </div>
      </div>
    </section>
  )
}
