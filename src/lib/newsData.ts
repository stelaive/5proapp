// ============================================
// 📰 소식 · 공지사항 데이터
// ============================================
// 글 내용은 src/data/news.json 에서 관리합니다. 새 소식은 JSON 배열에 항목 하나를 추가하면 됩니다.
// 목록은 date 기준 내림차순으로 자동 정렬되므로 순서는 신경 쓰지 않아도 됩니다.
// 추가한 글은 /news 목록, /news/{id} 상세 페이지, sitemap.xml, rss.xml 에 자동으로 반영됩니다.
//
// 항목 형식
//   id       (필수) URL 주소가 되는 고유값 — 영문 소문자·숫자·하이픈. 한 번 정하면 바꾸지 않습니다.
//   date     (필수) 게시일 YYYY-MM-DD
//   category (필수) '공지' | '서비스' | '점검' | '지역'
//   title    (필수) 제목
//   body     (필수) 본문 문단 배열 (한 줄 = 한 문단). 첫 문단이 요약·메타 설명으로 쓰입니다.
//   image    (선택) 현장 사진 경로. public/ 아래 파일만 — 예: "/images/gunpo/work-1.jpg"
//   imageAlt (선택) 사진 설명. 없으면 제목을 씁니다.
//   tags     (선택) 지역·키워드 태그 배열 — 예: ["군포", "간판작업"]
//
// ⚠️ 사실만 적어주세요. 확정되지 않은 정책·일정·수치, 실적·가격 과장은 올리지 않습니다.
// 형식이 틀리면 빌드가 실패하도록 아래에서 검사합니다(잘못된 글이 배포되는 것 방지).
import rawNews from '@/data/news.json'

export type NewsCategory = '공지' | '서비스' | '점검' | '지역'

export interface NewsItem {
  id: string
  date: string
  category: NewsCategory
  title: string
  body: string[]
  image?: string
  imageAlt?: string
  tags?: string[]
}

export const NEWS_CATEGORY_STYLE: Record<NewsCategory, string> = {
  공지: 'bg-orange-100 text-orange-700',
  서비스: 'bg-blue-100 text-blue-700',
  점검: 'bg-gray-200 text-gray-700',
  지역: 'bg-green-100 text-green-700',
}

const CATEGORIES = Object.keys(NEWS_CATEGORY_STYLE) as NewsCategory[]

function validate(items: unknown): NewsItem[] {
  if (!Array.isArray(items)) throw new Error('news.json: 최상위는 배열이어야 합니다')
  const ids = new Set<string>()
  return items.map((raw, i) => {
    const it = raw as Partial<NewsItem>
    const at = `news.json[${i}]${it?.id ? ` (${it.id})` : ''}`
    if (!it.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.id)) throw new Error(`${at}: id는 영문 소문자·숫자·하이픈만 쓸 수 있습니다`)
    if (ids.has(it.id)) throw new Error(`${at}: id가 중복됩니다`)
    ids.add(it.id)
    if (!it.date || !/^\d{4}-\d{2}-\d{2}$/.test(it.date)) throw new Error(`${at}: date는 YYYY-MM-DD 형식이어야 합니다`)
    if (!it.category || !CATEGORIES.includes(it.category)) throw new Error(`${at}: category는 ${CATEGORIES.join('·')} 중 하나여야 합니다`)
    if (!it.title) throw new Error(`${at}: title이 없습니다`)
    if (!Array.isArray(it.body) || it.body.length === 0 || it.body.some((p) => typeof p !== 'string' || !p.trim())) {
      throw new Error(`${at}: body는 비어 있지 않은 문단 배열이어야 합니다`)
    }
    if (it.image !== undefined && !/^\/[^\s]+\.(jpe?g|png|webp|avif)$/i.test(it.image)) {
      throw new Error(`${at}: image는 public/ 아래 사진 경로여야 합니다 (예: /images/....jpg)`)
    }
    if (it.tags !== undefined && (!Array.isArray(it.tags) || it.tags.some((t) => typeof t !== 'string' || !t.trim()))) {
      throw new Error(`${at}: tags는 문자열 배열이어야 합니다`)
    }
    return it as NewsItem
  })
}

/** 최신순으로 정렬된 소식 목록 */
export const NEWS_ITEMS: NewsItem[] = validate(rawNews).sort((a, b) => b.date.localeCompare(a.date))

/** 목록에서 가장 최근 게시일 (sitemap lastModified 등에 사용) */
export const LATEST_NEWS_DATE: string = NEWS_ITEMS[0]?.date ?? '2026-09-07'

export function getNewsItem(id: string): NewsItem | null {
  return NEWS_ITEMS.find((n) => n.id === id) ?? null
}

/** 화면 표시용 날짜 (2026. 11. 28) */
export function formatNewsDate(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${y}. ${m}. ${d}`
}
