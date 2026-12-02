import React from 'react';
import Image from 'next/image';
import { BUSINESS_INFO, BUSINESS_INFO_ROWS, BUSINESS_PHONE_TEL } from '@/lib/businessInfo';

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
            <span className="text-gray-900 font-bold font-jalnan">{BUSINESS_INFO.name}</span>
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
