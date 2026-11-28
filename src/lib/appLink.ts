// '5% 돌려주는 스카이차' 앱 스토어 링크 — 앱 다운로드 버튼들이 공유하는 단일 소스.
// (예전에는 HeroSection·CtaSection·FloatingDownload·whyhere가 같은 함수를 각자 복사해 두었다)

export const APP_STORE_URL =
  'https://apps.apple.com/kr/app/5-%EB%8F%8C%EB%A0%A4%EC%A3%BC%EB%8A%94-%EC%8A%A4%EC%B9%B4%EC%9D%B4%EC%B0%A8/id6747275589'
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.steve.kim.sadariapp&pcampaignid=web_share'

/** iPhone·iPad·iPod은 App Store, 그 밖(안드로이드·데스크톱)은 Google Play를 새 탭으로 연다 */
export function openAppStore() {
  const ua = navigator.userAgent.toLowerCase()
  const isIOS = ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')
  window.open(isIOS ? APP_STORE_URL : PLAY_STORE_URL, '_blank')
}
