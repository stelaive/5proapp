'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { LOCATIONS_DATA } from '@/lib/regionData'
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { openAppStore } from '@/lib/appLink'
import { HUB_CONTENT } from '@/lib/seo'

// 드롭다운 표기는 짧은 이름으로 통일(서울·경기·인천·부산…). 정식 명칭(LOCATIONS_DATA.name)은 허브 제목·breadcrumb에 그대로 쓴다.
const regionLabel = (loc: { slug: string; name: string }) => HUB_CONTENT[loc.slug]?.label ?? loc.name

interface NavigationProps {
  currentPage?: string
  isDarkMode?: boolean
}

export default function Navigation({ currentPage = 'home', isDarkMode = false }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);
  const [mobileLocationMenuOpen, setMobileLocationMenuOpen] = useState(false);
  const locationMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {
    // iOS 감지
    const detectIOS = () => {
      return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
             (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    }
    
    // 초기 상태 설정
    setIsMenuOpen(false)
    
    // iOS에서 가로스크롤 방지
    if (detectIOS()) {
      document.documentElement.style.overflowX = 'hidden'
      document.body.style.overflowX = 'hidden'
    }
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const toggleMenu = () => {
    const newState = !isMenuOpen
    setIsMenuOpen(newState)
    
    // iOS Safari용 바디 스크롤 처리 - 더 강력하게
    if (newState) {
      const scrollY = window.scrollY
      document.body.style.overflow = 'hidden'
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
      document.body.style.height = '100%'
      document.body.setAttribute('data-scroll-y', scrollY.toString())
    } else {
      const scrollY = document.body.getAttribute('data-scroll-y')
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.height = ''
      document.body.removeAttribute('data-scroll-y')
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY))
      }
    }
  }

  const handleLocationMenuEnter = () => {
    if (locationMenuTimeoutRef.current) {
      clearTimeout(locationMenuTimeoutRef.current);
    }
    setLocationMenuOpen(true);
  };

  const handleLocationMenuLeave = () => {
    locationMenuTimeoutRef.current = setTimeout(() => {
      setLocationMenuOpen(false);
    }, 200);
  };

  const closeMenu = () => {
    setIsMenuOpen(false)
    setMobileLocationMenuOpen(false);
    
    // iOS Safari용 바디 스크롤 복원 - 더 강력하게
    const scrollY = document.body.getAttribute('data-scroll-y')
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.width = ''
    document.body.style.height = ''
    document.body.removeAttribute('data-scroll-y')
    if (scrollY) {
      window.scrollTo(0, parseInt(scrollY))
    }
  }

  // 메뉴 순서: [linksBeforeRegions] → 지역(/locations, 드롭다운) → [linksAfterRegions]
  // 예전에는 한 배열을 slice(2)로 잘라 지역 메뉴 앞뒤에 나눠 그렸는데,
  // 항목을 하나 넣거나 빼면 지역 메뉴 위치가 조용히 어긋나는 구조라 명시적으로 나눈다.
  const linksBeforeRegions = [
    { href: '/', label: '홈', key: 'home' },
    { href: '/whyhere', label: '5% 페이백', key: 'whyhere' },
  ]
  const regionsLink = { href: '/locations', label: '전국 스카이차 찾기', key: 'locations' }
  const linksAfterRegions = [
    { href: '/pricing', label: '가격표', key: 'pricing' },
    { href: '/news', label: '소식', key: 'news' },
    { href: '/support', label: '고객센터', key: 'support' },
  ]

  const navLinkClasses = (key: string) => 
    `font-medium transition-colors duration-300 whitespace-nowrap ${
      currentPage === key 
        ? 'text-[#F97316]' 
        : isScrolled || isDarkMode
          ? 'text-gray-700 hover:text-[#F97316]' 
          : 'text-white hover:text-[#F97316]'
    }`;

  return (
    <>
      <nav 
        className={`site-navigation fixed top-0 left-0 right-0 w-full z-[999999] transition-all duration-300 ${
          isScrolled || isDarkMode
            ? 'bg-white/95 backdrop-blur-md shadow-lg' 
            : 'bg-white/10 backdrop-blur-sm'
        }`}
        style={{ 
          zIndex: 999999,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          pointerEvents: 'auto'
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* 로고와 타이틀 */}
          <Link href="/" className="flex items-center flex-shrink-0 group">
            <Image
              src="/images/sky-car-logo-icon.png"
              alt="5프로돌려주는스카이차 로고"
              width={32}
              height={32}
              className="mr-2 flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className={`font-bold transition-colors duration-300 whitespace-nowrap group-hover:opacity-80 ${
              isScrolled || isDarkMode 
                ? 'text-gray-900' 
                : 'text-white'
            } text-lg sm:text-xl`}>
              5프로돌려주는스카이차
            </span>
          </Link>
          
          {/* 데스크톱 메뉴 */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {linksBeforeRegions.map((item) => (
              <Link key={item.key} href={item.href} className={navLinkClasses(item.key)}>{item.label}</Link>
            ))}

            {/* 전국 스카이차 찾기: 클릭하면 /locations 허브, 호버·키보드 포커스 시 빠른 이동 드롭다운 */}
            <div 
              className="relative"
              onMouseEnter={handleLocationMenuEnter}
              onMouseLeave={handleLocationMenuLeave}
              onFocus={handleLocationMenuEnter}
              onBlur={handleLocationMenuLeave}
            >
              <Link
                href={regionsLink.href}
                className={`${navLinkClasses(regionsLink.key)} flex items-center`}
                aria-haspopup="true"
                aria-expanded={locationMenuOpen}
              >
                {regionsLink.label}
                <ChevronDownIcon className={`ml-1 w-4 h-4 transition-transform duration-200 ${locationMenuOpen ? 'rotate-180' : ''}`} />
              </Link>
              
              <div 
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-lg shadow-xl overflow-hidden z-50 transition-opacity duration-300 ${locationMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
              >
                <ul className="py-1">
                  {LOCATIONS_DATA.map((location) => (
                    <li key={location.id}>
                      <Link 
                        href={`/locations/${location.slug}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-100 hover:text-orange-600 transition-colors duration-150"
                        onClick={() => setLocationMenuOpen(false)}
                      >
                        {regionLabel(location)}
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-gray-100">
                    <Link
                      href={regionsLink.href}
                      className="block px-4 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-100 transition-colors duration-150"
                      onClick={() => setLocationMenuOpen(false)}
                    >
                      전체 지역 보기 →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {linksAfterRegions.map((item) => (
              <Link key={item.key} href={item.href} className={navLinkClasses(item.key)}>{item.label}</Link>
            ))}

            {/* lg 미만(태블릿)에서는 폭이 모자라 숨긴다 — 그 폭에선 FloatingDownload가 앱 버튼을 보여준다 */}
            <button
              type="button"
              onClick={openAppStore}
              data-cta-location="nav_app_download"
              className="hidden lg:inline-flex whitespace-nowrap rounded-full bg-[#F97316] px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#EA580C]"
            >
              앱 다운로드
            </button>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <div className="md:hidden flex-shrink-0">
            <button
              onClick={toggleMenu}
              className={`relative z-[1000000] p-2 rounded-lg transition-all duration-300 ${
                isScrolled || isDarkMode 
                  ? 'text-gray-900 hover:bg-gray-100 bg-white/90 backdrop-blur-sm border border-gray-200' 
                  : 'text-white bg-gray-900/80 hover:bg-gray-800/90 backdrop-blur-sm border border-white/30'
              }`}
              style={{ 
                zIndex: 1000000,
                minWidth: '44px',
                minHeight: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div aria-hidden="true" className="relative w-6 h-6 flex flex-col justify-center items-center">
                <span className={`absolute block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled || isDarkMode 
                    ? 'bg-gray-900' 
                    : 'bg-white'
                } ${
                  isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
                }`}></span>
                <span className={`absolute block w-6 h-0.5 transition-all duration-300 translate-y-0 ${
                  isScrolled || isDarkMode 
                    ? 'bg-gray-900' 
                    : 'bg-white'
                } ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`absolute block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled || isDarkMode 
                    ? 'bg-gray-900' 
                    : 'bg-white'
                } ${
                  isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
                }`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* 모바일 메뉴 오버레이 */}
      <div
        className={`fixed inset-0 bg-black/60 z-[999998] md:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={closeMenu}
        aria-hidden={!isMenuOpen}
      />
      <div
        className={`fixed top-0 right-0 h-full w-72 max-w-[80vw] bg-white shadow-2xl p-6 overflow-y-auto z-[999999] md:hidden transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex flex-col space-y-4">
          {linksBeforeRegions.map((item) => (
              <Link key={item.key} href={item.href} onClick={closeMenu} className="text-gray-800 hover:text-[#F97316] font-semibold py-2 text-lg">{item.label}</Link>
          ))}

          {/* 모바일 전국 스카이차 찾기 아코디언 */}
          <div>
            <button 
              onClick={() => setMobileLocationMenuOpen(!mobileLocationMenuOpen)}
              className="w-full flex justify-between items-center text-gray-800 hover:text-[#F97316] font-semibold py-2 text-lg"
            >
              <span>{regionsLink.label}</span>
              <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${mobileLocationMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileLocationMenuOpen && (
              <div className="pl-4 mt-2 flex flex-col space-y-2 border-l-2" style={{ borderColor: '#F97316' }}>
                {LOCATIONS_DATA.map((location) => (
                  <Link 
                    key={location.id} 
                    href={`/locations/${location.slug}`} 
                    onClick={closeMenu}
                    className="text-gray-600 hover:text-[#F97316] py-1 pl-2"
                  >
                    {regionLabel(location)}
                  </Link>
                ))}
                <Link
                  href={regionsLink.href}
                  onClick={closeMenu}
                  className="text-orange-600 hover:text-[#F97316] font-semibold py-1 pl-2"
                >
                  전체 지역 보기 →
                </Link>
              </div>
            )}
          </div>

          {linksAfterRegions.map((item) => (
            <Link key={item.key} href={item.href} onClick={closeMenu} className="text-gray-800 hover:text-[#F97316] font-semibold py-2 text-lg">{item.label}</Link>
          ))}
        </div>
      </div>
    </>
  )
} 