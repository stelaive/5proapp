// 서버 컴포넌트로 유지합니다.
// 본문이 자바스크립트 실행 이후에만 보이면 검색엔진이 내용을 읽지 못할 수 있어,
// 스크롤 애니메이션·클라이언트 상태 없이 정적으로 렌더링합니다.
// 글 내용은 src/data/news.json — 목록은 첫 문단만 요약해 보여주고, 전문은 /news/{id} 상세 페이지에 둔다(중복 본문 방지).
// 각 항목의 id 앵커(/news#id)는 예전 RSS 링크 호환을 위해 유지한다.
import Image from 'next/image'
import Link from 'next/link'
import { NEWS_ITEMS, NEWS_CATEGORY_STYLE, formatNewsDate } from '@/lib/newsData'

export default function NewsPage() {
  return (
    <div className="bg-gray-50">
      {/* 상단 여백: 고정(fixed) 내비 높이(모바일 68px·데스크톱 56px)만큼 비워 제목이 내비 밑에 깔리지 않게 */}
      <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28">
        <header className="mb-8 border-b border-gray-200 pb-6">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">소식 · 공지사항</h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
            요금·정책 변경, 서비스 점검, 배차 지역 안내 등 알려드릴 내용을 이곳에 올립니다.
          </p>
        </header>

        {NEWS_ITEMS.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 bg-white px-4 py-12 text-center text-sm text-gray-500">
            아직 등록된 소식이 없습니다.
          </p>
        ) : (
          <ul className="space-y-5">
            {NEWS_ITEMS.map((item) => (
              <li
                key={item.id}
                id={item.id}
                className="scroll-mt-24 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${NEWS_CATEGORY_STYLE[item.category]}`}
                  >
                    {item.category}
                  </span>
                  <time dateTime={item.date} className="text-xs text-gray-500 sm:text-sm">
                    {formatNewsDate(item.date)}
                  </time>
                </div>

                <h2 className="mt-3 text-lg font-bold leading-snug text-gray-900 sm:text-xl">
                  <Link href={`/news/${item.id}`} className="hover:text-orange-600">
                    {item.title}
                  </Link>
                </h2>

                {item.image && (
                  <Link href={`/news/${item.id}`} className="relative mt-4 block aspect-[16/9] w-full overflow-hidden rounded-lg bg-gray-100">
                    <Image src={item.image} alt={item.imageAlt ?? item.title} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
                  </Link>
                )}

                <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">{item.body[0]}</p>

                {item.tags && item.tags.length > 0 && (
                  <ul aria-label="태그" className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 6).map((tag) => (
                      <li key={tag} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">#{tag}</li>
                    ))}
                    {item.tags.length > 6 && <li className="px-1 text-xs text-gray-500">외 {item.tags.length - 6}개</li>}
                  </ul>
                )}

                <Link href={`/news/${item.id}`} className="mt-4 inline-block text-sm font-semibold text-orange-700 hover:text-orange-800">
                  자세히 보기 →
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 rounded-xl bg-white p-5 text-center shadow-sm sm:p-6">
          <p className="text-sm text-gray-700 sm:text-base">
            궁금한 점은 언제든 문의해 주세요.
          </p>
          <a
            href="tel:1877-3924"
            data-cta-location="news_phone"
            className="mt-3 inline-block rounded-lg bg-[#F97316] px-5 py-2.5 text-base font-bold text-white transition-colors hover:bg-[#EA580C]"
          >
            1877-3924
          </a>
        </div>
      </div>
    </div>
  )
}
