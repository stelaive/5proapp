'use client'

import { useEffect } from 'react'
import { NAVIGATION_DELAY_MS, pushEvent } from '@/lib/analytics'

/**
 * 사이트 전체 클릭 추적 (위임 리스너 1개, 루트 layout에서 한 번만 마운트)
 *
 * - <a href="tel:..."> 클릭 → phone_call_click
 *   어느 컴포넌트의 전화 링크든 자동으로 잡는다. 위치는 data-cta-location(없으면 'unknown').
 * - [data-cta-location] 요소 클릭 → cta_click
 *   같은 탭에서 다른 페이지로 이동하는 링크는 기본 이동을 막고 push 후 150ms 뒤 이동한다.
 *   새 탭(target=_blank·window.open)·같은 페이지 앵커(#...)는 현재 페이지가 남아 있으므로 지연하지 않는다.
 *
 * 캡처 단계에서 듣기 때문에 각 버튼의 onClick(window.open 등)보다 먼저, 동기적으로 push된다.
 */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target
      if (!(target instanceof Element)) return

      const tel = target.closest<HTMLAnchorElement>('a[href^="tel:"]')
      if (tel) {
        pushEvent('phone_call_click', tel.dataset.ctaLocation)
        return
      }

      const cta = target.closest<HTMLElement>('[data-cta-location]')
      if (!cta) return
      pushEvent('cta_click', cta.dataset.ctaLocation)

      // 같은 탭 페이지 이동만 지연
      if (!(cta instanceof HTMLAnchorElement) || !cta.href) return
      if (e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (cta.target && cta.target !== '_self') return
      if (cta.hasAttribute('download')) return

      const url = new URL(cta.href, window.location.href)
      const samePageAnchor =
        url.origin === window.location.origin &&
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash !== ''
      if (samePageAnchor) return

      e.preventDefault()
      e.stopPropagation() // next/link의 클라이언트 이동이 먼저 일어나지 않도록
      window.setTimeout(() => {
        window.location.assign(url.href)
      }, NAVIGATION_DELAY_MS)
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
