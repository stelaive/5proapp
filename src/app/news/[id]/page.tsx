// /news/{id} — 소식 상세 페이지 (서버 컴포넌트, 빌드 시 정적 생성)
// 글은 src/data/news.json 에서만 온다. 없는 id는 404.
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NEWS_ITEMS, NEWS_CATEGORY_STYLE, formatNewsDate, getNewsItem } from '@/lib/newsData'
import { BRAND_NAME, OG_IMAGE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_URL } from '@/lib/seo'

type Props = { params: Promise<{ id: string }> }

// news.json에 없는 주소는 만들지 않는다(404)
export const dynamicParams = false

export function generateStaticParams() {
  return NEWS_ITEMS.map((n) => ({ id: n.id }))
}

/** 메타 설명: 첫 문단을 155자 안쪽으로 */
function summary(text: string, max = 155) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const item = getNewsItem(id)
  if (!item) return {}
  const description = summary(item.body[0])
  const url = `${SITE_URL}/news/${item.id}`
  const images = item.image
    ? [{ url: item.image, alt: item.imageAlt ?? item.title }]
    : [{ url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: BRAND_NAME }]
  return {
    // /news 레이아웃이 title을 문자열로 지정해 루트의 '%s | 브랜드' 템플릿이 이 아래로 이어지지 않는다 → 완성형으로 지정
    title: { absolute: `${item.title} | ${BRAND_NAME}` },
    description,
    keywords: item.tags,
    alternates: { canonical: `/news/${item.id}` },
    openGraph: {
      type: 'article',
      locale: 'ko_KR',
      siteName: BRAND_NAME,
      title: `${item.title} | ${BRAND_NAME}`,
      description,
      url,
      publishedTime: item.date,
      section: item.category,
      tags: item.tags,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${item.title} | ${BRAND_NAME}`,
      description,
      images: images.map((i) => i.url),
    },
  }
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params
  const item = getNewsItem(id)
  if (!item) notFound()

  const url = `${SITE_URL}/news/${item.id}`
  const imageUrl = `${SITE_URL}${item.image ?? OG_IMAGE}`
  const others = NEWS_ITEMS.filter((n) => n.id !== item.id).slice(0, 3)

  // 화면에 보이는 내용(제목·날짜·본문·사진·태그·경로)과 같은 값만 넣는다
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: summary(item.body[0]),
    articleBody: item.body.join('\n'),
    datePublished: item.date,
    dateModified: item.date,
    inLanguage: 'ko-KR',
    articleSection: item.category,
    ...(item.tags?.length ? { keywords: item.tags.join(', ') } : {}),
    image: [imageUrl],
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: BRAND_NAME, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}${OG_IMAGE}` },
    },
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '소식', item: `${SITE_URL}/news` },
      { '@type': 'ListItem', position: 3, name: item.title, item: url },
    ],
  }

  return (
    <div className="bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28">
        <nav aria-label="현재 위치" className="mb-6 text-sm text-gray-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-orange-600">홈</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/news" className="hover:text-orange-600">소식</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="line-clamp-1 font-semibold text-gray-800">{item.title}</li>
          </ol>
        </nav>

        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${NEWS_CATEGORY_STYLE[item.category]}`}>
              {item.category}
            </span>
            <time dateTime={item.date} className="text-xs text-gray-500 sm:text-sm">{formatNewsDate(item.date)}</time>
          </div>
          <h1 className="mt-3 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">{item.title}</h1>

          {item.image && (
            <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-lg bg-gray-100">
              <Image src={item.image} alt={item.imageAlt ?? item.title} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
            </div>
          )}

          <div className="mt-6 space-y-4">
            {item.body.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-gray-700 sm:text-lg">{paragraph}</p>
            ))}
          </div>

          {item.tags && item.tags.length > 0 && (
            <ul aria-label="태그" className="mt-8 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">#{tag}</li>
              ))}
            </ul>
          )}
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:18773924"
            data-cta-location="news_detail_phone"
            className="tel-raw inline-flex items-center justify-center rounded-lg bg-[#F97316] px-5 py-3 font-bold text-white hover:bg-[#EA580C]"
          >
            배차·견적 상담 1877-3924
          </a>
          {item.category === '지역' && (
            <Link href="/locations" className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-800 hover:border-orange-400">
              지역별 스카이차 안내 보기
            </Link>
          )}
          <Link href="/news" className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-800 hover:border-orange-400">
            소식 목록으로
          </Link>
        </div>

        {others.length > 0 && (
          <section aria-labelledby="other-news" className="mt-10">
            <h2 id="other-news" className="text-lg font-bold text-gray-900">다른 소식</h2>
            <ul className="mt-4 space-y-3">
              {others.map((n) => (
                <li key={n.id}>
                  <Link href={`/news/${n.id}`} className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-orange-300">
                    <time dateTime={n.date} className="text-xs text-gray-500">{formatNewsDate(n.date)}</time>
                    <span className="mt-1 block font-semibold text-gray-900">{n.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
