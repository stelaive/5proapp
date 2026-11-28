'use client'

import { openAppStore } from '@/lib/appLink'

// 서버 컴포넌트 페이지에서 쓰는 앱 다운로드 버튼 (onClick이 필요해 클라이언트 컴포넌트로 분리)
export default function AppDownloadButton({ ctaLocation, className, children }: { ctaLocation: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={openAppStore} data-cta-location={ctaLocation} className={className}>
      {children}
    </button>
  )
}
