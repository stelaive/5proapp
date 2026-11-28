import type { Metadata } from 'next'
import { HUB_CONTENT, pageMetadata } from '@/lib/seo'
import Navigation from '@/components/Navigation'
import Footer from '@/components/common/Footer'
import FloatingDownload from '@/components/FloatingDownload'

type Props = { params: Promise<{ region: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  const content = HUB_CONTENT[region]
  // 광역 허브가 아니면(예: /locations/gunpo/sanbon-dong 의 'gunpo') 하위 page의 메타데이터를 쓴다.
  // 여기서 notFound()를 부르면 동 페이지가 레이아웃 단계에서 404가 된다. 404 판정은 각 page가 한다.
  if (!content) return {}
  return pageMetadata(
    `${content.label} 스카이차 대여 | 지역별 비용·견적 안내`,
    content.description,
    `/locations/${region}`,
    [`${content.label} 스카이차`, `${content.label} 스카이차 비용`, `${content.label} 간판작업 스카이차`],
  )
}

export default function RegionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation currentPage="locations" isDarkMode />
      <main className="flex-grow">{children}</main>
      <Footer />
      <FloatingDownload />
    </div>
  )
}
