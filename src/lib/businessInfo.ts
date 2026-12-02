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
