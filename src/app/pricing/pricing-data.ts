import { defaultPriceData } from '@/lib/priceData'

export const pricingEquipment = defaultPriceData.map((item, index) => ({
  ...item,
  description: [
    '소형 장비',
    '작업 높이 45m급',
    '작업 높이 54m급',
    '작업 높이 58~65m급',
    '작업 높이 75m급',
    '굴절형 장비',
    '굴절형 장비',
  ][index],
  badge: ['1–3.5t', '5t', '8t', '17t', '19t', '3t', '5t'][index],
}))

export const pricingDurations = [
  { key: 'shortTime', label: '30분', detail: '단시간' },
  { key: 'oneHour', label: '1시간', detail: '단시간' },
  { key: 'halfDay', label: '반나절', detail: '4시간' },
  { key: 'fullDay', label: '하루', detail: '8시간' },
] as const

export type PricingDuration = (typeof pricingDurations)[number]['key']

export const won = (value: number | string | undefined) =>
  typeof value === 'number' ? `${value.toLocaleString('ko-KR')}원` : value || '상담'

export const cashbackFor = (price: number) => Math.floor(price * 0.05)

/** 250000 → '25만원' (메타 설명 등 짧은 문구용) */
export const manwon = (value: number | string | undefined) =>
  typeof value === 'number' ? `${(value / 10000).toLocaleString('ko-KR')}만원` : '상담'

// 톤수별 스카이차 비용 안내 — 소제목은 검색어 그대로('5톤 스카이차 비용'), 금액은 defaultPriceData 순서와 1:1.
// 용도 설명은 가격표 description(작업 높이)과 같은 기준으로만 쓴다.
const TONNAGE_GUIDE = [
  { heading: '1톤·3.5톤 스카이차 비용', use: '골목길·저층 상가 간판, 실외기, 낮은 외벽처럼 차량 진입이 까다로운 현장에 주로 씁니다. 1톤과 3.5톤 스카이차는 같은 요금 구간입니다.' },
  { heading: '5톤 스카이차 비용', use: '작업 높이 45m급으로 아파트·중고층 건물 외벽과 높은 위치의 간판 작업에 씁니다.' },
  { heading: '8톤 스카이차 비용', use: '작업 높이 54m급으로 고층 아파트·오피스 건물 외벽 작업에 씁니다.' },
  { heading: '17톤 스카이차 비용', use: '작업 높이 58~65m급으로 고층 건물 외벽 작업에 씁니다.' },
  { heading: '19톤 스카이차 비용', use: '작업 높이 75m급으로 가장 높은 외벽 작업에 씁니다.' },
  { heading: '3톤 굴절 스카이차 비용', use: '붐이 꺾여 전선·지붕·간판 같은 장애물 너머 안쪽 위치에 접근할 때 씁니다.' },
  { heading: '5톤 굴절 스카이차 비용', use: '3톤 굴절보다 높은 위치에서 장애물 너머 작업이 필요할 때 씁니다.' },
] as const

export const tonnageCards = defaultPriceData.map((item, index) => {
  const parts = [
    typeof item.shortTime === 'number' ? `30분 ${won(item.shortTime)}` : null,
    typeof item.oneHour === 'number' ? `1시간 ${won(item.oneHour)}` : null,
    `반나절(4시간) ${won(item.halfDay)}`,
    `하루(8시간) ${won(item.fullDay)}`,
    typeof item.additional === 'number' ? `추가 시간당 ${won(item.additional)}` : '추가 시간 협의',
    typeof item.monthly === 'number' ? `월 단위 ${won(item.monthly)}` : null,
  ].filter(Boolean)
  return {
    equipment: item.equipment,
    heading: TONNAGE_GUIDE[index].heading,
    use: TONNAGE_GUIDE[index].use,
    priceLine: parts.join(' · '),
    cashback: typeof item.fullDay === 'number' ? won(cashbackFor(item.fullDay)) : '상담',
  }
})

export const appStores = {
  ios: 'https://apps.apple.com/kr/app/5-%EB%8F%8C%EB%A0%A4%EC%A3%BC%EB%8A%94-%EC%8A%A4%EC%B9%B4%EC%9D%B4%EC%B0%A8/id6747275589',
  android: 'https://play.google.com/store/apps/details?id=com.steve.kim.sadariapp',
}
