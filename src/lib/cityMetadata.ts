import type { Metadata } from 'next'
import type { RegionData } from './regionData'
import { LOCATIONS_DATA } from './regionData'
import { HUB_CONTENT, pageMetadata } from './seo'

// seo.ts에 두면 regionData(→ seo의 PRICE_NOTICE)와 순환 import가 되어 빌드 시 초기화 오류가 난다.
// 그래서 지역 상세 페이지 메타는 이 파일에서 만든다 (각 locations/*/layout.tsx가 import).

/**
 * 지역 상세 페이지 전체 이름: 상위 광역 라벨 + 지역명 ('서울 강남구', '경기 수원시', '강원 춘천시').
 * 지역명에 이미 광역명이 들어 있으면('부산 동구', '인천 서해구', '경기 광주시', '세종시') 그대로 쓴다.
 */
export function cityFullName(data: RegionData): string {
  const parent = LOCATIONS_DATA.find((loc) =>
    (loc.groups?.flatMap((g) => g.cities) || loc.cities || []).some((c) => c.slug === data.slug))
  const label = parent ? HUB_CONTENT[parent.slug]?.label : undefined
  return label && !data.nameKo.startsWith(label) ? `${label} ${data.nameKo}` : data.nameKo
}

// 타이틀·설명 형식 (2026-12 변경): 검색 결과에서 '상위 지역 + 시·구 + 스카이차'가 바로 보이고,
// 설명 앞부분에 장비 범위·배차 시간·페이백이 오도록 한다. 지역 고유 문장은 본문(localIntro)에서 차별화한다.
export function cityMetadata(data: RegionData): Metadata {
  const full = cityFullName(data)
  // 붙여쓰기 키워드('강남스카이차')는 기존 규칙 유지 — 공백 있는 이름은 띄운다 ('인천 서해구 스카이차')
  const label = data.slug === 'junggu' ? '서울 중구' : data.nameShort
  const kw = `${label}${label.includes(' ') ? ' ' : ''}스카이차`
  const areas = data.subAreas.slice(0, 4).join('·')
  return pageMetadata(
    `${full} 스카이차 | ${data.nameKo} 스카이 임대·배차`,
    `${full} 스카이차·스카이 임대 5프로돌려주는스카이차. ${areas} 등 ${data.nameKo} 현장에 1톤~19톤(75m) 장비 24시간 배차 상담, 이용료 5% 현금 페이백. 상담 ${data.phone}`,
    `/locations/${data.slug}`,
    [`${full} 스카이차`, `${full} 스카이`, kw, `${data.nameKo} 스카이차 임대`, `${data.nameKo} 고소작업차`, `${data.nameKo} 스카이차 비용`],
  )
}

/**
 * 동 상세 페이지(/locations/{city}/{dong}) 메타 — 지역 상세와 같은 형식.
 * 예) '경기 군포시 산본동 스카이차 | 산본동 스카이 임대·배차'
 */
export function dongMetadata(
  city: RegionData,
  dong: { slug: string; name: string; aliases?: string[] },
): Metadata {
  const full = `${cityFullName(city)} ${dong.name}`
  const aliases = (dong.aliases ?? []).filter((a) => a !== dong.name)
  return pageMetadata(
    `${full} 스카이차 | ${dong.name} 스카이 임대·배차`,
    `${full} 스카이차·스카이 임대 5프로돌려주는스카이차. ${city.nameKo} ${dong.name} 현장에 1톤~19톤(75m) 장비 24시간 배차 상담, 이용료 5% 현금 페이백. 상담 ${city.phone}`,
    `/locations/${city.slug}/${dong.slug}`,
    [`${full} 스카이차`, `${full} 스카이`, `${dong.name} 스카이차`, `${city.nameShort} ${dong.name} 스카이차`, ...aliases.map((a) => `${a} 스카이차`), `${dong.name} 스카이차 임대`],
  )
}
