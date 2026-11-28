// GTM(GTM-PDXCJBHX) dataLayer 이벤트 — GA4(G-EF2X7SG1EV)는 GTM이 로드하므로 gtag를 직접 쓰지 않는다.
// GTM 트리거는 event 값이 정확히 일치할 때만 발생한다: 'phone_call_click' · 'cta_click' 두 개뿐.
// cta_location: `{영역}_{행동}` snake_case (예: hero_phone, floating_app_download). 비면 'unknown'.

export const GTM_ID = 'GTM-PDXCJBHX'

export type TrackedEvent = 'phone_call_click' | 'cta_click'

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

export function pushEvent(event: TrackedEvent, ctaLocation?: string | null) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, cta_location: ctaLocation || 'unknown' })
}

/** 같은 탭에서 페이지를 이동하는 CTA: push 후 이 시간(ms) 뒤에 이동한다 */
export const NAVIGATION_DELAY_MS = 150
