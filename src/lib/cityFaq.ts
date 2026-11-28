// 도시·동 페이지 표준 FAQ — 예전에는 CityPageTemplate('use client') 안에 있었는데,
// 서버 컴포넌트인 동 페이지에서도 쓰려고 일반 모듈로 옮겼다(클라이언트 모듈의 함수는 서버에서 호출할 수 없다).
import type { RegionData } from './regionData'
import { PRICE_NOTICE } from './seo'

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`

// 도시별 커스텀 FAQ가 없으면 표준 FAQ 자동 생성 (도시명·요금·동네 반영 → 중복 방지)
export function buildCityFaq(data: RegionData): { q: string; a: string }[] {
  const first = data.pricing.items[0]
  const areas = data.subAreas.slice(0, 5).join('·')
  return [
    {
      q: `${data.nameKo}에서도 스카이차를 부를 수 있나요?`,
      a: `${areas} 등 ${data.nameKo} 현장의 주소와 작업 내용을 알려주세요. 장비 일정과 진입 조건을 확인한 뒤 배차 가능 여부를 안내합니다.`,
    },
    {
      q: `${data.nameKo} 스카이차 비용은 얼마인가요?`,
      a: `${first.tonnage}은 ${first.thirtyMin ? `30분 ${won(first.thirtyMin)}, ` : ''}1시간 ${won(first.oneHour)}, 반나절 ${won(first.halfDay)}, 하루 ${won(first.fullDay)} 기준입니다. ${PRICE_NOTICE}`,
    },
    ...SERVICE_FAQ(data.phone),
  ]
}

/** 지역과 무관한 서비스 공통 FAQ (페이백·취소·앱 필요 여부) — 동 페이지 표준 FAQ로도 쓴다 */
export function SERVICE_FAQ(phone: string): { q: string; a: string }[] {
  return [
    {
      q: '5% 페이백은 어떻게 받나요?',
      a: '작업이 완료되면 이용료의 5%가 앱에 포인트로 적립됩니다. 앱에서 출금 신청하시면 등록하신 계좌로 현금으로 보내드려요.',
    },
    {
      q: '예약 취소나 변경은 어떻게 하나요?',
      a: `예약 취소·변경은 전화로만 가능합니다. 대표번호 ${phone}으로 연락 주시면 바로 처리해 드려요.`,
    },
    {
      q: '꼭 앱을 써야 하나요?',
      a: '아니요. 전화 예약도 앱과 동일하게 5% 페이백을 받으실 수 있습니다.',
    },
  ]
}
