import { NextResponse } from 'next/server'
import { NEWS_ITEMS } from '@/lib/newsData'

// RSS 피드에 포함할 고정 페이지 정보 (lastModified: 마지막 정리일 2026-11-28 — 페이지를 크게 고치면 함께 갱신)
const pages = [
  {
    slug: '',
    title: '5프로돌려주는스카이차 - 스카이차 쓰면 이용료 5%를 현금으로 돌려드립니다',
    description: '스카이차 쓸 때마다 이용료의 5%가 현금으로 바로 돌아옵니다. 24시간 콜센터, 투명한 가격의 믿을 수 있는 스카이차 서비스입니다.',
    lastModified: new Date('2026-11-28'),
  },
  {
    slug: 'pricing',
    title: '스카이차 가격표 - 투명하고 합리적인 요금제',
    description: '1톤부터 19톤까지 투명한 스카이차 가격표. 반나절, 하루, 월단위 이용료와 5% 페이백 혜택까지! 지금 확인하세요.',
    lastModified: new Date('2026-11-28'),
  },
  {
    slug: 'whyhere',
    title: '5% 페이백 안내 - 이용료 5% 현금 환급 서비스 소개',
    description: '5프로돌려주는스카이차가 무엇인지 궁금하세요? 5% 페이백 시스템부터 특별 혜택까지 모든 것을 알려드립니다.',
    lastModified: new Date('2026-11-28'),
  },
  {
    slug: 'support',
    title: '고객센터 FAQ - 자주 묻는 질문과 답변',
    description: '스카이차 이용 관련 자주 묻는 질문과 답변. 궁금한 점이 있으시면 1877-3924로 언제든 연락주세요.',
    lastModified: new Date('2026-11-28'),
  },
]

// 소식 상세 페이지(/news/{id})를 피드에 포함 (RSS의 본래 용도) — src/data/news.json 단일 소스
const newsEntries = NEWS_ITEMS.map((item) => ({
  slug: `news/${item.id}`,
  title: item.title,
  description: item.body[0] ?? '',
  lastModified: new Date(item.date),
}))

const siteUrl = 'https://www.5prosky.com'

function generateRSSItem(page: typeof pages[0]) {
  const url = page.slug === '' ? siteUrl : `${siteUrl}/${page.slug}`
  
  return `
    <item>
      <title><![CDATA[${page.title}]]></title>
      <description><![CDATA[${page.description}]]></description>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${page.lastModified.toUTCString()}</pubDate>
    </item>`
}

function generateRSS() {
  const rssItems = [...newsEntries, ...pages].map(generateRSSItem).join('')
  
  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[5프로돌려주는스카이차]]></title>
    <description><![CDATA[스카이차 쓰면 이용료의 5%를 현금으로 돌려드립니다. 24시간 콜센터, 투명한 가격의 믿을 수 있는 스카이차 서비스입니다.]]></description>
    <link>${siteUrl}</link>
    <language>ko-KR</language>
    <managingEditor>man7866@naver.com (5프로돌려주는스카이차)</managingEditor>
    <webMaster>man7866@naver.com (5프로돌려주는스카이차)</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${siteUrl}/images/5pro-logo-main.png</url>
      <title>5프로돌려주는스카이차</title>
      <link>${siteUrl}</link>
      <width>144</width>
      <height>144</height>
    </image>
    ${rssItems}
  </channel>
</rss>`
}

export async function GET() {
  const rss = generateRSS()
  
  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
} 