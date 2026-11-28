import type { Metadata } from 'next'
import type { RegionData } from './regionData'

export const SITE_URL = 'https://www.5prosky.com'
export const BRAND_NAME = '5프로돌려주는스카이차'
// 최신 콘텐츠 개편일 — 가격표 개편(2026-11-10) 반영. sitemap의 lastModified 기준값으로 쓰인다.
export const SEO_UPDATED_AT = '2026-11-10'

// 대표 공유 이미지(OG/Twitter) 단일 기준.
// 루트 layout.tsx도 이 값을 그대로 쓰므로 이미지 경로는 여기 한 곳만 고치면 된다.
// 5pro-logo-main.png: 1024×1024 로고. 375×481 아이콘(sky-car-logo-icon.png)보다 해상도가 높고
// 가로/세로 비율이 SNS 카드에 무리 없이 들어가며, 나머지 페이지 layout들도 이미 이 이미지를 쓴다.
export const OG_IMAGE = '/images/5pro-logo-main.png'
export const OG_IMAGE_WIDTH = 1024
export const OG_IMAGE_HEIGHT = 1024

export function pageMetadata(title: string, description: string, path: string, keywords: string[]): Metadata {
  const sharedTitle = `${title} | ${BRAND_NAME}`
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', locale: 'ko_KR', siteName: BRAND_NAME,
      title: sharedTitle, description, url: `${SITE_URL}${path}`,
      images: [{ url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: BRAND_NAME }],
    },
    twitter: {
      card: 'summary_large_image', title: sharedTitle, description,
      images: [OG_IMAGE],
    },
  }
}

export function cityMetadata(data: RegionData): Metadata {
  const label = data.slug === 'junggu' ? '서울 중구' : data.nameShort
  // '인천 서해구'·'경기 광주'처럼 지역명에 공백이 있으면 '스카이차' 앞도 띄운다 ('인천 서해구 스카이차')
  const kw = `${label}${label.includes(' ') ? ' ' : ''}스카이차`
  const context = data.localIntro?.split('. ')[0] || `${data.subAreas.slice(0, 3).join('·')} 등 ${data.nameKo} 작업 현장을 상담합니다`
  return pageMetadata(
    `${kw} 대여 | 비용·간판작업 견적`,
    `${context}. ${data.nameKo} 스카이차 비용과 1시간·반나절·하루 요금, 간판 교체·외벽 작업에 필요한 장비와 배차 일정을 확인하세요. 상담 ${data.phone}.`,
    `/locations/${data.slug}`,
    [kw, `${data.nameKo} 스카이차 비용`, `${data.nameKo} 스카이차 대여`, `${data.nameKo} 간판작업 스카이차`, '고소작업차 임대'],
  )
}

export const HUB_CONTENT: Record<string, { label: string; description: string; advice: string }> = {
  seoul: {
    label: '서울',
    description: '서울 스카이차 대여 지역과 비용 안내. 25개 자치구의 간판작업·외벽 보수에 필요한 장비, 시간별 가격표와 견적 준비사항을 확인하세요.',
    advice: '상가 간판 교체나 주택 외벽 작업은 차량을 세울 위치와 보행자 통행 공간을 함께 확인해야 합니다. 작업할 구·동, 건물 높이, 도로 쪽 현장 사진을 준비해 주세요.',
  },
  gyeonggi: {
    label: '경기',
    description: '경기도 스카이차 대여·비용 상담. 수원·안양·군포 상세 안내와 경기 남부·북부의 배차 문의 지역, 간판작업 및 고소작업 견적 조건을 확인하세요.',
    advice: '경기 남부·북부는 현장 간 이동 거리와 장비 일정이 다를 수 있습니다. 공장·창고·상가의 정확한 주소와 차량 진입로, 작업 시간을 알려주시면 배차 가능 여부를 상담합니다.',
  },
  incheon: {
    label: '인천',
    description: '인천 스카이차 대여·비용 상담 안내. 간판 교체·외벽 작업의 높이, 진입 조건과 이용 시간에 맞는 장비 및 지역별 배차 가능 여부를 확인하세요.',
    advice: '인천은 현장 주소에 따라 이동 경로와 출입 조건을 확인해야 합니다. 섬 지역이나 출입이 제한된 시설은 이동·반입 가능 여부를 먼저 상담하고 일정을 정해 주세요.',
  },
  busan: {
    label: '부산',
    description: '부산 스카이차 대여·비용 상담. 해운대·서면·남포동 상권부터 사상·사하·강서 산업단지까지 구·군별 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '부산은 산복도로 경사지 주택가와 해안 고층 건물, 항만·산업단지가 함께 있어 현장마다 차량 진입로와 작업 높이가 다릅니다. 구·동 주소와 건물 높이, 도로 쪽 사진을 준비해 주세요.',
  },
  daegu: {
    label: '대구',
    description: '대구 스카이차 대여·비용 상담. 동성로·범어동 상권과 성서·서대구·달성 산업단지, 군위군까지 구·군별 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '도심 시장 골목과 고층 아파트, 산업단지 공장은 필요한 장비가 다릅니다. 작업할 구·동, 건물 높이와 진입로 사진을 준비해 주세요.',
  },
  ulsan: {
    label: '울산',
    description: '울산 스카이차 대여·비용 상담. 삼산동·성남동 상권과 석유화학·자동차·조선 산업 현장, 울주군까지 구·군별 장비와 견적 조건을 확인하세요.',
    advice: '울산의 공장·플랜트 현장은 출입·안전 절차가 정해진 곳이 있습니다. 현장 주소와 출입 가능 시간, 작업 높이를 먼저 알려주시면 배차 가능 여부를 상담합니다.',
  },
  daejeon: {
    label: '대전',
    description: '대전 스카이차 대여·비용 상담. 둔산동·은행동 상권과 대덕연구개발특구, 대덕구 산업단지까지 구별 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '연구기관·공공기관 건물은 출입 절차를, 원도심 상가는 통행이 적은 작업 시간을 먼저 확인해야 합니다. 구·동 주소와 건물 높이를 알려주세요.',
  },
  'gwangju-metro': {
    label: '광주',
    description: '광주 스카이차 대여·비용 상담. 2026년 7월 전남광주통합특별시로 통합된 광주 동·서·남·북·광산구의 상권과 하남산업단지까지 구별 간판작업·외벽 장비와 견적 조건을 확인하세요.',
    advice: '광주 5개 구 현장은 구·동 주소와 건물 높이, 차량 정차 위치를 알려주시면 장비와 배차 가능 여부를 안내합니다. 경기도 광주시 현장은 경기 지역의 광주시 페이지에서 확인하세요.',
  },
  sejong: {
    label: '세종',
    description: '세종 스카이차 대여·비용 상담. 정부세종청사 주변 신도시 상가·아파트와 조치원읍, 읍·면 지역의 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '세종 신도시 상가·아파트는 관리 규정상 작업 시간이 정해진 곳이 있고, 읍·면 지역은 이동 시간이 다릅니다. 동·읍·면 주소와 건물 높이를 알려주세요.',
  },
  gangwon: {
    label: '강원',
    description: '강원 스카이차 대여·비용 상담. 춘천·원주·강릉·속초 등 주요 시의 간판작업·외벽 작업 장비와 견적 조건, 이동 일정을 확인하세요.',
    advice: '강원은 산간·해안 지역이 넓어 현장까지 이동 시간과 겨울철 도로 사정이 일정에 영향을 줍니다. 시·동 주소와 건물 높이, 진입로 사진을 준비해 주세요.',
  },
  chungbuk: {
    label: '충북',
    description: '충북 스카이차 대여·비용 상담. 청주·충주·제천의 산업단지와 상권, 아파트 현장에 맞는 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '산업단지 공장은 출입 절차를, 원도심 상가는 정차 위치를 먼저 확인합니다. 시·동 주소와 작업 높이를 알려주시면 장비와 이동 일정을 안내합니다.',
  },
  chungnam: {
    label: '충남',
    description: '충남 스카이차 대여·비용 상담. 천안·아산 신도시와 서산·당진 산업단지, 보령 해안까지 주요 시의 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '충남 서해안 산업단지는 출입·안전 절차가 정해진 곳이 있고, 배편이 필요한 섬은 배차 대상에서 제외합니다. 시·동 주소와 작업 높이를 알려주세요.',
  },
  jeonbuk: {
    label: '전북',
    description: '전북 스카이차 대여·비용 상담. 전주·군산·익산 등 주요 시의 상권과 산업단지 현장에 맞는 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '한옥마을·원도심처럼 경관 규정이 있는 곳과 산업단지 공장은 확인할 사항이 다릅니다. 시·동 주소와 건물 높이, 진입로 사진을 준비해 주세요.',
  },
  jeonnam: {
    label: '전남',
    description: '전남 스카이차 대여·비용 상담(2026년 7월 전남광주통합특별시로 통합). 목포·여수·순천·나주·광양의 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '여수·광양 산업단지는 출입 절차를 먼저 확인하고, 배편이 필요한 섬은 배차 대상에서 제외합니다. 광주 5개 구 현장은 광주 페이지에서 확인하세요.',
  },
  gyeongbuk: {
    label: '경북',
    description: '경북 스카이차 대여·비용 상담. 포항·구미·경주·경산 등 주요 시의 산업단지와 상권, 아파트 현장에 맞는 장비와 견적 조건을 확인하세요.',
    advice: '철강·전자 산업단지와 발전소 등은 출입 절차가 정해진 곳이 있고, 북부 지역은 이동 시간이 깁니다. 울릉군 등 배편이 필요한 섬은 배차 대상에서 제외합니다.',
  },
  gyeongnam: {
    label: '경남',
    description: '경남 스카이차 대여·비용 상담. 창원·김해·양산과 거제·통영 조선·항구 도시까지 주요 시의 간판작업·외벽 작업 장비와 견적 조건을 확인하세요.',
    advice: '거제·통영 미륵도처럼 다리로 이어진 곳은 차량으로 이동하지만, 배편이 필요한 섬은 배차 대상에서 제외합니다. 조선소·산업단지는 출입 절차를 먼저 확인해 주세요.',
  },
}

// 세금 정책을 새로 정하지 않고 최종 견적에서 확인할 항목을 일관되게 안내한다.
export const PRICE_NOTICE = '표시 요금은 장비·이용 시간별 기준입니다. 작업 높이, 진입·주차 조건, 야간·주말 및 시간 초과에 따라 견적이 달라질 수 있습니다. 예약 전 부가세 포함 여부와 추가 비용을 구분한 최종 결제금액을 확인해 주세요.'
