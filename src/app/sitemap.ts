import { MetadataRoute } from 'next'
import { LOCATIONS_DATA, LIVE_CITY_SLUGS } from '@/lib/regionData'
import { SEO_UPDATED_AT } from '@/lib/seo'
import { LATEST_NEWS_DATE, NEWS_ITEMS } from '@/lib/newsData'
import { allReadyDongs } from '@/lib/dongData'

export default function sitemap(): MetadataRoute.Sitemap {
  // 정규 도메인: www.5prosky.com으로 일원화 (canonical·robots와 일치)
  const baseUrl = 'https://www.5prosky.com'

  // lastModified를 실제 페이지 업데이트 날짜로 고정
  // 검색엔진에게 정확한 정보를 제공하여 크롤링 효율성 향상
  // (SEO_UPDATED_AT = 최신 가격표 개편일. src/lib/seo.ts 한 곳에서 관리)
  // ※ HTML 페이지가 아닌 /rss.xml 은 사이트맵에서 제외한다.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: SEO_UPDATED_AT, // 메인 검색 의도·본문 개선
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: SEO_UPDATED_AT, // 비용 안내·FAQ 개선
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: LATEST_NEWS_DATE, // 최신 소식 게시일과 자동 동기화
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: '2026-11-28', // 전 문항 서버 렌더로 수정(Phase 0). 배포일이 다르면 배포일로 고칠 것
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/whyhere`,
      lastModified: '2026-09-07', // 실제 마지막 수정일(git log src/app/whyhere)
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  // 1-1) 전국 지역 허브 (/locations) — 상단 내비 '전국 스카이차 찾기'의 도착지
  staticPages.push({
    url: `${baseUrl}/locations`,
    lastModified: '2026-11-28',
    changeFrequency: 'weekly',
    priority: 0.9,
  })

  // 2) 광역 지역 허브 페이지 (/locations/{region}) — generateStaticParams로 생성됨
  // 광역 허브 목록은 LOCATIONS_DATA 단일 소스 (지역이 추가되면 자동 반영)
  const REGION_HUB_SLUGS = LOCATIONS_DATA.map((l) => l.slug)
  const regionHubPages: MetadataRoute.Sitemap = REGION_HUB_SLUGS.map((slug) => ({
    url: `${baseUrl}/locations/${slug}`,
    lastModified: SEO_UPDATED_AT,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  // 3) 도시별 페이지 (/locations/{slug})
  // 전용 페이지가 존재하는 도시만 포함 (regionData.LIVE_CITY_SLUGS = 단일 소스)
  const liveSet = new Set(LIVE_CITY_SLUGS)

  const locationPages: MetadataRoute.Sitemap = []
  const seen = new Set<string>() // slug 중복 방지 (예: 서울·인천 '중구'가 동일 slug 'junggu')

  LOCATIONS_DATA.forEach((loc) => {
    const processCity = (city: { slug: string }) => {
      if (liveSet.has(city.slug) && !seen.has(city.slug)) {
        seen.add(city.slug)
        locationPages.push({
          url: `${baseUrl}/locations/${city.slug}`,
          lastModified: SEO_UPDATED_AT,
          changeFrequency: 'monthly',
          priority: 0.8,
        })
      }
    }

    if (loc.isGrouped && loc.groups) {
      loc.groups.forEach((group) => group.cities.forEach(processCity))
    } else if (loc.cities) {
      loc.cities.forEach(processCity)
    }
  })

  // 4) 동 상세 페이지 (/locations/{city}/{dong}) — status: ready 인 동만 (초안 제외)
  const dongPages: MetadataRoute.Sitemap = allReadyDongs()
    .filter(({ citySlug }) => liveSet.has(citySlug))
    .map(({ citySlug, dong }) => ({
      url: `${baseUrl}/locations/${citySlug}/${dong.slug}`,
      lastModified: dong.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

  // 5) 소식 상세 (/news/{id}) — src/data/news.json 단일 소스
  const newsPages: MetadataRoute.Sitemap = NEWS_ITEMS.map((n) => ({
    url: `${baseUrl}/news/${n.id}`,
    lastModified: n.date,
    changeFrequency: 'yearly',
    priority: 0.5,
  }))

  return [...staticPages, ...regionHubPages, ...locationPages, ...dongPages, ...newsPages]
} 