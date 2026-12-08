import type { Metadata, Viewport } from 'next'
import './globals.css'
import { BRAND_DEFINITION } from '@/lib/answerContent'
import { OG_IMAGE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from '@/lib/seo'
import { GTM_ID } from '@/lib/analytics'
import { GOOGLE_BUSINESS_URL, NAVER_PLACE_URL, YOUTUBE_CHANNEL_URL } from '@/lib/businessInfo'
import ClickTracker from '@/components/analytics/ClickTracker'

// ============================================
// 🔧 여기서 사이트 정보를 수정하세요!
// ============================================
const SITE_INFO = {
  // 브랜드명 (OG siteName·앱 이름 등에 사용)
  title: '5프로돌려주는스카이차',

  // 홈 화면 제목 (검색결과에 노출되는 제목)
  // ※ 하위 페이지는 metadata.title.template이 브랜드를 자동으로 붙이므로
  //    각 페이지 layout에서 브랜드명을 다시 적지 말 것 (중복 출력됨)
  homeTitle: '스카이차 대여·고소작업차 임대 | 5프로돌려주는스카이차',
  
  // 사이트 간단 설명 (검색결과에 나오는 설명)
  description: '스카이차·고소작업차 대여. 1톤~19톤 장비로 제주 제외 전국 24시간 배차합니다. 반나절·하루 요금 기준 공개, 이용료 5% 현금 환급. 상담 1877-3924',
  
  // 사이트 주소 (실제 배포 주소로 변경하세요!)
  siteUrl: 'https://www.5prosky.com', // ✅ 실제 도메인 설정 완료!
  
  // 대표 이미지 (SNS 공유시 나타나는 이미지)
  // ※ 실제 경로는 src/lib/seo.ts의 OG_IMAGE 하나로 관리한다 (페이지별 seo.ts 메타와 동일 이미지)
  ogImage: OG_IMAGE,
  
  // 회사/서비스 정보
  businessName: '5프로돌려주는스카이차',
  businessPhone: '1877-3924',
  businessEmail: 'man7866@naver.com',
  
  // 주요 키워드 (핵심어만 유지 — 나열식 확장은 효과 없고 주제를 흐림)
  keywords: '스카이차, 스카이차 대여, 스카이차 임대, 스카이차 가격, 스카이차 요금표, 고소작업차, 고소작업차 대여, 굴절 스카이차, 1톤 스카이차, 3.5톤 스카이차, 5톤 스카이차, 스카이차 견적, 스카이차 5% 페이백', 
}

// ============================================
// 💡 메타데이터 설정 (고급 사용자만 수정)
// ============================================
export const metadata: Metadata = {
  // OG/트위터 이미지 등 상대경로를 절대경로로 해석하기 위한 기준 URL
  metadataBase: new URL(SITE_INFO.siteUrl),
  // 정규 URL (www.5prosky.com 으로 일원화)
  alternates: {
    canonical: '/',
  },
  // 기본 제목과 설명
  title: {
    default: SITE_INFO.homeTitle,
    template: '%s | 5프로돌려주는스카이차' // 페이지별 제목 형식
  },
  description: SITE_INFO.description,
  keywords: SITE_INFO.keywords,
  
  // 사이트 아이콘
  icons: {
    icon: '/images/logo_favicon.ico',
    apple: '/images/logo_favicon.ico',
  },
  
  // 검색엔진 최적화 (SEO)
  robots: {
    index: true, // 구글에서 검색되게 하기
    follow: true, // 링크 따라가게 하기
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  
  // 카카오톡, 페이스북 공유 최적화
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: SITE_INFO.siteUrl,
    siteName: SITE_INFO.businessName,
    title: SITE_INFO.homeTitle,
    description: SITE_INFO.description,
    images: [
      {
        url: `${SITE_INFO.siteUrl}${SITE_INFO.ogImage}`,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: '5프로돌려주는스카이차 - 스카이차 이용료 5% 현금 페이백',
      }
    ],
  },
  
  // 트위터 공유 최적화
  twitter: {
    card: 'summary_large_image',
    title: SITE_INFO.homeTitle,
    description: SITE_INFO.description,
    images: [`${SITE_INFO.siteUrl}${SITE_INFO.ogImage}`],
  },
  
  // 추가 메타 태그들
  other: {
    // 네이버 검색 최적화
    'naver-site-verification': '4fc9b9362b72353bc8c2b24b198eaa923c817b92', // ✅ 네이버 웹마스터도구 인증 완료
    
    // 구글 검색 최적화  
    'google-site-verification': 'te3IEkTW_tAwD9_x-F3rFSRd-AmUforuP8PXyyhjvJI', // ✅ 구글 서치 콘솔 인증 완료
    
    // 다음 검색 최적화
    'daum-site-verification': 'df9c78b2b3f9f757715352f6fbe9734b44ad99773f7f4d63e00418a12b8ef11a', // ✅ 다음 웹마스터도구 인증
    
    // 카카오톡 공유 최적화
    // ※ og:locale·og:site_name은 위 openGraph에서 이미 생성되므로 여기서 다시 넣지 않는다(중복 태그 방지)
    'og:article:author': SITE_INFO.businessName,
    
    // 모바일 앱 연결 (나중에 앱 출시시)
    'al:ios:app_name': '5프로돌려주는스카이차',
    'al:android:app_name': '5프로돌려주는스카이차',
    
    // 전화번호 자동 링크는 <head>의 format-detection meta에서 telephone=yes로 통일한다
    // (예전 'telephone=no'와 충돌해 모바일 전화 연결이 막히던 값은 제거)
    
    // 웹사이트 카테고리
    'article:section': '건설업체, 스카이차, 건설장비',
    'article:tag': SITE_INFO.keywords,
  }
}

// ============================================
// 📱 Viewport 설정 (Next.js 16 요구사항)
// ============================================
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // ============================================
  // 🤖 AI와 검색엔진을 위한 구조화된 데이터
  // ============================================
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_INFO.siteUrl}/#organization`,
    "name": SITE_INFO.businessName,
    "alternateName": "5프로스카이차",
    "description": BRAND_DEFINITION,
    "url": SITE_INFO.siteUrl,
    "telephone": SITE_INFO.businessPhone,
    "email": SITE_INFO.businessEmail,
    "areaServed": [
      { "@type": "Country", "name": "대한민국 (제주도 제외)" },
      { "@type": "AdministrativeArea", "name": "서울특별시" },
      { "@type": "AdministrativeArea", "name": "경기도" },
      { "@type": "AdministrativeArea", "name": "인천광역시" },
      { "@type": "City", "name": "강남구" },
      { "@type": "City", "name": "안양시" },
      { "@type": "City", "name": "수원시" },
      { "@type": "City", "name": "군포시" }
    ],
    // 동일 엔티티의 외부 채널 (앱스토어·유튜브·네이버 플레이스·구글 비즈니스 프로필) — GEO/로컬 엔티티 신뢰 강화
    "sameAs": [
      YOUTUBE_CHANNEL_URL,
      NAVER_PLACE_URL,
      GOOGLE_BUSINESS_URL,
      "https://play.google.com/store/apps/details?id=com.steve.kim.sadariapp",
      "https://apps.apple.com/kr/app/5-%EB%8F%8C%EB%A0%A4%EC%A3%BC%EB%8A%94-%EC%8A%A4%EC%B9%B4%EC%9D%B4%EC%B0%A8/id6747275589"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "스카이차 대여 서비스",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "스카이차 대여",
            "description": "1톤~19톤 스카이차 대여 서비스, 5% 현금 페이백 제공"
          }
        }
      ]
    },
  }

  return (
    <html lang="ko">
      <head>
        {/* Google Tag Manager — <head> 최상단. GA4(G-EF2X7SG1EV)는 GTM이 로드하므로 gtag 스니펫을 따로 넣지 않는다 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* ============================================ */}
        {/* 🤖 AI 에이전트를 위한 구조화된 데이터 */}
        {/* ============================================ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
        
        {/* ============================================ */}
        {/* 📱 모바일 최적화 메타 태그들 */}
        {/* ============================================ */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="5프로돌려주는스카이차" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#F97316" />
        
        {/* ============================================ */}
        {/* 🔗 사이트 연결 최적화 */}
        {/* canonical/hreflang은 metadata.alternates에서 일원 관리 (www.5prosky.com) */}
        {/* ============================================ */}

        {/* ============================================ */}
        {/* 📞 연락처 자동 감지 설정 */}
        {/* 한 개의 meta로 통일 — 예전에는 metadata.other의 telephone=no와 충돌했다 */}
        {/* ============================================ */}
        <meta name="format-detection" content="telephone=yes,address=yes,email=yes" />
        
        {/* ============================================ */}
        {/* 🎨 브라우저 스타일 설정 */}
        {/* ============================================ */}
        {/* 애니메이션 진입 전 상태(opacity:0)로 화면이 비어 보이는 것을 방지.
            JS가 실행되지 않으면 등장 애니메이션이 영영 돌지 않아 본문이 사라진다. */}
        <noscript>
          <style dangerouslySetInnerHTML={{
            __html: `
              [style*="opacity:0"], [style*="opacity: 0"] {
                opacity: 1 !important;
                transform: none !important;
              }
            `
          }} />
        </noscript>

        <style dangerouslySetInnerHTML={{
          __html: `
            /* 모션 최소화 설정 사용자: 등장 애니메이션을 건너뛰고 즉시 표시 */
            @media (prefers-reduced-motion: reduce) {
              *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
              }
              [style*="opacity:0"], [style*="opacity: 0"] {
                opacity: 1 !important;
                transform: none !important;
              }
            }

            /* 텍스트 선택·복사
               예전에는 * { user-select: none } 로 전역 차단해 방문자가 전화번호·견적·안내 문구를
               복사할 수 없었다(모바일 길게 눌러 복사도 막힘). 본문 선택을 되살린다. */
            
            /* 부드러운 스크롤 및 터치 최적화 */
            body {
              -webkit-overflow-scrolling: touch;
              touch-action: manipulation;
              scroll-behavior: smooth;
            }
            
            /* 전화번호(tel:) 링크
               예전에는 a[href^="tel:"] 전체(=.tel-raw 제외)를 !important로 강제해
               - 자체 디자인이 있는 CTA 버튼들의 여백·둥근 모서리·flex 레이아웃을 덮어쓰고
               - 본문 안의 일반 링크까지 주황 버튼으로 바꿔 버렸다.
               이제 전역 강제 스타일은 두지 않고, 각 버튼은 자기 클래스대로 그리고
               본문 문장 속 전화 링크만 아래 .tel-link(globals.css)로 표시한다. */
            
            /* CTA 버튼 전역 스타일 강화 */
            .bg-orange-500,
            button.bg-orange-500,
            a.bg-orange-500 {
              color: #ffffff !important;
              background-color: #f97316 !important;
              text-decoration: none !important;
              z-index: 10 !important;
              position: relative !important;
            }
            
            .bg-orange-500 span,
            button.bg-orange-500 span,
            a.bg-orange-500 span {
              color: #ffffff !important;
              font-weight: bold !important;
              text-shadow: none !important;
              display: inline !important;
            }
            
            /* 오렌지 버튼 호버 상태 */
            .bg-orange-500:hover,
            button.bg-orange-500:hover,
            a.bg-orange-500:hover {
              background-color: #ea580c !important;
              color: #ffffff !important;
            }
            
            .bg-orange-500:hover span,
            button.bg-orange-500:hover span,
            a.bg-orange-500:hover span {
              color: #ffffff !important;
            }
          `
        }} />
      </head>
      <body className="font-sans pb-[calc(64px+env(safe-area-inset-bottom,0px))] md:pb-0">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {/* 전화(tel:)·CTA 클릭 → dataLayer (phone_call_click / cta_click) */}
        <ClickTracker />
        {children}
      </body>
    </html>
  )
} 