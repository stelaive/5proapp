import React from 'react';
import Image from 'next/image';
import { BUSINESS_INFO, BUSINESS_INFO_ROWS, BUSINESS_PHONE_TEL, GOOGLE_BUSINESS_URL, NAVER_PLACE_URL, YOUTUBE_CHANNEL_URL } from '@/lib/businessInfo';

const Footer = () => {
  return (
    <footer className="bg-gray-50 text-gray-500 border-t border-gray-200">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* 브랜드 */}
          <div className="flex items-center gap-4">
            <Image
              src="/images/sky-car-logo-v2.png"
              alt={`${BUSINESS_INFO.name} 로고`}
              width={48}
              height={48}
              className="rounded-xl flex-shrink-0"
              unoptimized
            />
            <div className="flex flex-col gap-1">
              <span className="text-gray-900 font-bold font-jalnan">{BUSINESS_INFO.name}</span>
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600"
                data-cta-location="footer_youtube"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                </svg>
                유튜브 채널
              </a>
              <a
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-600"
                data-cta-location="footer_naver_place"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M16.3 12.8 7.4 0H0v24h7.7V11.2L16.6 24H24V0h-7.7v12.8z" />
                </svg>
                네이버 플레이스
              </a>
              <a
                href={GOOGLE_BUSINESS_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600"
                data-cta-location="footer_google_business"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
                구글 지도
              </a>
            </div>
          </div>

          {/* 사업자 정보 */}
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
            {BUSINESS_INFO_ROWS.map((row) => (
              <React.Fragment key={row.key}>
                <dt className="text-gray-400">{row.label}</dt>
                <dd className="text-gray-900 font-medium">
                  {row.key === 'phone' ? (
                    <a href={BUSINESS_PHONE_TEL} className="tel-raw font-bold" data-cta-location="footer_phone">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </React.Fragment>
            ))}
          </dl>
        </div>

        <p className="mt-8 border-t border-gray-200 pt-6 text-xs text-gray-400">
          © {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
