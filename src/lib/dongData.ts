// 동 단위 데이터 조회 — src/content/dong/{citySlug}.json 을 모아 둔다.
// 새 도시를 추가할 때는 JSON 파일을 만들고 아래 DONG_FILES 에 한 줄 추가한다.
// status === 'ready' 인 동만 라우트·사이트맵·내부링크에 노출된다(초안은 숨김).
import type { DongData, DongFile } from '@/content/dong/types'
import gunpo from '@/content/dong/gunpo.json'

const DONG_FILES: DongFile[] = [gunpo as DongFile]

const BY_CITY = new Map(DONG_FILES.map((f) => [f.citySlug, f]))

export function getReadyDongs(citySlug: string): DongData[] {
  return (BY_CITY.get(citySlug)?.dongs ?? []).filter((d) => d.status === 'ready')
}

export function getReadyDong(citySlug: string, dongSlug: string): DongData | null {
  return getReadyDongs(citySlug).find((d) => d.slug === dongSlug) ?? null
}

/** 정적 생성·사이트맵용: ready 동 전체 (도시 슬러그 포함) */
export function allReadyDongs(): { citySlug: string; dong: DongData }[] {
  return DONG_FILES.flatMap((f) => getReadyDongs(f.citySlug).map((dong) => ({ citySlug: f.citySlug, dong })))
}
