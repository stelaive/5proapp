'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import AnswerSummary from '@/components/seo/AnswerSummary';
import StickyRegionNav from '@/components/StickyRegionNav';
import BackToTopButton from '@/components/BackToTopButton';
import { Location, City, LIVE_CITY_SLUGS } from '@/lib/regionData';
import { HUB_CONTENT, SITE_URL } from '@/lib/seo';
import { HUB_DETAIL } from '@/lib/hubDetail';
import { getRegionData } from '@/lib/regionData';

interface RegionClientPageProps {
  location: Location;
}

export default function RegionClientPage({ location }: RegionClientPageProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeGroup, setActiveGroup] = useState('');

  const headerRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<(HTMLElement | null)[]>([]);

  const setGroupRef = useCallback((node: HTMLElement | null) => {
    if (node) {
      const index = location.groups?.findIndex(g => g.name === node.id) ?? -1;
      if (index !== -1) {
        groupRefs.current[index] = node;
      }
    }
  }, [location.groups]);

  useEffect(() => {
    const handleScroll = () => {
      // Back to Top Button Logic
      setShowBackToTop(window.pageYOffset > window.innerHeight * 1.5);

      if (!location.isGrouped) return;

      // Active Group Logic
      let currentGroup = '';
      groupRefs.current.forEach((groupEl) => {
        if (groupEl) {
          const { top, bottom } = groupEl.getBoundingClientRect();
          if (top < window.innerHeight / 2 && bottom > window.innerHeight / 2) {
            currentGroup = groupEl.id;
          }
        }
      });
      setActiveGroup(currentGroup);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.isGrouped]);

  const content = HUB_CONTENT[location.slug];
  const detail = HUB_DETAIL[location.slug];
  const faqJsonLd = detail && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: detail.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  const title = `${location.name} 스카이차 대여·비용 안내`;
  const renderCity = (city: City) => {
    const live = LIVE_CITY_SLUGS.includes(city.slug);
    const classes = "group block rounded-lg border border-gray-200 bg-white p-4 text-center transition-colors hover:border-orange-500";
    return live ? (
      <Link key={city.slug} href={`/locations/${city.slug}`} className={classes}>
        <span className="text-lg font-semibold text-gray-800">{city.name} 스카이차</span>
        <span className="mt-2 block text-sm text-gray-600">요금·작업 안내</span>
      </Link>
    ) : (
      <a key={city.slug} href="#region-consultation" className={classes}>
        <span className="text-lg font-semibold text-gray-800">{city.name}</span>
        <span className="mt-2 block text-sm text-gray-600">배차 가능 여부 문의</span>
      </a>
    );
  };

  const handleGroupClick = (groupName: string) => {
    const element = document.getElementById(groupName);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <StickyRegionNav
        location={location}
        activeGroup={activeGroup}
        onGroupClick={handleGroupClick}
      />
      <div className="pt-24 pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: location.name, item: `${SITE_URL}/locations/${location.slug}` },
          ],
        }) }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header ref={headerRef} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              {content.description}
            </p>
          </header>
          {detail && (
            <section aria-labelledby="hub-intro" className="mx-auto mb-10 max-w-3xl">
              <h2 id="hub-intro" className="text-2xl font-bold text-gray-900">{content.label} 스카이차 현장 특성</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-700">{detail.intro}</p>
            </section>
          )}
          <AnswerSummary kind="hub" name={location.name} />
          <nav aria-label="현재 위치" className="mb-8 text-sm text-gray-600"><Link className="underline" href="/">홈</Link> / <span aria-current="page">{location.name} 스카이차</span></nav>
          <section id="region-consultation" className="mb-10 scroll-mt-28 rounded-2xl border border-orange-100 bg-orange-50 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">{content.label} 간판작업·외벽 보수 장비 견적</h2>
            <p className="mt-4 leading-relaxed text-gray-700">{content.advice}</p>
            <p className="mt-4 leading-relaxed text-gray-700">스카이차 비용은 필요한 장비와 1시간·반나절·하루 등 이용 시간, 현장 조건에 따라 달라집니다. 간판 제작·설치 인력 등 시공비와 장비 이용료는 구분하여 확인해 주세요.</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a href="tel:18773924" data-cta-location="region_hub_phone" className="tel-link">{content.label} 배차·견적 전화 상담</a>
              <Link href="/pricing#cost-guide" className="font-semibold text-orange-800 underline">스카이차비용·가격표 확인</Link>
              <Link href="/#sign-work" className="font-semibold text-orange-800 underline">간판작업 준비사항</Link>
            </div>
            <p className="mt-5 text-sm text-gray-600">당일·야간 및 상세 안내가 없는 지역은 현장 주소로 배차 가능 여부를 먼저 문의해 주세요.</p>
          </section>

          {detail && (
            <section aria-labelledby="hub-zones" className="mb-12">
              <h2 id="hub-zones" className="text-2xl font-bold text-gray-900">{content.label} 주요 작업 권역</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {detail.zones.map((zone) => {
                  const links = Array.from(new Set(zone.slugs))
                    .map((slug) => getRegionData(slug))
                    .filter((d): d is NonNullable<typeof d> => d !== null);
                  return (
                    <li key={zone.name} className="rounded-2xl border border-gray-200 bg-white p-5">
                      <h3 className="text-lg font-bold text-gray-900">{zone.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">{zone.desc}</p>
                      <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold">
                        {links.map((d) => (
                          <Link key={d.slug} href={`/locations/${d.slug}`} className="text-orange-800 underline underline-offset-4">
                            {d.nameKo} 스카이차
                          </Link>
                        ))}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {location.isGrouped && location.groups ? (
            <div className="space-y-12 md:space-y-16">
              {location.groups.map((group, index) => (
                <section
                  key={group.name}
                  id={group.name}
                  ref={setGroupRef}
                >
                  {index > 0 && <hr className="my-12 border-gray-200" />}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">{group.name}</h2>
                    <p className="mt-2 text-md text-gray-500">{group.description}</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {group.cities.map(renderCity)}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {location.cities?.map(renderCity)}
            </div>
          )}

          {detail && faqJsonLd && (
            <section aria-labelledby="hub-faq" className="mx-auto mt-16 max-w-3xl">
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
              <h2 id="hub-faq" className="text-2xl font-bold text-gray-900">{content.label} 스카이차 자주 묻는 질문</h2>
              <dl className="mt-6 space-y-4">
                {detail.faq.map((item) => (
                  <div key={item.q} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <dt className="font-bold text-gray-900">{item.q}</dt>
                    <dd className="mt-2 leading-relaxed text-gray-700">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
      <BackToTopButton isVisible={showBackToTop} />
    </>
  );
} 