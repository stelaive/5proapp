import { PRICE_NOTICE } from './seo'

// 지역별 상세 데이터 구조 (PRD 기반)

export interface City {
  name: string;
  slug: string;
}

export interface RegionGroup {
  name: string;
  description: string;
  cities: City[];
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  isGrouped: boolean;
  groups?: RegionGroup[];
  cities?: City[];
}

export interface PricingItem {
  tonnage: string;
  thirtyMin?: number; // 30분 최소요금 (해당 차종만)
  oneHour: number; // 1시간
  additionalHour?: number; // 추가 시간당 (1톤/3.5톤만)
  halfDay: number; // 반나절 (4시간)
  fullDay: number; // 하루 (8시간)
}

export interface TonnageGuide {
  ton: string;
  examples: string[];
}

export interface BookingStep {
  step: number;
  title: string;
  description: string;
}

export interface RegionData {
  slug: string;
  name: string;
  nameKo: string;
  /**
   * 타이틀/키워드용 축약명 (구·시 접미사 제거).
   * SEO 키워드는 붙여쓰기 형태로 노출됨: `${nameShort}스카이차` → "강남스카이차", "서초스카이차".
   * 자연스러운 문장에는 nameKo(강남구/수원시)를 그대로 사용.
   */
  nameShort: string;
  subAreas: string[];
  phone: string;
  
  hero: {
    headline: string;
    subCopy: string;
  };
  
  pricing: {
    items: PricingItem[];
    notice: string;
  };
  
  tonnageGuide: TonnageGuide[];
  
  bookingSteps: BookingStep[];
  
  trust: {
    insurance: boolean;
    businessLicense: string;
    driverExperience: string;
    equipmentCheck: string;
  };
  
  footerNotice: {
    exclusion: string;
  };

  // 선택: 작업 사례 갤러리 (이미지가 있는 도시만)
  gallery?: {
    src: string;
    alt: string;
    location?: string;
    date?: string;
    category?: string;
  }[];

  // 선택: 도시별 커스텀 FAQ (없으면 템플릿이 표준 FAQ 자동 생성)
  faq?: { q: string; a: string }[];

  // 선택: 구별 로컬 서술 1~2문장 (히어로 아래 노출 + 메타 description 차별화용).
  // 지역 고유 특성을 담아 이름-치환 중복을 해소하고 AEO/GEO 인용 가능성을 높임.
  localIntro?: string;

  // 선택: 구별 특화 FAQ (표준 FAQ 앞에 병합됨)
  localFaq?: { q: string; a: string }[];

  // 선택: 인근 지역 상세 페이지 slug (본문 '인근 지역 스카이차' 내부 링크).
  // 없으면 템플릿이 같은 광역 안의 다른 시·구를 대신 링크한다.
  nearby?: string[];
}

// 상위 레벨 로케이션 데이터 (기존 locationsData.ts 통합)
export const LOCATIONS_DATA: Location[] = [
  {
    id: 'seoul',
    name: '서울특별시',
    slug: 'seoul',
    isGrouped: false,
    cities: [
      { name: '강남구', slug: 'gangnam' },
      { name: '강동구', slug: 'gangdong' },
      { name: '강북구', slug: 'gangbuk' },
      { name: '강서구', slug: 'gangseo' },
      { name: '관악구', slug: 'gwanak' },
      { name: '광진구', slug: 'gwangjin' },
      { name: '구로구', slug: 'guro' },
      { name: '금천구', slug: 'geumcheon' },
      { name: '노원구', slug: 'nowon' },
      { name: '도봉구', slug: 'dobong' },
      { name: '동대문구', slug: 'dongdaemun' },
      { name: '동작구', slug: 'dongjak' },
      { name: '마포구', slug: 'mapo' },
      { name: '서대문구', slug: 'seodaemun' },
      { name: '서초구', slug: 'seocho' },
      { name: '성동구', slug: 'seongdong' },
      { name: '성북구', slug: 'seongbuk' },
      { name: '송파구', slug: 'songpa' },
      { name: '양천구', slug: 'yangcheon' },
      { name: '영등포구', slug: 'yeongdeungpo' },
      { name: '용산구', slug: 'yongsan' },
      { name: '은평구', slug: 'eunpyeong' },
      { name: '종로구', slug: 'jongno' },
      { name: '중구', slug: 'junggu' },
      { name: '중랑구', slug: 'jungnang' },
    ],
  },
  {
    id: 'gyeonggi',
    name: '경기도',
    slug: 'gyeonggi',
    isGrouped: true,
    groups: [
      {
        name: '경기 남부',
        description: '대한민국 산업과 경제의 중심, 경기 남부의 모든 현장을 5프로가 책임집니다.',
        cities: [
          { name: '과천시', slug: 'gwacheon' },
          { name: '광명시', slug: 'gwangmyeong' },
          { name: '광주시', slug: 'gwangju' },
          { name: '군포시', slug: 'gunpo' },
          { name: '부천시', slug: 'bucheon' },
          { name: '성남시', slug: 'seongnam' },
          { name: '수원시', slug: 'suwon' },
          { name: '시흥시', slug: 'siheung' },
          { name: '안산시', slug: 'ansan' },
          { name: '안성시', slug: 'anseong' },
          { name: '안양시', slug: 'anyang' },
          { name: '양평군', slug: 'yangpyeong' },
          { name: '여주시', slug: 'yeoju' },
          { name: '오산시', slug: 'osan' },
          { name: '용인시', slug: 'yongin' },
          { name: '의왕시', slug: 'uiwang' },
          { name: '이천시', slug: 'icheon' },
          { name: '평택시', slug: 'pyeongtaek' },
          { name: '하남시', slug: 'hanam' },
          { name: '화성시', slug: 'hwaseong' },
        ].sort((a, b) => a.name.localeCompare(b.name, 'ko')),
      },
      {
        name: '경기 북부',
        description: '무한한 가능성의 땅, 경기 북부의 성장에 5프로가 함께합니다.',
        cities: [
          { name: '가평군', slug: 'gapyeong' },
          { name: '고양시', slug: 'goyang' },
          { name: '구리시', slug: 'guri' },
          { name: '김포시', slug: 'gimpo' },
          { name: '남양주시', slug: 'namyangju' },
          { name: '동두천시', slug: 'dongducheon' },
          { name: '양주시', slug: 'yangju' },
          { name: '연천군', slug: 'yeoncheon' },
          { name: '의정부시', slug: 'uijeongbu' },
          { name: '파주시', slug: 'paju' },
          { name: '포천시', slug: 'pocheon' },
        ].sort((a, b) => a.name.localeCompare(b.name, 'ko')),
      },
    ],
  },
  {
    id: 'incheon',
    name: '인천광역시',
    slug: 'incheon',
    isGrouped: false,
    cities: [
      // 2026-07-01 행정체제 개편 반영 (2군 8구 → 2군 9구):
      //   중구 내륙 + 동구 → 제물포구, 중구 영종·용유 → 영종구,
      //   서구 아라뱃길 북쪽 → 검단구, 남은 서구 → 서해구(명칭 변경)
      { name: '제물포구', slug: 'jemulpogu' },
      { name: '영종구', slug: 'yeongjonggu' },
      { name: '미추홀구', slug: 'michuholgu' },
      { name: '연수구', slug: 'yeonsugu' },
      { name: '남동구', slug: 'namdonggu' },
      { name: '부평구', slug: 'bupyeonggu' },
      { name: '계양구', slug: 'gyeyanggu' },
      { name: '서해구', slug: 'seohaegu' },
      { name: '검단구', slug: 'geomdangu' },
      { name: '강화군', slug: 'ganghwagun' },
      // 옹진군(ongjingun)은 섬 지역 실배차가 어려워 2026-11 제외 — next.config.js에서 /locations/incheon 으로 308
    ],
  },
  // ---- 지방 광역 (2026-11 추가) — 상위 행정명(광역시/통합특별시)은 쓰지 않는 중립 표기.
  //      광주는 2026-07-01 전남광주통합특별시로 통합됨. 허브 slug 'gwangju-metro'는 경기 광주시('gwangju')와 분리.
  //      구·군 slug는 '{지역}-{구}' 형식으로 서울(junggu·gangseo)·경기(gwangju)와 겹치지 않게 한다.
  {
    id: 'busan',
    name: '부산',
    slug: 'busan',
    isGrouped: false,
    cities: [
      { name: '중구', slug: 'busan-junggu' },
      { name: '서구', slug: 'busan-seogu' },
      { name: '동구', slug: 'busan-donggu' },
      { name: '영도구', slug: 'busan-yeongdogu' },
      { name: '부산진구', slug: 'busan-busanjingu' },
      { name: '동래구', slug: 'busan-dongnaegu' },
      { name: '남구', slug: 'busan-namgu' },
      { name: '북구', slug: 'busan-bukgu' },
      { name: '해운대구', slug: 'busan-haeundaegu' },
      { name: '사하구', slug: 'busan-sahagu' },
      { name: '금정구', slug: 'busan-geumjeonggu' },
      { name: '강서구', slug: 'busan-gangseogu' },
      { name: '연제구', slug: 'busan-yeonjegu' },
      { name: '수영구', slug: 'busan-suyeonggu' },
      { name: '사상구', slug: 'busan-sasanggu' },
      { name: '기장군', slug: 'busan-gijanggun' },
    ],
  },
  {
    id: 'daegu',
    name: '대구',
    slug: 'daegu',
    isGrouped: false,
    cities: [
      { name: '중구', slug: 'daegu-junggu' },
      { name: '동구', slug: 'daegu-donggu' },
      { name: '서구', slug: 'daegu-seogu' },
      { name: '남구', slug: 'daegu-namgu' },
      { name: '북구', slug: 'daegu-bukgu' },
      { name: '수성구', slug: 'daegu-suseonggu' },
      { name: '달서구', slug: 'daegu-dalseogu' },
      { name: '달성군', slug: 'daegu-dalseonggun' },
      { name: '군위군', slug: 'daegu-gunwigun' },
    ],
  },
  {
    id: 'ulsan',
    name: '울산',
    slug: 'ulsan',
    isGrouped: false,
    cities: [
      { name: '중구', slug: 'ulsan-junggu' },
      { name: '남구', slug: 'ulsan-namgu' },
      { name: '동구', slug: 'ulsan-donggu' },
      { name: '북구', slug: 'ulsan-bukgu' },
      { name: '울주군', slug: 'ulsan-uljugun' },
    ],
  },
  {
    id: 'daejeon',
    name: '대전',
    slug: 'daejeon',
    isGrouped: false,
    cities: [
      { name: '동구', slug: 'daejeon-donggu' },
      { name: '중구', slug: 'daejeon-junggu' },
      { name: '서구', slug: 'daejeon-seogu' },
      { name: '유성구', slug: 'daejeon-yuseonggu' },
      { name: '대덕구', slug: 'daejeon-daedeokgu' },
    ],
  },
  {
    id: 'gwangju-metro',
    name: '광주',
    slug: 'gwangju-metro',
    isGrouped: false,
    cities: [
      { name: '동구', slug: 'gwangju-donggu' },
      { name: '서구', slug: 'gwangju-seogu' },
      { name: '남구', slug: 'gwangju-namgu' },
      { name: '북구', slug: 'gwangju-bukgu' },
      { name: '광산구', slug: 'gwangju-gwangsangu' },
    ],
  },
  {
    id: 'sejong',
    name: '세종',
    slug: 'sejong',
    isGrouped: false,
    cities: [
      { name: '세종시', slug: 'sejong-si' },
    ],
  },
  // ---- 비수도권 도 (2026-11 추가) — 주요 '시'만. 특별자치도·통합특별시 명칭 대신 중립 표기(강원·전북·전남…).
  //      섬 기준: 다리·터널로 이어진 곳은 포함, 배편이 필요한 섬은 제외(제주·울릉 제외).
  {
    id: 'gangwon',
    name: '강원',
    slug: 'gangwon',
    isGrouped: false,
    cities: [
      { name: '춘천시', slug: 'chuncheon' },
      { name: '원주시', slug: 'wonju' },
      { name: '강릉시', slug: 'gangneung' },
      { name: '동해시', slug: 'donghae' },
      { name: '태백시', slug: 'taebaek' },
      { name: '속초시', slug: 'sokcho' },
      { name: '삼척시', slug: 'samcheok' },
    ],
  },
  {
    id: 'chungbuk',
    name: '충북',
    slug: 'chungbuk',
    isGrouped: false,
    cities: [
      { name: '청주시', slug: 'cheongju' },
      { name: '충주시', slug: 'chungju' },
      { name: '제천시', slug: 'jecheon' },
    ],
  },
  {
    id: 'chungnam',
    name: '충남',
    slug: 'chungnam',
    isGrouped: false,
    cities: [
      { name: '천안시', slug: 'cheonan' },
      { name: '공주시', slug: 'gongju' },
      { name: '보령시', slug: 'boryeong' },
      { name: '아산시', slug: 'asan' },
      { name: '서산시', slug: 'seosan' },
      { name: '논산시', slug: 'nonsan' },
      { name: '계룡시', slug: 'gyeryong' },
      { name: '당진시', slug: 'dangjin' },
    ],
  },
  {
    id: 'jeonbuk',
    name: '전북',
    slug: 'jeonbuk',
    isGrouped: false,
    cities: [
      { name: '전주시', slug: 'jeonju' },
      { name: '군산시', slug: 'gunsan' },
      { name: '익산시', slug: 'iksan' },
      { name: '정읍시', slug: 'jeongeup' },
      { name: '남원시', slug: 'namwon' },
      { name: '김제시', slug: 'gimje' },
    ],
  },
  {
    id: 'jeonnam',
    name: '전남',
    slug: 'jeonnam',
    isGrouped: false,
    cities: [
      { name: '목포시', slug: 'mokpo' },
      { name: '여수시', slug: 'yeosu' },
      { name: '순천시', slug: 'suncheon' },
      { name: '나주시', slug: 'naju' },
      { name: '광양시', slug: 'gwangyang' },
    ],
  },
  {
    id: 'gyeongbuk',
    name: '경북',
    slug: 'gyeongbuk',
    isGrouped: false,
    cities: [
      { name: '포항시', slug: 'pohang' },
      { name: '경주시', slug: 'gyeongju' },
      { name: '김천시', slug: 'gimcheon' },
      { name: '안동시', slug: 'andong' },
      { name: '구미시', slug: 'gumi' },
      { name: '영주시', slug: 'yeongju' },
      { name: '영천시', slug: 'yeongcheon' },
      { name: '상주시', slug: 'sangju' },
      { name: '문경시', slug: 'mungyeong' },
      { name: '경산시', slug: 'gyeongsan' },
    ],
  },
  {
    id: 'gyeongnam',
    name: '경남',
    slug: 'gyeongnam',
    isGrouped: false,
    cities: [
      { name: '창원시', slug: 'changwon' },
      { name: '진주시', slug: 'jinju' },
      { name: '통영시', slug: 'tongyeong' },
      { name: '사천시', slug: 'sacheon' },
      { name: '김해시', slug: 'gimhae' },
      { name: '밀양시', slug: 'miryang' },
      { name: '거제시', slug: 'geoje' },
      { name: '양산시', slug: 'yangsan' },
    ],
  },
];

// 강남구 데이터
export const GANGNAM_DATA: RegionData = {
  slug: 'gangnam',
  name: 'Gangnam',
  nameKo: '강남구',
  nameShort: '강남',
  subAreas: ['신사동', '논현동', '압구정동', '청담동', '삼성동', '역삼동', '대치동', '도곡동', '개포동', '일원동', '수서동', '세곡동'],
  phone: '1877-3924',
  
  hero: {
    headline: '강남구 스카이차',
    subCopy: '신사·논현·역삼동 전 지역 30분 내 배차'
  },
  
  pricing: {
    items: [
      {
        // 공식 요금표(src/lib/priceData.ts defaultPriceData)와 값을 일치시킬 것.
        // 여기서 어긋나면 /pricing 과 지역 페이지가 서로 다른 가격을 고지하게 된다.
        tonnage: '1톤 / 3.5톤',
        thirtyMin: 200000,
        oneHour: 250000,
        additionalHour: 150000,
        halfDay: 350000,
        fullDay: 550000
      },
      { 
        tonnage: '5톤', 
        thirtyMin: 300000,
        oneHour: 300000,
        additionalHour: 200000,
        halfDay: 450000, 
        fullDay: 650000 
      }
    ],
    notice: PRICE_NOTICE
  },
  
  tonnageGuide: [
    { ton: '1톤', examples: ['소형 간판', '실외기', '좁은 골목'] },
    { ton: '3.5톤', examples: ['아파트 외벽', '유리 작업', '중형 공사'] },
    { ton: '5톤', examples: ['고층 외벽', '무거운 자재', '대형 현장'] }
  ],
  
  bookingSteps: [
    { 
      step: 1, 
      title: '위치/층수 확인', 
      description: '정확한 주소와 작업 높이를 알려주세요.' 
    },
    { 
      step: 2, 
      title: '맞춤 견적 상담', 
      description: '작업 내용에 맞는 최적의 장비와 요금을 안내합니다.' 
    },
    { 
      step: 3, 
      title: '확정 및 출동', 
      description: '상담 완료 즉시 가장 가까운 기사가 배차됩니다.' 
    }
  ],
  
  trust: {
    insurance: true,
    businessLicense: '등록 완료',
    driverExperience: '10년 이상',
    equipmentCheck: '매일 점검'
  },
  
  footerNotice: {
    exclusion: '취소/부분취소/추가비 제외 가능'
  },
  localIntro: '강남구 테헤란로 오피스와 신사·압구정 상권의 간판 교체·외벽 보수용 스카이차를 상담합니다. 역삼·삼성·논현동 등의 현장 높이와 차량 설치 여건을 확인해 장비와 배차 가능 일정을 안내합니다.',
  localFaq: [
    { q: '강남 테헤란로 오피스 빌딩 간판·외벽 작업도 가능한가요?', a: '네. 고층 상업빌딩이 많은 강남 특성상 5톤 굴절 등 고소 장비를 상시 운용합니다. 건물 높이와 주소를 알려주시면 적합한 톤수로 배차합니다.' }
  ],
  gallery: [
    { src: '/images/sky-car-visual-3.png', alt: '강남구 삼성동 빌딩 외벽 보수 작업', location: '강남구 삼성동', category: '외벽보수' },
    { src: '/images/sky-car-visual-4.png', alt: '강남구 역삼동 상가 간판 교체 작업', location: '강남구 역삼동', category: '간판교체' }
  ]
};

// 서초구 데이터
export const SEOCHO_DATA: RegionData = {
  ...GANGNAM_DATA,
  slug: 'seocho',
  name: 'Seocho',
  nameKo: '서초구',
  nameShort: '서초',
  subAreas: [
    '서초1동', '서초2동', '서초3동', '서초4동',
    '잠원동',
    '반포본동', '반포1동', '반포2동', '반포3동', '반포4동',
    '방배본동', '방배1동', '방배2동', '방배3동', '방배4동',
    '양재1동', '양재2동',
    '내곡동',
  ],
  hero: {
    headline: '서초 스카이차',
    subCopy: '서초·잠원·반포·방배·양재동 전 지역 30분 내 배차',
  },
  localIntro: '서초구는 서초동 법조타운과 강남대로 상권, 반포·잠원 대단지 아파트가 어우러진 지역으로 상가 간판부터 아파트 외벽까지 작업 범위가 넓습니다. 방배·양재·내곡동까지 서초 전역에 현장 여건에 맞는 스카이차를 신속 배차합니다.',
  localFaq: [
    { q: '서초 반포·잠원 대단지 아파트 외벽 작업이 가능한가요?', a: '네. 대단지 아파트는 단지 내 진입로·주차 여건 확인 후 적합한 톤수로 배차합니다. 동·호수와 작업 높이를 미리 알려주시면 준비가 빠릅니다.' }
  ],
  gallery: undefined, // 서초 전용 이미지 준비되면 추가 (강남 갤러리 상속 방지)
};

// 안양시 데이터
export const ANYANG_DATA: RegionData = {
  ...GANGNAM_DATA,
  slug: 'anyang',
  name: 'Anyang',
  nameKo: '안양시',
  nameShort: '안양',
  subAreas: ['안양동', '석수동', '박달동', '비산동', '관양동', '평촌동', '호계동'],
  hero: {
    headline: '안양 스카이차',
    subCopy: '동안구·만안구 전 지역 신속 배차'
  },
  localIntro: '안양시는 평촌신도시 아파트 단지와 범계역·평촌역 상권이 있는 동안구, 안양역·안양1번가 원도심과 석수·박달동 주거지가 있는 만안구로 나뉩니다. 안양1번가·범계 로데오 상가 간판은 통행이 적은 시간대에 1톤~3.5톤으로, 평촌 고층 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 안양스카이차는 박달·석수동 경사지 주택가처럼 진입이 까다로운 곳은 3.5톤 스카이차가 들어갈 수 있는지부터 확인합니다.',
  localFaq: [
    { q: '안양 상가 간판 교체 견적에 필요한 정보는 무엇인가요?', a: '동안구·만안구의 정확한 주소, 간판 높이, 건물 앞 차량 설치 공간과 작업 시간을 알려주세요. 간판 시공 범위와 장비 대여 범위를 구분해 상담합니다.' },
    { q: '안양 평촌 아파트 외벽 보수는 몇 톤 스카이차가 필요한가요?', a: '평촌 단지는 고층이 많아 작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 동·호수와 작업 위치, 단지 안 차량 설치 공간을 알려주시면 맞는 장비와 일정을 안내합니다.' },
  ],
  nearby: ['gunpo', 'uiwang', 'gwacheon', 'gwangmyeong', 'geumcheon'],
  gallery: [
    { src: '/images/anyang/anyang-sky-car-apartment-work.jpg', alt: '안양시 아파트 외벽 고소작업', location: '안양시', category: '아파트 작업' },
    { src: '/images/anyang/anyang-sky-car-day-work.png', alt: '안양시 주간 스카이차 현장 작업', location: '안양시', category: '주간 작업' },
    { src: '/images/anyang/anyang-sky-car-night-work.png', alt: '안양시 야간 스카이차 긴급 작업', location: '안양시', category: '야간 작업' }
  ]
};

// 수원시 데이터
export const SUWON_DATA: RegionData = {
  ...GANGNAM_DATA,
  slug: 'suwon',
  name: 'Suwon',
  nameKo: '수원시',
  nameShort: '수원',
  subAreas: ['인계동', '영통동', '매탄동', '권선동', '세류동', '팔달로', '정자동', '조원동', '광교'],
  hero: {
    headline: '수원 스카이차',
    subCopy: '영통·팔달·권선·장안구 전 지역 대응'
  },
  localIntro: '수원시는 수원화성과 행궁동 일대 문화재 구역, 인계동 나혜석거리·수원시청 상권, 영통구 광교신도시와 매탄동 삼성전자 디지털시티가 함께 있는 도시입니다. 화성 성곽 주변처럼 경관 규정이 있는 구역은 작업 가능 여부를 먼저 확인하고, 인계동·영통 상가 간판은 1톤~3.5톤, 광교 고층 아파트·오피스텔 외벽은 8톤(54m) 이상으로 상담합니다. 수원스카이차는 권선·세류동 다세대 주택가처럼 좁은 길은 3.5톤 스카이차로, 공장·창고 외벽은 5톤 스카이차로 나눠 안내합니다.',
  localFaq: [
    { q: '수원에서 스카이차 비용을 상담하려면 무엇을 알려줘야 하나요?', a: '영통·팔달·권선·장안구 중 작업 주소와 희망 날짜, 작업 높이와 이용 시간을 알려주세요. 진입로와 건물 전면 사진이 있으면 현장 조건에 맞는 장비 확인에 도움이 됩니다.' },
    { q: '수원 행궁동·화성 성곽 주변 상가 간판도 작업할 수 있나요?', a: '행궁동 일대는 문화재 주변 경관 관리 구역이라 간판 규격과 작업 방식에 제한이 있을 수 있습니다. 간판 허가 여부를 먼저 확인하신 뒤 주소와 간판 높이를 알려주시면 골목 폭에 맞는 소형 장비와 일정을 안내합니다.' },
  ],
  nearby: ['yongin', 'hwaseong', 'uiwang', 'osan', 'ansan'],
  gallery: undefined // 수원 전용 이미지 준비되면 추가 (강남 갤러리 상속 방지)
};

// 군포시 데이터
export const GUNPO_DATA: RegionData = {
  ...GANGNAM_DATA,
  slug: 'gunpo',
  name: 'Gunpo',
  nameKo: '군포시',
  nameShort: '군포',
  subAreas: ['산본동', '금정동', '당동', '당정동', '부곡동', '대야미동', '오금동', '수리동'],
  hero: {
    headline: '군포 스카이차',
    subCopy: '산본·금정 전 지역 30분 내 도착'
  },
  localIntro: '군포시는 1기 신도시인 산본동 아파트 단지와 산본역 로데오거리 상권, 금정역 환승 상권, 당정동·부곡동 일대 공장·물류 지역이 함께 있는 도시입니다. 산본 중심상가 간판은 보행자가 적은 시간대에 1톤~3.5톤으로, 당정·부곡동 공장·창고 외벽은 높이에 따라 5톤(45m)부터 상담합니다. 군포스카이차는 대야미동·속달동 마을 주택가처럼 길이 좁은 현장도 사전에 진입로를 확인해 3.5톤 스카이차 투입 여부를 안내합니다.',
  localFaq: [
    { q: '군포 산본 상가 간판작업은 어떻게 예약하나요?', a: '작업 주소, 간판 위치와 높이, 희망 작업 시간을 알려주세요. 상가 앞 보행자 통행과 차량 설치 공간을 함께 확인한 뒤 배차 가능 일정과 비용을 안내합니다.' },
    { q: '군포 산본 1기 신도시 아파트 외벽 보수는 어떤 장비가 맞나요?', a: '산본 단지는 대부분 고층이라 작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 단지 내 차량 설치 위치와 지하주차장 상부 여부, 관리사무소 작업 허용 시간을 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['anyang', 'uiwang', 'ansan', 'suwon', 'siheung'],
  gallery: [
    { src: '/images/gunpo-sky-car-signboard-installation.png', alt: '군포시 산본 간판 설치 고소작업', location: '군포시 산본', category: '간판설치' }
  ]
};

// 서울 자치구 팩토리 — 강남 데이터를 기반으로 구별 이름/동리스트/로컬콘텐츠 교체.
// nameShort: 타이틀 키워드용 축약명(구 제거). 단, '중구'는 '중' 단독이 어색해 그대로 유지.
// extra: localIntro·localFaq 등 구별 고유 콘텐츠(이름-치환 중복 해소용).
function makeSeoulGu(
  slug: string,
  nameKo: string,
  nameShort: string,
  subAreas: string[],
  extra?: Partial<RegionData>
): RegionData {
  return {
    ...GANGNAM_DATA,
    slug,
    name: slug,
    nameKo,
    nameShort,
    subAreas,
    hero: {
      headline: `${nameShort} 스카이차`,
      subCopy: `${subAreas.slice(0, 4).join('·')} 등 ${nameKo} 전 지역 신속 배차`,
    },
    gallery: undefined, // 구별 전용 이미지 준비되면 추가 (강남 갤러리 상속 방지)
    ...extra,
  };
}

// 서울 나머지 23개 자치구 (강남·서초 제외) — 각 구 실제 지역 특성 기반 로컬 콘텐츠 포함
export const GANGDONG_DATA = makeSeoulGu('gangdong', '강동구', '강동', ['천호동', '성내동', '길동', '둔촌동', '암사동', '명일동', '고덕동', '상일동', '강일동'], {
  localIntro: '강동구는 고덕·둔촌 대규모 재건축 아파트와 천호 상권이 함께 있어 신축 현장의 자재 양중부터 상가 간판 작업까지 수요가 다양합니다. 암사·명일·길동 등 강동 전역에 현장 여건에 맞는 스카이차를 신속 배차합니다.',
  localFaq: [{ q: '강동 고덕·둔촌 재건축 현장에도 스카이차를 부를 수 있나요?', a: '네. 신축·재건축 현장의 외벽·자재 작업에 맞춰 톤수를 배차합니다. 현장 진입 여건을 알려주시면 적합한 장비로 출동합니다.' }],
});
export const GANGBUK_DATA = makeSeoulGu('gangbuk', '강북구', '강북', ['미아동', '수유동', '번동', '우이동', '삼양동', '송중동', '송천동', '삼각산동', '인수동'], {
  localIntro: '강북구는 미아 상권과 수유·번동 일대 다세대·저층 주택가가 밀집한 지역입니다. 좁은 골목이 많아 1톤·3.5톤 소형 스카이차가 유리하며, 우이·인수동까지 신속 배차합니다.',
  localFaq: [{ q: '강북 수유동 좁은 주택가 골목에도 스카이차 진입이 되나요?', a: '네. 골목이 좁은 현장은 1톤·3.5톤 소형 장비로 대응합니다. 주소를 알려주시면 진입 가능 여부를 사전에 확인해 드립니다.' }],
});
export const GANGSEO_DATA = makeSeoulGu('gangseo', '강서구', '강서', ['화곡동', '염창동', '등촌동', '가양동', '발산동', '우장산동', '공항동', '방화동'], {
  localIntro: '강서구는 마곡 오피스단지와 화곡동 빌라 밀집지역, 김포공항이 함께 있는 지역입니다. 마곡 신축 빌딩부터 화곡 다세대까지 현장 성격이 다양해 톤수별 장비를 폭넓게 운용합니다.',
  localFaq: [{ q: '강서 마곡지구 오피스 빌딩 외벽 작업도 가능한가요?', a: '네. 마곡 일대 중·고층 빌딩은 5톤 굴절 등 고소 장비로 대응합니다. 건물 높이를 알려주시면 적합한 톤수로 배차합니다.' }],
});
export const GWANAK_DATA = makeSeoulGu('gwanak', '관악구', '관악', ['보라매동', '낙성대동', '청룡동', '은천동', '인헌동', '서원동', '신림동', '신사동', '조원동', '대학동'], {
  localIntro: '관악구는 신림·봉천 일대 원룸과 다세대 주택이 빽빽하게 들어선 지역으로, 좁은 경사로가 많아 소형 스카이차 수요가 높습니다. 낙성대·서원·신사동까지 관악 전역에 신속 대응합니다.',
  localFaq: [{ q: '관악 신림동 언덕·좁은 골목 현장도 작업이 되나요?', a: '네. 경사와 골목이 많은 관악 특성에 맞춰 1톤·3.5톤 소형 장비로 대응합니다. 현장 사진을 보내주시면 진입 가능 여부를 확인해 드립니다.' }],
});
export const GWANGJIN_DATA = makeSeoulGu('gwangjin', '광진구', '광진', ['화양동', '군자동', '중곡동', '능동', '구의동', '광장동', '자양동'], {
  localIntro: '광진구는 건대입구 상권과 자양·구의동 아파트, 성수와 인접한 상업지역이 어우러진 곳입니다. 상가 간판 교체부터 아파트 외벽까지 광진 전역에 신속 배차합니다.',
  localFaq: [{ q: '광진 건대 상권 상가 간판 작업이 가능한가요?', a: '네. 유동인구가 많은 건대 일대는 작업 시간대 조율이 중요해, 예약 시 원하시는 시간을 알려주시면 맞춰 배차합니다.' }],
});
export const GURO_DATA = makeSeoulGu('guro', '구로구', '구로', ['구로동', '신도림동', '가리봉동', '고척동', '개봉동', '오류동', '수궁동', '항동'], {
  localIntro: '구로구는 구로디지털단지의 지식산업센터와 신도림 상권이 밀집한 지역으로, 고층 업무빌딩 외벽·간판 작업 수요가 많습니다. 개봉·고척·오류동까지 구로 전역에 대응합니다.',
  localFaq: [{ q: '구로디지털단지 지식산업센터 고층 작업도 되나요?', a: '네. 고층 업무빌딩은 5톤 굴절 등 고소 장비로 대응합니다. 층수와 주소를 알려주시면 적합한 톤수를 배차합니다.' }],
});
export const GEUMCHEON_DATA = makeSeoulGu('geumcheon', '금천구', '금천', ['가산동', '독산동', '시흥동'], {
  localIntro: '금천구는 가산디지털단지의 지식산업센터·패션아울렛과 독산동 주거지가 공존하는 지역입니다. 대형 상업시설 간판부터 주택가 작업까지 금천 전역에 신속 배차합니다.',
  localFaq: [{ q: '가산디지털단지 대형 건물 간판·외벽 작업이 가능한가요?', a: '네. 가산 일대 대형 지식산업센터·아울렛은 고소 장비로 대응합니다. 작업 높이를 알려주시면 톤수를 맞춰 배차합니다.' }],
});
export const NOWON_DATA = makeSeoulGu('nowon', '노원구', '노원', ['상계동', '중계동', '하계동', '공릉동', '월계동'], {
  localIntro: '노원구는 상계·중계동 대규모 아파트 단지와 학원가가 밀집한 대표적 주거지역입니다. 대단지 아파트 외벽·조경 작업 수요가 많아 상계·하계·공릉동까지 상황에 맞는 톤수로 신속 배차합니다.',
  localFaq: [{ q: '노원 상계동 대단지 아파트 외벽 작업이 가능한가요?', a: '네. 대단지는 단지 내 통행·주차 여건 확인 후 배차합니다. 동·호수와 작업 높이를 알려주시면 준비가 빠릅니다.' }],
});
export const DOBONG_DATA = makeSeoulGu('dobong', '도봉구', '도봉', ['창동', '방학동', '쌍문동', '도봉동'], {
  localIntro: '도봉구는 창동 상권과 재개발 지역, 도봉산 자락의 저층 주택가가 어우러진 지역입니다. 상가 간판부터 주택 외벽까지 방학·쌍문·도봉동 전역에 신속 대응합니다.',
  localFaq: [{ q: '도봉 창동 상가·주택 작업 모두 가능한가요?', a: '네. 상가 간판과 주택 외벽·지붕 작업 모두 대응합니다. 현장 유형과 높이를 알려주시면 적합한 톤수로 배차합니다.' }],
});
export const DONGDAEMUN_DATA = makeSeoulGu('dongdaemun', '동대문구', '동대문', ['전농동', '답십리동', '장안동', '청량리동', '회기동', '휘경동', '이문동', '제기동', '용신동'], {
  localIntro: '동대문구는 청량리·제기동 시장 상가와 회기 대학가, 전농·답십리 주거지가 밀집한 지역입니다. 노후 상가 간판 교체 수요가 많아 장안·휘경·이문동까지 신속 배차합니다.',
  localFaq: [{ q: '동대문 청량리 시장 상가 간판 작업이 가능한가요?', a: '네. 시장·상가 밀집지역은 통행 여건상 시간대 조율이 중요해, 예약 시 희망 시간을 알려주시면 맞춰 배차합니다.' }],
});
export const DONGJAK_DATA = makeSeoulGu('dongjak', '동작구', '동작', ['노량진동', '상도동', '사당동', '흑석동', '대방동', '신대방동'], {
  localIntro: '동작구는 노량진 학원가·수산시장과 상도동 주택가, 흑석 재개발 지역이 함께 있는 곳입니다. 상가 간판부터 재개발 현장 작업까지 사당·대방·신대방동 전역에 대응합니다.',
  localFaq: [{ q: '동작 노량진·흑석 재개발 현장 작업도 되나요?', a: '네. 재개발 현장의 외벽·자재 작업에 맞춰 톤수를 배차합니다. 현장 진입 여건을 알려주시면 적합한 장비로 출동합니다.' }],
});
export const MAPO_DATA = makeSeoulGu('mapo', '마포구', '마포', ['공덕동', '아현동', '도화동', '용강동', '대흥동', '염리동', '신수동', '서교동', '합정동', '망원동', '연남동', '성산동', '상암동'], {
  localIntro: '마포구는 홍대·합정·연남 상권과 상암 DMC 오피스, 공덕 업무지구가 어우러진 지역입니다. 상가 간판 교체부터 고층 오피스 외벽까지 서교·망원·성산동 전역에 신속 배차합니다.',
  localFaq: [{ q: '마포 홍대·연남 상가 간판, 상암 DMC 오피스 작업 모두 되나요?', a: '네. 저층 상가부터 상암 고층 빌딩까지 현장 높이에 맞는 톤수로 대응합니다. 주소와 층수를 알려주시면 배차가 빠릅니다.' }],
});
export const SEODAEMUN_DATA = makeSeoulGu('seodaemun', '서대문구', '서대문', ['신촌동', '연희동', '홍제동', '홍은동', '북아현동', '남가좌동', '북가좌동', '충현동', '천연동'], {
  localIntro: '서대문구는 신촌 대학상권과 연희동 주택가, 홍제·홍은 재개발 지역이 함께 있는 곳입니다. 상가 간판부터 주택 외벽까지 북아현·남가좌·북가좌동 전역에 신속 대응합니다.',
  localFaq: [{ q: '서대문 신촌 상권·연희동 주택 작업 모두 가능한가요?', a: '네. 상가와 주택 현장 모두 대응합니다. 유동인구가 많은 신촌 일대는 작업 시간대를 조율해 배차합니다.' }],
});
export const SEONGDONG_DATA = makeSeoulGu('seongdong', '성동구', '성동', ['왕십리동', '성수동', '금호동', '옥수동', '행당동', '마장동', '응봉동', '사근동', '송정동', '용답동'], {
  localIntro: '성동구는 성수동 카페거리·수제화거리와 지식산업센터, 왕십리 상권이 밀집한 지역입니다. 성수 신축 상가·오피스 외벽 작업 수요가 많아 금호·옥수·행당동까지 신속 배차합니다.',
  localFaq: [{ q: '성동 성수동 카페·상가 외벽 및 지식산업센터 작업이 되나요?', a: '네. 성수 일대 상가와 지식산업센터 고층 작업 모두 대응합니다. 건물 높이를 알려주시면 적합한 톤수로 배차합니다.' }],
});
export const SEONGBUK_DATA = makeSeoulGu('seongbuk', '성북구', '성북', ['성북동', '정릉동', '길음동', '종암동', '월곡동', '장위동', '석관동', '돈암동', '삼선동', '동선동', '안암동', '보문동'], {
  localIntro: '성북구는 성신여대 상권과 정릉·길음 아파트, 대학이 밀집한 지역입니다. 상가 간판부터 아파트 외벽까지 돈암·장위·석관동 전역에 신속 대응합니다.',
  localFaq: [{ q: '성북 정릉·길음 아파트 및 대학가 상가 작업이 되나요?', a: '네. 아파트 외벽과 상가 간판 모두 대응합니다. 현장 유형과 작업 높이를 알려주시면 적합한 장비로 배차합니다.' }],
});
export const SONGPA_DATA = makeSeoulGu('songpa', '송파구', '송파', ['잠실동', '방이동', '가락동', '문정동', '장지동', '오금동', '송파동', '석촌동', '삼전동', '풍납동', '거여동', '마천동', '위례동', '오륜동'], {
  localIntro: '송파구는 잠실 고층 아파트와 롯데월드타워 주변 상업시설, 문정 법조·지식산업센터가 밀집한 지역입니다. 아파트 외벽부터 고층 상가 간판까지 방이·가락·장지동 전역에 신속 배차합니다.',
  localFaq: [{ q: '송파 잠실 고층 아파트 단지에도 스카이차 진입이 가능한가요?', a: '네. 단지 내 통행로·주차 여건을 확인해 적합한 톤수(1톤~5톤 굴절)로 배차합니다. 고층 현장은 층수와 주소를 미리 알려주시면 최적 장비를 준비합니다.' }],
});
export const YANGCHEON_DATA = makeSeoulGu('yangcheon', '양천구', '양천', ['목동', '신정동', '신월동'], {
  localIntro: '양천구는 목동 아파트 단지·학원가와 신월동 주택가가 대표적인 주거 중심 지역입니다. 대단지 아파트 외벽·조경 작업 수요가 많아 목동·신정·신월동 전역에 신속 배차합니다.',
  localFaq: [{ q: '양천 목동 대단지 아파트 외벽 작업이 가능한가요?', a: '네. 목동 대단지는 단지 내 진입·주차 여건 확인 후 배차합니다. 동·호수와 작업 높이를 알려주시면 준비가 빠릅니다.' }],
});
export const YEONGDEUNGPO_DATA = makeSeoulGu('yeongdeungpo', '영등포구', '영등포', ['여의도동', '영등포동', '당산동', '문래동', '양평동', '신길동', '대림동', '도림동'], {
  localIntro: '영등포구는 여의도 금융 오피스가와 영등포 상권(타임스퀘어), 문래 철공소·예술촌이 어우러진 지역입니다. 고층 오피스 외벽부터 상가 간판까지 당산·양평·신길동 전역에 대응합니다.',
  localFaq: [{ q: '영등포 여의도 고층 오피스 외벽 작업도 되나요?', a: '네. 여의도 고층 빌딩은 5톤 굴절 등 고소 장비로 대응합니다. 건물 높이와 주소를 알려주시면 적합한 톤수로 배차합니다.' }],
});
export const YONGSAN_DATA = makeSeoulGu('yongsan', '용산구', '용산', ['한남동', '이태원동', '한강로동', '이촌동', '효창동', '청파동', '원효로동', '용문동', '후암동', '남영동', '서빙고동', '보광동'], {
  localIntro: '용산구는 이태원·한남 상권과 용산 전자상가, 한강로 일대 고층 재개발 빌딩이 밀집한 지역입니다. 상가 간판부터 고층 빌딩 외벽까지 청파·효창·서빙고동 전역에 신속 배차합니다.',
  localFaq: [{ q: '용산 한강로·한남 고층 빌딩 작업이 가능한가요?', a: '네. 한강로 일대 고층 빌딩은 고소 장비로 대응합니다. 층수와 주소를 알려주시면 적합한 톤수를 배차합니다.' }],
});
export const EUNPYEONG_DATA = makeSeoulGu('eunpyeong', '은평구', '은평', ['불광동', '응암동', '역촌동', '대조동', '갈현동', '구산동', '신사동', '증산동', '수색동', '진관동', '녹번동'], {
  localIntro: '은평구는 은평뉴타운 아파트 단지와 연신내·불광 상권, 저층 주택가가 함께 있는 지역입니다. 아파트 외벽부터 상가 간판까지 갈현·구산·응암동 전역에 신속 대응합니다.',
  localFaq: [{ q: '은평뉴타운 아파트 및 연신내 상가 작업 모두 되나요?', a: '네. 아파트 외벽과 상가 간판 모두 대응합니다. 현장 유형과 작업 높이를 알려주시면 적합한 장비로 배차합니다.' }],
});
export const JONGNO_DATA = makeSeoulGu('jongno', '종로구', '종로', ['청운효자동', '사직동', '삼청동', '부암동', '평창동', '무악동', '교남동', '가회동', '혜화동', '이화동', '창신동', '숭인동'], {
  localIntro: '종로구는 도심 오피스와 광장시장 등 전통시장, 인사동·삼청동 저층 상가·한옥이 어우러진 지역입니다. 노후 상가 간판부터 도심 빌딩 작업까지 부암·평창·혜화동 전역에 대응합니다.',
  localFaq: [{ q: '종로 도심 상가·시장 간판 작업이 가능한가요?', a: '네. 유동인구와 통행이 많은 도심 특성상 시간대 조율이 중요해, 예약 시 희망 시간을 알려주시면 맞춰 배차합니다.' }],
});
export const JUNGGU_DATA = makeSeoulGu('junggu', '중구', '중구', ['명동', '을지로동', '신당동', '황학동', '중림동', '회현동', '소공동', '필동', '장충동', '광희동', '다산동', '약수동', '청구동', '동화동'], {
  localIntro: '중구는 명동·남대문시장·동대문 상권과 을지로 인쇄·공구골목, 도심 오피스가 밀집한 서울의 중심 상업지역입니다. 상가 간판부터 빌딩 외벽까지 신당·황학·중림동 전역에 신속 배차합니다.',
  localFaq: [{ q: '중구 명동·을지로 도심 상가 작업이 가능한가요?', a: '네. 통행이 많은 도심 상가는 작업 시간대 조율이 중요해, 예약 시 희망 시간을 알려주시면 맞춰 배차합니다.' }],
});
export const JUNGNANG_DATA = makeSeoulGu('jungnang', '중랑구', '중랑', ['면목동', '상봉동', '중화동', '묵동', '망우동', '신내동'], {
  localIntro: '중랑구는 면목·상봉 상권과 다세대·빌라가 밀집한 주거 중심 지역입니다. 좁은 골목이 많아 소형 스카이차가 유리하며, 중화·묵·망우동까지 중랑 전역에 신속 대응합니다.',
  localFaq: [{ q: '중랑 면목동 다세대·빌라 밀집지역 작업이 되나요?', a: '네. 골목이 좁은 현장은 1톤·3.5톤 소형 장비로 대응합니다. 주소를 알려주시면 진입 가능 여부를 사전에 확인해 드립니다.' }],
});

// ============================================
// 인천 11개 군·구 (2026-07-01 행정체제 개편 기준 2군 9구)
// ============================================
// makeConsultCity: 인천·경기(수원·안양·군포 제외) 공용 팩토리.
// 서울 팩토리와 같은 방식(강남 데이터 상속 → 요금·이용방법은 priceData 기준 공통)이되,
// hero 문구에 '전 지역 신속 배차'를 쓰지 않는다 — 섬 지역은 배편 확인이 먼저라 사실과 다르기 때문.
// localIntro·localFaq는 군·구마다 확인된 지역 사실(시설·개발지·지리)만으로 새로 썼다.
function makeConsultCity(
  slug: string,
  nameKo: string,
  nameShort: string,
  subAreas: string[],
  extra: Partial<RegionData> & Pick<RegionData, 'localIntro' | 'localFaq'>
): RegionData {
  return {
    ...GANGNAM_DATA,
    slug,
    name: slug,
    nameKo,
    nameShort,
    subAreas,
    hero: {
      headline: `${nameShort} 스카이차`,
      subCopy: `${subAreas.slice(0, 4).join('·')} 등 ${nameKo} 현장 배차 상담`,
    },
    gallery: undefined,
    ...extra,
  };
}

export const JEMULPOGU_DATA = makeConsultCity('jemulpogu', '제물포구', '제물포', ['신포동', '연안동', '신흥동', '도원동', '율목동', '동인천동', '개항동', '만석동', '화수동', '송현동', '송림동', '금창동'], {
  localIntro: '제물포구는 2026년 7월 옛 중구 내륙과 동구가 합쳐 출범한 구로, 인천항 내항과 신포동·동인천동 원도심 상가, 송현동 현대제철 인천공장 일대 공장 지대가 함께 있습니다. 오래된 상가 건물 간판 교체는 1톤~3.5톤, 공장·창고 외벽처럼 높은 작업은 5톤(45m)부터 상담합니다. 제물포스카이차는 동인천·신포시장처럼 골목이 좁은 원도심은 3.5톤 스카이차로, 만석·화수동 부두 쪽 공장·창고 외벽은 5톤 스카이차로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '제물포구(옛 중구·동구) 원도심 상가 간판 작업도 되나요?', a: '네. 신포동·동인천동처럼 오래된 상가 건물이 많은 곳은 건물 앞 도로 폭과 차량을 세울 위치를 먼저 확인합니다. 주소와 간판 높이를 알려주시면 맞는 장비와 일정을 안내합니다.' },
    { q: '제물포구 만석동·화수동 공장이나 창고 작업도 되나요?', a: '가능합니다. 부두 인근 공장·창고는 대형 화물차 통행 시간을 피해 작업 시간을 잡고, 지붕 설비나 전선 위치에 따라 5톤 스카이차 또는 굴절 장비를 안내합니다. 출입 절차가 있으면 함께 알려주세요.' },
  ],
  nearby: ['michuholgu', 'seohaegu', 'yeongjonggu', 'yeonsugu'],
});
export const YEONGJONGGU_DATA = makeConsultCity('yeongjonggu', '영종구', '영종', ['영종동', '영종1동', '영종2동', '운서1동', '운서2동', '용유동'], {
  hero: { headline: '영종 스카이차', subCopy: '영종동·운서동·용유동 등 영종구 현장 배차 상담' },
  localIntro: '영종구는 2026년 7월 옛 중구에서 영종도·용유도 일대가 분리돼 출범한 구로, 인천국제공항과 영종국제도시의 신축 아파트·상가가 자리하고 영종대교·인천대교로 육지와 이어집니다. 공항처럼 출입이 통제되는 시설은 출입 승인 절차를 먼저 확인한 뒤 일정을 정합니다. 영종스카이차는 운서·영종동 신축 상가 간판은 3.5톤 스카이차로, 영종국제도시 고층 단지와 물류 시설 외벽은 5톤 스카이차 이상으로 상담하며, 영종대교·인천대교 통행 시간까지 고려해 일정을 잡습니다.',
  localFaq: [
    { q: '영종구 공항 주변이나 영종국제도시 현장도 배차되나요?', a: '현장 주소와 작업 내용을 알려주시면 이동 경로와 장비 일정을 확인해 배차 가능 여부를 안내합니다. 영종구 공항 구역처럼 출입 승인이 필요한 곳은 승인 절차와 작업 가능 시간을 먼저 확인해 주세요.' },
    { q: '영종구 운서동·영종하늘도시 상가 간판 설치도 되나요?', a: '가능합니다. 신축 상가는 입점 일정에 맞춰 간판을 설치하는 경우가 많아 희망 날짜와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 이동 일정을 함께 안내합니다.' },
  ],
  nearby: ['jemulpogu', 'yeonsugu', 'seohaegu'],
});
export const MICHUHOLGU_DATA = makeConsultCity('michuholgu', '미추홀구', '미추홀', ['숭의동', '용현동', '학익동', '도화동', '주안동', '관교동', '문학동'], {
  localIntro: '미추홀구는 2018년 남구에서 이름을 바꾼 구로, 주안역 일대 상권과 인하대학교가 있는 용현동, 문학경기장이 있는 문학동 등 주거·상업 지역이 넓게 섞여 있습니다. 다세대 주택이 모인 골목은 1톤~3.5톤, 중층 상가 건물 외벽은 5톤(45m)으로 상담합니다. 미추홀스카이차는 주안·용현동 다세대 골목은 3.5톤 스카이차로, 학익동 공장 지역과 중층 상가 외벽은 5톤 스카이차로 나눠 안내합니다.',
  localFaq: [
    { q: '미추홀구 주안동 상가 간판 교체는 어떻게 예약하나요?', a: '작업 주소, 간판 위치와 높이, 희망 작업 시간을 알려주세요. 미추홀구 주안역 주변처럼 유동인구가 많은 상가는 통행 안전 공간과 차량 정차 위치를 함께 확인한 뒤 일정을 안내합니다.' },
    { q: '미추홀구 용현동 인하대 주변 원룸·다세대 건물 외벽도 작업하나요?', a: '가능합니다. 대학가 원룸 밀집 지역은 전선과 주차 차량 때문에 차량 설치 위치가 제한되는 경우가 많습니다. 건물 앞 도로 사진과 작업 층수를 보내주시면 3.5톤 이하 장비로 가능한지 먼저 확인합니다.' },
  ],
  nearby: ['jemulpogu', 'yeonsugu', 'namdonggu', 'bupyeonggu', 'seohaegu'],
});
export const YEONSUGU_DATA = makeConsultCity('yeonsugu', '연수구', '연수', ['송도동', '옥련동', '선학동', '연수동', '청학동', '동춘동'], {
  localIntro: '연수구는 바다를 메워 조성한 송도국제도시의 고층 오피스·아파트와 옥련·연수·청학동의 기존 주거지가 함께 있는 구이며, 송도는 인천대교로 영종도와 이어집니다. 고층 외벽은 작업 층수에 따라 8톤(54m)·17톤(58~65m)·19톤(75m)까지 상담하고, 그보다 높은 구간은 다른 작업 방식이 필요한지 함께 확인합니다. 연수스카이차는 송도 고층 외벽 외에도 옥련·연수·청학동 기존 상가 간판처럼 3.5톤 스카이차로 되는 작업이 많고, 중층 건물 외벽은 5톤 스카이차로 상담합니다.',
  localFaq: [
    { q: '연수구 송도국제도시 고층 건물 외벽도 스카이차로 되나요?', a: '작업할 층의 높이가 장비 작업 범위 안이면 가능합니다. 연수구 송도 현장은 건물 높이와 작업 위치, 차량을 세울 공간을 알려주시면 8톤(54m)부터 19톤(75m) 가운데 맞는 장비를 안내하고, 범위를 넘으면 미리 말씀드립니다.' },
    { q: '연수구 옥련·청학동 상가 간판 교체도 되나요?', a: '가능합니다. 송도가 아닌 연수구 기존 주거지의 상가 간판은 대부분 1톤~3.5톤으로 작업합니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 일정과 비용을 안내합니다.' },
  ],
  nearby: ['michuholgu', 'namdonggu', 'yeongjonggu', 'siheung'],
});
export const NAMDONGGU_DATA = makeConsultCity('namdonggu', '남동구', '남동', ['구월동', '간석동', '만수동', '장수동', '서창동', '남촌동', '도림동', '논현동', '고잔동'], {
  localIntro: '남동구에는 고잔·남촌·논현동에 걸친 남동국가산업단지가 있고, 인천시청이 있는 구월동 상권과 소래포구가 있는 논현동 주거지가 함께 있습니다. 공장·창고 외벽과 지붕 작업은 설비를 넘어 작업해야 하는지에 따라 굴절 장비(3톤 굴절·5톤 굴절)까지 상담합니다. 남동스카이차는 구월동 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 남동공단 공장·창고 외벽처럼 5톤 스카이차나 굴절 장비가 필요한 작업이 함께 들어옵니다.',
  localFaq: [
    { q: '남동구 남동국가산업단지 공장 작업도 가능한가요?', a: '가능합니다. 남동구 산업단지 현장은 공장 출입 가능 시간과 차량 진입로를 먼저 확인합니다. 지붕 끝이나 설비 너머를 작업해야 하면 3톤 굴절·5톤 굴절 장비를 함께 안내합니다.' },
    { q: '남동구 구월동 로데오거리 상가 간판은 언제 작업하나요?', a: '구월동 상권은 저녁 이후 유동인구가 많아 오전 시간대 작업을 권합니다. 주소와 간판 높이, 상가 앞 정차 가능 공간을 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['yeonsugu', 'michuholgu', 'bupyeonggu', 'siheung', 'bucheon'],
});
export const BUPYEONGGU_DATA = makeConsultCity('bupyeonggu', '부평구', '부평', ['부평동', '십정동', '산곡동', '청천동', '갈산동', '삼산동', '부개동', '일신동'], {
  localIntro: '부평구는 부평역 일대 상권과 지하상가, 청천동의 한국GM 부평공장 같은 상업·공업 지역과 산곡·부개·삼산동 아파트 주거지가 함께 있는 구입니다. 역세권 상가 간판은 통행이 적은 시간대를 맞추고, 공장·아파트 외벽은 작업 높이에 맞춰 5톤(45m) 이상을 상담합니다. 부평스카이차는 부평역·부평시장 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 청천·갈산동 공장과 삼산동 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 높이별로 상담합니다.',
  localFaq: [
    { q: '부평구 부평역 주변 상가 간판 작업은 언제 하는 게 좋나요?', a: '부평역 일대는 유동인구가 많아 통행이 적은 이른 시간이나 영업 전후로 일정을 잡는 것이 안전합니다. 부평구 현장 주소와 희망 시간을 알려주시면 정차 위치와 함께 가능한 시간대를 안내합니다.' },
    { q: '부평구 청천동·갈산동 공장 외벽 작업도 가능한가요?', a: '가능합니다. 청천·갈산동 일대 공장은 출입 절차와 작업 가능 시간을 먼저 확인하고, 외벽 높이와 설비 위치에 따라 5톤 스카이차나 굴절 장비를 안내합니다. 정문 쪽 도로 사진이 있으면 빠릅니다.' },
  ],
  nearby: ['gyeyanggu', 'seohaegu', 'michuholgu', 'namdonggu', 'bucheon'],
});
export const GYEYANGGU_DATA = makeConsultCity('gyeyanggu', '계양구', '계양', ['계산동', '작전동', '효성동', '서운동', '임학동', '병방동', '박촌동', '귤현동', '동양동'], {
  localIntro: '계양구는 계양산 아래 계산·작전·효성동 주거·상가 지역과, 귤현·동양·박촌·병방동 일대에 조성 중인 3기 신도시 계양테크노밸리가 함께 있는 구입니다. 신축 현장은 현장 출입 절차와 차량 진입로를, 기존 주택가는 골목 폭을 먼저 확인합니다. 계양스카이차는 계산·작전동 상가 간판은 3.5톤 스카이차로, 신축 공사 현장과 서운동 일반산업단지 공장 외벽은 5톤 스카이차 이상으로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '계양구 계양테크노밸리 신축 현장에도 스카이차를 부를 수 있나요?', a: '현장 출입 절차와 차량 진입로, 작업 높이를 알려주시면 배차 가능 여부와 장비를 안내합니다. 계양구 신축 현장은 공정 일정에 맞춰 반나절·하루 단위로 예약하시면 일정 조율이 수월합니다.' },
    { q: '계양구 작전동·계산동 상가 간판 교체는 어떻게 예약하나요?', a: '주소와 간판 높이, 희망 작업 시간을 알려주세요. 작전역·계산역 주변처럼 통행이 많은 곳은 보행자 안전 공간과 차량 정차 위치를 확인한 뒤 1톤~3.5톤 장비로 일정을 안내합니다.' },
  ],
  nearby: ['bupyeonggu', 'seohaegu', 'geomdangu', 'gimpo', 'bucheon'],
});
// 옛 '인천 서구' — 2026-07-01 검단구 분리와 함께 '서해구'로 명칭 변경. 검색어 '인천 서구'도 잡히도록 본문·FAQ에 병기한다.
export const SEOHAEGU_DATA = makeConsultCity('seohaegu', '인천 서해구', '인천 서해구', ['청라동', '가정동', '석남동', '가좌동', '신현동', '원창동', '연희동', '심곡동'], {
  hero: { headline: '인천 서해구 스카이차', subCopy: '청라·가정·석남·가좌동 등 서해구(옛 인천 서구) 현장 배차 상담' },
  localIntro: '인천 서해구(옛 인천 서구)는 2026년 7월 경인아라뱃길 북쪽이 검단구로 분리되면서 서구에서 이름을 바꿔 출범한 구로, 청라국제도시와 가정·석남·가좌동 일대를 맡고 있습니다. 청라의 신축 상가·아파트와 가좌·석남동의 기존 주거·상가 지역 작업을 함께 상담합니다. 인천 서해구 스카이차 문의는 청라 고층 단지·오피스처럼 5톤 스카이차 이상이 필요한 외벽 작업과, 가좌·석남동 주택가와 공장 지역처럼 3.5톤 스카이차로 되는 작업이 함께 들어옵니다.',
  localFaq: [
    { q: '인천 서해구(옛 인천 서구) 청라국제도시 상가 간판 작업도 되나요?', a: '네. 청라 신축 상가는 건물 관리 규정상 작업 가능 시간이 정해진 경우가 있어, 관리사무소 허용 시간과 차량 정차 위치를 먼저 확인한 뒤 일정을 안내합니다.' },
    { q: '인천 서해구 가좌·석남동 공장이나 창고 작업도 되나요?', a: '가능합니다. 가좌·석남동 일대 공장은 진입로와 전선 위치를 먼저 확인하고, 지붕 설비를 넘어야 하면 3톤 굴절·5톤 굴절을 안내합니다. 공장 높이와 정문 쪽 사진을 보내주세요.' },
  ],
  nearby: ['geomdangu', 'gyeyanggu', 'bupyeonggu', 'michuholgu', 'jemulpogu'],
});
export const GEOMDANGU_DATA = makeConsultCity('geomdangu', '검단구', '검단', ['검단동', '불로대곡동', '원당동', '당하동', '오류왕길동', '마전동', '아라1동', '아라2동'], {
  localIntro: '검단구는 2026년 7월 옛 인천 서구에서 경인아라뱃길 북쪽이 분리돼 출범한 구로, 원당·당하·마전동 등에 검단신도시의 신축 아파트와 상가가 들어서고 있습니다. 새 상가의 간판 설치와 신축 건물 외벽 마감 작업은 입주·준공 일정에 맞춰 예약을 받습니다. 검단스카이차는 검단신도시 신축 상가 간판은 3.5톤 스카이차로, 고층 아파트 외벽과 오류왕길동 공장·창고 작업은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '검단구 검단신도시 신축 상가 간판 설치도 가능한가요?', a: '가능합니다. 검단구 신축 상가는 준공 전후로 출입 절차가 다를 수 있어 현장 출입 방법과 작업 높이, 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '검단구 오류왕길동 공장이나 창고 외벽 작업도 되나요?', a: '가능합니다. 검단산업단지 주변 공장은 대형 화물차 통행이 많아 작업 시간과 차량 설치 위치를 먼저 정합니다. 외벽 높이와 설비 위치에 따라 5톤 스카이차나 굴절 장비를 안내합니다.' },
  ],
  nearby: ['seohaegu', 'gyeyanggu', 'gimpo'],
});
export const GANGHWAGUN_DATA = makeConsultCity('ganghwagun', '강화군', '강화', ['강화읍', '선원면', '불은면', '길상면', '화도면', '양도면', '내가면', '하점면', '양사면', '송해면', '교동면', '삼산면', '서도면'], {
  hero: { headline: '강화 스카이차', subCopy: '강화읍·길상면·화도면 등 강화도·석모도·교동도 현장 배차 상담' },
  localIntro: '강화군은 강화도와 석모도·교동도 등으로 이뤄진 군으로, 강화대교·초지대교로 김포와 이어지고 석모도·교동도도 다리로 연결됩니다. 고인돌 유적이 유네스코 세계유산에 등재된 곳이며, 읍·면 지역의 단독주택·창고·상가 작업은 이동 거리와 도착 시간을 먼저 확인합니다. 강화스카이차는 강화읍 시장 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 펜션·창고처럼 5톤 스카이차가 필요한 작업을 나눠 상담하며, 강화대교·초지대교 주말 정체를 고려해 일정을 잡습니다.',
  localFaq: [
    { q: '강화군 석모도·교동도 현장도 배차되나요?', a: '석모도와 교동도는 다리로 연결돼 차량 이동이 가능합니다. 강화군 현장 주소를 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다. 다리가 없는 서도면 섬 지역은 배편 확인이 먼저 필요합니다.' },
    { q: '강화군 펜션이나 카페 외벽·간판 작업도 되나요?', a: '가능합니다. 화도·길상면 해안 펜션과 카페는 경사지와 진입로 폭을 먼저 확인하고 1톤~3.5톤이나 굴절 장비를 안내합니다. 주말에는 다리 정체가 잦아 평일 작업을 권합니다.' },
  ],
  nearby: ['gimpo', 'geomdangu'],
});

// ============================================
// 경기 28개 시·군 (수원·안양·군포 제외) — makeConsultCity 사용, 시·군별 확인된 지역 사실로 작성
// ============================================
export const SEONGNAM_DATA = makeConsultCity('seongnam', '성남시', '성남', ['신흥동', '태평동', '단대동', '성남동', '상대원동', '정자동', '서현동', '야탑동', '판교동', '삼평동'], {
  localIntro: '성남시는 분당신도시와 IT 기업이 모인 판교테크노밸리(삼평동), 수정·중원구의 구도심 상가와 상대원동 성남산업단지가 함께 있는 도시입니다. 판교 오피스·분당 아파트 외벽은 작업 층수에 맞춰 5톤(45m)부터 8톤(54m) 이상을, 구도심 골목 상가 간판은 1톤~3.5톤으로 상담합니다. 성남스카이차 문의는 판교·분당 고층 건물과 상대원동 공장처럼 5톤 스카이차 이상이 필요한 현장, 태평·신흥동 골목 상가처럼 3.5톤 스카이차가 맞는 현장이 고르게 들어옵니다.',
  localFaq: [
    { q: '성남 판교테크노밸리 오피스 건물 외벽 작업도 가능한가요?', a: '작업할 층 높이와 건물 관리 규정상 작업 가능한 시간을 알려주세요. 성남 판교 오피스 건물은 관리실 승인과 차량 정차 위치를 먼저 확인한 뒤 맞는 장비를 안내합니다.' },
    { q: '성남 태평동·신흥동 경사진 골목 상가 간판도 가능한가요?', a: '수정·중원구 구도심은 경사와 골목 폭 때문에 차량 고정 위치가 중요합니다. 주소와 건물 앞 도로 사진을 보내주시면 3.5톤 이하 소형 장비로 작업할 수 있는지 먼저 확인해 안내합니다.' },
  ],
  nearby: ['gwangju', 'yongin', 'hanam', 'uiwang', 'songpa'],
});
export const YONGIN_DATA = makeConsultCity('yongin', '용인시', '용인', ['김량장동', '역북동', '포곡읍', '모현읍', '원삼면', '구갈동', '보정동', '동백동', '풍덕천동', '죽전동', '상현동'], {
  localIntro: '용인시는 처인·기흥·수지 3개 구로 나뉘며, 수지·기흥의 대단지 아파트와 기흥구 삼성전자 기흥캠퍼스, 처인구 원삼면에 조성 중인 반도체 클러스터처럼 주거·산업 현장이 넓게 흩어져 있습니다. 수지·기흥 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m) 이상, 처인구 읍·면 단독주택·창고는 1톤~3.5톤으로 상담하며 이동 시간을 먼저 확인합니다. 용인스카이차는 처인구 김량장동 시장 상가처럼 3.5톤 스카이차가 맞는 현장과, 수지·기흥 고층 단지나 반도체 협력사 공장처럼 5톤 스카이차 이상이 필요한 현장을 함께 상담합니다.',
  localFaq: [
    { q: '용인 수지·기흥 아파트 외벽 보수는 몇 톤이 필요한가요?', a: '작업할 층과 위치에 따라 5톤(45m)부터 8톤(54m) 이상까지 달라집니다. 용인 단지명과 동 번호, 작업할 층, 단지 안 차량 정차 위치를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '용인 처인구 원삼·포곡 공장이나 창고 작업도 되나요?', a: '가능합니다. 처인구 읍·면 공장은 진입로와 출입 절차를 먼저 확인하고, 창고 높이와 설비 위치에 따라 5톤 스카이차나 굴절 장비를 안내합니다. 기흥·수지에서 이동하는 시간도 함께 알려드립니다.' },
  ],
  nearby: ['suwon', 'seongnam', 'hwaseong', 'icheon', 'anseong'],
});
export const BUCHEON_DATA = makeConsultCity('bucheon', '부천시', '부천', ['중동', '상동', '심곡동', '소사본동', '역곡동', '송내동', '오정동', '원종동', '괴안동'], {
  localIntro: '부천시는 1기 신도시로 조성된 중동·상동 아파트 단지와 부천역·역곡역 주변 원도심 상가, 오정동 일대 공장 지역이 맞붙어 있는 도시이며, 대장동 일대에는 3기 신도시(부천대장)가 조성되고 있습니다. 원도심 상가 간판은 1톤~3.5톤, 중동·상동 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 부천스카이차는 심곡동·역곡역 일대 원도심처럼 길이 좁은 상가에는 3.5톤 스카이차를, 오정동 공장과 중동·상동 고층 단지에는 5톤 스카이차 이상을 높이별로 상담합니다.',
  localFaq: [
    { q: '부천 중동·상동 아파트 외벽 작업은 어떤 장비가 맞나요?', a: '부천 중동·상동 단지는 작업할 층 높이에 따라 5톤(45m) 또는 8톤(54m) 이상을 안내합니다. 단지 안 차량 진입로와 정차 위치를 함께 알려주시면 일정을 빠르게 잡을 수 있습니다.' },
    { q: '부천 오정동·원종동 공장 지붕이나 외벽 작업도 되나요?', a: '가능합니다. 공장은 지붕 설비와 전선 위치에 따라 직진형 대신 굴절 장비가 필요할 수 있어, 건물 높이와 공장 앞 도로 사진을 보내주시면 5톤 스카이차와 굴절 장비 중 맞는 것을 안내합니다.' },
  ],
  nearby: ['gwangmyeong', 'siheung', 'bupyeonggu', 'gyeyanggu', 'gangseo'],
});
export const HWASEONG_DATA = makeConsultCity('hwaseong', '화성시', '화성', ['동탄동', '병점동', '진안동', '봉담읍', '향남읍', '남양읍', '우정읍', '송산면', '반월동'], {
  localIntro: '화성시는 동탄신도시의 고층 아파트·상가와 삼성전자 화성캠퍼스, 우정읍 기아 화성공장, 향남읍 제약단지 등 대규모 산업 현장이 넓은 시역에 함께 있는 도시입니다. 동탄 고층 외벽은 8톤(54m) 이상, 공장·창고는 3톤 굴절·5톤 굴절까지 상담하고, 서쪽 읍·면 현장은 이동 거리를 먼저 확인합니다. 화성스카이차는 병점·봉담 상가처럼 3.5톤 스카이차로 되는 작업과, 향남 제약단지·우정읍 공장처럼 5톤 스카이차나 굴절 장비가 필요한 작업을 현장별로 나눠 안내합니다.',
  localFaq: [
    { q: '화성 동탄신도시 상가 간판 설치도 가능한가요?', a: '가능합니다. 화성 동탄 상가는 건물 관리 규정과 상가 앞 정차 가능 위치를 먼저 확인합니다. 간판 높이와 희망 작업 시간을 알려주시면 1톤~3.5톤 또는 5톤(45m) 중 맞는 장비를 안내합니다.' },
    { q: '화성 향남·남양읍 공장 지붕이나 외벽 작업도 되나요?', a: '가능합니다. 공장 지붕은 설비를 넘어 작업하는 경우가 많아 3톤 굴절·5톤 굴절을 검토합니다. 화성은 시역이 넓어 동탄에서 서쪽 읍·면까지 이동 시간이 걸리니 주소를 먼저 알려주세요.' },
  ],
  nearby: ['suwon', 'osan', 'pyeongtaek', 'yongin', 'ansan'],
});
export const ANSAN_DATA = makeConsultCity('ansan', '안산시', '안산', ['고잔동', '원곡동', '초지동', '선부동', '본오동', '사동', '성포동', '와동', '대부동'], {
  localIntro: '안산시는 반월국가산업단지와 시화국가산업단지 일부가 있는 산업도시로, 원곡동 다문화 상권과 중앙역·고잔동 상권, 시화방조제로 이어진 섬 대부도까지 시역에 포함됩니다. 공장 지붕·외벽은 3톤 굴절·5톤 굴절까지, 상가 간판은 1톤~3.5톤으로 상담합니다. 안산스카이차는 원곡동처럼 다세대 상가가 붙어 있는 골목은 3.5톤 스카이차로, 반월공단 공장 외벽·지붕은 5톤 스카이차나 굴절 장비로, 대부도 펜션은 이동 시간을 먼저 안내합니다.',
  localFaq: [
    { q: '안산 반월산업단지 공장 지붕 작업도 스카이차로 되나요?', a: '가능합니다. 안산 산업단지 공장은 출입 가능 시간과 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 3톤 굴절·5톤 굴절 장비를 안내합니다.' },
    { q: '안산 대부도 펜션이나 카페 외벽 작업도 되나요?', a: '대부도는 시화방조제로 이어져 있어 차량으로 이동할 수 있습니다. 다만 주말 방조제 정체로 도착 시간이 달라질 수 있어 평일 오전 작업을 권하며, 주소와 건물 높이를 알려주시면 장비를 안내합니다.' },
  ],
  nearby: ['siheung', 'gunpo', 'hwaseong', 'suwon'],
});
export const PYEONGTAEK_DATA = makeConsultCity('pyeongtaek', '평택시', '평택', ['비전동', '세교동', '고덕동', '지산동', '송탄동', '서정동', '팽성읍', '포승읍', '안중읍'], {
  localIntro: '평택시는 포승읍 평택항과 고덕국제신도시 옆 삼성전자 평택캠퍼스, 팽성읍의 주한미군 기지(캠프 험프리스)가 있는 도시로, 평택역·송탄 상권과 신도시 아파트가 함께 있습니다. 대형 공장·창고 외벽은 5톤(45m)부터 굴절 장비까지, 상가 간판은 1톤~3.5톤으로 상담하고 출입 통제 시설은 승인 절차를 먼저 확인합니다. 평택스카이차 문의는 평택역·송탄 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 포승·청북 물류창고나 고덕 일대 신축 건물처럼 5톤 스카이차 이상이 필요한 외벽 작업이 함께 들어옵니다.',
  localFaq: [
    { q: '평택 고덕국제신도시 신축 상가 간판 작업도 되나요?', a: '가능합니다. 평택 고덕 신축 상가는 준공 전후로 출입 절차가 다를 수 있어 현장 출입 방법과 간판 높이, 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '평택 포승·안중 물류창고나 공장 외벽 작업도 되나요?', a: '가능합니다. 평택항 배후 물류창고는 층고가 높아 5톤(45m)부터 검토하고, 지붕 설비를 넘어야 하면 굴절 장비를 안내합니다. 출입 절차와 하역장 운영 시간을 함께 알려주세요.' },
  ],
  nearby: ['osan', 'hwaseong', 'anseong', 'asan', 'cheonan'],
});
export const SIHEUNG_DATA = makeConsultCity('siheung', '시흥시', '시흥', ['정왕동', '배곧동', '은행동', '대야동', '신천동', '목감동', '장곡동', '월곶동', '능곡동'], {
  localIntro: '시흥시는 정왕동 시화국가산업단지와 배곧신도시, 거북섬이 있는 시화MTV, 오이도·월곶 해안 상권이 함께 있는 도시입니다. 공단 공장·창고는 3톤 굴절·5톤 굴절까지, 배곧 신축 상가 간판과 아파트 외벽은 1톤~3.5톤부터 8톤(54m)까지 상담합니다. 시흥스카이차는 시화산단 공장 지붕처럼 설비를 넘는 작업은 굴절 장비로, 월곶·오이도 해안 상가 간판은 3.5톤 스카이차로, 배곧 고층 외벽은 5톤 스카이차 이상으로 구분해 상담합니다.',
  localFaq: [
    { q: '시흥 배곧신도시 아파트·상가 작업은 어떻게 예약하나요?', a: '작업 주소와 건물 높이, 작업 위치, 희망 시간을 알려주세요. 시흥 배곧 단지는 관리사무소 작업 허용 시간과 차량 정차 위치를 확인한 뒤 맞는 장비와 일정을 안내합니다.' },
    { q: '시흥 시화국가산업단지 공장 지붕 작업도 가능한가요?', a: '가능합니다. 공장 지붕은 환기 설비와 전선 때문에 굴절 장비가 맞는 경우가 많습니다. 공장 높이와 진입로, 출입 절차를 알려주시면 3톤 굴절·5톤 굴절 중 맞는 장비와 일정을 안내합니다.' },
  ],
  nearby: ['ansan', 'bucheon', 'gwangmyeong', 'anyang', 'namdonggu'],
});
export const GWANGJU_DATA = makeConsultCity('gwangju', '경기 광주시', '경기 광주', ['경안동', '송정동', '탄벌동', '쌍령동', '오포읍', '곤지암읍', '초월읍', '퇴촌면', '남한산성면'], {
  localIntro: '경기 광주시는 경안동·송정동 시내 상가와 오포읍·초월읍 주거지, 곤지암읍·퇴촌면 전원주택이 섞여 있고 남한산성 일대가 시 안에 있는 도시입니다. 산자락 경사지나 좁은 진입로 현장은 차량 진입 가능 여부를 먼저 확인하고 1톤~3.5톤 소형 장비를 우선 검토합니다. 경기 광주 스카이차는 오포·초월 아파트와 경안동 상가는 3.5톤 스카이차부터, 곤지암·도척 일대 물류창고 외벽은 5톤 스카이차나 굴절 장비로 높이와 설비 간섭을 확인해 상담합니다.',
  localFaq: [
    { q: '경기 광주 오포·곤지암 전원주택 외벽이나 지붕 작업도 되나요?', a: '가능합니다. 경기 광주 전원주택은 경사지와 마당 진입로 폭에 따라 장비가 달라지니, 주소와 집 앞 도로 사진을 보내주시면 1톤~3.5톤 또는 굴절 장비 중 맞는 것을 안내합니다.' },
    { q: '경기 광주 곤지암·초월 물류창고 외벽 작업은 몇 톤이 필요한가요?', a: '창고 처마 높이와 차량을 세울 수 있는 거리에 따라 달라집니다. 대부분 5톤(45m)부터 검토하고, 지붕 설비를 넘어 작업해야 하면 굴절 장비를 안내합니다. 하역장 운영 시간도 함께 알려주세요.' },
  ],
  nearby: ['seongnam', 'hanam', 'yongin', 'icheon', 'yangpyeong'],
});
export const GWANGMYEONG_DATA = makeConsultCity('gwangmyeong', '광명시', '광명', ['광명동', '철산동', '하안동', '소하동', '일직동', '학온동'], {
  localIntro: '광명시는 KTX 광명역과 대형 매장이 모인 일직동, 철산·하안동 대단지 아파트, 광명동 전통시장 상권이 있는 도시이며, 광명시흥 3기 신도시가 계획돼 있습니다. 철산·하안 아파트 외벽은 층수에 맞춰 5톤(45m) 이상, 광명시장 일대 상가 간판은 1톤~3.5톤으로 상담합니다. 광명스카이차 문의는 광명시장 골목 상가처럼 3.5톤 스카이차로 충분한 현장과, 일직동 대형 매장·철산 고층 단지처럼 5톤 스카이차 이상이 필요한 현장으로 나뉩니다.',
  localFaq: [
    { q: '광명 철산·하안동 아파트 외벽 작업은 몇 톤이 필요한가요?', a: '작업할 층에 따라 5톤(45m)부터 8톤(54m) 이상까지 달라집니다. 광명 단지명과 작업 층, 차량을 세울 수 있는 위치를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '광명 일직동 KTX 광명역 주변 대형 매장 간판도 작업하나요?', a: '가능합니다. 역 주변 대형 매장은 주차장·하역장 동선과 영업시간을 피한 작업 시간을 먼저 정해야 해서, 시설 관리 부서와 협의한 시간대와 간판 높이를 알려주시면 장비를 안내합니다.' },
  ],
  nearby: ['siheung', 'bucheon', 'anyang', 'guro', 'geumcheon'],
});
export const HANAM_DATA = makeConsultCity('hanam', '하남시', '하남', ['미사동', '덕풍동', '신장동', '풍산동', '감일동', '위례동', '춘궁동', '천현동'], {
  localIntro: '하남시는 미사강변도시와 감일·위례 신도시 아파트, 신장동 스타필드 하남이 있는 도시이며, 교산동 일대에 3기 신도시(하남교산)가 조성되고 있습니다. 미사·감일 고층 아파트 외벽은 8톤(54m) 이상, 덕풍·신장동 상가 간판은 1톤~3.5톤으로 상담합니다. 하남스카이차는 덕풍시장·신장동 원도심 상가는 3.5톤 스카이차로, 미사·감일·위례 고층 단지와 대형 상업시설 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '하남 미사강변도시 상가 간판 교체도 가능한가요?', a: '가능합니다. 하남 미사 상가는 건물 관리 규정상 작업 시간이 정해진 경우가 있어, 관리실 허용 시간과 상가 앞 정차 위치를 먼저 확인한 뒤 일정을 안내합니다.' },
    { q: '하남 감일·위례 신도시 아파트 외벽 작업도 가능한가요?', a: '가능합니다. 신도시 단지는 고층이 많아 8톤(54m) 이상이 필요한 경우가 많고, 단지 안 차량 설치 위치와 관리사무소 작업 허용 시간을 먼저 확인합니다. 동·호수와 작업 층을 알려주세요.' },
  ],
  nearby: ['seongnam', 'gwangju', 'namyangju', 'guri', 'gangdong'],
});
export const OSAN_DATA = makeConsultCity('osan', '오산시', '오산', ['오산동', '세교동', '원동', '궐동', '갈곶동', '수청동', '신장동', '남촌동'], {
  localIntro: '오산시는 오산역과 오산오색시장 주변 원도심 상가, 세교신도시 아파트 단지가 중심인 도시입니다. 원도심 시장 상가 간판은 통행이 적은 시간대에 1톤~3.5톤으로, 세교 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 오산스카이차는 오산역 원도심 상가처럼 차량 정차가 까다로운 곳은 3.5톤 스카이차로, 세교·궐동 고층 아파트 외벽은 5톤 스카이차 이상으로 나눠 상담합니다.',
  localFaq: [
    { q: '오산 오색시장 주변 상가 간판 작업은 언제 하나요?', a: '시장 영업 시간에는 통행이 많아 영업 전후나 휴무일에 작업하는 것이 안전합니다. 오산 현장 주소와 희망 시간을 알려주시면 정차 위치와 함께 가능한 시간대를 안내합니다.' },
    { q: '오산 세교신도시 아파트 외벽 작업은 어떻게 예약하나요?', a: '동·호수와 작업 층수, 단지 안 차량을 세울 위치를 알려주세요. 세교 단지는 관리사무소 작업 허용 시간을 먼저 확인한 뒤 5톤(45m) 이상 장비와 일정을 안내합니다.' },
  ],
  nearby: ['hwaseong', 'pyeongtaek', 'yongin', 'suwon'],
});
export const ICHEON_DATA = makeConsultCity('icheon', '이천시', '이천', ['중리동', '창전동', '부발읍', '장호원읍', '마장면', '신둔면', '대월면', '호법면', '백사면'], {
  localIntro: '이천시는 부발읍의 SK하이닉스 이천캠퍼스와 신둔면 도자기마을, 설봉공원이 있는 도시로, 중리·창전동 시내 상가와 넓은 읍·면 지역으로 이뤄져 있습니다. 공장·창고 현장은 출입 절차와 진입로를 먼저 확인하고, 읍·면 단독주택·창고 작업은 1톤~3.5톤부터 굴절 장비까지 상담합니다. 이천스카이차는 중리·창전동 시내 상가는 3.5톤 스카이차로, 부발·마장면 반도체 협력사 공장과 호법면 물류창고처럼 높은 외벽은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '이천 부발·마장 공장이나 창고 외벽 작업도 되나요?', a: '가능합니다. 이천 공장·창고는 출입 가능 시간과 대형 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 5톤(45m) 또는 3톤 굴절·5톤 굴절 중 맞는 장비를 안내합니다.' },
    { q: '이천 중리동·창전동 시내 상가 간판 작업도 되나요?', a: '가능합니다. 시내 상가 간판은 대부분 1톤~3.5톤으로 작업하며, 이천터미널 주변처럼 통행이 많은 곳은 이른 시간대를 권합니다. 주소와 간판 높이를 알려주시면 일정을 안내합니다.' },
  ],
  nearby: ['yongin', 'gwangju', 'yeoju', 'anseong'],
});
export const ANSEONG_DATA = makeConsultCity('anseong', '안성시', '안성', ['안성1동', '안성2동', '안성3동', '공도읍', '대덕면', '미양면', '원곡면', '양성면', '일죽면', '죽산면', '보개면'], {
  localIntro: '안성시는 공도읍 아파트와 안성 시내 상가, 원곡·일죽·양성면 일대에 늘어난 물류센터가 함께 있는 도시입니다. 물류센터·창고 외벽과 지붕은 높이에 따라 5톤(45m)부터 굴절 장비까지 상담하고, 넓은 읍·면 지역은 이동 시간을 먼저 확인합니다. 안성스카이차는 공도읍 아파트·상가는 3.5톤 스카이차로, 원곡·일죽면 물류센터처럼 층고가 높은 창고 외벽은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '안성 원곡·일죽 물류센터 외벽 작업도 가능한가요?', a: '가능합니다. 안성 물류센터는 화물차 동선과 출입 시간을 먼저 확인합니다. 작업 높이와 위치, 희망 일정을 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '안성 공도읍 아파트·상가 간판 작업도 가능한가요?', a: '가능합니다. 공도읍 상가 간판은 대부분 1톤~3.5톤으로 작업하고, 아파트 외벽은 층수에 따라 5톤(45m) 이상을 검토합니다. 안성 시내에서 떨어진 면 지역이라면 이동 시간도 함께 안내합니다.' },
  ],
  nearby: ['pyeongtaek', 'yongin', 'icheon', 'cheonan'],
});
export const UIWANG_DATA = makeConsultCity('uiwang', '의왕시', '의왕', ['고천동', '부곡동', '오전동', '내손동', '청계동', '포일동'], {
  localIntro: '의왕시는 부곡동의 의왕ICD(내륙컨테이너기지)와 철도박물관·의왕역, 백운호수 주변과 내손·포일동 아파트 단지가 있는 도시입니다. 컨테이너·물류 시설은 출입 승인 절차를 먼저 확인하고, 아파트 외벽은 층수에 맞춰 5톤(45m) 이상, 상가 간판은 1톤~3.5톤으로 상담합니다. 의왕스카이차는 오전·고천동 상가처럼 3.5톤 스카이차로 되는 작업과, 포일·내손동 고층 아파트나 부곡동 물류 시설처럼 5톤 스카이차 이상이 필요한 작업을 나눠 안내합니다.',
  localFaq: [
    { q: '의왕 내손·포일동 아파트 외벽 보수는 어떻게 예약하나요?', a: '의왕 단지명과 동 번호, 작업할 층과 위치를 알려주세요. 단지 안 차량 진입로와 정차 위치를 확인한 뒤 5톤(45m) 또는 8톤(54m) 이상 중 맞는 장비와 일정을 안내합니다.' },
    { q: '의왕 부곡동 의왕ICD 주변 물류창고 작업도 가능한가요?', a: '물류 시설은 출입 승인과 컨테이너 차량 동선을 먼저 확인해야 합니다. 출입 절차와 작업 가능 시간, 창고 높이를 알려주시면 5톤 스카이차 또는 굴절 장비 중 맞는 것을 안내합니다.' },
  ],
  nearby: ['anyang', 'gunpo', 'suwon', 'gwacheon', 'seongnam'],
});
export const GWACHEON_DATA = makeConsultCity('gwacheon', '과천시', '과천', ['중앙동', '별양동', '부림동', '원문동', '갈현동', '과천동', '문원동'], {
  localIntro: '과천시는 정부과천청사와 서울대공원·국립현대미술관 과천관, 재건축 아파트 단지와 과천지식정보타운이 있는 도시입니다. 신축 아파트 외벽과 지식정보타운 오피스는 층수에 맞춰 8톤(54m) 이상을, 별양동 등 중심상가 간판은 1톤~3.5톤으로 상담합니다. 과천스카이차는 별양·중앙동 상가 간판처럼 낮은 작업에는 3.5톤 스카이차를, 원문·갈현동 신축 단지 외벽에는 층수에 맞춘 고소 장비를 나눠 안내합니다.',
  localFaq: [
    { q: '과천 지식정보타운 신축 건물 외벽 작업도 가능한가요?', a: '작업할 층 높이가 장비 범위 안이면 가능합니다. 과천 신축 건물은 출입 절차와 작업 위치, 차량을 세울 공간을 알려주시면 8톤(54m)부터 19톤(75m) 가운데 맞는 장비를 안내합니다.' },
    { q: '과천 재건축 아파트 단지 안에서도 스카이차 작업이 되나요?', a: '단지 안 도로 폭과 지하주차장 상부 하중 제한, 관리사무소 작업 허용 시간을 먼저 확인합니다. 동·호수와 작업 높이를 알려주시면 차량 설치 위치를 정하고 5톤 스카이차 이상이 필요한지 안내합니다.' },
  ],
  nearby: ['anyang', 'uiwang', 'seongnam', 'seocho'],
});
export const YEOJU_DATA = makeConsultCity('yeoju', '여주시', '여주', ['여흥동', '중앙동', '오학동', '가남읍', '세종대왕면', '대신면', '북내면', '강천면', '점동면'], {
  localIntro: '여주시는 남한강을 끼고 세종대왕릉(영릉)과 신륵사가 있는 도시로, 2021년 능서면이 세종대왕면으로 이름을 바꿨고 상거동에는 여주 프리미엄 아울렛이 있습니다. 시내 상가 간판은 1톤~3.5톤, 읍·면 단독주택·창고는 이동 거리와 진입로를 먼저 확인하고 상담합니다. 여주스카이차는 여흥·중앙동 시내 상가와 아울렛 주변 매장 간판은 3.5톤 스카이차로, 가남읍 공장·창고처럼 높은 외벽은 5톤 스카이차로 상담합니다.',
  localFaq: [
    { q: '여주 가남읍·세종대왕면 창고나 단독주택 작업도 되나요?', a: '가능합니다. 여주 읍·면 현장은 이동 거리가 길 수 있어 주소와 작업 내용을 먼저 알려주시면 도착 가능 시간과 장비를 함께 안내합니다.' },
    { q: '여주 프리미엄 아울렛 주변 매장이나 상가 간판도 작업하나요?', a: '가능합니다. 대형 상업시설은 영업시간과 시설 관리 규정에 따라 작업 시간이 정해지는 경우가 많아, 관리사무소와 협의한 시간대와 간판 높이를 알려주시면 장비와 일정을 맞춰 안내합니다.' },
  ],
  nearby: ['icheon', 'yangpyeong', 'gwangju', 'wonju'],
});
export const YANGPYEONG_DATA = makeConsultCity('yangpyeong', '양평군', '양평', ['양평읍', '강상면', '강하면', '양서면', '옥천면', '서종면', '단월면', '청운면', '양동면', '지평면', '용문면', '개군면'], {
  localIntro: '양평군은 남한강·북한강이 만나는 두물머리(양서면)와 용문산이 있는 군으로, 양평읍 상가와 서종면·강하면 등 전원주택 지역이 넓게 퍼져 있습니다. 전원주택 외벽·지붕은 경사지와 마당 진입 여부를 먼저 확인하고 1톤~3.5톤 또는 굴절 장비를 상담하며, 군 면적이 넓어 이동 시간을 함께 안내합니다. 양평스카이차 문의는 양평읍·용문면 상가처럼 3.5톤 스카이차로 되는 현장과, 서종·옥천면 경사지 전원주택처럼 진입로 확인이 먼저인 현장으로 나뉩니다.',
  localFaq: [
    { q: '양평 서종·강하 전원주택 지붕 작업도 스카이차로 되나요?', a: '가능합니다. 양평 전원주택은 진입로 폭과 경사, 지붕 높이에 따라 장비가 달라집니다. 주소와 집 앞 도로 사진을 보내주시면 맞는 장비와 도착 시간을 안내합니다.' },
    { q: '양평 양평읍·용문면 상가 간판 작업도 되나요?', a: '가능합니다. 양평읍과 용문역 주변 상가 간판은 1톤~3.5톤으로 작업합니다. 양평은 군 면적이 넓고 주말 국도 정체가 있어 주소를 먼저 알려주시면 도착 가능 시간을 함께 안내합니다.' },
  ],
  nearby: ['namyangju', 'gapyeong', 'gwangju', 'yeoju', 'wonju'],
});
export const GOYANG_DATA = makeConsultCity('goyang', '고양시', '고양', ['장항동', '마두동', '백석동', '식사동', '대화동', '주엽동', '탄현동', '화정동', '행신동', '삼송동', '원흥동', '지축동'], {
  localIntro: '고양시는 1기 신도시인 일산과 킨텍스(대화동), 덕양구 삼송·원흥·지축 택지지구가 있는 도시이며, 창릉동 일대에 3기 신도시(고양창릉)가 조성되고 있습니다. 일산 아파트·오피스텔 외벽은 층수에 맞춰 8톤(54m) 이상, 라페스타·웨스턴돔 같은 상가 간판은 1톤~3.5톤으로 상담합니다. 고양스카이차는 화정·행신동 상가 간판처럼 3.5톤 스카이차로 되는 현장과, 일산 오피스텔·킨텍스 주변 건물처럼 5톤 스카이차 이상이 필요한 현장을 높이별로 안내합니다.',
  localFaq: [
    { q: '고양 일산 라페스타·웨스턴돔 상가 간판 작업도 되나요?', a: '가능합니다. 고양 일산 상가 거리는 보행자가 많아 통행 안전 공간과 작업 시간대를 먼저 정합니다. 간판 위치와 높이를 알려주시면 맞는 장비와 일정을 안내합니다.' },
    { q: '고양 삼송·원흥·지축 신축 아파트 외벽 작업도 되나요?', a: '가능합니다. 덕양구 택지지구 단지는 고층이 많아 8톤(54m) 이상을 검토하고, 단지 안 차량 설치 위치와 지하주차장 상부 하중을 먼저 확인합니다. 동·호수와 작업 층을 알려주세요.' },
  ],
  nearby: ['paju', 'yangju', 'uijeongbu', 'eunpyeong', 'mapo'],
});
export const NAMYANGJU_DATA = makeConsultCity('namyangju', '남양주시', '남양주', ['다산동', '별내동', '호평동', '평내동', '진접읍', '오남읍', '화도읍', '와부읍', '진건읍', '퇴계원읍'], {
  localIntro: '남양주시는 다산·별내신도시와 호평·평내 택지지구, 진접·오남읍 아파트가 있는 도시이며, 왕숙 일대에 3기 신도시(남양주왕숙)가 조성되고 있습니다. 신도시 고층 외벽은 8톤(54m) 이상, 화도·와부읍 등 읍 지역 상가·주택은 1톤~3.5톤으로 상담합니다. 남양주스카이차는 화도·와부읍 상가처럼 3.5톤 스카이차로 되는 작업과, 다산·별내 고층 단지와 진접 신축 건물처럼 5톤 스카이차 이상이 필요한 작업을 나눠 안내합니다.',
  localFaq: [
    { q: '남양주 다산·별내신도시 상가 간판 설치도 가능한가요?', a: '가능합니다. 남양주 신도시 상가는 관리 규정상 작업 시간이 정해진 경우가 있어 관리실 허용 시간과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비를 안내합니다.' },
    { q: '남양주 화도·수동 전원주택이나 펜션 작업도 되나요?', a: '가능합니다. 화도읍·수동면 전원주택은 경사지와 마당 진입로 폭에 따라 장비가 달라지니, 주소와 집 앞 도로 사진을 보내주시면 1톤~3.5톤이나 굴절 장비 중 맞는 것을 안내합니다.' },
  ],
  nearby: ['guri', 'hanam', 'gapyeong', 'pocheon', 'uijeongbu'],
});
export const PAJU_DATA = makeConsultCity('paju', '파주시', '파주', ['금촌동', '운정동', '교하동', '문산읍', '조리읍', '월롱면', '탄현면', '광탄면', '파주읍'], {
  localIntro: '파주시는 운정신도시와 문발동 파주출판도시, 월롱면 LG디스플레이 파주사업장, 탄현면 헤이리 예술마을이 있고 북쪽은 접경지역인 도시입니다. 운정 아파트·상가는 1톤~3.5톤부터 8톤(54m)까지 상담하고, 민간인 통제구역 인근은 출입 가능 여부를 먼저 확인합니다. 파주스카이차는 금촌·문산 원도심 상가는 3.5톤 스카이차로, 운정 고층 단지와 출판도시·산업단지 건물 외벽은 5톤 스카이차 이상으로 현장 높이를 확인해 안내합니다.',
  localFaq: [
    { q: '파주 운정신도시 상가 간판 교체도 되나요?', a: '가능합니다. 파주 운정 상가는 상가 앞 정차 위치와 보행자 통행을 확인한 뒤 일정을 잡습니다. 주소와 간판 높이를 알려주시면 1톤~3.5톤 또는 5톤(45m) 중 맞는 장비를 안내합니다.' },
    { q: '파주 문발동 출판도시나 산업단지 건물 외벽도 작업하나요?', a: '가능합니다. 출판도시와 산업단지 건물은 외벽 마감재와 건물 앞 조경 때문에 차량 설치 위치가 제한될 수 있어, 건물 높이와 주변 사진을 보내주시면 5톤 스카이차나 굴절 장비를 안내합니다.' },
  ],
  nearby: ['goyang', 'yangju', 'yeoncheon', 'gimpo'],
});
export const UIJEONGBU_DATA = makeConsultCity('uijeongbu', '의정부시', '의정부', ['의정부동', '호원동', '신곡동', '장암동', '민락동', '고산동', '가능동', '녹양동', '송산동'], {
  localIntro: '의정부시는 의정부역 일대 중심상권과 부대찌개 거리, 민락·고산지구 아파트가 있는 경기 북부의 중심 도시로, 의정부경전철이 시내를 지납니다. 역세권 상가 간판은 통행이 적은 시간대에 1톤~3.5톤으로, 민락·고산 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 의정부스카이차는 행복로·제일시장 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 민락·고산지구 고층 아파트처럼 5톤 스카이차 이상이 필요한 외벽 작업을 높이별로 상담합니다.',
  localFaq: [
    { q: '의정부역 주변 상가 간판 작업은 어떻게 예약하나요?', a: '작업 주소와 간판 위치·높이, 희망 시간을 알려주세요. 의정부역 일대는 유동인구가 많아 통행이 적은 시간대와 정차 위치를 함께 확인한 뒤 일정을 안내합니다.' },
    { q: '의정부 민락·고산지구 아파트 외벽 보수도 되나요?', a: '가능합니다. 민락·고산 단지는 작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토하고, 관리사무소 작업 허용 시간과 차량 설치 위치를 먼저 확인합니다. 동·호수와 작업 층을 알려주세요.' },
  ],
  nearby: ['yangju', 'pocheon', 'namyangju', 'dobong', 'nowon'],
});
export const GIMPO_DATA = makeConsultCity('gimpo', '김포시', '김포', ['김포본동', '사우동', '풍무동', '장기동', '구래동', '마산동', '운양동', '고촌읍', '양촌읍', '통진읍'], {
  localIntro: '김포시는 구래·장기·마산·운양동의 김포한강신도시와 풍무·사우동 시내, 양촌읍 산업단지가 있는 도시로, 김포골드라인이 신도시와 김포공항을 잇습니다. 한강신도시 상가 간판은 1톤~3.5톤, 고층 아파트 외벽은 8톤(54m) 이상, 양촌 공장은 굴절 장비까지 상담합니다. 김포스카이차는 사우·북변동 원도심 상가는 3.5톤 스카이차로, 양촌·대곶 공장과 한강신도시 고층 단지는 5톤 스카이차 이상으로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '김포 한강신도시(구래·장기동) 상가 간판 작업도 되나요?', a: '가능합니다. 김포 구래·장기동 상가는 상가 앞 정차 가능 위치와 작업 시간대를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '김포 양촌·대곶 공장 지붕이나 외벽 작업도 되나요?', a: '가능합니다. 양촌산업단지와 대곶면 공장은 진입로와 지붕 설비 위치를 확인한 뒤 5톤 스카이차 또는 3톤 굴절·5톤 굴절을 안내합니다. 공장 높이와 정문 쪽 도로 사진을 보내주세요.' },
  ],
  nearby: ['geomdangu', 'gyeyanggu', 'ganghwagun', 'gangseo', 'bucheon'],
});
export const YANGJU_DATA = makeConsultCity('yangju', '양주시', '양주', ['옥정동', '회천동', '양주동', '백석읍', '광적면', '은현면', '남면', '장흥면'], {
  localIntro: '양주시는 옥정·회천 신도시 아파트와 양주 시내, 공장·창고와 농가가 섞인 읍·면 지역, 장흥면 유원지가 있는 도시입니다. 옥정 신축 상가·아파트는 1톤~3.5톤부터 8톤(54m)까지, 읍·면 공장·창고는 진입로를 확인한 뒤 굴절 장비까지 상담합니다. 양주스카이차는 옥정·회천 신도시 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 광적·은현면 공장·창고처럼 5톤 스카이차나 굴절 장비가 필요한 외벽 작업을 함께 상담합니다.',
  localFaq: [
    { q: '양주 옥정신도시 상가 간판 설치도 가능한가요?', a: '가능합니다. 양주 옥정 신축 상가는 준공 전후로 출입 절차가 다를 수 있어 현장 출입 방법과 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '양주 광적면·남면 공장이나 창고 외벽 작업도 되나요?', a: '가능합니다. 읍·면 공장은 진입로가 좁거나 비포장인 곳이 있어 주소와 진입로 사진을 먼저 확인합니다. 창고 높이와 설비 위치에 따라 5톤 스카이차나 굴절 장비를 안내합니다.' },
  ],
  nearby: ['uijeongbu', 'dongducheon', 'pocheon', 'paju', 'goyang'],
});
export const GURI_DATA = makeConsultCity('guri', '구리시', '구리', ['인창동', '교문동', '수택동', '갈매동', '동구동', '토평동'], {
  localIntro: '구리시는 인창·교문·수택동 주거지와 구리역 상권, 구리농수산물도매시장, 갈매지구 아파트가 있는 작은 도시입니다. 시장·상가 건물 간판은 1톤~3.5톤, 갈매·인창 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 구리스카이차는 구리전통시장·돌다리 상권처럼 3.5톤 스카이차로 되는 상가 작업과, 갈매·토평동 고층 아파트처럼 5톤 스카이차 이상이 필요한 외벽 작업을 함께 상담합니다.',
  localFaq: [
    { q: '구리역 주변 상가 간판 작업도 되나요?', a: '가능합니다. 구리역 일대 상가는 통행이 적은 시간대와 정차 위치를 먼저 확인합니다. 구리 현장 주소와 간판 높이를 알려주시면 맞는 장비와 일정을 안내합니다.' },
    { q: '구리 농수산물도매시장 주변 창고나 상가 작업은 언제 하나요?', a: '도매시장 주변은 새벽부터 오전까지 차량 출입이 많아, 시장 운영이 한산한 오후 시간대를 권합니다. 주소와 작업 높이를 알려주시면 차량 정차 위치와 장비를 함께 안내합니다.' },
  ],
  nearby: ['namyangju', 'hanam', 'jungnang', 'gwangjin'],
});
export const POCHEON_DATA = makeConsultCity('pocheon', '포천시', '포천', ['소흘읍', '선단동', '포천동', '군내면', '가산면', '신북면', '영북면', '일동면', '이동면', '관인면'], {
  localIntro: '포천시는 2020년 유네스코 세계지질공원으로 인증된 한탄강과 영북면 산정호수가 있는 도시로, 소흘읍·포천동 시내 주거·상가와 넓은 읍·면 지역으로 이뤄져 있습니다. 읍·면 공장·창고와 단독주택은 진입로와 이동 시간을 먼저 확인하고, 소흘읍 아파트·상가는 1톤~3.5톤부터 5톤(45m)까지 상담합니다. 포천스카이차는 소흘읍 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 가산·신북면 공장처럼 5톤 스카이차나 굴절 장비가 필요한 작업을 나눠 상담합니다.',
  localFaq: [
    { q: '포천 소흘읍·포천동 상가 간판 작업도 되나요?', a: '가능합니다. 포천 현장 주소와 간판 높이를 알려주시면 이동 시간과 정차 위치를 확인해 1톤~3.5톤 또는 5톤(45m) 중 맞는 장비와 일정을 안내합니다.' },
    { q: '포천 가산면·신북면 공장 지붕 작업도 가능한가요?', a: '가능합니다. 포천 공장 지역은 진입로가 좁거나 경사진 곳이 있어 정문 쪽 도로 사진을 먼저 확인합니다. 지붕 설비를 넘어야 하면 3톤 굴절·5톤 굴절을 안내하고, 이동 시간도 함께 알려드립니다.' },
  ],
  nearby: ['uijeongbu', 'yangju', 'dongducheon', 'yeoncheon', 'gapyeong'],
});
export const DONGDUCHEON_DATA = makeConsultCity('dongducheon', '동두천시', '동두천', ['생연동', '보산동', '지행동', '송내동', '불현동', '상패동'], {
  localIntro: '동두천시는 소요산과 주한미군 기지(캠프 케이시), 관광특구인 보산동 상권, 지행·송내동 아파트가 있는 경기 북부의 작은 도시입니다. 보산동·생연동 상가 간판은 1톤~3.5톤, 지행·송내 아파트 외벽은 5톤(45m) 이상으로 상담하고, 군 시설 주변은 출입 가능 여부를 먼저 확인합니다. 동두천스카이차는 보산동·생연동 상가 간판은 3.5톤 스카이차로, 지행동 고층 아파트와 공장 외벽은 5톤 스카이차로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '동두천 보산동 관광특구 상가 간판 교체도 가능한가요?', a: '가능합니다. 동두천 보산동 상가 거리는 보행자 통행과 정차 위치를 먼저 확인한 뒤 일정을 잡습니다. 간판 위치와 높이를 알려주시면 맞는 장비를 안내합니다.' },
    { q: '동두천 지행·송내동 아파트 외벽 보수도 가능한가요?', a: '가능합니다. 지행·송내동 단지는 작업 층수에 따라 5톤(45m) 이상을 검토하고, 단지 안 차량 설치 위치를 먼저 확인합니다. 동·호수와 작업 위치를 알려주시면 일정을 안내합니다.' },
  ],
  nearby: ['yangju', 'pocheon', 'yeoncheon'],
});
export const GAPYEONG_DATA = makeConsultCity('gapyeong', '가평군', '가평', ['가평읍', '청평면', '설악면', '상면', '조종면', '북면'], {
  localIntro: '가평군은 자라섬(가평읍)과 청평호(청평면), 쁘띠프랑스 등 북한강 주변 관광지가 있는 군으로, 펜션·캠핑장과 전원주택이 곳곳에 있습니다. 펜션·전원주택 외벽·지붕은 경사지와 진입로를 먼저 확인하고 1톤~3.5톤 또는 굴절 장비로 상담합니다. 가평스카이차는 가평읍·청평면 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 설악면 리조트·펜션처럼 경사지 진입을 먼저 확인해야 하는 작업을 나눠 상담합니다.',
  localFaq: [
    { q: '가평 청평·설악 펜션 외벽이나 간판 작업도 되나요?', a: '가능합니다. 가평 펜션은 진입로가 좁거나 경사진 곳이 있어 주소와 진입로 사진을 먼저 받아 장비가 들어갈 수 있는지 확인한 뒤 일정과 도착 시간을 안내합니다.' },
    { q: '가평은 서울에서 멀어 배차가 늦지 않나요?', a: '가평은 경춘국도와 서울양양고속도로로 이동하며, 주말에는 관광 차량 때문에 정체가 잦습니다. 작업 주소를 먼저 알려주시면 이동 시간을 확인해 평일·오전 등 도착이 확실한 일정으로 안내합니다.' },
  ],
  nearby: ['namyangju', 'yangpyeong', 'pocheon', 'chuncheon'],
});
export const YEONCHEON_DATA = makeConsultCity('yeoncheon', '연천군', '연천', ['전곡읍', '연천읍', '청산면', '백학면', '미산면', '군남면', '신서면', '왕징면', '중면', '장남면'], {
  localIntro: '연천군은 구석기 유적인 전곡리 선사유적지(전곡읍)와 한탄강·임진강이 흐르는 군으로, 군사분계선과 맞닿은 접경지역입니다. 전곡·연천읍 상가와 단독주택은 1톤~3.5톤으로 상담하고, 민간인 통제구역이나 군 시설 인근은 출입 가능 여부와 이동 시간을 먼저 확인합니다. 연천스카이차 문의는 전곡읍 상가 간판처럼 3.5톤 스카이차로 되는 작업이 많고, 축사·창고처럼 높은 외벽은 5톤 스카이차를 검토하되 군 면적이 넓어 도착 시간을 먼저 정합니다.',
  localFaq: [
    { q: '연천 전곡읍·연천읍 현장도 배차되나요?', a: '현장 주소를 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다. 연천군 접경지역은 출입 절차가 필요한 곳이 있어 미리 확인해 주세요.' },
    { q: '연천 축사나 농가 창고 지붕 작업도 스카이차로 되나요?', a: '가능합니다. 축사·창고 지붕은 슬레이트 등 자재에 따라 작업 방식이 달라지고 진입로가 비포장인 경우가 많습니다. 주소와 진입로 사진, 지붕 높이를 알려주시면 장비와 이동 시간을 안내합니다.' },
  ],
  nearby: ['dongducheon', 'pocheon', 'paju'],
});

// ============================================
// 부산·대구·울산·대전·광주·세종 (2026-11 추가) — makeConsultCity, 지역별 확인된 사실로 작성
// ============================================
export const BUSAN_JUNGGU_DATA = makeConsultCity('busan-junggu', '부산 중구', '부산 중구', ['남포동', '광복동', '중앙동', '동광동', '대청동', '보수동', '부평동', '영주동'], {
  localIntro: '부산 중구는 자갈치시장·국제시장·광복로가 있는 남포동 일대 원도심 상권과 용두산공원, 중앙동 오피스가가 모인 곳입니다. 좁은 시장 골목과 오래된 상가 건물 현장은 1톤~3.5톤 소형 장비와 통행이 적은 시간대를 먼저 검토합니다. 부산 중구 스카이차는 광복로·국제시장처럼 골목이 좁은 상가는 3.5톤 스카이차로, 중앙동 오피스 건물과 남포동 숙박시설 외벽은 5톤 스카이차로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '부산 중구 남포동·광복로 상가 간판 작업은 언제 하나요?', a: '남포동·광복로는 낮 시간 보행자가 많아 영업 전후나 이른 시간 작업이 안전합니다. 부산 중구 현장 주소와 희망 시간을 알려주시면 정차 위치와 가능한 시간대를 안내합니다.' },
    { q: '부산 중구 중앙동·동광동 오피스 건물 외벽 작업도 되나요?', a: '가능합니다. 중앙동 오피스가는 차량 통행이 많은 도로변이라 정차 허용 시간과 보행자 통제 범위를 먼저 확인합니다. 건물 높이와 작업 위치를 알려주시면 5톤 스카이차 이상이 필요한지 안내합니다.' },
  ],
  nearby: ['busan-seogu', 'busan-donggu', 'busan-yeongdogu', 'busan-busanjingu'],
});
export const BUSAN_SEOGU_DATA = makeConsultCity('busan-seogu', '부산 서구', '부산 서구', ['충무동', '남부민동', '암남동', '아미동', '토성동', '동대신동', '서대신동', '부민동'], {
  localIntro: '부산 서구는 송도해수욕장이 있는 암남동, 부산대학교병원이 있는 아미동, 충무동·남부민동 수산시장 일대와 대신동 주거지가 있는 구입니다. 산비탈 주택가는 진입로와 차량 설치 위치를 먼저 확인하고, 해안 상가·숙박시설 외벽은 높이에 맞춰 5톤(45m) 이상을 상담합니다. 부산 서구 스카이차는 대신동·부민동 산비탈 주택가는 3.5톤 스카이차가 들어갈 수 있는지부터 확인하고, 충무동 수산시장 주변 창고와 송도 해안 건물 외벽은 5톤 스카이차로 상담합니다.',
  localFaq: [
    { q: '부산 서구 송도해수욕장 주변 건물 외벽 작업도 되나요?', a: '가능합니다. 부산 서구 해안 건물은 해변 도로 통행과 정차 위치를 먼저 확인합니다. 작업할 층 높이와 위치를 알려주시면 5톤(45m) 또는 8톤(54m) 중 맞는 장비를 안내합니다.' },
    { q: '부산 서구 아미동·대신동 산비탈 주택 작업도 가능한가요?', a: '경사가 심한 골목은 차량을 수평으로 고정할 수 있는지가 관건입니다. 주소와 집 앞 도로 사진을 보내주시면 1톤~3.5톤 소형 장비로 작업할 수 있는지 먼저 확인해 안내합니다.' },
  ],
  nearby: ['busan-junggu', 'busan-sahagu', 'busan-busanjingu', 'busan-yeongdogu'],
});
export const BUSAN_DONGGU_DATA = makeConsultCity('busan-donggu', '부산 동구', '부산 동구', ['초량동', '수정동', '좌천동', '범일동'], {
  localIntro: '부산 동구는 부산역이 있는 초량동과 북항 재개발 지역, 범일동 상권과 산복도로 주택가가 함께 있는 구입니다. 역 주변 상가·숙박시설 간판은 1톤~3.5톤, 북항 일대 신축 건물은 높이에 맞춰 8톤(54m) 이상을 상담하고, 산복도로 주택가는 진입로를 먼저 확인합니다. 부산 동구 스카이차는 초량 이바구길·수정동 산복도로처럼 경사진 주택가는 3.5톤 스카이차 진입 여부를 먼저 보고, 범일동 상가와 북항 신축 건물 외벽은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '부산 동구 부산역(초량동) 주변 간판 작업도 가능한가요?', a: '가능합니다. 부산역 일대는 차량·보행자 통행이 많아 정차 위치와 작업 시간대를 먼저 정합니다. 부산 동구 현장 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '부산 동구 산복도로 주택가에도 스카이차가 들어갈 수 있나요?', a: '산복도로는 경사가 심하고 길이 좁아 차량 고정 위치를 먼저 확인합니다. 주소와 집 앞 도로 사진을 보내주시면 1톤~3.5톤 소형 장비로 가능한지 확인하고, 어려우면 다른 작업 방식을 함께 상의합니다.' },
  ],
  nearby: ['busan-junggu', 'busan-busanjingu', 'busan-namgu', 'busan-yeongdogu'],
});
export const BUSAN_YEONGDOGU_DATA = makeConsultCity('busan-yeongdogu', '부산 영도구', '영도', ['남항동', '영선동', '신선동', '봉래동', '청학동', '동삼동'], {
  localIntro: '영도구는 영도대교·부산대교·남항대교·부산항대교로 육지와 이어진 섬으로, 태종대와 봉래동 조선소, 동삼동 해양 교육·연구 시설이 있습니다. 다리로 연결돼 차량 이동이 가능하며, 해안 경사지 주택가는 진입로를, 조선소·공장 시설은 출입 절차를 먼저 확인합니다. 영도스카이차는 남항동·봉래동 상가 간판은 3.5톤 스카이차로, 동삼동 신축 아파트와 해양 시설 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '부산 영도구도 스카이차 배차가 되나요? 섬이라 걱정돼요.', a: '영도는 다리로 육지와 이어져 있어 일반 현장처럼 차량으로 이동합니다. 부산 영도구 현장 주소와 작업 내용을 알려주시면 진입로와 장비 일정을 확인해 배차 가능 여부를 안내합니다.' },
    { q: '영도 흰여울마을·영선동 해안 경사지 주택도 작업되나요?', a: '해안 절벽 쪽 경사지 주택은 차량 진입이 어려운 곳이 많습니다. 주소와 진입로 사진을 먼저 보내주시면 1톤~3.5톤 소형 장비로 작업할 수 있는지 확인하고, 어려운 경우 미리 말씀드립니다.' },
  ],
  nearby: ['busan-junggu', 'busan-donggu', 'busan-seogu', 'busan-namgu'],
});
export const BUSAN_BUSANJINGU_DATA = makeConsultCity('busan-busanjingu', '부산 부산진구', '부산진', ['부전동', '전포동', '양정동', '범천동', '가야동', '개금동', '당감동', '초읍동', '연지동'], {
  localIntro: '부산진구는 부산의 대표 번화가인 서면(부전동) 상권과 부전시장, 전포동 카페거리, 부산시민공원이 있는 구입니다. 서면 상가 밀집 지역은 통행이 적은 시간대와 정차 위치를 먼저 정하고, 상가 간판은 1톤~3.5톤, 중층 건물 외벽은 5톤(45m)으로 상담합니다. 부산진스카이차는 서면·전포동 상가 간판처럼 3.5톤 스카이차로 되는 작업이 많고, 개금·당감동 고층 아파트와 서면 중층 빌딩 외벽은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '부산진구 서면 상가 간판 교체는 어떻게 예약하나요?', a: '작업 주소와 간판 위치·높이, 희망 시간을 알려주세요. 부산진구 서면은 유동인구가 많아 영업 전후 시간대와 정차 위치를 함께 확인한 뒤 일정을 안내합니다.' },
    { q: '부산진구 전포동 카페거리 상가 간판도 작업하나요?', a: '가능합니다. 전포동 카페거리는 골목이 좁고 주차 차량이 많아 이른 오전 작업을 권합니다. 주소와 간판 높이, 건물 앞 도로 사진을 보내주시면 1톤~3.5톤 장비로 일정을 안내합니다.' },
  ],
  nearby: ['busan-donggu', 'busan-yeonjegu', 'busan-namgu', 'busan-sasanggu', 'busan-seogu'],
});
export const BUSAN_DONGNAEGU_DATA = makeConsultCity('busan-dongnaegu', '부산 동래구', '동래', ['온천동', '사직동', '명륜동', '복천동', '수안동', '명장동', '안락동'], {
  localIntro: '동래구는 동래온천이 있는 온천동과 사직야구장이 있는 사직동, 동래읍성 일대 명륜·복천동이 있는 주거·상업 지역입니다. 온천동 숙박·상가 건물 간판은 1톤~3.5톤, 사직·명륜동 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 동래스카이차는 명륜·수안동 상가와 동래시장 주변처럼 3.5톤 스카이차로 되는 작업과, 사직·안락동 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '부산 동래구 온천동 상가·숙박시설 간판 작업도 되나요?', a: '가능합니다. 동래구 온천동 현장은 건물 앞 도로 폭과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '부산 동래구 사직동·명륜동 아파트 외벽 보수도 되나요?', a: '가능합니다. 사직·명륜동 단지는 작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토하고, 단지 안 차량 설치 위치와 관리사무소 작업 허용 시간을 먼저 확인합니다.' },
  ],
  nearby: ['busan-yeonjegu', 'busan-geumjeonggu', 'busan-haeundaegu', 'busan-busanjingu'],
});
export const BUSAN_NAMGU_DATA = makeConsultCity('busan-namgu', '부산 남구', '부산 남구', ['대연동', '용호동', '감만동', '우암동', '문현동', '용당동'], {
  localIntro: '부산 남구는 부경대·경성대가 있는 대연동, UN기념공원, 이기대와 용호동 고층 아파트, 감만·신선대 컨테이너 부두가 있는 구입니다. 용호동 고층 아파트 외벽은 층수에 맞춰 8톤(54m) 이상, 대학가 상가 간판은 1톤~3.5톤으로 상담하고, 부두 시설은 출입 승인 절차를 먼저 확인합니다. 부산 남구 스카이차는 대연·문현동 상가 간판은 3.5톤 스카이차로, 용호동 해안 고층 단지와 문현금융단지 주변 건물 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '부산 남구 대연동 대학가 상가 간판 작업도 되나요?', a: '가능합니다. 부산 남구 대연동 대학가는 보행자가 많아 이른 시간이나 영업 전후 작업을 권합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '부산 남구 용호동 고층 아파트 외벽도 스카이차로 되나요?', a: '작업할 층이 장비 작업 범위 안이면 가능합니다. 용호동 해안 단지는 바닷바람이 강한 날 작업이 제한될 수 있어 예비 일정을 함께 잡고, 층수와 작업 위치에 따라 8톤(54m) 이상 장비를 안내합니다.' },
  ],
  nearby: ['busan-suyeonggu', 'busan-busanjingu', 'busan-yeonjegu', 'busan-donggu'],
});
export const BUSAN_BUKGU_DATA = makeConsultCity('busan-bukgu', '부산 북구', '부산 북구', ['구포동', '화명동', '덕천동', '만덕동', '금곡동'], {
  localIntro: '부산 북구는 화명신도시(화명동)와 금곡동 아파트 단지, 구포시장이 있는 구포동, 덕천동 상권이 낙동강을 따라 이어진 구입니다. 화명·금곡 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 구포·덕천동 상가 간판은 1톤~3.5톤으로 상담합니다. 부산 북구 스카이차는 구포시장·덕천동 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 화명·금곡동 고층 단지처럼 5톤 스카이차 이상이 필요한 외벽 작업을 높이별로 안내합니다.',
  localFaq: [
    { q: '부산 북구 화명신도시 아파트 외벽 보수는 몇 톤이 필요한가요?', a: '작업할 층에 따라 5톤(45m)부터 8톤(54m) 이상까지 달라집니다. 부산 북구 단지명과 동 번호, 작업 층, 단지 안 정차 위치를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '부산 북구 구포시장 주변 상가 간판은 언제 작업하나요?', a: '구포시장은 장날과 오전 시간대에 통행이 많아 시장이 한산한 시간대를 권합니다. 주소와 간판 높이, 차량 정차 가능 위치를 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['busan-sasanggu', 'busan-geumjeonggu', 'busan-dongnaegu', 'busan-busanjingu', 'gimhae'],
});
export const BUSAN_HAEUNDAEGU_DATA = makeConsultCity('busan-haeundaegu', '부산 해운대구', '해운대', ['우동', '중동', '좌동', '송정동', '반여동', '반송동', '재송동'], {
  localIntro: '해운대구는 해운대해수욕장과 우동 마린시티·센텀시티, 중동의 초고층 건물, 좌동 신시가지가 있는 구로 부산의 고층 건물이 많이 모인 지역입니다. 고층 외벽은 작업 층수에 따라 8톤(54m)·17톤(58~65m)·19톤(75m)까지 상담하고, 그보다 높은 구간은 다른 작업 방식이 필요한지 함께 확인합니다. 해운대스카이차 문의는 고층 외벽만 있는 것이 아니라 반여·반송·재송동 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 좌동 아파트·센텀 주변 중층 건물처럼 5톤 스카이차로 되는 작업도 많습니다.',
  localFaq: [
    { q: '해운대구 마린시티·센텀시티 고층 건물 외벽도 스카이차로 되나요?', a: '작업할 층 높이가 장비 범위 안이면 가능합니다. 해운대구 현장은 건물 높이와 작업 위치, 차량을 세울 공간을 알려주시면 8톤(54m)부터 19톤(75m) 가운데 맞는 장비를 안내하고, 범위를 넘으면 미리 말씀드립니다.' },
    { q: '해운대해수욕장·구남로 상가 간판 작업은 언제 하나요?', a: '해수욕장 주변은 여름 성수기와 주말 저녁에 통행이 매우 많아 평일 오전 작업을 권합니다. 주소와 간판 높이를 알려주시면 보행자 통제 공간과 차량 정차 위치를 확인해 일정을 안내합니다.' },
  ],
  nearby: ['busan-suyeonggu', 'busan-gijanggun', 'busan-dongnaegu', 'busan-yeonjegu', 'busan-geumjeonggu'],
});
export const BUSAN_SAHAGU_DATA = makeConsultCity('busan-sahagu', '부산 사하구', '사하', ['하단동', '당리동', '괴정동', '감천동', '장림동', '신평동', '다대동'], {
  localIntro: '사하구는 신평·장림동 일대 서부산스마트밸리(옛 신평장림산업단지)와 감천문화마을, 다대포해수욕장, 하단동 상권이 있는 구입니다. 산업단지 공장 지붕·외벽은 3톤 굴절·5톤 굴절까지, 감천동 경사지 주택은 진입로를 확인한 뒤 소형 장비로 상담합니다. 사하스카이차는 하단·괴정동 상가 간판은 3.5톤 스카이차로, 다대동 신축 단지와 장림·신평동 공장 외벽은 5톤 스카이차나 굴절 장비로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '사하구 신평·장림 산업단지 공장 작업도 가능한가요?', a: '가능합니다. 사하구 산업단지 공장은 출입 가능 시간과 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 3톤 굴절·5톤 굴절 장비를 안내합니다.' },
    { q: '사하구 하단동·괴정동 상가 간판 교체도 되나요?', a: '가능합니다. 하단역·괴정 사거리 주변 상가는 통행이 많아 보행자 안전 공간과 차량 정차 위치를 먼저 확인합니다. 주소와 간판 높이를 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['busan-seogu', 'busan-sasanggu', 'busan-gangseogu'],
});
export const BUSAN_GEUMJEONGGU_DATA = makeConsultCity('busan-geumjeonggu', '부산 금정구', '금정', ['장전동', '구서동', '부곡동', '서동', '남산동', '청룡동', '노포동'], {
  localIntro: '금정구는 부산대학교가 있는 장전동 대학가 상권과 범어사·금정산, 구서·남산동 아파트, 노포동 부산종합버스터미널이 있는 구입니다. 대학가 상가 간판은 1톤~3.5톤, 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 금정스카이차는 장전동 대학가와 서동 시장 상가처럼 3.5톤 스카이차로 되는 작업과, 구서·남산동 고층 아파트와 노포동 터미널 주변 건물처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '금정구 부산대 앞 상가 간판 작업도 되나요?', a: '가능합니다. 금정구 장전동 대학가는 보행자가 많아 이른 시간 작업을 권합니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 장비와 일정을 안내합니다.' },
    { q: '금정구 구서동·남산동 아파트 외벽 보수도 가능한가요?', a: '가능합니다. 구서·남산동 단지는 작업 층수에 따라 5톤(45m) 이상을 검토하고, 금정산 자락 경사 단지는 차량 고정 위치를 먼저 확인합니다. 동·호수와 작업 층을 알려주세요.' },
  ],
  nearby: ['busan-dongnaegu', 'busan-bukgu', 'busan-gijanggun', 'busan-haeundaegu', 'yangsan'],
});
export const BUSAN_GANGSEOGU_DATA = makeConsultCity('busan-gangseogu', '부산 강서구', '부산 강서구', ['명지동', '대저동', '강동동', '녹산동', '가락동', '신호동', '가덕도동'], {
  localIntro: '부산 강서구는 김해국제공항과 명지국제신도시, 에코델타시티, 녹산국가산업단지와 부산신항이 있는 구로, 공항·항만·산업단지와 신도시가 함께 있습니다. 산업단지·물류창고는 3톤 굴절·5톤 굴절까지, 명지·에코델타 신축 상가 간판은 1톤~3.5톤으로 상담하고, 공항·항만 구역은 출입 승인 절차를 먼저 확인합니다. 부산 강서구 스카이차 문의는 명지·에코델타 신축 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 녹산·지사 산업단지 공장처럼 5톤 스카이차나 굴절 장비가 필요한 작업으로 나뉩니다.',
  localFaq: [
    { q: '부산 강서구 녹산산업단지나 신항 주변 창고 작업도 되나요?', a: '가능합니다. 부산 강서구 산업단지·항만 배후 창고는 화물차 동선과 출입 시간을 먼저 확인합니다. 작업 높이와 위치를 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '부산 강서구 명지국제신도시 아파트 외벽 작업도 되나요?', a: '가능합니다. 명지 단지는 고층이 많아 8톤(54m) 이상이 필요한 경우가 많고, 낙동강 하구 쪽은 바람이 강한 날 작업이 제한될 수 있습니다. 동·호수와 작업 층을 알려주시면 장비와 예비 일정을 안내합니다.' },
  ],
  nearby: ['busan-sahagu', 'busan-sasanggu', 'busan-bukgu', 'gimhae', 'changwon'],
});
export const BUSAN_YEONJEGU_DATA = makeConsultCity('busan-yeonjegu', '부산 연제구', '연제', ['연산동', '거제동'], {
  localIntro: '연제구는 부산시청이 있는 연산동과 부산지방법원 등 법조타운이 있는 거제동으로 이뤄진 구로, 연산동 교차로 일대 상권과 아파트 단지가 있습니다. 상가 간판은 1톤~3.5톤, 아파트·오피스 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 연제스카이차는 연산동 먹자골목과 거제동 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 연산·거제동 고층 아파트와 관공서 주변 오피스처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '연제구 연산동 상가 간판 교체는 어떻게 예약하나요?', a: '작업 주소와 간판 위치·높이, 희망 시간을 알려주세요. 연제구 연산동 교차로 주변은 차량 통행이 많아 정차 위치와 작업 시간대를 먼저 확인한 뒤 일정을 안내합니다.' },
    { q: '연제구 거제동 법조타운 주변 오피스 건물 작업도 되나요?', a: '가능합니다. 법원·검찰청 주변 오피스 건물은 출입 차량이 많아 정차 위치와 작업 시간을 먼저 정해야 합니다. 건물 관리 부서와 협의한 시간대와 작업 높이를 알려주시면 장비를 안내합니다.' },
  ],
  nearby: ['busan-dongnaegu', 'busan-busanjingu', 'busan-suyeonggu', 'busan-namgu', 'busan-haeundaegu'],
});
export const BUSAN_SUYEONGGU_DATA = makeConsultCity('busan-suyeonggu', '부산 수영구', '수영', ['광안동', '남천동', '민락동', '수영동', '망미동'], {
  localIntro: '수영구는 광안리해수욕장과 광안대교가 보이는 광안·민락동 해변 상권, 남천동 아파트 단지가 있는 구입니다. 해변 상가·카페 간판은 1톤~3.5톤, 해변 고층 건물 외벽은 층수에 맞춰 8톤(54m) 이상으로 상담하고, 해변 도로는 통행이 적은 시간대를 먼저 정합니다. 수영스카이차는 망미·수영동 주택가와 상가처럼 3.5톤 스카이차로 되는 작업과, 남천·광안동 고층 아파트처럼 5톤 스카이차 이상이 필요한 외벽 작업을 높이별로 안내합니다.',
  localFaq: [
    { q: '수영구 광안리 해변 상가 간판 작업은 언제 하나요?', a: '광안리 해변 도로는 저녁·주말 통행이 많아 평일 이른 시간 작업이 안전합니다. 수영구 현장 주소와 희망 시간을 알려주시면 정차 위치와 함께 가능한 시간대를 안내합니다.' },
    { q: '수영구 남천동·광안동 아파트 외벽 보수도 가능한가요?', a: '가능합니다. 해변과 가까운 단지는 바닷바람이 강한 날 고소 작업이 제한될 수 있어 예비 일정을 함께 잡습니다. 동·호수와 작업 층을 알려주시면 5톤(45m)~8톤(54m) 이상 장비를 안내합니다.' },
  ],
  nearby: ['busan-haeundaegu', 'busan-namgu', 'busan-yeonjegu'],
});
export const BUSAN_SASANGGU_DATA = makeConsultCity('busan-sasanggu', '부산 사상구', '사상', ['괘법동', '감전동', '주례동', '학장동', '엄궁동', '덕포동', '모라동', '삼락동'], {
  localIntro: '사상구는 학장·감전·모라동 일대 사상공업지역과 서부산종합버스터미널(괘법동) 주변 상권, 낙동강변 삼락생태공원이 있는 구입니다. 공장·창고 외벽과 지붕은 3톤 굴절·5톤 굴절까지, 터미널 주변 상가 간판은 1톤~3.5톤으로 상담합니다. 사상스카이차는 괘법·주례동 상가 간판은 3.5톤 스카이차로, 학장·감전동 공장 외벽과 엄궁·덕포동 아파트 외벽은 5톤 스카이차 이상으로 현장 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '사상구 사상공업지역 공장 지붕 작업도 가능한가요?', a: '가능합니다. 사상구 공업지역은 출입 시간과 대형 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 굴절 장비를 함께 안내합니다.' },
    { q: '사상구 서부산터미널·사상역 주변 상가 간판은 언제 하나요?', a: '사상역·터미널 주변은 버스와 보행자 통행이 많아 이른 오전 작업을 권합니다. 주소와 간판 높이를 알려주시면 정차 가능 위치를 확인해 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['busan-bukgu', 'busan-busanjingu', 'busan-sahagu', 'busan-gangseogu', 'busan-seogu'],
});
export const BUSAN_GIJANGGUN_DATA = makeConsultCity('busan-gijanggun', '부산 기장군', '기장', ['기장읍', '정관읍', '장안읍', '철마면'], {
  localIntro: '기장군은 정관신도시(정관읍)와 일광신도시, 오시리아 관광단지가 있는 기장읍, 고리원자력발전소가 있는 장안읍 등으로 이뤄진 군입니다. 신도시 아파트·상가는 1톤~3.5톤부터 8톤(54m)까지 상담하고, 발전소 등 출입 통제 시설은 승인 절차를, 읍·면 지역은 이동 시간을 먼저 확인합니다. 기장스카이차는 기장시장·일광 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 정관 고층 단지와 정관산업단지 공장처럼 5톤 스카이차 이상이 필요한 작업을 나눠 안내합니다.',
  localFaq: [
    { q: '기장군 정관신도시 상가 간판 설치도 가능한가요?', a: '가능합니다. 기장군 정관 신도시 상가는 관리 규정과 상가 앞 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '기장군 정관산업단지 공장 외벽이나 지붕 작업도 되나요?', a: '가능합니다. 정관산업단지 공장은 출입 절차와 작업 가능 시간을 먼저 확인하고, 지붕 설비를 넘어야 하면 3톤 굴절·5톤 굴절을 안내합니다. 공장 높이와 정문 쪽 사진을 보내주세요.' },
  ],
  nearby: ['busan-haeundaegu', 'busan-geumjeonggu', 'yangsan', 'ulsan-uljugun'],
});
export const DAEGU_JUNGGU_DATA = makeConsultCity('daegu-junggu', '대구 중구', '대구 중구', ['성내동', '삼덕동', '대봉동', '대신동', '남산동', '동인동', '계산동'], {
  localIntro: '대구 중구는 동성로와 서문시장(대신동), 약령시가 있는 대구 도심으로, 오래된 상가 건물과 시장 골목이 모여 있습니다. 동성로·시장 골목 상가 간판은 1톤~3.5톤과 통행이 적은 시간대를 먼저 검토하고, 대봉동 등 고층 주거지는 층수에 맞춰 상담합니다. 대구 중구 스카이차는 동성로·교동 골목처럼 3.5톤 스카이차로 되는 상가 작업이 많고, 대봉·남산동 고층 주상복합과 오피스 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '대구 중구 동성로 상가 간판 작업은 언제 하나요?', a: '동성로는 낮·저녁 보행자가 많아 영업 전 이른 시간 작업이 안전합니다. 대구 중구 현장 주소와 희망 시간을 알려주시면 정차 위치와 가능한 시간대를 안내합니다.' },
    { q: '대구 중구 서문시장 주변 상가나 창고 작업도 되나요?', a: '가능합니다. 서문시장 주변은 시장 운영 시간에 차량·보행자 통행이 많아 휴무일이나 이른 시간대를 권합니다. 주소와 작업 높이를 알려주시면 정차 위치를 확인해 1톤~3.5톤 장비를 안내합니다.' },
  ],
  nearby: ['daegu-namgu', 'daegu-seogu', 'daegu-bukgu', 'daegu-donggu', 'daegu-suseonggu'],
});
export const DAEGU_DONGGU_DATA = makeConsultCity('daegu-donggu', '대구 동구', '대구 동구', ['신암동', '신천동', '효목동', '방촌동', '신서동', '안심동', '지저동'], {
  localIntro: '대구 동구는 동대구역 일대 교통·상업 지역과 신서동 대구혁신도시, 안심 지역 아파트 단지, 팔공산 자락이 함께 있는 구입니다. 역세권 상가·호텔 간판은 1톤~3.5톤, 혁신도시 건물·아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m)으로 상담합니다. 대구 동구 스카이차는 신암·효목동 주택가와 상가처럼 3.5톤 스카이차로 되는 작업과, 혁신도시 공공기관 건물과 안심 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 함께 안내합니다.',
  localFaq: [
    { q: '대구 동구 동대구역 주변 상가 간판 작업도 되나요?', a: '가능합니다. 대구 동구 동대구역 일대는 차량 통행이 많아 정차 위치와 작업 시간대를 먼저 정합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '대구 동구 혁신도시(신서동) 건물 외벽 작업도 되나요?', a: '가능합니다. 혁신도시 공공기관 건물은 출입 절차와 작업 가능 시간이 정해진 곳이 많아 시설 관리 부서와 먼저 협의해 주세요. 건물 높이와 작업 위치를 알려주시면 장비를 안내합니다.' },
  ],
  nearby: ['daegu-suseonggu', 'daegu-bukgu', 'daegu-junggu', 'gyeongsan', 'yeongcheon'],
});
export const DAEGU_SEOGU_DATA = makeConsultCity('daegu-seogu', '대구 서구', '대구 서구', ['이현동', '중리동', '비산동', '평리동', '내당동', '상중이동', '원대동'], {
  localIntro: '대구 서구는 2022년 개통한 서대구역과 이현동 일대 서대구산업단지, 비산·평리동 주거지가 있는 구입니다. 산업단지 공장·창고는 3톤 굴절·5톤 굴절까지, 주거지 상가 간판은 1톤~3.5톤으로 상담합니다. 대구 서구 스카이차는 비산·평리동 주택가처럼 3.5톤 스카이차로 되는 작업과, 염색산업단지·서대구산업단지 공장처럼 5톤 스카이차나 굴절 장비가 필요한 작업으로 나눠 상담합니다.',
  localFaq: [
    { q: '대구 서구 서대구산업단지 공장 외벽 작업도 가능한가요?', a: '가능합니다. 대구 서구 산업단지 공장은 출입 가능 시간과 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 5톤(45m) 또는 굴절 장비 중 맞는 것을 안내합니다.' },
    { q: '대구 서구 평리동·내당동 주택가 외벽 작업도 되나요?', a: '가능합니다. 평리·내당동은 재개발 예정지와 오래된 주택이 섞여 있어 골목 폭과 전선 위치를 먼저 확인합니다. 주소와 집 앞 도로 사진을 보내주시면 1톤~3.5톤 장비로 가능한지 안내합니다.' },
  ],
  nearby: ['daegu-junggu', 'daegu-bukgu', 'daegu-dalseogu', 'daegu-namgu'],
});
export const DAEGU_NAMGU_DATA = makeConsultCity('daegu-namgu', '대구 남구', '대구 남구', ['대명동', '봉덕동', '이천동'], {
  localIntro: '대구 남구는 앞산 아래 대명동 주택가와 대학가, 봉덕동·이천동 주거지와 주한미군 기지(캠프 워커)가 있는 구입니다. 대명동 단독·다세대 골목은 1톤~3.5톤 소형 장비를 우선 검토하고, 군 시설 주변은 출입 가능 여부를 먼저 확인합니다. 대구 남구 스카이차는 대명동 대학가·주택가처럼 3.5톤 스카이차로 되는 작업이 많고, 봉덕·이천동 고층 아파트 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '대구 남구 대명동 골목 주택 외벽 작업도 되나요?', a: '가능합니다. 대구 남구 대명동 골목은 폭이 좁은 곳이 있어 주소와 집 앞 도로 사진을 먼저 받아 소형 장비 진입 여부를 확인한 뒤 일정을 안내합니다.' },
    { q: '대구 남구 앞산 카페거리 상가 간판도 작업하나요?', a: '가능합니다. 앞산 카페거리는 경사진 도로와 주말 방문 차량이 많아 평일 오전 작업을 권합니다. 주소와 간판 높이, 건물 앞 도로 사진을 보내주시면 1톤~3.5톤 장비로 일정을 안내합니다.' },
  ],
  nearby: ['daegu-junggu', 'daegu-suseonggu', 'daegu-dalseogu', 'daegu-seogu'],
});
export const DAEGU_BUKGU_DATA = makeConsultCity('daegu-bukgu', '대구 북구', '대구 북구', ['산격동', '침산동', '칠성동', '복현동', '태전동', '관음동', '읍내동', '동천동'], {
  localIntro: '대구 북구는 경북대학교와 엑스코(EXCO)가 있는 산격동, 칠성시장, 칠곡 지역(태전·관음·읍내동) 아파트 단지가 있는 구입니다. 칠곡 아파트 외벽은 층수에 맞춰 5톤(45m) 이상, 대학가·시장 상가 간판은 1톤~3.5톤으로 상담합니다. 대구 북구 스카이차는 산격동 대학가와 칠성시장 상가처럼 3.5톤 스카이차로 되는 작업과, 엑스코 주변 건물과 침산동 공장처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '대구 북구 칠곡 지역 아파트 외벽 보수는 어떻게 예약하나요?', a: '대구 북구 단지명과 동 번호, 작업할 층과 위치를 알려주세요. 단지 안 차량 진입로와 정차 위치를 확인한 뒤 5톤(45m) 또는 8톤(54m) 이상 중 맞는 장비와 일정을 안내합니다.' },
    { q: '대구 북구 3공단(침산·노원동) 공장 작업도 가능한가요?', a: '가능합니다. 침산·노원동 일대 공장은 진입로와 전선 위치를 먼저 확인하고, 외벽 높이와 지붕 설비에 따라 5톤 스카이차나 굴절 장비를 안내합니다. 공장 높이와 정문 쪽 사진을 보내주세요.' },
  ],
  nearby: ['daegu-junggu', 'daegu-donggu', 'daegu-seogu', 'daegu-dalseogu'],
});
export const DAEGU_SUSEONGGU_DATA = makeConsultCity('daegu-suseonggu', '대구 수성구', '수성', ['범어동', '만촌동', '수성동', '황금동', '지산동', '범물동', '두산동', '고산동'], {
  localIntro: '수성구는 수성못과 범어동 학원가·법조타운, 범어·만촌동 고층 아파트가 있는 구로, 시지 지역(고산동)에도 대단지 아파트가 있습니다. 범어·만촌동 고층 아파트 외벽은 층수에 맞춰 8톤(54m) 이상, 학원가 상가 간판은 1톤~3.5톤으로 상담합니다. 수성스카이차는 수성못 카페거리와 범어동 학원가 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 범어·만촌·시지 고층 단지처럼 5톤 스카이차 이상이 필요한 외벽 작업을 높이별로 안내합니다.',
  localFaq: [
    { q: '대구 수성구 범어동 고층 아파트 외벽 작업도 되나요?', a: '작업할 층 높이가 장비 범위 안이면 가능합니다. 수성구 범어동 현장은 작업 층과 위치, 단지 안 정차 공간을 알려주시면 8톤(54m)부터 19톤(75m) 가운데 맞는 장비를 안내합니다.' },
    { q: '대구 수성구 수성못 주변 상가 간판은 언제 작업하나요?', a: '수성못 주변은 저녁과 주말에 방문객이 많아 평일 오전 작업을 권합니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['daegu-junggu', 'daegu-donggu', 'daegu-namgu', 'gyeongsan', 'daegu-dalseonggun'],
});
export const DAEGU_DALSEOGU_DATA = makeConsultCity('daegu-dalseogu', '대구 달서구', '달서', ['상인동', '월성동', '진천동', '두류동', '감삼동', '이곡동', '용산동', '장기동'], {
  localIntro: '달서구는 대구에서 인구가 가장 많은 구로, 호산·갈산동 일대 성서산업단지와 두류공원·이월드, 상인·월성·진천동 아파트 단지가 있습니다. 산업단지 공장은 3톤 굴절·5톤 굴절까지, 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 달서스카이차는 두류·감삼동 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 성서산업단지 공장과 월성·상인동 고층 단지처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '달서구 성서산업단지 공장 외벽 작업도 가능한가요?', a: '가능합니다. 달서구 성서산업단지 공장은 출입 시간과 대형 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '대구 달서구 상인·월성동 아파트 외벽 보수는 몇 톤이 필요한가요?', a: '작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 단지 안 차량 설치 위치와 지하주차장 상부 여부, 관리사무소 작업 허용 시간을 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['daegu-seogu', 'daegu-namgu', 'daegu-dalseonggun', 'daegu-bukgu'],
});
export const DAEGU_DALSEONGGUN_DATA = makeConsultCity('daegu-dalseonggun', '대구 달성군', '달성', ['화원읍', '다사읍', '논공읍', '현풍읍', '유가읍', '옥포읍', '구지면', '가창면', '하빈면'], {
  localIntro: '달성군은 현풍·유가읍 대구테크노폴리스와 구지면 대구국가산업단지, 논공읍 산업단지, 화원·다사읍 아파트 단지가 넓게 퍼져 있는 군입니다. 산업단지 공장·창고는 3톤 굴절·5톤 굴절까지, 신도시 아파트·상가는 1톤~3.5톤부터 8톤(54m)까지 상담하고, 군 면적이 넓어 이동 시간을 먼저 확인합니다. 달성스카이차는 화원·다사읍 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 테크노폴리스·국가산단 공장처럼 5톤 스카이차나 굴절 장비가 필요한 작업으로 나눠 안내합니다.',
  localFaq: [
    { q: '달성군 테크노폴리스·국가산단 공장 작업도 되나요?', a: '가능합니다. 달성군 산업단지 공장은 출입 절차와 진입로를 먼저 확인합니다. 작업 높이와 위치, 희망 일정을 알려주시면 굴절 장비를 포함해 맞는 장비를 안내합니다.' },
    { q: '달성군 다사읍·화원읍 아파트나 상가 작업도 되나요?', a: '가능합니다. 다사·화원읍 아파트 외벽은 층수에 따라 5톤(45m) 이상을, 상가 간판은 1톤~3.5톤을 검토합니다. 주소와 작업 높이를 알려주시면 달서구와 가까운 동선으로 일정을 안내합니다.' },
  ],
  nearby: ['daegu-dalseogu', 'daegu-namgu', 'daegu-suseonggu', 'daegu-seogu'],
});
export const DAEGU_GUNWIGUN_DATA = makeConsultCity('daegu-gunwigun', '대구 군위군', '군위', ['군위읍', '소보면', '효령면', '부계면', '우보면', '의흥면', '산성면'], {
  localIntro: '군위군은 2023년 7월 경상북도에서 대구로 편입된 군으로, 소보면 일대가 대구경북 통합신공항 이전지로 정해진 농촌 지역입니다. 읍·면 단독주택·창고 작업은 이동 거리와 진입로를 먼저 확인하고 1톤~3.5톤 또는 굴절 장비로 상담합니다. 군위스카이차 문의는 군위읍 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 축사·창고처럼 5톤 스카이차가 필요한 작업이 많으며, 대구 시내에서 이동 시간이 걸려 도착 시각을 먼저 정합니다.',
  localFaq: [
    { q: '대구 군위군 읍·면 지역도 배차되나요?', a: '현장 주소를 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다. 군위군 읍·면 현장은 도착 시간이 도심보다 길 수 있어 일정을 여유 있게 잡아 주세요.' },
    { q: '대구 군위군 축사나 창고 지붕 작업도 스카이차로 되나요?', a: '가능합니다. 농촌 지역 축사·창고는 진입로가 비포장이거나 좁은 경우가 많아 주소와 진입로 사진을 먼저 확인합니다. 지붕 높이와 자재에 따라 장비를 정하고 이동 시간도 함께 안내합니다.' },
  ],
  nearby: ['daegu-donggu', 'daegu-bukgu', 'yeongcheon'],
});
export const ULSAN_JUNGGU_DATA = makeConsultCity('ulsan-junggu', '울산 중구', '울산 중구', ['성남동', '학성동', '태화동', '다운동', '병영동', '우정동', '유곡동', '약사동'], {
  localIntro: '울산 중구는 성남동 원도심 상권과 태화강 국가정원(태화동), 공공기관이 이전한 울산혁신도시(우정·유곡동 일대)가 있는 구입니다. 원도심 상가 간판은 1톤~3.5톤, 혁신도시 건물·아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 울산 중구 스카이차는 성남동·옥교동 원도심 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 혁신도시 공공기관 건물과 태화·우정동 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '울산 중구 성남동 원도심 상가 간판 작업도 되나요?', a: '가능합니다. 울산 중구 성남동은 보행자가 많은 상권이라 영업 전후 시간대와 정차 위치를 먼저 정합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '울산 중구 혁신도시(우정·유곡동) 건물 외벽 작업도 되나요?', a: '가능합니다. 혁신도시 공공기관 건물은 출입 절차와 작업 가능 시간을 먼저 확인해야 합니다. 시설 관리 부서와 협의한 일정과 건물 높이를 알려주시면 5톤 스카이차 이상 장비를 안내합니다.' },
  ],
  nearby: ['ulsan-namgu', 'ulsan-bukgu', 'ulsan-uljugun'],
});
export const ULSAN_NAMGU_DATA = makeConsultCity('ulsan-namgu', '울산 남구', '울산 남구', ['삼산동', '달동', '신정동', '무거동', '옥동', '야음동', '선암동', '대현동'], {
  localIntro: '울산 남구는 울산석유화학단지와 울산항, 고래문화특구가 있는 장생포, 삼산동 상권과 무거·옥동 주거지가 함께 있는 구입니다. 석유화학 시설은 출입·안전 절차를 먼저 확인하고, 삼산동 상가 간판은 1톤~3.5톤, 고층 건물 외벽은 8톤(54m) 이상으로 상담합니다. 울산 남구 스카이차는 삼산동·달동 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 석유화학단지 협력사 공장과 신정·옥동 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 나눠 안내합니다.',
  localFaq: [
    { q: '울산 남구 삼산동 상가 간판 교체는 어떻게 예약하나요?', a: '작업 주소와 간판 위치·높이, 희망 시간을 알려주세요. 울산 남구 삼산동은 차량·보행자 통행이 많아 정차 위치와 작업 시간대를 확인한 뒤 일정을 안내합니다.' },
    { q: '울산 남구 석유화학단지 협력업체 공장 작업도 가능한가요?', a: '석유화학 시설은 안전교육·작업허가 등 출입 절차가 엄격합니다. 원청의 출입 승인과 작업 가능 시간을 먼저 확인해 주시면, 작업 높이와 설비 위치에 맞춰 5톤 스카이차나 굴절 장비를 안내합니다.' },
  ],
  nearby: ['ulsan-junggu', 'ulsan-donggu', 'ulsan-bukgu', 'ulsan-uljugun'],
});
export const ULSAN_DONGGU_DATA = makeConsultCity('ulsan-donggu', '울산 동구', '울산 동구', ['전하동', '방어동', '일산동', '화정동', '대송동', '남목동'], {
  localIntro: '울산 동구는 HD현대중공업 조선소가 있는 전하동 일대와 대왕암공원·일산해수욕장, 방어진항이 있는 조선·해안 지역입니다. 조선소 협력업체 공장·창고는 출입 절차와 진입로를 확인한 뒤 굴절 장비까지 상담하고, 주거지 상가 간판은 1톤~3.5톤으로 안내합니다. 울산 동구 스카이차는 일산동·화정동 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 조선소 협력사 공장과 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '울산 동구 조선소 주변 공장 외벽 작업도 되나요?', a: '가능합니다. 울산 동구 조선소 주변 공장은 출입 승인과 작업 가능 시간을 먼저 확인합니다. 작업 높이와 위치를 알려주시면 굴절 장비를 포함해 맞는 장비를 안내합니다.' },
    { q: '울산 동구 일산해수욕장·방어진 주변 상가 간판도 되나요?', a: '가능합니다. 해안 상가는 바닷바람이 강한 날 작업이 제한될 수 있어 예비 일정을 함께 잡습니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 일정을 안내합니다.' },
  ],
  nearby: ['ulsan-bukgu', 'ulsan-namgu', 'ulsan-junggu'],
});
export const ULSAN_BUKGU_DATA = makeConsultCity('ulsan-bukgu', '울산 북구', '울산 북구', ['양정동', '염포동', '효문동', '농소동', '호계동', '송정동', '강동동', '화봉동'], {
  localIntro: '울산 북구는 양정동 현대자동차 울산공장과 효문동 일대 산업단지, 송정·호계 택지지구 아파트, 강동 해안이 있는 구입니다. 공장·창고는 3톤 굴절·5톤 굴절까지, 송정·호계 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 울산 북구 스카이차는 호계·농소 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 자동차 부품 협력사 공장과 매곡·송정 고층 단지처럼 5톤 스카이차 이상이 필요한 작업으로 나눠 상담합니다.',
  localFaq: [
    { q: '울산 북구 효문·양정 공장 지역 작업도 가능한가요?', a: '가능합니다. 울산 북구 공장 지역은 출입 시간과 대형 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '울산 북구 송정·호계 택지지구 상가 간판 설치도 되나요?', a: '가능합니다. 택지지구 신축 상가는 입점 일정에 맞춰 간판을 설치하는 경우가 많아 희망 날짜와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비로 일정을 안내합니다.' },
  ],
  nearby: ['ulsan-junggu', 'ulsan-donggu', 'ulsan-namgu', 'gyeongju'],
});
export const ULSAN_ULJUGUN_DATA = makeConsultCity('ulsan-uljugun', '울산 울주군', '울주', ['언양읍', '범서읍', '온산읍', '온양읍', '서생면', '웅촌면', '두동면', '상북면'], {
  localIntro: '울주군은 온산국가산업단지(온산읍)와 KTX 울산역, 언양읍 시가지, 간절곶과 새울원자력발전소가 있는 서생면 등으로 이뤄진 넓은 군입니다. 산업단지 공장은 출입 절차를 먼저 확인하고 굴절 장비까지 상담하며, 언양·범서 주거지 상가는 1톤~3.5톤으로, 읍·면 지역은 이동 시간을 함께 안내합니다. 울주스카이차는 언양·범서 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 온산·온양 공장과 KTX 울산역 주변 신축 건물처럼 5톤 스카이차 이상이 필요한 작업을 함께 안내합니다.',
  localFaq: [
    { q: '울주군 온산산업단지 공장 작업도 되나요?', a: '가능합니다. 울주군 온산 산업단지는 출입·안전 절차가 정해진 곳이 있어 출입 방법과 작업 가능 시간을 먼저 확인한 뒤 장비와 일정을 안내합니다.' },
    { q: '울주군 언양읍·범서읍 상가나 아파트 작업도 되나요?', a: '가능합니다. 언양·범서 상가 간판은 1톤~3.5톤으로, 구영리·천상 일대 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 주소와 작업 높이를 알려주시면 이동 시간까지 함께 안내합니다.' },
  ],
  nearby: ['ulsan-junggu', 'ulsan-namgu', 'busan-gijanggun', 'yangsan', 'gyeongju'],
});
export const DAEJEON_DONGGU_DATA = makeConsultCity('daejeon-donggu', '대전 동구', '대전 동구', ['정동', '중동', '삼성동', '용운동', '가양동', '판암동', '신흥동', '대동'], {
  localIntro: '대전 동구는 대전역(정동)과 중앙시장 주변 원도심 상권, 가양·용운·판암동 주거지가 있는 구입니다. 시장·원도심 상가 간판은 1톤~3.5톤과 통행이 적은 시간대를, 아파트 외벽은 층수에 맞춰 5톤(45m) 이상을 상담합니다. 대전 동구 스카이차는 대전역 앞 원도심과 중앙시장처럼 3.5톤 스카이차로 되는 상가 작업이 많고, 가양·용운동 고층 아파트와 역세권 재개발 건물 외벽은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '대전 동구 대전역·중앙시장 주변 상가 간판 작업도 되나요?', a: '가능합니다. 대전 동구 중앙시장 일대는 영업 시간 통행이 많아 영업 전후나 휴무일 작업을 권합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '대전 동구 가양·용운동 아파트 외벽 보수도 가능한가요?', a: '가능합니다. 가양·용운동 단지는 작업 층수에 따라 5톤(45m) 이상을 검토하고, 경사진 단지는 차량 고정 위치를 먼저 확인합니다. 동·호수와 작업 층을 알려주시면 일정을 안내합니다.' },
  ],
  nearby: ['daejeon-junggu', 'daejeon-daedeokgu', 'daejeon-seogu'],
});
export const DAEJEON_JUNGGU_DATA = makeConsultCity('daejeon-junggu', '대전 중구', '대전 중구', ['은행동', '대흥동', '선화동', '문화동', '태평동', '유천동', '오류동', '산성동'], {
  localIntro: '대전 중구는 은행동·대흥동 원도심 상권과 선화동 옛 도심, 보문산과 대전오월드가 있는 구입니다. 원도심 상가 간판은 1톤~3.5톤, 태평·문화동 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 대전 중구 스카이차는 은행동·대흥동 골목 상가처럼 3.5톤 스카이차로 되는 작업과, 태평·문화동 고층 아파트와 선화동 오피스처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '대전 중구 은행동 상가 간판 교체는 언제 하나요?', a: '은행동 일대는 낮 시간 보행자가 많아 영업 전 이른 시간 작업이 안전합니다. 대전 중구 현장 주소와 희망 시간을 알려주시면 정차 위치와 가능한 시간대를 안내합니다.' },
    { q: '대전 중구 태평동·문화동 아파트 외벽 작업은 몇 톤이 필요한가요?', a: '작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 단지 안 차량 설치 위치와 지하주차장 상부 여부, 관리사무소 작업 허용 시간을 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['daejeon-donggu', 'daejeon-seogu', 'daejeon-daedeokgu'],
});
export const DAEJEON_SEOGU_DATA = makeConsultCity('daejeon-seogu', '대전 서구', '대전 서구', ['둔산동', '탄방동', '월평동', '갈마동', '관저동', '가수원동', '도마동', '용문동'], {
  localIntro: '대전 서구는 대전시청과 정부대전청사가 있는 둔산동 행정·상업 중심지와 탄방·월평·관저동 아파트 단지가 있는 구입니다. 둔산동 오피스·상가 건물 간판은 관리 규정과 정차 위치를 먼저 확인하고, 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m)으로 상담합니다. 대전 서구 스카이차는 갈마·도마동 주택가와 상가처럼 3.5톤 스카이차로 되는 작업과, 둔산 오피스 빌딩과 관저·가수원동 고층 아파트처럼 5톤 스카이차 이상이 필요한 작업을 높이별로 안내합니다.',
  localFaq: [
    { q: '대전 서구 둔산동 오피스 건물 간판 작업도 되나요?', a: '가능합니다. 대전 서구 둔산동 오피스 건물은 관리실 승인과 작업 가능 시간을 먼저 확인합니다. 간판 높이와 위치를 알려주시면 맞는 장비와 일정을 안내합니다.' },
    { q: '대전 서구 관저동·가수원동 아파트 외벽도 작업하나요?', a: '가능합니다. 관저·가수원동 단지는 작업 층수에 따라 5톤(45m) 이상을 검토하고, 단지 안 차량 설치 위치를 먼저 확인합니다. 동·호수와 작업 위치를 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['daejeon-yuseonggu', 'daejeon-junggu', 'daejeon-daedeokgu', 'gyeryong', 'nonsan'],
});
export const DAEJEON_YUSEONGGU_DATA = makeConsultCity('daejeon-yuseonggu', '대전 유성구', '유성', ['봉명동', '궁동', '어은동', '노은동', '지족동', '관평동', '전민동', '구암동', '도룡동'], {
  localIntro: '유성구는 KAIST와 충남대학교, 정부출연연구기관이 모인 대덕연구개발특구, 유성온천이 있는 봉명동, 노은·관평동 아파트 단지가 있는 구입니다. 연구기관·기업 건물은 출입 절차를 먼저 확인하고, 대학가·온천 지역 상가 간판은 1톤~3.5톤, 아파트 외벽은 5톤(45m) 이상으로 상담합니다. 유성스카이차는 궁동·봉명동 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 도룡동 연구시설·관평동 기업 건물과 노은·지족 고층 단지처럼 5톤 스카이차 이상이 필요한 작업을 함께 상담합니다.',
  localFaq: [
    { q: '대전 유성구 대덕연구단지 건물 외벽 작업도 가능한가요?', a: '가능합니다. 유성구 연구단지 건물은 출입 승인 절차와 작업 가능 시간을 먼저 확인합니다. 작업 높이와 위치를 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '대전 유성구 궁동·봉명동 대학가 상가 간판도 되나요?', a: '가능합니다. 대학가와 온천 지역 상가는 저녁 유동인구가 많아 오전 작업을 권합니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['daejeon-seogu', 'daejeon-daedeokgu', 'sejong-si', 'gongju', 'gyeryong'],
});
export const DAEJEON_DAEDEOKGU_DATA = makeConsultCity('daejeon-daedeokgu', '대전 대덕구', '대덕', ['오정동', '대화동', '문평동', '신탄진동', '송촌동', '법동', '중리동', '목상동'], {
  localIntro: '대덕구는 대화동·문평동 일대 대전산업단지·대덕산업단지와 오정동 농수산물도매시장, 신탄진·송촌동 주거지가 있는 구입니다. 산업단지 공장·창고는 3톤 굴절·5톤 굴절까지, 주거지 상가 간판은 1톤~3.5톤으로 상담합니다. 대덕스카이차는 신탄진·송촌동 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 대화·문평동 산업단지 공장처럼 5톤 스카이차나 굴절 장비가 필요한 작업을 나눠 안내합니다.',
  localFaq: [
    { q: '대전 대덕구 산업단지 공장 작업도 되나요?', a: '가능합니다. 대덕구 산업단지 공장은 출입 시간과 대형 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 굴절 장비를 함께 안내합니다.' },
    { q: '대전 대덕구 신탄진·송촌동 상가 간판 작업도 되나요?', a: '가능합니다. 신탄진역과 송촌동 상가 간판은 대부분 1톤~3.5톤으로 작업합니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 작업 시간과 비용을 안내합니다.' },
  ],
  nearby: ['daejeon-yuseonggu', 'daejeon-donggu', 'daejeon-seogu', 'sejong-si', 'cheongju'],
});
export const GWANGJU_DONGGU_DATA = makeConsultCity('gwangju-donggu', '광주 동구', '광주 동구', ['충장동', '동명동', '계림동', '산수동', '지산동', '학동', '서남동'], {
  localIntro: '광주 동구는 충장로·금남로 원도심 상권과 국립아시아문화전당, 동명동 카페거리, 전남대학교병원(학동)이 있는 구입니다. 원도심 상가 간판은 1톤~3.5톤과 통행이 적은 시간대를 먼저 검토하고, 병원·고층 건물 외벽은 층수에 맞춰 상담합니다. 광주 동구 스카이차는 충장로·동명동 골목 상가처럼 3.5톤 스카이차로 되는 작업이 많고, 학동·지산동 고층 아파트와 병원 건물 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '광주 동구 충장로·동명동 상가 간판 작업도 되나요?', a: '가능합니다. 광주 동구 충장로 일대는 보행자가 많아 영업 전 이른 시간 작업을 권합니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 장비와 일정을 안내합니다.' },
    { q: '광주 동구 학동·지산동 아파트 외벽 보수도 가능한가요?', a: '가능합니다. 무등산 자락 경사 단지는 차량 고정 위치를 먼저 확인하고, 작업 층수에 따라 5톤(45m) 이상을 검토합니다. 동·호수와 작업 층을 알려주시면 일정을 안내합니다.' },
  ],
  nearby: ['gwangju-bukgu', 'gwangju-namgu', 'gwangju-seogu'],
});
export const GWANGJU_SEOGU_DATA = makeConsultCity('gwangju-seogu', '광주 서구', '광주 서구', ['치평동', '상무동', '광천동', '화정동', '농성동', '금호동', '풍암동', '쌍촌동'], {
  localIntro: '광주 서구는 시청사와 김대중컨벤션센터가 있는 치평동 상무지구, 광천동 종합버스터미널, 풍암·금호동 아파트 단지가 있는 구입니다. 상무지구 오피스·상가 간판은 1톤~3.5톤부터, 고층 건물 외벽은 8톤(54m) 이상으로 상담합니다. 광주 서구 스카이차는 양동시장·농성동 상가처럼 3.5톤 스카이차로 되는 작업과, 상무지구 오피스 빌딩과 풍암·금호동 고층 단지처럼 5톤 스카이차 이상이 필요한 작업을 함께 안내합니다.',
  localFaq: [
    { q: '광주 서구 상무지구 상가 간판 교체는 어떻게 예약하나요?', a: '작업 주소와 간판 위치·높이, 희망 시간을 알려주세요. 광주 서구 상무지구 건물은 관리 규정과 정차 위치를 먼저 확인한 뒤 맞는 장비와 일정을 안내합니다.' },
    { q: '광주 서구 풍암·금호동 아파트 외벽 작업은 몇 톤이 필요한가요?', a: '작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 단지 안 차량 설치 위치와 관리사무소 작업 허용 시간을 알려주시면 맞는 장비와 일정을 안내합니다.' },
  ],
  nearby: ['gwangju-namgu', 'gwangju-donggu', 'gwangju-bukgu', 'gwangju-gwangsangu'],
});
export const GWANGJU_NAMGU_DATA = makeConsultCity('gwangju-namgu', '광주 남구', '광주 남구', ['양림동', '봉선동', '주월동', '월산동', '방림동', '백운동', '진월동', '효덕동'], {
  localIntro: '광주 남구는 근대 건축물이 남아 있는 양림동 역사문화마을과 봉선동 학원가·아파트, 주월·진월동 주거지가 있는 구입니다. 양림동 오래된 건물 외벽·간판은 건물 상태와 진입로를 먼저 확인하고 1톤~3.5톤으로, 봉선동 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 광주 남구 스카이차는 양림동·백운동 골목 상가처럼 3.5톤 스카이차로 되는 작업과, 봉선·진월동 고층 아파트처럼 5톤 스카이차 이상이 필요한 외벽 작업을 높이별로 상담합니다.',
  localFaq: [
    { q: '광주 남구 봉선동 아파트 외벽 작업도 되나요?', a: '가능합니다. 광주 남구 봉선동 단지명과 작업할 층, 단지 안 정차 위치를 알려주시면 5톤(45m) 또는 8톤(54m) 이상 중 맞는 장비와 일정을 안내합니다.' },
    { q: '광주 남구 양림동 근대건축물 주변 작업도 가능한가요?', a: '양림동 일대는 역사문화마을로 관리되는 구역이 있어 건물 소유자·관리 주체의 작업 허가를 먼저 확인해 주세요. 골목 폭과 전선 위치를 본 뒤 1톤~3.5톤 소형 장비로 가능한지 안내합니다.' },
  ],
  nearby: ['gwangju-seogu', 'gwangju-donggu', 'gwangju-gwangsangu', 'naju'],
});
export const GWANGJU_BUKGU_DATA = makeConsultCity('gwangju-bukgu', '광주 북구', '광주 북구', ['용봉동', '중흥동', '운암동', '문흥동', '두암동', '일곡동', '양산동', '신용동'], {
  localIntro: '광주 북구는 전남대학교가 있는 용봉동 대학가와 광주역(중흥동), 운암·문흥·일곡동 아파트 단지가 있는 구입니다. 대학가 상가 간판은 1톤~3.5톤, 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 광주 북구 스카이차는 용봉동 대학가와 말바우시장 상가처럼 3.5톤 스카이차로 되는 작업과, 일곡·문흥·신용동 고층 단지와 본촌산업단지 공장처럼 5톤 스카이차 이상이 필요한 작업을 함께 안내합니다.',
  localFaq: [
    { q: '광주 북구 전남대 앞 상가 간판 작업도 되나요?', a: '가능합니다. 광주 북구 용봉동 대학가는 보행자가 많아 이른 시간 작업을 권합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '광주 북구 일곡·운암동 아파트 외벽 보수도 되나요?', a: '가능합니다. 일곡·운암동 단지는 작업 층수에 따라 5톤(45m) 이상을 검토하고, 단지 안 차량 설치 위치를 먼저 확인합니다. 동·호수와 작업 층을 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['gwangju-donggu', 'gwangju-seogu', 'gwangju-gwangsangu'],
});
export const GWANGJU_GWANGSANGU_DATA = makeConsultCity('gwangju-gwangsangu', '광주 광산구', '광산', ['송정동', '하남동', '수완동', '첨단동', '신창동', '월곡동', '운남동', '신가동'], {
  localIntro: '광산구는 광주송정역(KTX)과 광주에서 가장 큰 일반산업단지인 하남산업단지, 수완·첨단지구 아파트 단지가 있는 구입니다. 하남산업단지 공장·창고는 3톤 굴절·5톤 굴절까지, 수완·첨단 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 광산스카이차는 송정역 시장·수완지구 상가처럼 3.5톤 스카이차로 되는 간판 작업과, 하남·평동산업단지 공장과 첨단지구 고층 단지처럼 5톤 스카이차 이상이 필요한 작업을 나눠 상담합니다.',
  localFaq: [
    { q: '광주 광산구 하남산업단지 공장 지붕 작업도 가능한가요?', a: '가능합니다. 광산구 하남산업단지 공장은 출입 시간과 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 3톤 굴절·5톤 굴절 장비를 안내합니다.' },
    { q: '광주 광산구 수완·첨단지구 상가 간판 교체도 되나요?', a: '가능합니다. 수완·첨단지구 상가는 저녁 유동인구가 많아 오전 작업을 권합니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['gwangju-seogu', 'gwangju-bukgu', 'gwangju-namgu', 'naju'],
});
export const SEJONG_SI_DATA = makeConsultCity('sejong-si', '세종시', '세종', ['조치원읍', '나성동', '어진동', '도담동', '보람동', '새롬동', '고운동', '아름동', '소담동', '연서면'], {
  localIntro: '세종시는 정부세종청사가 있는 어진동 등 행정중심복합도시 신도시 지역과 조치원읍 원도심, 연서면 등 읍·면 지역으로 이뤄진 도시입니다. 신도시 아파트·상가 간판은 1톤~3.5톤부터, 고층 아파트 외벽은 층수에 맞춰 8톤(54m) 이상으로 상담합니다. 세종스카이차는 나성·도담동 신도시 상가 간판처럼 3.5톤 스카이차로 되는 작업과, 고층 아파트·오피스 외벽처럼 5톤 스카이차 이상이 필요한 작업, 조치원읍·연서면 공장·창고 작업을 생활권별로 나눠 상담합니다.',
  localFaq: [
    { q: '세종시 나성동·도담동 상가 간판 설치도 가능한가요?', a: '가능합니다. 세종시 신도시 상가는 관리 규정상 작업 시간이 정해진 곳이 있어 관리실 허용 시간과 정차 위치를 먼저 확인한 뒤 일정을 안내합니다.' },
    { q: '세종 조치원읍이나 연서·전의면 공장·창고 작업도 되나요?', a: '가능합니다. 조치원읍 원도심 상가는 1톤~3.5톤으로, 읍·면 공장·창고 외벽은 높이에 따라 5톤 스카이차나 굴절 장비로 상담합니다. 신도시에서 이동 시간이 걸리니 주소를 먼저 알려주세요.' },
  ],
  nearby: ['daejeon-yuseonggu', 'daejeon-daedeokgu', 'gongju', 'cheongju', 'cheonan'],
});

// ============================================
// 강원·충북·충남·전북·전남·경북·경남 주요 시 (2026-11 추가) — makeConsultCity, 지역별 확인된 사실로 작성
// ============================================
export const CHUNCHEON_DATA = makeConsultCity('chuncheon', '춘천시', '춘천', ['석사동', '퇴계동', '후평동', '효자동', '소양동', '온의동', '신북읍', '동면'], {
  localIntro: '춘천시는 도청이 있는 강원의 행정 중심 도시로, 소양강댐과 중도 레고랜드, 명동 닭갈비골목 상권, 석사·퇴계동 아파트 단지가 있습니다. 명동·중앙로 상가 간판은 1톤~3.5톤, 퇴계·온의동 아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담합니다. 춘천스카이차는 후평동 후평공단과 읍·면 지역 공장·창고처럼 지붕 설비가 있는 작업은 5톤 스카이차나 굴절 장비로, 명동 닭갈비골목과 효자동 강원대 앞 상가 간판은 3.5톤 스카이차로 나눠 상담하며, 겨울철에는 결빙 구간을 고려해 일정을 잡습니다.',
  localFaq: [
    { q: '춘천 명동·중앙로 상가 간판 작업도 되나요?', a: '가능합니다. 춘천 명동 일대는 보행자가 많아 영업 전 이른 시간 작업을 권합니다. 주소와 간판 높이를 알려주시면 이동 시간과 장비를 함께 안내합니다.' },
    { q: '춘천 소양호·의암호 주변 카페나 펜션 외벽 작업도 되나요?', a: '가능합니다. 호수 주변은 진입로가 좁거나 경사진 곳이 있어 주소와 진입로 사진을 먼저 확인합니다. 외벽 높이와 설비 위치에 따라 1톤~3.5톤이나 5톤 스카이차를 안내하고, 이동 시간도 함께 알려드립니다.' },
  ],
  nearby: ['gapyeong', 'wonju', 'namyangju'],
});
export const WONJU_DATA = makeConsultCity('wonju', '원주시', '원주', ['반곡동', '단계동', '무실동', '명륜동', '태장동', '지정면', '문막읍', '흥업면'], {
  localIntro: '원주시는 공공기관이 이전한 원주혁신도시(반곡동)와 지정면 원주기업도시, 문막읍 산업단지, 단계·무실동 상권이 있는 강원 최대 인구 도시입니다. 혁신도시·기업도시 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 문막 공장·창고는 3톤 굴절·5톤 굴절까지 상담합니다. 원주스카이차는 단계·무실동 상가와 명륜동 원도심 간판은 3.5톤 스카이차로, 문막읍 산업단지 공장과 지정면 기업도시·반곡동 혁신도시 신축 건물은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '원주 혁신도시·기업도시 아파트 외벽 보수는 몇 톤이 필요한가요?', a: '작업할 층에 따라 5톤(45m)부터 8톤(54m) 이상까지 달라집니다. 원주 단지명과 작업 층, 단지 안 정차 위치를 알려주시면 장비와 이동 일정을 안내합니다.' },
    { q: '원주 문막읍 산업단지 공장 지붕 작업도 가능한가요?', a: '가능합니다. 공장 지붕은 환기 설비와 전선 위치에 따라 굴절 장비가 필요한 경우가 많습니다. 공장 높이와 정문 쪽 도로 사진, 출입 절차를 알려주시면 3톤 굴절·5톤 굴절 중 맞는 장비를 안내합니다.' },
  ],
  nearby: ['chungju', 'jecheon', 'yeoju', 'yangpyeong'],
});
export const GANGNEUNG_DATA = makeConsultCity('gangneung', '강릉시', '강릉', ['교동', '홍제동', '포남동', '송정동', '경포동', '강남동', '주문진읍', '옥계면'], {
  localIntro: '강릉시는 KTX 강릉역과 경포해변·안목 커피거리, 주문진항이 있는 영동 지역 중심 도시로, 해변 숙박·카페 건물과 교동·포남동 아파트가 함께 있습니다. 해변 상가 간판은 1톤~3.5톤, 숙박시설·아파트 외벽은 층수에 맞춰 5톤(45m) 이상으로 상담하고 성수기 통행을 피해 일정을 잡습니다. 강릉스카이차는 교동·포남동 상가와 안목 커피거리 간판은 3.5톤 스카이차로, 경포 일대 고층 숙박시설과 옥계면 공장 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '강릉 경포·안목 해변 카페 간판 작업도 되나요?', a: '가능합니다. 강릉 해변 상권은 주말·성수기 통행이 많아 평일 이른 시간 작업을 권합니다. 주소와 간판 높이를 알려주시면 이동 시간과 장비를 안내합니다.' },
    { q: '강릉 주문진항 주변 수산시장 상가나 창고 작업도 되나요?', a: '가능합니다. 주문진 수산시장 일대는 새벽부터 오전까지 차량과 상인 통행이 많아 오후 시간대를 권합니다. 주소와 작업 높이를 알려주시면 정차 위치를 확인해 1톤~3.5톤 장비로 일정을 안내합니다.' },
  ],
  nearby: ['donghae', 'sokcho', 'wonju', 'samcheok'],
});
export const DONGHAE_DATA = makeConsultCity('donghae', '동해시', '동해', ['천곡동', '송정동', '북평동', '묵호동', '발한동', '부곡동', '망상동', '삼화동'], {
  localIntro: '동해시는 동해항과 북평국가산업단지, 묵호항, 무릉계곡과 망상해변이 있는 항만·산업 도시입니다. 항만·산업단지 시설은 출입 절차를 먼저 확인하고 공장·창고는 3톤 굴절·5톤 굴절까지, 천곡동 상가 간판은 1톤~3.5톤으로 상담합니다. 동해스카이차는 천곡·발한동 상가 간판은 3.5톤 스카이차로, 북평국가산업단지와 동해항 배후 공장·창고는 출입 절차를 확인해 5톤 스카이차나 굴절 장비로 상담합니다.',
  localFaq: [
    { q: '동해 북평산업단지 공장 외벽 작업도 가능한가요?', a: '가능합니다. 동해 북평산업단지 공장은 출입 시간과 대형 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 굴절 장비를 함께 안내합니다.' },
    { q: '동해 묵호항·논골담길 주변 상가나 숙박시설 작업도 되나요?', a: '가능합니다. 묵호 일대는 언덕길과 좁은 골목이 많아 차량을 수평으로 고정할 수 있는지 먼저 확인합니다. 주소와 건물 앞 도로 사진을 보내주시면 1톤~3.5톤 소형 장비로 가능한지 안내합니다.' },
  ],
  nearby: ['samcheok', 'gangneung', 'taebaek', 'sokcho'],
});
export const TAEBAEK_DATA = makeConsultCity('taebaek', '태백시', '태백', ['황지동', '장성동', '문곡소도동', '상장동', '철암동', '황연동'], {
  localIntro: '태백시는 태백산과 황지연못이 있는 해발이 높은 고원 도시로, 옛 탄광 지역인 장성·철암동과 황지동 시내 상권으로 이뤄져 있습니다. 겨울철 눈·결빙과 경사로를 고려해 일정을 잡고, 시내 상가·주택 작업은 1톤~3.5톤을 우선 검토합니다. 태백스카이차는 황지동·장성동 상가 간판은 3.5톤 스카이차로, 철암동 옛 탄광 시설 주변이나 고지대 건물 외벽은 진입로와 결빙 상태를 확인해 5톤 스카이차 가능 여부를 상담합니다.',
  localFaq: [
    { q: '태백 황지동 시내 상가 간판 작업도 되나요?', a: '가능합니다. 태백은 겨울철 도로 결빙으로 이동 시간이 달라질 수 있어 날씨와 도착 시간을 함께 확인합니다. 주소와 간판 높이를 알려주시면 일정과 장비를 안내합니다.' },
    { q: '태백은 겨울에 눈과 결빙이 심한데 작업이 가능한가요?', a: '태백은 해발이 높아 겨울에 적설과 결빙이 잦습니다. 차량을 안전하게 고정할 수 없는 날은 작업을 미루는 것이 원칙이라, 작업 전날 기상과 도로 상태를 확인해 일정 변경을 함께 상의합니다.' },
  ],
  nearby: ['samcheok', 'donghae', 'yeongju', 'jecheon'],
});
export const SOKCHO_DATA = makeConsultCity('sokcho', '속초시', '속초', ['조양동', '교동', '노학동', '영랑동', '동명동', '청호동', '대포동', '금호동'], {
  localIntro: '속초시는 속초항과 설악산 입구, 영랑호·청초호, 해변 숙박시설과 조양동 신시가지 아파트가 있는 관광 도시입니다. 숙박·상가 건물 외벽과 간판은 높이에 맞춰 1톤~3.5톤~5톤(45m), 고층 숙박시설은 8톤(54m) 이상으로 상담하고 성수기 통행을 피해 일정을 잡습니다. 속초스카이차는 조양동 상가와 대포항·중앙시장 간판은 3.5톤 스카이차로, 청초호·영랑호 주변 고층 숙박시설 외벽은 5톤 스카이차 이상으로 상담하고, 동해안 바닷바람이 강한 날은 작업을 조정합니다.',
  localFaq: [
    { q: '속초 해변 숙박시설 외벽이나 간판 작업도 되나요?', a: '가능합니다. 속초 숙박시설은 건물 높이와 작업 위치, 투숙객 통행 시간을 먼저 확인합니다. 층수를 알려주시면 5톤(45m) 또는 8톤(54m) 이상 중 맞는 장비를 안내합니다.' },
    { q: '속초 설악산 입구나 대포동 숙박시설 작업은 성수기에도 가능한가요?', a: '가능하지만 성수기 주말에는 도로 정체와 보행자가 많아 평일 오전 작업을 권합니다. 주소와 작업 높이를 알려주시면 차량 정차 위치를 확인해 장비와 일정을 안내합니다.' },
  ],
  nearby: ['gangneung', 'donghae', 'samcheok'],
});
export const SAMCHEOK_DATA = makeConsultCity('samcheok', '삼척시', '삼척', ['남양동', '성내동', '교동', '정라동', '도계읍', '원덕읍', '근덕면'], {
  localIntro: '삼척시는 삼척항과 해수욕장, 시멘트 공장, 옛 탄광 지역인 도계읍, 원덕읍 발전소 시설이 있는 해안 도시입니다. 공장·발전소 시설은 출입 절차를 먼저 확인하고, 시내 상가 간판은 1톤~3.5톤, 공장 외벽은 3톤 굴절·5톤 굴절까지 상담합니다. 삼척스카이차는 남양·성내동 시내 상가는 3.5톤 스카이차로, 시멘트 공장과 원덕읍 발전소 협력 시설, 도계읍 건물은 출입 절차와 진입로를 확인해 5톤 스카이차나 굴절 장비로 상담합니다.',
  localFaq: [
    { q: '삼척 시내 상가나 공장 외벽 작업도 배차되나요?', a: '현장 주소와 작업 내용을 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다. 삼척 공장 시설은 출입 승인 절차를 먼저 확인해 주세요.' },
    { q: '삼척 장호항·맹방해변 주변 펜션이나 횟집 간판 작업도 되나요?', a: '가능합니다. 근덕면 해안 상가는 해풍이 강한 날 작업이 제한될 수 있어 예비 일정을 함께 잡습니다. 주소와 간판 높이, 건물 앞 정차 공간을 알려주시면 1톤~3.5톤 장비로 안내합니다.' },
  ],
  nearby: ['donghae', 'taebaek', 'gangneung'],
});
export const CHEONGJU_DATA = makeConsultCity('cheongju', '청주시', '청주', ['오창읍', '오송읍', '내수읍', '복대동', '가경동', '용암동', '율량동', '산남동', '봉명동'], {
  localIntro: '청주시는 도청과 KTX 오송역·오송생명과학단지, 오창과학산업단지, 청주국제공항(내수읍), 흥덕구 청주산업단지가 있는 충북 중심 도시입니다. 산업단지 공장·창고는 3톤 굴절·5톤 굴절까지, 가경·복대동 상가 간판은 1톤~3.5톤, 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m)으로 상담합니다. 청주스카이차는 성안길·육거리시장 원도심 상가와 산남·복대동 간판은 3.5톤 스카이차로, 오창·오송 산업단지 공장과 가경·율량동 고층 아파트 외벽은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '청주 오창·오송 산업단지 공장 작업도 가능한가요?', a: '가능합니다. 청주 오창·오송 산업단지 공장은 출입 시간과 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '청주 성안길·육거리시장 주변 상가 간판은 언제 작업하나요?', a: '원도심 상권은 낮 시간 보행자와 상인 통행이 많아 영업 전 이른 시간대를 권합니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['sejong-si', 'daejeon-daedeokgu', 'chungju', 'cheonan'],
});
export const CHUNGJU_DATA = makeConsultCity('chungju', '충주시', '충주', ['연수동', '교현동', '칠금동', '호암동', '주덕읍', '대소원면', '수안보면', '금가면'], {
  localIntro: '충주시는 충주호와 수안보온천, 주덕읍·대소원면 일대 충주기업도시가 있는 도시로, 연수·호암동 아파트와 교현동 원도심 상권이 있습니다. 기업도시 공장은 3톤 굴절·5톤 굴절까지, 원도심 상가 간판은 1톤~3.5톤, 온천 숙박시설 외벽은 높이에 맞춰 상담합니다. 충주스카이차는 연수·교현동 상가 간판은 3.5톤 스카이차로, 주덕읍·대소원면 기업도시와 산업단지 공장은 5톤 스카이차나 굴절 장비로, 수안보 온천 숙박시설 외벽은 높이에 맞춰 상담합니다.',
  localFaq: [
    { q: '충주기업도시 공장 외벽이나 지붕 작업도 되나요?', a: '가능합니다. 충주기업도시 공장은 출입 가능 시간과 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 굴절 장비를 함께 안내합니다.' },
    { q: '충주 수안보온천 호텔·숙박시설 외벽 작업도 되나요?', a: '가능합니다. 수안보는 산자락 경사지와 주말 관광객 통행이 많아 진입로와 정차 위치를 먼저 확인합니다. 건물 높이와 작업 위치를 알려주시면 5톤(45m) 이상이 필요한지 안내합니다.' },
  ],
  nearby: ['jecheon', 'wonju', 'cheongju', 'yeoju'],
});
export const JECHEON_DATA = makeConsultCity('jecheon', '제천시', '제천', ['의림지동', '청전동', '신백동', '교동', '봉양읍', '금성면', '청풍면'], {
  localIntro: '제천시는 의림지와 청풍호, 청풍면 관광지가 있는 충북 북부 도시로, 청전·신백동 주거지와 시내 상권으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 아파트 외벽은 5톤(45m) 이상으로 상담하고, 청풍호 주변 숙박·펜션은 진입로를 먼저 확인합니다. 제천스카이차는 중앙동 시내 상가 간판은 3.5톤 스카이차로, 청전·신백동 아파트 외벽과 읍·면 공장은 5톤 스카이차로, 청풍호 주변 펜션은 진입로를 먼저 확인해 상담합니다.',
  localFaq: [
    { q: '제천 청풍호 주변 펜션·숙박시설 작업도 되나요?', a: '가능합니다. 제천 청풍호 주변은 경사지와 좁은 진입로가 있는 곳이 있어 주소와 진입로 사진을 먼저 받아 장비 진입 여부를 확인한 뒤 일정을 안내합니다.' },
    { q: '제천은 겨울철 눈과 결빙 때문에 작업이 미뤄지기도 하나요?', a: '제천은 겨울에 기온이 낮고 눈이 잦아 결빙된 날에는 차량 고정이 어려워 작업을 미룰 수 있습니다. 작업 전날 기상과 현장 도로 상태를 확인해 안전한 날짜로 일정을 조정합니다.' },
  ],
  nearby: ['chungju', 'wonju', 'yeongju', 'taebaek'],
});
export const CHEONAN_DATA = makeConsultCity('cheonan', '천안시', '천안', ['불당동', '두정동', '쌍용동', '신부동', '백석동', '성정동', '청룡동', '목천읍', '성환읍'], {
  localIntro: '천안시는 불당동 신도심과 두정·신부동 상권, 백석동 일대 산업단지, 독립기념관(목천읍)이 있는 충남 최대 도시입니다. 불당동 고층 아파트·오피스 외벽은 층수에 맞춰 8톤(54m) 이상, 상가 간판은 1톤~3.5톤, 공장은 3톤 굴절·5톤 굴절까지 상담합니다. 천안스카이차는 신부·두정동 상가와 천안역 원도심 간판은 3.5톤 스카이차로, 불당동 고층 오피스·아파트 외벽은 5톤 스카이차 이상으로, 백석동·성환읍 산업단지 공장은 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '천안 불당동 고층 건물 외벽 작업도 되나요?', a: '작업할 층 높이가 장비 범위 안이면 가능합니다. 천안 불당동 현장은 작업 층과 위치, 차량 정차 공간을 알려주시면 8톤(54m)부터 19톤(75m) 가운데 맞는 장비를 안내합니다.' },
    { q: '천안 성환읍·직산읍 공장 외벽이나 지붕 작업도 되나요?', a: '가능합니다. 성환·직산 일대 공장은 대형 화물차 통행이 많아 정문 쪽 정차 위치와 작업 시간을 먼저 정합니다. 외벽 높이와 지붕 설비에 따라 5톤 스카이차나 굴절 장비를 안내합니다.' },
  ],
  nearby: ['asan', 'pyeongtaek', 'anseong', 'cheongju', 'sejong-si'],
});
export const GONGJU_DATA = makeConsultCity('gongju', '공주시', '공주', ['웅진동', '중학동', '신관동', '월송동', '옥룡동', '유구읍', '탄천면'], {
  localIntro: '공주시는 공산성과 무령왕릉 등 유네스코 백제역사유적지구가 있는 역사 도시로, 금강을 사이에 두고 신관동 신시가지와 중학동 원도심이 나뉩니다. 원도심·유적지 주변은 경관 규정과 진입로를 먼저 확인하고 1톤~3.5톤을 우선 검토합니다. 공주스카이차는 중학동·산성동 원도심과 신관동 신시가지 상가 간판은 3.5톤 스카이차로, 유구읍·탄천면 공장과 창고는 5톤 스카이차나 굴절 장비로, 공산성·송산리고분군 주변은 경관 규정을 확인해 상담합니다.',
  localFaq: [
    { q: '공주 원도심 상가 간판 교체도 되나요?', a: '가능합니다. 공주 원도심은 역사 경관 지역이 있어 간판 위치와 도로 폭을 먼저 확인합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '공주 공산성·무령왕릉 주변 상가 간판 작업도 되나요?', a: '가능합니다. 세계유산 주변은 간판과 외관 변경에 제한이 있을 수 있어 허가 여부를 먼저 확인해 주세요. 확인되면 주소와 간판 높이를 알려주시면 골목 폭에 맞는 소형 장비와 일정을 안내합니다.' },
  ],
  nearby: ['sejong-si', 'daejeon-yuseonggu', 'nonsan', 'gyeryong', 'cheonan'],
});
export const BORYEONG_DATA = makeConsultCity('boryeong', '보령시', '보령', ['대천동', '동대동', '명천동', '웅천읍', '주포면', '오천면', '천북면'], {
  localIntro: '보령시는 대천해수욕장과 대천항, 오천면 보령화력발전소가 있는 해안 도시로, 보령해저터널로 원산도까지 차량으로 이어집니다. 해변 숙박·상가는 1톤~3.5톤~5톤(45m)으로 상담하고, 발전소 시설은 출입 절차를 먼저 확인하며, 배편이 필요한 섬(삽시도·외연도 등)은 배차 대상에서 제외합니다. 보령스카이차는 대천동 시내 상가와 대천해수욕장 숙박시설은 3.5톤 스카이차로, 오천면 보령화력 협력 시설과 읍·면 공장은 출입 절차를 확인해 5톤 스카이차나 굴절 장비로 상담하며, 성수기 통행을 피해 일정을 잡습니다.',
  localFaq: [
    { q: '보령 대천해수욕장 주변 숙박시설 작업도 되나요?', a: '가능합니다. 보령 대천해변 일대는 여름 성수기 통행이 많아 비수기나 평일 이른 시간 작업을 권합니다. 건물 높이와 작업 위치를 알려주시면 장비를 안내합니다.' },
    { q: '보령 원산도나 보령해저터널 쪽 현장도 배차되나요?', a: '원산도는 보령해저터널로 차량 이동이 가능해 배차를 상담합니다. 다만 삽시도·외연도처럼 배편이 필요한 섬은 배차 대상에서 제외합니다. 주소를 알려주시면 이동 가능 여부를 먼저 확인합니다.' },
  ],
  nearby: ['seosan', 'nonsan', 'gunsan', 'gongju'],
});
export const ASAN_DATA = makeConsultCity('asan', '아산시', '아산', ['온양동', '배방읍', '탕정면', '음봉면', '둔포면', '인주면', '신창면', '염치읍'], {
  localIntro: '아산시는 탕정면 삼성디스플레이, 인주면 현대자동차 아산공장, KTX 천안아산역이 있는 배방읍, 온양온천 원도심이 있는 산업 도시입니다. 공장·협력업체 시설은 출입 절차를 먼저 확인하고 3톤 굴절·5톤 굴절까지, 배방·탕정 신도시 아파트 외벽은 5톤(45m) 이상으로 상담합니다. 아산스카이차는 온양온천역 원도심과 온양전통시장 상가 간판은 3.5톤 스카이차로, 탕정·배방 신도시 아파트와 오피스 외벽은 5톤 스카이차 이상으로, 인주면·음봉면 공장은 출입 절차를 확인해 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '아산 탕정·배방 신도시 상가 간판 작업도 되나요?', a: '가능합니다. 아산 탕정·배방 신도시 상가는 관리 규정과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '아산 온양온천 주변 숙박시설이나 상가 간판 작업도 되나요?', a: '가능합니다. 온천 주변은 저녁과 주말에 방문객이 많아 오전 작업을 권합니다. 주소와 간판 높이, 건물 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['cheonan', 'pyeongtaek', 'dangjin', 'osan'],
});
export const SEOSAN_DATA = makeConsultCity('seosan', '서산시', '서산', ['동문동', '석남동', '예천동', '대산읍', '해미면', '음암면', '지곡면'], {
  localIntro: '서산시는 대산읍 석유화학단지와 해미읍성, 동문동 시내 상권이 있는 도시입니다. 석유화학 시설은 출입·안전 절차를 먼저 확인하고, 공장·창고는 3톤 굴절·5톤 굴절까지, 시내 상가 간판은 1톤~3.5톤으로 상담합니다. 서산스카이차는 동문동 시내 상가 간판은 3.5톤 스카이차로, 대산읍 석유화학단지 협력업체와 읍·면 공장은 출입·작업허가를 확인해 5톤 스카이차나 굴절 장비로 상담합니다.',
  localFaq: [
    { q: '서산 대산석유화학단지 협력업체 공장 작업도 되나요?', a: '현장 출입 절차와 작업 높이, 희망 일정을 알려주시면 배차 가능 여부와 장비를 안내합니다. 서산 대산 지역은 안전 교육이나 출입 승인이 필요한 곳이 있어 미리 확인해 주세요.' },
    { q: '서산 해미읍성이나 간월암 주변 카페·상가 간판 작업도 되나요?', a: '가능합니다. 해미읍성 주변은 문화유산 보호 구역이라 간판 변경에 제한이 있을 수 있어 허가를 먼저 확인해 주세요. 확인 후 주소와 간판 높이를 알려주시면 소형 장비로 일정을 안내합니다.' },
  ],
  nearby: ['dangjin', 'boryeong', 'asan', 'cheonan'],
});
export const NONSAN_DATA = makeConsultCity('nonsan', '논산시', '논산', ['취암동', '부창동', '강경읍', '연무읍', '부적면', '광석면', '상월면'], {
  localIntro: '논산시는 연무읍 육군훈련소와 강경읍 젓갈시장 원도심, 탑정호가 있는 도시로, 취암·부창동 시내와 넓은 읍·면 농촌 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 읍·면 창고·단독주택은 진입로를 확인한 뒤 굴절 장비까지 상담합니다. 논산스카이차는 취암·부창동 시내 상가 간판은 3.5톤 스카이차로, 강경읍 젓갈시장 원도심은 좁은 골목을 확인해 소형 장비로, 읍·면 창고와 공장은 5톤 스카이차나 굴절 장비로 상담합니다.',
  localFaq: [
    { q: '논산 강경읍 원도심 상가 간판 작업도 되나요?', a: '가능합니다. 논산 강경읍 원도심은 오래된 상가 건물과 좁은 도로가 있어 도로 폭과 정차 위치를 먼저 확인한 뒤 장비와 일정을 안내합니다.' },
    { q: '논산 연무읍 훈련소 주변 상가 간판 작업도 되나요?', a: '가능합니다. 훈련소 정문 일대는 입영·수료 행사가 있는 날 통행이 몰려 일정을 피하는 것이 좋습니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 1톤~3.5톤 장비로 안내합니다.' },
  ],
  nearby: ['gongju', 'gyeryong', 'iksan', 'daejeon-seogu'],
});
export const GYERYONG_DATA = makeConsultCity('gyeryong', '계룡시', '계룡', ['금암동', '엄사면', '두마면', '신도안면'], {
  localIntro: '계룡시는 육해공군 본부가 있는 계룡대(신도안면)와 금암동·엄사면 주거지로 이뤄진 작은 도시입니다. 군 시설은 출입 승인이 필요해 미리 확인하고, 시내 상가 간판은 1톤~3.5톤, 아파트 외벽은 5톤(45m)으로 상담합니다. 계룡스카이차는 금암동·엄사면 상가 간판은 3.5톤 스카이차로, 신도안면 계룡대 주변과 두마면 아파트는 출입 승인과 층수를 확인해 5톤 스카이차 가능 여부를 상담합니다.',
  localFaq: [
    { q: '계룡시 엄사면·금암동 상가 간판 작업도 되나요?', a: '가능합니다. 계룡 시내 상가는 주소와 간판 높이를 알려주시면 정차 위치를 확인해 장비와 일정을 안내합니다. 군 시설 안 작업은 출입 승인부터 확인해 주세요.' },
    { q: '계룡대 주변 현장은 군 출입 때문에 배차가 어렵나요?', a: '군 시설 내부는 출입 승인이 필요하지만, 승인 절차를 거치면 작업할 수 있습니다. 시설 담당 부서와 협의한 출입 일정과 작업 높이를 알려주시면 장비와 도착 시간을 확인해 안내합니다.' },
  ],
  nearby: ['nonsan', 'daejeon-seogu', 'gongju', 'daejeon-yuseonggu'],
});
export const DANGJIN_DATA = makeConsultCity('dangjin', '당진시', '당진', ['당진동', '송악읍', '합덕읍', '석문면', '고대면', '송산면', '신평면', '면천면'], {
  localIntro: '당진시는 송악읍 현대제철 당진제철소와 석문면 당진화력발전소, 서해대교와 이어진 신평면, 당진동 시내 상권이 있는 철강·에너지 산업 도시입니다. 제철소·발전소 협력업체 시설은 출입 절차를 먼저 확인하고 3톤 굴절·5톤 굴절까지, 시내 상가 간판은 1톤~3.5톤으로 상담합니다. 당진스카이차는 당진동 시내 상가 간판은 3.5톤 스카이차로, 송악읍·석문면 철강·화력 협력 시설과 송산면 공장은 출입 절차를 확인해 5톤 스카이차나 굴절 장비로 상담하고, 서해안 바닷바람이 강한 날은 작업을 조정합니다.',
  localFaq: [
    { q: '당진 송악읍 공장 지역 작업도 가능한가요?', a: '가능합니다. 당진 송악·석문 공장 지역은 출입 승인과 대형 차량 동선을 먼저 확인합니다. 작업 높이와 위치를 알려주시면 굴절 장비를 포함해 맞는 장비를 안내합니다.' },
    { q: '당진 삽교호나 서해대교 주변 상가·횟집 간판 작업도 되나요?', a: '가능합니다. 해안 상가는 바람이 강한 날 고소 작업이 제한될 수 있어 예비 일정을 함께 잡습니다. 주소와 간판 높이를 알려주시면 1톤~3.5톤 장비로 안내합니다.' },
  ],
  nearby: ['asan', 'seosan', 'pyeongtaek', 'cheonan'],
});
export const JEONJU_DATA = makeConsultCity('jeonju', '전주시', '전주', ['효자동', '중화산동', '송천동', '서신동', '인후동', '삼천동', '덕진동', '풍남동'], {
  localIntro: '전주시는 도청과 전주한옥마을, 국민연금공단 등이 이전한 전북혁신도시(만성동 일대), 객사길·고사동 원도심 상권이 있는 전북 중심 도시입니다. 한옥마을·원도심은 경관 규정과 좁은 골목을 먼저 확인하고 1톤~3.5톤을, 혁신도시·서신동 아파트 외벽은 5톤(45m)~8톤(54m)을 상담합니다. 전주스카이차는 한옥마을·객사길 원도심 상가 간판은 경관 규정과 골목 폭을 확인해 3.5톤 스카이차로, 송천·효자동 아파트와 에코시티·혁신도시 외벽은 5톤 스카이차 이상으로, 팔복동 산업단지 공장은 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '전주 한옥마을 주변 상가 간판 작업도 되나요?', a: '가능합니다. 전주 한옥마을 일대는 경관 규정과 관광객 통행이 있어 작업 시간과 간판 규격을 먼저 확인합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '전주 팔복동 산업단지 공장 지붕 작업도 되나요?', a: '가능합니다. 공장 지붕은 설비와 전선 위치를 넘어 작업해야 하는 경우가 많아 3톤 굴절·5톤 굴절을 검토합니다. 공장 높이와 정문 쪽 도로 사진, 출입 절차를 알려주시면 장비를 안내합니다.' },
  ],
  nearby: ['iksan', 'gimje', 'jeongeup', 'namwon'],
});
export const GUNSAN_DATA = makeConsultCity('gunsan', '군산시', '군산', ['나운동', '수송동', '조촌동', '월명동', '소룡동', '옥도면', '회현면', '대야면'], {
  localIntro: '군산시는 군산항과 군산국가산업단지, 새만금, 근대문화유산이 남은 월명동 원도심이 있는 항만·산업 도시로, 고군산대교로 선유도까지 차량으로 이어집니다. 산업단지 공장은 3톤 굴절·5톤 굴절까지, 수송·나운동 상가 간판은 1톤~3.5톤으로 상담하며, 배편이 필요한 섬(어청도 등)은 배차 대상에서 제외합니다. 군산스카이차는 수송·나운동 상가 간판은 3.5톤 스카이차로, 소룡동 군산국가산업단지와 새만금 방향 공장·창고는 5톤 스카이차나 굴절 장비로, 월명동 근대문화유산 구역은 경관 규정과 좁은 골목을 확인해 상담합니다.',
  localFaq: [
    { q: '군산 국가산업단지 공장 외벽 작업도 되나요?', a: '가능합니다. 군산 산업단지 공장은 출입 시간과 대형 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 굴절 장비를 포함해 맞는 장비를 안내합니다.' },
    { q: '군산 선유도·고군산군도 현장도 배차되나요?', a: '선유도·무녀도·장자도는 고군산대교로 이어져 차량 이동이 가능합니다. 다만 어청도처럼 배편이 필요한 섬은 배차 대상에서 제외합니다. 주소를 알려주시면 이동 가능 여부를 먼저 확인합니다.' },
  ],
  nearby: ['iksan', 'gimje', 'jeonju', 'boryeong'],
});
export const IKSAN_DATA = makeConsultCity('iksan', '익산시', '익산', ['영등동', '모현동', '남중동', '어양동', '신동', '함열읍', '왕궁면', '금마면'], {
  localIntro: '익산시는 KTX 익산역과 왕궁면 국가식품클러스터, 금마면 미륵사지(백제역사유적지구), 원광대학교가 있는 교통·식품 산업 도시입니다. 식품클러스터 공장·창고는 3톤 굴절·5톤 굴절까지, 영등·어양동 상가 간판은 1톤~3.5톤으로 상담합니다. 익산스카이차는 영등·어양동 상가 간판은 3.5톤 스카이차로, 왕궁면 국가식품클러스터와 함열읍 공장은 5톤 스카이차나 굴절 장비로, 익산역 앞 원도심은 보행자가 적은 시간대를 권합니다.',
  localFaq: [
    { q: '익산 국가식품클러스터 공장 작업도 가능한가요?', a: '가능합니다. 익산 식품클러스터 공장은 위생·출입 절차가 있는 곳이 있어 출입 방법과 작업 가능 시간을 먼저 확인한 뒤 장비와 일정을 안내합니다.' },
    { q: '익산 원광대 주변 원룸 건물이나 미륵사지 주변 작업도 되나요?', a: '가능합니다. 대학가 원룸 건물은 전선과 주차 차량 때문에 차량 위치가 제한될 수 있어 건물 앞 도로 사진이 필요합니다. 미륵사지처럼 문화유산 구역은 허가 여부를 먼저 확인해 주세요.' },
  ],
  nearby: ['jeonju', 'gunsan', 'gimje', 'nonsan'],
});
export const JEONGEUP_DATA = makeConsultCity('jeongeup', '정읍시', '정읍', ['수성동', '시기동', '상교동', '연지동', '신태인읍', '내장상동', '입암면'], {
  localIntro: '정읍시는 내장산과 KTX 정읍역이 있는 도시로, 수성·상교동 시내와 신태인읍 등 넓은 농촌 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 아파트 외벽은 5톤(45m)으로, 읍·면 창고·축사는 진입로를 확인한 뒤 굴절 장비까지 상담합니다. 정읍스카이차는 수성·시기동 시내 상가 간판은 3.5톤 스카이차로, 상교동 아파트 외벽은 5톤 스카이차로, 신태인읍 공장과 읍·면 축사·창고는 진입로를 확인해 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '정읍 시내 상가 간판 작업도 배차되나요?', a: '현장 주소와 간판 높이를 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다. 정읍은 이동 거리가 있어 일정을 여유 있게 잡아 주세요.' },
    { q: '정읍 내장산 단풍철에도 작업이 가능한가요?', a: '가능하지만 단풍 성수기에는 내장상동 일대 도로가 매우 혼잡해 평일 이른 시간대를 권합니다. 주소와 작업 높이를 알려주시면 이동 경로와 정차 위치를 확인해 일정을 안내합니다.' },
  ],
  nearby: ['gimje', 'jeonju', 'namwon', 'gwangju-gwangsangu'],
});
export const NAMWON_DATA = makeConsultCity('namwon', '남원시', '남원', ['도통동', '향교동', '왕정동', '동충동', '운봉읍', '주천면'], {
  localIntro: '남원시는 광한루원과 지리산 자락이 있는 관광 도시로, 도통·향교동 시내 상권과 운봉읍 등 산간 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 산간 펜션·숙박시설은 경사지와 진입로를 먼저 확인한 뒤 상담합니다. 남원스카이차는 도통·향교동 시내 상가와 광한루원 주변 간판은 3.5톤 스카이차로, 운봉읍·주천면 지리산 자락 펜션과 산간 주택은 경사지와 진입로를 확인한 뒤 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '남원 지리산 자락 펜션 외벽 작업도 되나요?', a: '가능합니다. 남원 산간 지역은 진입로가 좁거나 경사진 곳이 있어 주소와 진입로 사진을 먼저 받아 장비 진입 여부를 확인한 뒤 일정을 안내합니다.' },
    { q: '남원 광한루원 주변 상가 간판 작업도 되나요?', a: '가능합니다. 광한루원 일대는 관광객이 많고 문화유산 주변이라 간판 변경 허가와 작업 시간을 먼저 확인합니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 1톤~3.5톤 장비로 안내합니다.' },
  ],
  nearby: ['jeongeup', 'jeonju', 'suncheon', 'gwangyang'],
});
export const GIMJE_DATA = makeConsultCity('gimje', '김제시', '김제', ['요촌동', '신풍동', '검산동', '만경읍', '죽산면', '부량면', '진봉면'], {
  localIntro: '김제시는 벽골제와 지평선 평야, 새만금 일부가 있는 농업 도시로, 요촌동 시내와 넓은 읍·면 농촌 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 농가 창고·축사와 미곡처리장 외벽은 진입로를 확인한 뒤 5톤(45m)부터 굴절 장비까지 상담합니다. 김제스카이차는 요촌동 시내 상가 간판은 3.5톤 스카이차로, 만경읍·죽산면 농가 창고와 미곡처리장, 새만금 방향 공장 외벽은 5톤 스카이차나 굴절 장비로 진입로를 확인해 상담합니다.',
  localFaq: [
    { q: '김제 읍·면 농가 창고 지붕 작업도 되나요?', a: '가능합니다. 김제 농촌 창고는 마당 진입로와 지붕 높이에 따라 장비가 달라지니, 주소와 현장 사진을 보내주시면 맞는 장비와 도착 시간을 안내합니다.' },
    { q: '김제 지평선축제 기간에도 작업이 가능한가요?', a: '벽골제 일대는 축제 기간에 도로가 혼잡할 수 있어 가능하면 기간을 피해 일정을 잡습니다. 부량면과 가까운 현장이라면 주소를 먼저 알려주세요. 이동 경로를 확인해 도착 시간을 안내합니다.' },
  ],
  nearby: ['jeonju', 'iksan', 'gunsan', 'jeongeup'],
});
export const MOKPO_DATA = makeConsultCity('mokpo', '목포시', '목포', ['용당동', '상동', '하당동', '옥암동', '부흥동', '대양동', '삼학동', '유달동'], {
  localIntro: '목포시는 목포항과 유달산, 근대역사거리 원도심, 하당·옥암동 신도심 아파트가 있는 서남권 항구 도시입니다. 원도심 상가 간판은 1톤~3.5톤, 하당·옥암 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m)으로 상담하며, 배편이 필요한 섬(외달도 등)은 배차 대상에서 제외합니다. 목포스카이차는 유달·삼학동 원도심 상가와 하당 상가 간판은 3.5톤 스카이차로, 옥암동 아파트와 대양동 일대 산업단지 공장은 5톤 스카이차 이상으로 높이를 확인해 상담합니다.',
  localFaq: [
    { q: '목포 하당·옥암 신도심 아파트 외벽 작업도 되나요?', a: '작업할 층에 따라 5톤(45m)부터 8톤(54m) 이상까지 달라집니다. 목포 단지명과 작업 층, 단지 안 정차 위치를 알려주시면 장비와 이동 일정을 안내합니다.' },
    { q: '목포 유달산·근대역사거리 주변 상가 간판 작업도 되나요?', a: '가능합니다. 근대역사문화 구역은 골목이 좁고 간판 변경에 제한이 있을 수 있어 허가를 먼저 확인해 주세요. 확인 후 주소와 간판 높이를 알려주시면 1톤~3.5톤 소형 장비로 안내합니다.' },
  ],
  nearby: ['naju', 'gwangju-gwangsangu', 'suncheon'],
});
export const YEOSU_DATA = makeConsultCity('yeosu', '여수시', '여수', ['학동', '여서동', '문수동', '미평동', '돌산읍', '소라면', '화양면', '율촌면'], {
  localIntro: '여수시는 여수국가산업단지(석유화학)와 여수엑스포·오동도, 돌산대교·거북선대교로 이어진 돌산읍이 있는 항구 도시입니다. 석유화학 시설은 출입·안전 절차를 먼저 확인하고, 해안 숙박·상가는 1톤~3.5톤~5톤(45m)으로 상담하며, 배편이 필요한 섬(금오도·거문도 등)은 배차 대상에서 제외합니다. 여수스카이차는 학동·여서동 상가와 돌산읍 해안 숙박시설 간판은 3.5톤 스카이차로, 여수국가산업단지 협력업체와 율촌면 율촌산업단지 공장은 출입·작업허가를 확인해 5톤 스카이차나 굴절 장비로 상담합니다.',
  localFaq: [
    { q: '여수 돌산읍 숙박시설이나 상가 작업도 되나요?', a: '가능합니다. 여수 돌산은 다리로 이어져 차량으로 이동합니다. 건물 높이와 작업 위치, 희망 일정을 알려주시면 성수기 통행을 고려해 장비와 일정을 안내합니다.' },
    { q: '여수국가산업단지 협력업체 공장 작업은 출입 절차가 어떻게 되나요?', a: '석유화학 단지는 안전교육과 출입증, 작업허가가 필요한 곳이 많습니다. 원청 담당자와 협의한 출입 일정과 작업 높이, 설비 위치를 알려주시면 5톤 스카이차나 굴절 장비로 일정을 안내합니다.' },
  ],
  nearby: ['suncheon', 'gwangyang', 'namwon'],
});
export const SUNCHEON_DATA = makeConsultCity('suncheon', '순천시', '순천', ['연향동', '조례동', '왕조동', '도사동', '저전동', '해룡면', '별량면', '승주읍'], {
  localIntro: '순천시는 순천만국가정원과 순천만습지, 연향·조례동 상권과 해룡면 신대지구 아파트가 있는 전남 동부권 중심 도시입니다. 상가 간판은 1톤~3.5톤, 신대지구 등 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m)으로 상담합니다. 순천스카이차는 연향·조례동 상가 간판은 3.5톤 스카이차로, 신대지구와 순천만 주변 아파트·숙박시설 외벽은 5톤 스카이차 이상으로, 해룡면 해룡산업단지 공장은 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '순천 연향·조례동 상가 간판 작업도 되나요?', a: '가능합니다. 순천 연향·조례동 상권은 저녁 통행이 많아 영업 전 시간대 작업을 권합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '순천 순천만국가정원 주변 카페·숙박시설 간판 작업도 되나요?', a: '가능합니다. 국가정원 주변은 행사와 주말에 방문객이 많아 평일 오전 작업을 권합니다. 주소와 간판 높이, 건물 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 일정을 안내합니다.' },
  ],
  nearby: ['yeosu', 'gwangyang', 'namwon', 'naju'],
});
export const NAJU_DATA = makeConsultCity('naju', '나주시', '나주', ['빛가람동', '송월동', '영강동', '남평읍', '금천면', '산포면'], {
  localIntro: '나주시는 한국전력공사 본사 등이 이전한 빛가람 혁신도시와 영산강 원도심, 나주 배 과수원이 있는 농촌 지역으로 이뤄진 도시입니다. 혁신도시 공공기관·아파트 외벽은 출입 절차와 층수에 맞춰 5톤(45m) 이상, 원도심 상가는 1톤~3.5톤으로 상담합니다. 나주스카이차는 송월·영강동 원도심 상가는 3.5톤 스카이차로, 빛가람동 혁신도시 아파트·공공기관 외벽은 5톤 스카이차 이상으로, 영산강 주변 농가 창고와 배 저온저장고는 진입로를 확인해 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '나주 빛가람 혁신도시 상가 간판 설치도 되나요?', a: '가능합니다. 나주 빛가람동 상가는 관리 규정과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '나주 영산포 원도심 상가 간판 작업도 되나요?', a: '가능합니다. 영산포 일대는 오래된 상가와 좁은 골목이 많아 차량 정차 위치를 먼저 확인합니다. 주소와 간판 높이를 알려주시면 1톤~3.5톤 소형 장비로 가능한지 안내합니다.' },
  ],
  nearby: ['gwangju-gwangsangu', 'mokpo', 'gwangju-namgu', 'jeongeup'],
});
export const GWANGYANG_DATA = makeConsultCity('gwangyang', '광양시', '광양', ['광양읍', '중마동', '금호동', '태인동', '광영동', '옥곡면', '진월면'], {
  localIntro: '광양시는 금호동 포스코 광양제철소와 광양항 컨테이너부두, 이순신대교로 여수와 이어진 철강·항만 도시로, 중마동 신시가지 상권이 있습니다. 제철소·항만 협력업체 시설은 출입 절차를 먼저 확인하고 3톤 굴절·5톤 굴절까지, 중마동 상가 간판은 1톤~3.5톤으로 상담합니다. 광양스카이차는 중마동 상가 간판은 3.5톤 스카이차로, 금호동 제철소와 광양항 협력업체 시설은 출입 절차와 작업허가를 확인해 5톤 스카이차나 굴절 장비로, 광양읍 시내 건물은 높이에 맞춰 상담합니다.',
  localFaq: [
    { q: '광양제철소 협력업체 공장 작업도 가능한가요?', a: '현장 출입 승인과 안전 절차, 작업 높이를 알려주시면 배차 가능 여부와 장비를 안내합니다. 광양 제철소·항만 구역은 출입 절차를 먼저 확인해 주세요.' },
    { q: '광양 중마동 신시가지 상가 간판은 언제 작업하나요?', a: '중마동 상권은 저녁 이후 유동인구가 많아 오전 시간대를 권합니다. 주소와 간판 높이, 상가 앞 정차 공간을 알려주시면 1톤~3.5톤 장비와 작업 시간을 안내합니다.' },
  ],
  nearby: ['suncheon', 'yeosu', 'jinju', 'namwon'],
});
export const POHANG_DATA = makeConsultCity('pohang', '포항시', '포항', ['양덕동', '장성동', '두호동', '해도동', '상대동', '대이동', '효곡동', '연일읍', '오천읍', '흥해읍'], {
  localIntro: '포항시는 포스코 포항제철소와 영일만항, 포스텍·한동대, 영일대해수욕장과 호미곶이 있는 경북 최대 도시입니다. 철강 협력업체 공장은 출입 절차를 먼저 확인하고 3톤 굴절·5톤 굴절까지, 양덕·장성동 아파트 외벽은 5톤(45m)~8톤(54m), 상가 간판은 1톤~3.5톤으로 상담합니다. 포항스카이차는 죽도시장·양덕동 상가 간판은 3.5톤 스카이차로, 철강공단과 영일만항 협력업체 공장·창고는 출입 절차를 확인해 5톤 스카이차나 굴절 장비로, 영일대 인근 숙박시설은 해풍이 강한 날 작업을 조정합니다.',
  localFaq: [
    { q: '포항 철강공단 공장 외벽 작업도 가능한가요?', a: '가능합니다. 포항 철강공단 공장은 출입 승인과 대형 차량 동선을 먼저 확인합니다. 작업 높이와 위치를 알려주시면 굴절 장비를 포함해 맞는 장비를 안내합니다.' },
    { q: '포항 죽도시장·영일대해수욕장 주변 상가 간판 작업도 되나요?', a: '가능합니다. 죽도시장 일대는 운영 시간에 통행이 많아 이른 오전을 권하고, 해수욕장 주변은 해풍이 강한 날 고소 작업이 제한될 수 있습니다. 주소와 간판 높이를 알려주시면 일정을 안내합니다.' },
  ],
  nearby: ['gyeongju', 'yeongcheon', 'ulsan-bukgu', 'gyeongsan'],
});
export const GYEONGJU_DATA = makeConsultCity('gyeongju', '경주시', '경주', ['황성동', '동천동', '성건동', '보덕동', '안강읍', '외동읍', '양남면', '감포읍'], {
  localIntro: '경주시는 불국사·석굴암·대릉원 등 세계유산이 있는 역사 도시로, 보문관광단지와 외동읍 자동차 부품 공장, 양남면 월성원자력발전소, 한국수력원자력 본사가 있습니다. 유적지 주변은 경관 규정을, 발전소 시설은 출입 절차를 먼저 확인하고 시내 상가는 1톤~3.5톤으로 상담합니다. 경주스카이차는 황성·성건동 상가 간판은 3.5톤 스카이차로, 외동읍·안강읍 공장과 창고는 출입 절차를 확인해 5톤 스카이차나 굴절 장비로, 황리단길·보문단지는 경관 규정과 성수기 통행을 먼저 확인해 상담합니다.',
  localFaq: [
    { q: '경주 보문단지 숙박시설 외벽 작업도 되나요?', a: '가능합니다. 경주 보문단지 숙박시설은 건물 높이와 투숙객 통행 시간을 먼저 확인합니다. 층수를 알려주시면 5톤(45m) 또는 8톤(54m) 이상 중 맞는 장비를 안내합니다.' },
    { q: '경주 황리단길 한옥 상가 간판 작업도 되나요?', a: '가능합니다. 경주는 한옥과 문화유산 경관 구역이 많아 간판 설치 허가를 먼저 확인해야 합니다. 허가가 확인되면 주소와 간판 높이, 골목 폭을 알려주시면 1톤~3.5톤 소형 장비로 일정을 안내합니다.' },
  ],
  nearby: ['pohang', 'yeongcheon', 'ulsan-bukgu', 'gyeongsan'],
});
export const GIMCHEON_DATA = makeConsultCity('gimcheon', '김천시', '김천', ['율곡동', '평화남산동', '대신동', '아포읍', '남면', '어모면'], {
  localIntro: '김천시는 한국도로공사 등이 이전한 경북 김천혁신도시(율곡동)와 KTX 김천구미역, 김천 산업단지가 있는 도시입니다. 혁신도시 아파트·공공기관 외벽은 층수와 출입 절차에 맞춰 5톤(45m) 이상, 산업단지 공장은 3톤 굴절·5톤 굴절까지 상담합니다. 김천스카이차는 평화남산·교동 상가 간판은 3.5톤 스카이차로, 율곡동 혁신도시 아파트·공공기관 외벽은 5톤 스카이차 이상으로, 산업단지 공장과 읍·면 창고는 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '김천 혁신도시(율곡동) 상가 간판 작업도 되나요?', a: '가능합니다. 김천 율곡동 상가는 관리 규정과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '김천 김천구미역 주변이나 직지사 인근 숙박·상가 작업도 되나요?', a: '가능합니다. 김천구미역(남면) 일대와 직지사 주변은 진입로와 정차 위치를 먼저 확인합니다. 주소와 작업 높이를 알려주시면 1톤~3.5톤 또는 5톤 장비 중 맞는 것을 안내합니다.' },
  ],
  nearby: ['gumi', 'sangju', 'mungyeong', 'daegu-bukgu'],
});
export const ANDONG_DATA = makeConsultCity('andong', '안동시', '안동', ['옥동', '용상동', '태화동', '송하동', '풍천면', '풍산읍', '도산면'], {
  localIntro: '안동시는 풍천면 도청신도시와 하회마을, 안동댐이 있는 경북 북부 중심 도시로, 옥동·용상동 시내 상권이 있습니다. 도청신도시 아파트·상가는 1톤~3.5톤~5톤(45m), 하회마을 등 문화재 주변은 경관 규정과 진입로를 먼저 확인하고 상담합니다. 안동스카이차는 옥동·용상동 상가 간판은 3.5톤 스카이차로, 풍천면 도청신도시 상가·아파트와 풍산읍 공장은 5톤 스카이차 이상으로, 하회마을·도산서원 주변은 경관 규정과 진입로를 확인해 상담합니다.',
  localFaq: [
    { q: '안동 도청신도시 상가 간판 설치도 되나요?', a: '가능합니다. 안동 도청신도시 상가는 관리 규정과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 이동 시간과 장비를 안내합니다.' },
    { q: '안동 구시장·찜닭골목 주변 상가 간판 작업도 되나요?', a: '가능합니다. 구시장 일대는 골목이 좁고 운영 시간에 통행이 많아 이른 오전을 권합니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 1톤~3.5톤 소형 장비로 안내합니다.' },
  ],
  nearby: ['yeongju', 'sangju', 'mungyeong', 'yeongcheon'],
});
export const GUMI_DATA = makeConsultCity('gumi', '구미시', '구미', ['인동동', '진미동', '양포동', '선주원남동', '송정동', '도량동', '고아읍', '산동읍', '선산읍'], {
  localIntro: '구미시는 전자·디스플레이 기업이 모인 구미국가산업단지와 금오산, 인동·양포동 아파트 단지가 있는 산업 도시입니다. 산업단지 공장·창고는 출입 절차를 확인한 뒤 3톤 굴절·5톤 굴절까지, 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 상가 간판은 1톤~3.5톤으로 상담합니다. 구미스카이차는 인동·진평동 상가 간판은 3.5톤 스카이차로, 구미국가산업단지 공장·창고는 출입 절차를 확인해 5톤 스카이차나 굴절 장비로, 인동·양포동 아파트 외벽은 5톤 스카이차 이상으로 상담합니다.',
  localFaq: [
    { q: '구미 국가산업단지 공장 지붕 작업도 가능한가요?', a: '가능합니다. 구미 산업단지 공장은 출입 시간과 차량 진입로를 먼저 확인하고, 지붕 끝이나 설비 너머 작업이면 3톤 굴절·5톤 굴절 장비를 안내합니다.' },
    { q: '구미 인동·양포동 아파트 외벽 보수는 몇 톤이 필요한가요?', a: '작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 단지 안 차량 설치 위치와 관리사무소 작업 허용 시간, 동·호수와 작업 층을 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['gimcheon', 'daegu-bukgu', 'daegu-dalseonggun', 'sangju'],
});
export const YEONGJU_DATA = makeConsultCity('yeongju', '영주시', '영주', ['휴천동', '가흥동', '상망동', '하망동', '풍기읍', '부석면'], {
  localIntro: '영주시는 부석사와 소수서원, 풍기읍 인삼 시장이 있는 경북 북부 도시로, 휴천·가흥동 시내 상권과 넓은 농촌 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 문화재 주변은 경관 규정을 먼저 확인하고, 읍·면 창고는 진입로를 확인한 뒤 상담합니다. 영주스카이차는 휴천·가흥동 시내 상가와 영주제일시장 간판은 3.5톤 스카이차로, 풍기읍 인삼 시장·제조 시설과 읍·면 창고는 5톤 스카이차나 굴절 장비로, 부석사·소수서원 주변은 경관 규정을 확인해 상담합니다.',
  localFaq: [
    { q: '영주 풍기읍 상가 간판 작업도 배차되나요?', a: '현장 주소와 간판 높이를 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다. 영주는 이동 거리가 있어 일정을 여유 있게 잡아 주세요.' },
    { q: '영주 부석사·소수서원 주변 상가나 숙박시설 작업도 되나요?', a: '가능합니다. 문화유산 주변은 간판과 외관 변경에 제한이 있을 수 있어 허가를 먼저 확인해 주세요. 부석면 산간 진입로가 좁은 곳은 주소와 도로 사진을 보내주시면 장비를 안내합니다.' },
  ],
  nearby: ['andong', 'mungyeong', 'jecheon', 'sangju'],
});
export const YEONGCHEON_DATA = makeConsultCity('yeongcheon', '영천시', '영천', ['완산동', '동부동', '중앙동', '금호읍', '고경면', '신녕면'], {
  localIntro: '영천시는 고경면 육군3사관학교와 영천 시내 전통시장 상권, 금호읍 등 농촌 지역으로 이뤄진 도시로, 대구와 가까워 공장·창고도 들어서 있습니다. 시장 상가 간판은 1톤~3.5톤, 공장·창고는 진입로를 확인한 뒤 3톤 굴절·5톤 굴절까지 상담하고, 군 시설은 출입 승인을 먼저 확인합니다. 영천스카이차는 완산·중앙동 시내와 영천공설시장 상가 간판은 3.5톤 스카이차로, 금호읍·고경면 공장과 창고는 5톤 스카이차나 굴절 장비로, 육군3사관학교 등 군 시설은 출입 승인을 확인해 상담합니다.',
  localFaq: [
    { q: '영천 시내 전통시장 상가 간판 작업도 되나요?', a: '가능합니다. 영천 시장 상가는 장날 통행이 많아 장날을 피한 이른 시간 작업을 권합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '영천 금호읍 공장이나 창고 지붕 작업도 가능한가요?', a: '가능합니다. 대구와 가까운 금호읍 일대 공장은 진입로와 지붕 설비 위치를 먼저 확인합니다. 공장 높이와 정문 쪽 도로 사진을 보내주시면 3톤 굴절·5톤 굴절 중 맞는 장비를 안내합니다.' },
  ],
  nearby: ['daegu-donggu', 'gyeongsan', 'pohang', 'gyeongju', 'daegu-gunwigun'],
});
export const SANGJU_DATA = makeConsultCity('sangju', '상주시', '상주', ['남원동', '북문동', '계림동', '동문동', '함창읍', '공검면', '중동면'], {
  localIntro: '상주시는 곶감과 쌀로 알려진 농업 도시로, 낙동강 상주보와 경천섬, 남원·북문동 시내 상권, 함창읍 등 넓은 읍·면 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 농가 창고·저온저장고 외벽은 진입로를 확인한 뒤 5톤(45m)부터 굴절 장비까지 상담합니다. 상주스카이차는 남원·북문동 시내 상가 간판은 3.5톤 스카이차로, 함창읍 등 읍·면 농산물 가공 시설과 곶감 저온저장고 외벽은 5톤 스카이차나 굴절 장비로, 낙동강변 경천섬 주변은 진입로를 확인해 상담합니다.',
  localFaq: [
    { q: '상주 농가 저온저장고 외벽 작업도 되나요?', a: '가능합니다. 상주 농가 창고는 마당 진입로와 건물 높이에 따라 장비가 달라지니, 주소와 현장 사진을 보내주시면 맞는 장비와 도착 시간을 안내합니다.' },
    { q: '상주 낙동강 경천섬·상주보 주변 숙박·카페 간판 작업도 되나요?', a: '가능합니다. 강변 도로는 주말 방문 차량이 많고 진입로가 좁은 곳이 있어 주소와 도로 사진을 먼저 확인합니다. 간판 높이를 알려주시면 1톤~3.5톤 장비와 일정을 안내합니다.' },
  ],
  nearby: ['mungyeong', 'gimcheon', 'yeongju', 'andong'],
});
export const MUNGYEONG_DATA = makeConsultCity('mungyeong', '문경시', '문경', ['점촌동', '모전동', '흥덕동', '문경읍', '가은읍', '마성면', '산양면'], {
  localIntro: '문경시는 문경새재와 옛 탄광 지역인 가은읍, 국군체육부대가 있는 도시로, 점촌·모전동 시내 상권이 있습니다. 시내 상가 간판은 1톤~3.5톤, 관광지 숙박·상가는 진입로와 경사를 먼저 확인하고, 군 시설은 출입 승인을 확인한 뒤 상담합니다. 문경스카이차는 점촌·모전동 상가 간판은 3.5톤 스카이차로, 문경새재·가은읍 관광지 숙박시설은 경사와 진입로를 확인해 3.5톤이나 굴절 장비로, 마성면·산양면 공장과 창고는 5톤 스카이차까지 상담합니다.',
  localFaq: [
    { q: '문경새재 주변 숙박시설 작업도 되나요?', a: '가능합니다. 문경새재 일대는 관광객 통행과 경사로가 있어 주소와 진입로 사진을 먼저 받아 장비 진입 여부와 작업 시간을 확인한 뒤 안내합니다.' },
    { q: '문경 점촌 시내 상가나 문경새재 인근 식당 간판 작업도 되나요?', a: '가능합니다. 점촌·모전동 상가는 1톤~3.5톤으로 작업하고, 새재 주변은 관광 성수기와 주말 통행이 많아 평일 오전을 권합니다. 주소와 간판 높이를 알려주시면 일정을 안내합니다.' },
  ],
  nearby: ['sangju', 'yeongju', 'chungju', 'gimcheon'],
});
export const GYEONGSAN_DATA = makeConsultCity('gyeongsan', '경산시', '경산', ['중방동', '중앙동', '사동', '중산동', '하양읍', '진량읍', '압량읍', '와촌면'], {
  localIntro: '경산시는 영남대학교 등 대학이 모인 대학 도시이자 진량읍 산업단지가 있는 도시로, 대구와 맞닿은 중산·사동 아파트 단지가 들어서 있습니다. 대학가 상가 간판은 1톤~3.5톤, 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 공장은 3톤 굴절·5톤 굴절까지 상담합니다. 경산스카이차는 중방·중앙동 상가와 영남대 앞 간판은 3.5톤 스카이차로, 중산·사동 신도시 아파트 외벽은 5톤 스카이차 이상으로, 진량읍·와촌면 공장과 창고는 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '경산 대학가 상가 간판 작업도 되나요?', a: '가능합니다. 경산 대학가는 학기 중 보행자가 많아 이른 시간이나 방학 기간 작업을 권합니다. 주소와 간판 높이를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '경산 대구 접경 중산·사동 아파트 외벽 작업은 어떤 장비가 맞나요?', a: '작업 층수에 따라 5톤(45m)부터 8톤(54m) 이상을 검토합니다. 단지 안 차량 설치 위치와 관리사무소 작업 허용 시간, 동·호수와 작업 층을 알려주시면 장비와 일정을 안내합니다.' },
  ],
  nearby: ['daegu-suseonggu', 'daegu-donggu', 'yeongcheon', 'daegu-dalseonggun'],
});
export const CHANGWON_DATA = makeConsultCity('changwon', '창원시', '창원', ['상남동', '용지동', '반송동', '팔룡동', '양덕동', '합성동', '오동동', '석동', '웅동'], {
  localIntro: '창원시는 도청과 창원국가산업단지(기계·방산), 마산 원도심(마산합포구), 해군기지와 군항제로 알려진 진해구가 합쳐진 경남 최대 도시입니다. 산업단지 공장은 출입 절차를 확인한 뒤 3톤 굴절·5톤 굴절까지, 상남동 상가 간판은 1톤~3.5톤, 고층 아파트 외벽은 8톤(54m) 이상으로 상담합니다. 창원스카이차는 상남·용지동 상가 간판은 3.5톤 스카이차로, 성산구 창원국가산업단지와 진해 산업 시설 공장은 출입 절차를 확인해 5톤 스카이차나 굴절 장비로, 마산합포 원도심 어시장 일대는 좁은 골목을 확인해 상담합니다.',
  localFaq: [
    { q: '창원 국가산업단지 공장 외벽 작업도 가능한가요?', a: '가능합니다. 창원 산업단지 공장은 출입 시간과 대형 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 굴절 장비를 포함해 맞는 장비를 안내합니다.' },
    { q: '창원 마산합포 원도심·마산어시장 주변 상가 간판 작업도 되나요?', a: '가능합니다. 어시장 일대는 새벽과 오전에 차량과 상인 통행이 많고 골목이 좁아 오후 시간대와 소형 장비를 먼저 검토합니다. 주소와 간판 높이를 알려주시면 정차 위치를 확인해 안내합니다.' },
  ],
  nearby: ['gimhae', 'yangsan', 'busan-gangseogu', 'jinju'],
});
export const JINJU_DATA = makeConsultCity('jinju', '진주시', '진주', ['충무공동', '평거동', '신안동', '상대동', '하대동', '가호동', '문산읍', '정촌면'], {
  localIntro: '진주시는 진주성과 남강, 한국토지주택공사(LH) 본사 등이 이전한 경남혁신도시(충무공동)가 있는 서부 경남 중심 도시입니다. 혁신도시·평거동 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 원도심 상가 간판은 1톤~3.5톤으로 상담합니다. 진주스카이차는 중앙동 중앙시장과 진주성 인근 상가 간판은 경관 규정을 확인해 3.5톤 스카이차로, 충무공동 혁신도시·평거동 아파트 외벽은 5톤 스카이차 이상으로, 상평동 산업단지와 정촌면 뿌리산업단지 공장은 굴절 장비까지 상담합니다.',
  localFaq: [
    { q: '진주 혁신도시(충무공동) 상가 간판 작업도 되나요?', a: '가능합니다. 진주 충무공동 상가는 관리 규정과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '진주 남강유등축제 기간에도 작업이 가능한가요?', a: '축제 기간에는 진주성과 남강 일대 도로가 통제되거나 매우 혼잡해 작업이 어려울 수 있습니다. 가능하면 기간을 피해 일정을 잡고, 주소를 알려주시면 교통 통제 구간을 확인해 안내합니다.' },
  ],
  nearby: ['sacheon', 'tongyeong', 'changwon', 'gwangyang', 'namwon'],
});
export const TONGYEONG_DATA = makeConsultCity('tongyeong', '통영시', '통영', ['무전동', '북신동', '정량동', '중앙동', '도천동', '미수동', '광도면', '용남면', '산양읍'], {
  localIntro: '통영시는 강구안·통영항과 미륵산 케이블카, 통영대교·충무교로 이어진 미륵도(산양읍·미수동)가 있는 항구 도시입니다. 다리로 이어진 미륵도는 차량으로 이동하지만, 배편이 필요한 섬(한산도·욕지도·사량도 등)은 배차 대상에서 제외하고, 해안 상가 간판은 1톤~3.5톤으로 상담합니다. 통영스카이차는 무전·북신동 상가와 중앙시장 간판은 3.5톤 스카이차로, 광도면·용남면 조선 협력 공장은 출입 절차를 확인해 5톤 스카이차나 굴절 장비로, 강구안·미륵도 관광 상권은 성수기 통행을 피해 상담합니다.',
  localFaq: [
    { q: '통영 섬 지역에도 스카이차가 들어가나요?', a: '미륵도처럼 다리로 이어진 곳은 일반 현장처럼 차량으로 이동합니다. 한산도·욕지도·사량도처럼 배편이 필요한 통영 섬 지역은 배차 대상에서 제외하고 있으니 양해 부탁드립니다.' },
    { q: '통영 미륵도 케이블카 주변 숙박시설이나 카페 간판 작업도 되나요?', a: '미륵도는 통영대교·충무교로 이어져 차량 이동이 가능합니다. 관광 성수기 주말에는 도로가 혼잡해 평일 오전을 권하고, 주소와 간판 높이를 알려주시면 1톤~3.5톤 장비와 일정을 안내합니다.' },
  ],
  nearby: ['geoje', 'sacheon', 'jinju', 'changwon'],
});
export const SACHEON_DATA = makeConsultCity('sacheon', '사천시', '사천', ['벌용동', '동서동', '선구동', '향촌동', '사천읍', '사남면', '용현면', '곤양면'], {
  localIntro: '사천시는 한국항공우주산업(KAI)이 있는 항공 산업 도시로, 사천공항과 삼천포항, 삼천포대교로 남해와 이어진 해안 지역이 있습니다. 항공 산업단지 공장은 출입 절차를 확인한 뒤 3톤 굴절·5톤 굴절까지, 삼천포 시내 상가 간판은 1톤~3.5톤으로 상담합니다. 사천스카이차는 사천읍·벌용동 상가 간판은 3.5톤 스카이차로, 사남면 한국항공우주산업(KAI)과 사천공항 협력업체 공장은 출입 절차를 확인해 5톤 스카이차나 굴절 장비로, 삼천포항·삼천포대교 해안 상권은 해풍과 통행을 고려해 상담합니다.',
  localFaq: [
    { q: '사천 항공산업단지 협력업체 공장 작업도 되나요?', a: '현장 출입 절차와 작업 높이, 희망 일정을 알려주시면 배차 가능 여부와 장비를 안내합니다. 사천 항공 관련 시설은 보안 출입 승인이 필요한 곳이 있어 미리 확인해 주세요.' },
    { q: '사천 삼천포항 수산시장 주변 상가 간판 작업도 되나요?', a: '가능합니다. 삼천포항 수산시장 일대는 새벽부터 오전까지 차량과 상인 통행이 많아 오후 시간대를 권합니다. 해풍이 강한 날은 고소 작업이 제한될 수 있어 예비 일정을 함께 잡습니다.' },
  ],
  nearby: ['jinju', 'tongyeong', 'changwon', 'geoje'],
});
export const GIMHAE_DATA = makeConsultCity('gimhae', '김해시', '김해', ['내외동', '북부동', '장유동', '삼안동', '활천동', '진영읍', '주촌면', '한림면'], {
  localIntro: '김해시는 장유신도시와 내외동 상권, 수로왕릉 원도심, 진영읍·주촌면 등지의 중소 공장이 있는 도시로, 부산과 맞닿아 있습니다. 장유 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 상가 간판은 1톤~3.5톤, 공장·창고는 3톤 굴절·5톤 굴절까지 상담합니다. 김해스카이차는 내외·북부동 상가 간판은 3.5톤 스카이차로, 장유신도시 아파트 외벽은 5톤 스카이차 이상으로, 진영읍·한림면 공장과 창고는 굴절 장비까지 상담하며, 부산·창원 방향 이동 시간을 확인해 일정을 안내합니다.',
  localFaq: [
    { q: '김해 장유신도시 상가 간판 작업도 되나요?', a: '가능합니다. 김해 장유 상가는 관리 규정과 정차 위치를 먼저 확인합니다. 간판 높이와 희망 일정을 알려주시면 장비와 배차 일정을 안내합니다.' },
    { q: '김해 진영읍·한림면 공장 지붕이나 창고 외벽 작업도 되나요?', a: '가능합니다. 중소 공장 지대는 대형 화물차 통행이 많아 작업 시간과 정차 위치를 먼저 정합니다. 지붕 설비와 전선 위치에 따라 5톤 스카이차나 3톤 굴절·5톤 굴절을 안내합니다.' },
  ],
  nearby: ['busan-gangseogu', 'yangsan', 'changwon', 'busan-bukgu'],
});
export const MIRYANG_DATA = makeConsultCity('miryang', '밀양시', '밀양', ['내일동', '내이동', '삼문동', '가곡동', '삼랑진읍', '하남읍', '부북면', '산내면'], {
  localIntro: '밀양시는 영남루와 밀양강, 얼음골, 부북면 나노융합국가산업단지가 있는 도시로, 삼문·내이동 시내와 넓은 읍·면 지역으로 이뤄져 있습니다. 시내 상가 간판은 1톤~3.5톤, 산업단지 공장은 3톤 굴절·5톤 굴절까지 상담하고, 읍·면 현장은 이동 시간을 먼저 확인합니다. 밀양스카이차는 내일·내이동 시내 상가와 영남루 주변 간판은 경관 규정을 확인해 3.5톤 스카이차로, 부북면 나노융합국가산업단지와 삼랑진읍 공장은 5톤 스카이차나 굴절 장비로, 산내면·단장면 산간 현장은 진입로와 이동 시간을 먼저 확인합니다.',
  localFaq: [
    { q: '밀양 나노산업단지 공장 작업도 가능한가요?', a: '가능합니다. 밀양 산업단지 공장은 출입 시간과 차량 진입로를 먼저 확인합니다. 작업 높이와 위치를 알려주시면 맞는 장비와 배차 일정을 안내합니다.' },
    { q: '밀양 얼음골·표충사 주변 펜션이나 식당 작업도 되나요?', a: '가능합니다. 산내면·단장면 산간 지역은 진입로가 좁고 경사진 곳이 있어 주소와 도로 사진을 먼저 확인합니다. 간판과 외벽 높이를 알려주시면 소형 장비로 가능한지와 이동 시간을 안내합니다.' },
  ],
  nearby: ['yangsan', 'gimhae', 'changwon'],
});
export const GEOJE_DATA = makeConsultCity('geoje', '거제시', '거제', ['고현동', '장평동', '옥포동', '아주동', '능포동', '상문동', '장승포동', '연초면', '사등면', '둔덕면'], {
  localIntro: '거제시는 삼성중공업(장평동)과 한화오션(옥포동) 조선소가 있는 조선 도시로, 섬이지만 거제대교·신거제대교로 통영과, 거가대교로 부산과 이어져 차량으로 이동합니다. 조선소 협력업체 시설은 출입 절차를 먼저 확인하고 3톤 굴절·5톤 굴절까지, 고현동 상가 간판은 1톤~3.5톤으로 상담하며, 배편이 필요한 부속 섬(지심도 등)은 제외합니다. 거제스카이차는 고현·장승포동 상가 간판은 3.5톤 스카이차로, 옥포·장평동 조선소 협력업체 시설은 출입 절차를 확인해 5톤 스카이차나 굴절 장비로 상담하며, 거가대교·거제대교 이동 시간을 고려해 일정을 안내합니다.',
  localFaq: [
    { q: '거제는 섬인데 스카이차 배차가 되나요?', a: '거제도는 다리로 육지와 이어져 있어 일반 현장처럼 차량으로 이동합니다. 거제 현장 주소와 작업 내용을 알려주시면 이동 시간과 장비 일정을 확인해 배차 가능 여부를 안내합니다.' },
    { q: '거제 지심도·외도 같은 섬 현장도 배차되나요?', a: '거제 본섬은 거제대교·신거제대교·거가대교로 차량 이동이 가능합니다. 다만 지심도·외도처럼 배편이 필요한 부속 섬은 배차 대상에서 제외합니다. 주소를 알려주시면 이동 가능 여부를 먼저 확인합니다.' },
  ],
  nearby: ['tongyeong', 'changwon', 'gimhae', 'busan-gangseogu'],
});
export const YANGSAN_DATA = makeConsultCity('yangsan', '양산시', '양산', ['물금읍', '중앙동', '삼성동', '서창동', '소주동', '평산동', '덕계동', '하북면', '상북면', '동면'], {
  localIntro: '양산시는 물금읍 신도시와 부산대학교 양산캠퍼스, 하북면 통도사, 양산 산업단지가 있는 도시로, 부산과 맞닿아 있습니다. 물금 신도시 아파트 외벽은 층수에 맞춰 5톤(45m)~8톤(54m), 상가 간판은 1톤~3.5톤, 공장은 3톤 굴절·5톤 굴절까지 상담합니다. 양산스카이차는 중앙·삼성동 상가 간판은 3.5톤 스카이차로, 물금읍 신도시와 동면 사송신도시 아파트 외벽은 5톤 스카이차 이상으로, 상북면·동면 산업단지 공장은 굴절 장비까지, 하북면 통도사 일대는 경관 규정과 진입로를 확인해 상담합니다.',
  localFaq: [
    { q: '양산 물금 신도시 아파트 외벽 보수는 몇 톤이 필요한가요?', a: '작업할 층에 따라 5톤(45m)부터 8톤(54m) 이상까지 달라집니다. 양산 단지명과 작업 층, 단지 안 정차 위치를 알려주시면 장비와 일정을 안내합니다.' },
    { q: '양산 하북면 통도사 주변 식당·숙박시설 간판 작업도 되나요?', a: '가능합니다. 통도사 일대는 문화유산 주변이라 간판 변경에 제한이 있을 수 있어 허가를 먼저 확인하고, 주말과 행사 기간에는 통행이 많아 평일 오전을 권합니다. 주소와 간판 높이를 알려주세요.' },
  ],
  nearby: ['busan-geumjeonggu', 'busan-bukgu', 'gimhae', 'ulsan-uljugun', 'changwon'],
});

// 전용 페이지가 존재하는(콘텐츠 준비된) 모든 도시 데이터
const ALL_CITY_DATA: RegionData[] = [
  // 서울
  GANGNAM_DATA, SEOCHO_DATA, GANGDONG_DATA, GANGBUK_DATA, GANGSEO_DATA, GWANAK_DATA,
  GWANGJIN_DATA, GURO_DATA, GEUMCHEON_DATA, NOWON_DATA, DOBONG_DATA, DONGDAEMUN_DATA,
  DONGJAK_DATA, MAPO_DATA, SEODAEMUN_DATA, SEONGDONG_DATA, SEONGBUK_DATA, SONGPA_DATA,
  YANGCHEON_DATA, YEONGDEUNGPO_DATA, YONGSAN_DATA, EUNPYEONG_DATA, JONGNO_DATA,
  JUNGGU_DATA, JUNGNANG_DATA,
  // 경기
  ANYANG_DATA, SUWON_DATA, GUNPO_DATA,
  SEONGNAM_DATA, YONGIN_DATA, BUCHEON_DATA, HWASEONG_DATA, ANSAN_DATA, PYEONGTAEK_DATA, SIHEUNG_DATA, GWANGJU_DATA, GWANGMYEONG_DATA, HANAM_DATA,
  OSAN_DATA, ICHEON_DATA, ANSEONG_DATA, UIWANG_DATA, GWACHEON_DATA, YEOJU_DATA, YANGPYEONG_DATA, GOYANG_DATA, NAMYANGJU_DATA, PAJU_DATA,
  UIJEONGBU_DATA, GIMPO_DATA, YANGJU_DATA, GURI_DATA, POCHEON_DATA, DONGDUCHEON_DATA, GAPYEONG_DATA, YEONCHEON_DATA,
  // 인천 (2026-07-01 개편 기준 군·구 중 옹진군 제외 10곳)
  JEMULPOGU_DATA, YEONGJONGGU_DATA, MICHUHOLGU_DATA, YEONSUGU_DATA, NAMDONGGU_DATA,
  BUPYEONGGU_DATA, GYEYANGGU_DATA, SEOHAEGU_DATA, GEOMDANGU_DATA, GANGHWAGUN_DATA,  // 부산
  BUSAN_JUNGGU_DATA, BUSAN_SEOGU_DATA, BUSAN_DONGGU_DATA, BUSAN_YEONGDOGU_DATA, BUSAN_BUSANJINGU_DATA, BUSAN_DONGNAEGU_DATA, BUSAN_NAMGU_DATA, BUSAN_BUKGU_DATA, BUSAN_HAEUNDAEGU_DATA, BUSAN_SAHAGU_DATA, BUSAN_GEUMJEONGGU_DATA, BUSAN_GANGSEOGU_DATA, BUSAN_YEONJEGU_DATA, BUSAN_SUYEONGGU_DATA, BUSAN_SASANGGU_DATA, BUSAN_GIJANGGUN_DATA,
  // 대구
  DAEGU_JUNGGU_DATA, DAEGU_DONGGU_DATA, DAEGU_SEOGU_DATA, DAEGU_NAMGU_DATA, DAEGU_BUKGU_DATA, DAEGU_SUSEONGGU_DATA, DAEGU_DALSEOGU_DATA, DAEGU_DALSEONGGUN_DATA, DAEGU_GUNWIGUN_DATA,
  // 울산
  ULSAN_JUNGGU_DATA, ULSAN_NAMGU_DATA, ULSAN_DONGGU_DATA, ULSAN_BUKGU_DATA, ULSAN_ULJUGUN_DATA,
  // 대전
  DAEJEON_DONGGU_DATA, DAEJEON_JUNGGU_DATA, DAEJEON_SEOGU_DATA, DAEJEON_YUSEONGGU_DATA, DAEJEON_DAEDEOKGU_DATA,
  // 광주
  GWANGJU_DONGGU_DATA, GWANGJU_SEOGU_DATA, GWANGJU_NAMGU_DATA, GWANGJU_BUKGU_DATA, GWANGJU_GWANGSANGU_DATA,
  // 세종
  SEJONG_SI_DATA,
  // 강원
  CHUNCHEON_DATA, WONJU_DATA, GANGNEUNG_DATA, DONGHAE_DATA, TAEBAEK_DATA, SOKCHO_DATA, SAMCHEOK_DATA,
  // 충북
  CHEONGJU_DATA, CHUNGJU_DATA, JECHEON_DATA,
  // 충남
  CHEONAN_DATA, GONGJU_DATA, BORYEONG_DATA, ASAN_DATA, SEOSAN_DATA, NONSAN_DATA, GYERYONG_DATA, DANGJIN_DATA,
  // 전북
  JEONJU_DATA, GUNSAN_DATA, IKSAN_DATA, JEONGEUP_DATA, NAMWON_DATA, GIMJE_DATA,
  // 전남
  MOKPO_DATA, YEOSU_DATA, SUNCHEON_DATA, NAJU_DATA, GWANGYANG_DATA,
  // 경북
  POHANG_DATA, GYEONGJU_DATA, GIMCHEON_DATA, ANDONG_DATA, GUMI_DATA, YEONGJU_DATA, YEONGCHEON_DATA, SANGJU_DATA, MUNGYEONG_DATA, GYEONGSAN_DATA,
  // 경남
  CHANGWON_DATA, JINJU_DATA, TONGYEONG_DATA, SACHEON_DATA, GIMHAE_DATA, MIRYANG_DATA, GEOJE_DATA, YANGSAN_DATA,
];

// 사이트맵 등 단일 소스로 사용하는 라이브 도시 슬러그 목록
export const LIVE_CITY_SLUGS: string[] = ALL_CITY_DATA.map((d) => d.slug);

// 지역 데이터 가져오기 헬퍼
export function getRegionData(slug: string): RegionData | null {
  return ALL_CITY_DATA.find((d) => d.slug === slug) ?? null;
}
