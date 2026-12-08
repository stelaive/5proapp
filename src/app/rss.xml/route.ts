import sitemap from '../sitemap'
import { getRegionData } from '@/lib/regionData'
import { getReadyDong } from '@/lib/dongData'
import { getNewsItem } from '@/lib/newsData'
import { cityMetadata, dongMetadata, hubMetadata } from '@/lib/cityMetadata'
import { BRAND_NAME, OG_IMAGE, SITE_URL } from '@/lib/seo'
import type { Metadata } from 'next'

// RSS 피드 — 네이버 서치어드바이저 'RSS 제출'용 수집 경로.
// · 주소 목록·날짜는 sitemap.ts를 그대로 쓴다 (사이트맵에 들어간 페이지는 자동으로 RSS에도 들어감).
// · 지역·허브·동 페이지의 제목·설명은 각 페이지 메타와 같은 함수(lib/cityMetadata.ts)로 만든다.
// · 배포 때 한 번 만들어 두는 정적 파일 — 날짜가 바뀌지 않으면 내용도 그대로라 로봇이 '변경 없음'으로 본다.
export const dynamic = 'force-static'

type Entry = { title: string; description: string; category: string }

// 고정 페이지 문구 — 각 페이지 메타(<title>·description)와 맞춘다. 페이지 문구를 바꾸면 여기도 함께 고칠 것.
// 가격표는 금액이 바뀌어도 어긋나지 않도록 금액 없는 문구를 쓴다.
const STATIC_PAGES: Record<string, Entry> = {
  '/': {
    title: '스카이차 대여·비용·당일배차',
    description: '1톤, 3.5톤, 5톤 스카이차 당일배차. 간판·외벽·공장 전 업종 맞춤 장비, 투명한 가격표와 5% 혜택 안내. 1877-3924',
    category: '스카이차 대여',
  },
  '/pricing': {
    title: '스카이차 비용·요금표 | 1톤·3.5톤·5톤·8톤 스카이차 가격',
    description: '스카이차 요금을 톤수·시간별로 정리했습니다. 3.5톤·5톤·8톤·17톤·19톤·굴절 스카이차의 1시간·반나절·하루 비용과 5% 페이백을 확인하세요. 상담 1877-3924.',
    category: '스카이차 비용',
  },
  '/locations': {
    title: '전국 스카이차 지역 안내',
    description: '서울·경기·인천·부산·대구·울산·대전·광주·세종·강원·충북·충남·전북·전남·경북·경남 154개 시·군·구의 지역별 스카이차 비용·배차 안내 페이지를 모았습니다. 간판작업·외벽 보수 현장의 구·시를 골라 요금과 준비사항을 확인하세요.',
    category: '지역 안내',
  },
  '/support': {
    title: '앱 고객센터 FAQ',
    description: '스카이차 예약 방법, 반나절 4시간·하루 8시간 요금 기준, 부가세·추가 비용, 5% 페이백 적립과 포인트 출금 방법을 정리한 고객센터 안내입니다. 24시간 상담 1877-3924.',
    category: '고객센터',
  },
  '/whyhere': {
    title: '5% 현금 환급 서비스 안내',
    description: '5프로돌려주는스카이차가 어떤 서비스인지 안내합니다. 이용료 5% 현금 환급의 대상과 지급 방식을 확인하세요.',
    category: '서비스 안내',
  },
  '/news': {
    title: '소식 · 공지사항',
    description: '5프로돌려주는스카이차의 공지사항과 서비스 소식입니다. 요금·정책 변경, 서비스 점검, 배차 지역 안내를 확인하세요.',
    category: '소식',
  },
}

function fromMetadata(meta: Metadata | null, category: string): Entry | null {
  if (!meta || typeof meta.title !== 'string' || !meta.description) return null
  return { title: meta.title, description: meta.description, category }
}

/** 사이트맵 경로 → RSS 항목 문구. 알 수 없는 경로는 null (피드에서 빠짐). */
function resolveEntry(path: string): Entry | null {
  if (STATIC_PAGES[path]) return STATIC_PAGES[path]

  const [section, a, b] = path.split('/').filter(Boolean)
  if (section === 'news' && a && !b) {
    const item = getNewsItem(a)
    return item ? { title: item.title, description: item.body[0] ?? item.title, category: `소식·${item.category}` } : null
  }
  if (section === 'locations' && a) {
    if (!b) {
      const hub = hubMetadata(a)
      if (hub) return fromMetadata(hub, '지역 안내')
      const city = getRegionData(a)
      return city ? fromMetadata(cityMetadata(city), '지역 안내') : null
    }
    const city = getRegionData(a)
    const dong = city ? getReadyDong(a, b) : null
    return city && dong ? fromMetadata(dongMetadata(city, dong), '지역 안내') : null
  }
  return null
}

const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`

function generateRSS() {
  const items = sitemap()
    .map((page) => {
      const path = page.url.replace(SITE_URL, '') || '/'
      const entry = resolveEntry(path)
      if (!entry) {
        console.warn(`[rss.xml] 문구를 찾지 못해 피드에서 뺌: ${path}`)
        return null
      }
      return { url: page.url, date: new Date(page.lastModified ?? Date.now()), ...entry }
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    // 최근 수정한 페이지가 위로 (같은 날짜는 사이트맵 순서 유지: 메인 → 주요 페이지 → 허브 → 지역 → 동)
    .sort((x, y) => y.date.getTime() - x.date.getTime())

  const lastBuild = new Date(Math.max(...items.map((i) => i.date.getTime())))

  const rssItems = items.map((i) => `
    <item>
      <title>${cdata(i.title)}</title>
      <link>${i.url}</link>
      <guid isPermaLink="true">${i.url}</guid>
      <description>${cdata(i.description)}</description>
      <category>${cdata(i.category)}</category>
      <pubDate>${i.date.toUTCString()}</pubDate>
    </item>`).join('')

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${cdata(BRAND_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${cdata('스카이차 대여·비용·당일배차 안내. 1톤~19톤 장비 전국 지역별 배차, 투명한 가격표와 이용료 5% 현금 페이백. 상담 1877-3924')}</description>
    <language>ko-KR</language>
    <managingEditor>man7866@naver.com (${BRAND_NAME})</managingEditor>
    <webMaster>man7866@naver.com (${BRAND_NAME})</webMaster>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
    <ttl>1440</ttl>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${SITE_URL}${OG_IMAGE}</url>
      <title>${BRAND_NAME}</title>
      <link>${SITE_URL}</link>
    </image>${rssItems}
  </channel>
</rss>`
}

export function GET() {
  return new Response(generateRSS(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
