// 메인 페이지 콘텐츠 데이터 (시안: 5prosky-메인시안-v2.html)
import { PRICE_NOTICE } from '@/lib/seo'
import { BUSINESS_INFO } from '@/lib/businessInfo'
import { defaultPriceData } from '@/lib/priceData'

// 최근 현장 피드 — 실제 군포·안양 현장 사진
// ⚠️ 제목은 사진에서 보이는 범위로만 적었다. 실제 작업 내용(간판 교체 등)을 알게 되면 바꿀 것.
export const SITE_FEED = [
  { src: '/images/anyang/anyang-sky-car-apartment-work.jpg', title: '건물 외벽 고소작업', region: '안양시' },
  { src: '/images/gunpo/gunpo-sky-car-work-1.jpg', title: '유리 외벽 작업', region: '군포시' },
  { src: '/images/gunpo/gunpo-sky-car-work-2.jpg', title: '건물 외벽 작업', region: '군포시' },
  { src: '/images/gunpo/gunpo-sky-car-work-3.jpg', title: '골목 현장 작업', region: '군포시' },
  { src: '/images/gunpo/gunpo-sky-35t.jpg', title: '3.5톤 건물 전면 작업', region: '군포시' },
  { src: '/images/gunpo/신스카이/sky201.jpg', title: '신축 건물 작업', region: '군포시' },
]

// 높이 막대 — 높이(m)는 priceData 장비명 표기 기준. 높이가 없는 장비는 note로 표시
export const HEIGHT_BARS: { name: string; height?: number; label?: string; note?: string }[] = [
  { name: '1~3.5톤', note: '골목·저층 작업' },
  { name: '5톤', height: 45 },
  { name: '8톤', height: 54 },
  { name: '17톤', height: 65, label: '58~65m' },
  { name: '19톤', height: 75 },
  { name: '굴절 장비', note: '장애물 넘어 작업' },
]
export const MAX_HEIGHT = 75
export const EQUIPMENT_COUNT = defaultPriceData.length
// "○○만원부터" 한 줄용 — 가장 저렴한 기본 요금(1~3.5톤 반나절)
export const STARTING_PRICE = defaultPriceData[0].halfDay as number

// 페이백 계산기 프리셋 — 가격표에 있는 값만 사용
const [small, fiveTon, eightTon] = defaultPriceData
export const PAYBACK_PRESETS = [
  { label: '1~3.5톤 반나절', amount: small.halfDay as number },
  { label: '1~3.5톤 하루', amount: small.fullDay as number },
  { label: '5톤 하루', amount: fiveTon.fullDay as number },
  { label: '8톤 하루', amount: eightTon.fullDay as number },
]

export const STEPS = [
  { title: '전화나 앱으로 접수', body: '작업 주소, 높이, 날짜만 알려주세요.' },
  { title: '현장에 맞는 장비 배차', body: '진입로와 설치 공간까지 확인하고 보내드려요.' },
  { title: '작업 끝나면 5% 적립', body: '앱에 포인트로 쌓이고, 출금 신청하면 계좌로 들어가요.' },
]

// 고객센터(/support)·지역 페이지 FAQ와 같은 운영 기준으로 맞춤 (2026-12-02 검수)
export const HOME_FAQS = [
  {
    q: '5% 페이백은 언제, 어떻게 받나요?',
    a: '작업이 완료되면 이용료의 5%가 앱에 포인트로 적립됩니다. 앱에서 출금 신청하시면 등록하신 계좌로 현금으로 보내드려요.',
  },
  {
    q: '꼭 앱을 써야 하나요?',
    a: '예약은 전화로 하셔도 됩니다. 앱 예약과 똑같이 5%가 적립돼요. 다만 페이백은 앱 포인트로 쌓이고 출금 신청도 앱에서 하므로, 현금으로 받으시려면 앱 설치가 필요합니다.',
  },
  {
    q: '요금이 부르는 대로 바뀌진 않나요?',
    a: PRICE_NOTICE,
  },
  {
    q: '어느 지역까지 출동하나요?',
    a: '제주도와 배편이 필요한 섬을 제외한 전국 어디든 24시간 출동합니다. 지역과 상황에 따라 배차 시간이 달라질 수 있으니, 급하실 때는 전화로 문의해 주세요.',
  },
  {
    q: '어떤 장비를 불러야 할지 모르겠어요.',
    a: `작업 주소와 높이, 건물 앞 사진을 보내주시면 맞는 장비를 골라드려요. 문자 ${BUSINESS_INFO.textNumber}으로 사진을 보내셔도 됩니다.`,
  },
  {
    q: '예약 취소나 변경은 어떻게 하나요?',
    a: '예약 취소·변경은 전화로만 가능합니다. 대표번호로 연락 주시면 바로 처리해 드려요. 자세한 취소 규정은 예약 시 안내해 드립니다.',
  },
]
