// 장비별 요금표 (공용) — 숫자는 src/lib/priceData.ts defaultPriceData 에서만 읽는다.
// equipment 를 넘기면 그 장비만, 생략하면 전체 7종을 보여준다. 서버·클라이언트 공용(상태 없음).
import Link from 'next/link'
import { defaultPriceData, type PriceItem } from '@/lib/priceData'
import { PRICE_NOTICE } from '@/lib/seo'

const fmt = (v: PriceItem[keyof PriceItem] | undefined) =>
  v === undefined ? '—' : typeof v === 'number' ? `${v.toLocaleString('ko-KR')}원` : v

export default function EquipmentPriceTable({ equipment, caption }: { equipment?: string[]; caption?: string }) {
  const rows = equipment ? defaultPriceData.filter((p) => equipment.includes(p.equipment)) : defaultPriceData
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] overflow-hidden rounded-2xl border border-gray-100 text-center text-sm shadow-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-gray-900 text-white">
              <th scope="col" className="px-3 py-4 font-bold">장비</th>
              <th scope="col" className="px-3 py-4 font-bold">30분</th>
              <th scope="col" className="px-3 py-4 font-bold">1시간</th>
              <th scope="col" className="px-3 py-4 font-bold">반나절</th>
              <th scope="col" className="px-3 py-4 font-bold">하루</th>
              <th scope="col" className="px-3 py-4 font-bold">추가 1시간</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item, i) => (
              <tr key={item.equipment} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <th scope="row" className="px-3 py-4 font-bold text-gray-900">{item.equipment}</th>
                <td className="px-3 py-4 text-gray-600">{fmt(item.shortTime)}</td>
                <td className="px-3 py-4 text-gray-600">{fmt(item.oneHour)}</td>
                <td className="px-3 py-4 text-gray-600">{fmt(item.halfDay)}</td>
                <td className="px-3 py-4 font-bold text-orange-600">{fmt(item.fullDay)}</td>
                <td className="px-3 py-4 text-gray-600">{fmt(item.additional)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-600">반나절 4시간·하루 8시간 기준. {PRICE_NOTICE}</p>
      <p className="mt-3">
        <Link href="/pricing#equipment-prices" className="font-semibold text-orange-700 underline underline-offset-4">
          전체 장비 가격표 보기
        </Link>
      </p>
    </div>
  )
}
