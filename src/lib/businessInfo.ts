// 사업자 정보 — 사이트 전체 푸터에서 공통으로 사용 (한 곳에서만 수정)
// 구글 비즈니스 프로필·네이버 플레이스와 표기를 동일하게 유지할 것 (NAP 일관성)
export const BUSINESS_INFO = {
  name: '5프로돌려주는스카이차',
  representative: '이윤순',
  bizRegNo: '123-09-78838',
  phone: '1877-3924',
  textNumber: '010-2497-2433',
  // 사이트 전체(메타 설명·JSON-LD areaServed·FAQ·가격 페이지)와 같은 기준: 제주 제외
  serviceArea: '전국 출장 작업 가능 (제주 제외)',
} as const

// 공식 유튜브 채널·대표 영상 — 푸터 링크, 가격표 영상, Organization sameAs가 같이 쓴다
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@5pro_payBack_Sky'
// 네이버 스마트플레이스 — 사장님이 준 단축 링크(naver.me/FXnBDy1y)가 가리키는 플레이스 주소 (2026-12-08 확인)
export const NAVER_PLACE_URL = 'https://map.naver.com/p/entry/place/35103182'
// 구글 비즈니스 프로필 — 사장님이 준 단축 링크(maps.app.goo.gl/qn2biQUt5KE7rdpS9)의 장소 ID(0x925f8f7948154a6d)를
// 고정 주소 형식(cid)으로 바꾼 것. 단축 링크의 추적용 쿼리(skid 등)를 남기지 않는다 (2026-12-08 확인)
export const GOOGLE_BUSINESS_URL = 'https://maps.google.com/?cid=10547306603388160621'
export const YOUTUBE_PRICE_VIDEO = {
  id: '5dUt8JcFXF8',
  // 유튜브에 올라간 원래 제목을 줄인 것 (톤수별 분류·비용 안내 영상)
  title: '스카이차 비용·요금과 톤수별 분류 (1톤·3.5톤·5톤·굴절)',
  // oEmbed·영상 페이지에서 확인한 값 (2026-12-08)
  uploadDate: '2021-01-04T06:46:41-08:00',
  duration: 'PT8M58S',
} as const

// tel: 링크용 (하이픈 제거)
export const BUSINESS_PHONE_TEL = `tel:${BUSINESS_INFO.phone.replace(/-/g, '')}`

export type BusinessInfoKey = keyof typeof BUSINESS_INFO

// 푸터에 표시할 순서
export const BUSINESS_INFO_ROWS: { key: BusinessInfoKey; label: string; value: string }[] = [
  { key: 'name', label: '상호', value: BUSINESS_INFO.name },
  { key: 'representative', label: '대표', value: BUSINESS_INFO.representative },
  { key: 'bizRegNo', label: '사업자등록번호', value: BUSINESS_INFO.bizRegNo },
  { key: 'phone', label: '대표번호', value: BUSINESS_INFO.phone },
  { key: 'textNumber', label: '문자수신전용', value: BUSINESS_INFO.textNumber },
  { key: 'serviceArea', label: '서비스 지역', value: BUSINESS_INFO.serviceArea },
]
