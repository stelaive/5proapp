import type { Metadata } from 'next'
import { hubMetadata } from '@/lib/cityMetadata'
import Navigation from '@/components/Navigation'
import Footer from '@/components/common/Footer'
import FloatingDownload from '@/components/FloatingDownload'

type Props = { params: Promise<{ region: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  // 광역 허브가 아니면(예: /locations/gunpo/sanbon-dong 의 'gunpo') 하위 page의 메타데이터를 쓴다.
  // 여기서 notFound()를 부르면 동 페이지가 레이아웃 단계에서 404가 된다. 404 판정은 각 page가 한다.
  // 메타 문구는 lib/cityMetadata.ts의 hubMetadata 한 곳에서 만든다 (rss.xml도 같은 함수를 씀).
  return hubMetadata(region) ?? {}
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
