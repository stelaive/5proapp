// 동 단위 SEO 데이터 타입 — 설계 정본: 5prosky-vault 08-데이터-스키마-설계 §10
// 규칙(요약): 동마다 다른 사실이 없으면 만들지 않는다. 요금 숫자는 여기에 쓰지 않는다(priceData 단일 소스).
// 발행 게이트는 scripts/check-dong.mjs 가 검사한다 (npm run check:dong).

export type BuildingProfile = 'lowrise' | 'highrise' | 'industrial' | 'mixed'

export interface Landmark {
  name: string // 실명만. '인근 상가' 같은 추상어 금지
  type: 'station' | 'commercial' | 'apartment' | 'public' | 'park' | 'industrial' | 'school'
  note?: string // 20자 이내. 진입·작업 판단에 쓰이는 것만
}

export interface DongData {
  slug: string // URL 세그먼트. 한 번 정하면 변경 금지
  name: string
  legalDongCode: string // 법정동코드 10자리
  adminDongs: string[] // 관할 행정동
  aliases?: string[]
  uniqueFact: string // 30자 이상. 동 고유 사실. 템플릿 금지
  landmarks: Landmark[] // 최소 2개
  complexes?: string[]
  buildingProfile: BuildingProfile
  narrowAlley: boolean
  obstacles?: string[]
  recommendedTonnage: string[] // defaultPriceData.equipment 값과 정확히 일치 (조인 키)
  specialWork: string[] // 2~4개
  localFaq?: { q: string; a: string }[] // 1~2개, 문장에 동 이름 포함
  updatedAt: string // YYYY-MM-DD (사이트맵 lastModified)
  status: 'draft' | 'ready' // ready만 라우트·사이트맵에 포함
  sources?: string[] // 사실 확인 출처(화면 비노출). 08 §10 정본 외 추가 필드 — 검수 추적용
}

export interface DongFile {
  citySlug: string // LIVE_CITY_SLUGS 값과 일치
  updatedAt: string
  dongs: DongData[]
}
