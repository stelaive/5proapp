'use client'

import { openAppStore } from '@/lib/appLink'

/** 기기에 맞는 앱 스토어(iOS → App Store, 그 외 → Google Play)를 여는 버튼 */
export default function AppStoreButton({
  className,
  ctaLocation,
  children,
}: {
  className?: string
  ctaLocation: string
  children: React.ReactNode
}) {
  return (
    <button type="button" onClick={openAppStore} data-cta-location={ctaLocation} className={className}>
      {children}
    </button>
  )
}
