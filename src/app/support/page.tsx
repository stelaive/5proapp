// 서버 컴포넌트: 모든 카테고리·문항·답변이 서버 HTML에 들어간다.
// (이전에는 'use client' + 활성 카테고리만 렌더 + 답변은 클릭 시 생성 →
//  HTML에 질문 4개·답변 0개만 있고 FAQPage 스키마와 불일치. E-11)
// 카테고리는 렌더 필터가 아니라 앵커 이동, 답변은 <details>로 접어 둔다.
// 단, core: true 문항(핵심 6개)과 이용 안내는 접지 않고 상단에 펼친 채 렌더한다
// (접힌 답변만 있으면 본문이 얇게 보여 색인이 보류될 수 있음). 같은 문항이 두 번 나오지 않게 아래 목록에서는 뺀다.

interface FAQItem {
  category: string;
  questions: {
    Q: string;
    A: string;
    tag: string;
    core?: boolean;
  }[];
}

const faqData: FAQItem[] = [
  {
    category: '⚙️ 앱 기본 정보 및 이용 단가',
    questions: [
      {
        Q: '앱에 안내된 스카이차 시간당/반나절/하루 대여 비용은 전국 동일 조건인가요? 배차 가능 지역은 어디인가요?',
        A: '현재 저희 스카이차 배차 서비스는 제주도를 제외한 전국 어디든 이용 가능합니다! 서울·경기·인천은 물론 대전·충청·강원·경상·전라 등 전국으로 24시간 배차해 드리며, 안내된 대여 비용은 지역과 관계없이 전국 동일하게 적용됩니다.',
        tag: '[요금]',
        core: true
      },
      {
        Q: '\'반나절\'과 \'하루\' 작업의 기준 시간은 각각 몇 시간인가요? 만약 기준 시간을 조금 넘기면 비용은 어떻게 계산되나요?',
        A: '네, 작업 시간 기준은 명확하게 정해져 있어요! 반나절은 4시간, 하루는 8시간을 기준으로 합니다. 기준 시간을 초과하면 장비별로 추가금이 붙습니다 — 1톤~3.5톤은 시간당 15만원, 5톤(45m)은 시간당 20만원이며, 8톤 이상은 협의로 정합니다. 추가금 기준도 전국 동일하게 적용됩니다. 작업 시작 전에 예상 시간을 충분히 고려해주세요!',
        tag: '[기준]',
        core: true
      },
      {
        Q: '안내된 대여료 외에 유류비, 통행료 등 추가 비용이 발생할 수도 있나요? 부가세는 어떻게 되나요?',
        A: '사장님의 부담을 덜어드리기 위해 유류비와 통행료는 저희가 부담합니다! 별도로 청구되지 않으니 안심하세요. 다만, 안내된 모든 금액에는 부가세(VAT)가 별도로 적용되는 점 참고 부탁드립니다.',
        tag: '[비용]',
        core: true
      },
      {
        Q: '스카이차 대여 예약은 앱에서 바로 가능한가요? 결제는 어떤 방식으로 진행되나요?',
        A: '스카이차 대여 예약은 앱 하단의 \'고객콜센터(직통전화)\' 버튼을 누르시면 바로 전화 연결이 됩니다! 전화로 편하게 오더를 접수해주시면 되고요, 결제는 작업이 모두 완료된 후 현장에 있는 저희 직원에게 안내받으시는 계좌로 입금해주시면 됩니다. 참 쉽죠?',
        tag: '[예약]',
        core: true
      }
    ]
  },
  {
    category: '✨ 앱 주요 기능 활용법',
    questions: [
      {
        Q: '\'작업일지\' 기능은 어떤 내용을 기록하고 관리하는 건가요? 사용하면 어떤 점이 좋은가요?',
        A: '\'작업일지\'는 마치 사장님만의 똑똑한 작업 비서 같아요! 캘린더 형태로 언제, 어디서 어떤 작업을 했는지 한눈에 확인할 수 있고요, 해당 작업으로 적립된 5% 페이백 포인트가 얼마인지도 기록되어 자금 관리에도 도움이 된답니다. 이제 일일이 기억하거나 수기로 적을 필요 없이 앱 하나로 해결하세요!',
        tag: '[기능]'
      },
      {
        Q: '\'포인트 확인하기\'는 어떤 포인트인가요? 어떻게 모으고, 어디에 사용할 수 있나요?',
        A: '\'포인트 확인하기\'에서는 5% 페이백으로 적립된 포인트를 확인하실 수 있습니다! 작업이 완료되면 이용 금액의 5%가 앱에 포인트로 적립되고, 앱에서 \'출금 신청\'을 하시면 등록해주신 계좌로 현금을 보내드려요.',
        tag: '[포인]'
      }
    ]
  },
  {
    category: '📞 고객센터 이용',
    questions: [
      {
        Q: '고객센터(1877-3924)는 언제든지 통화 가능한가요? 운영 시간이 궁금해요!',
        A: '네, 사장님! 저희 고객센터는 24시간 연중무휴, 언제든지 사장님의 연락을 기다리고 있습니다! 한밤중이든 새벽이든, 궁금한 점이나 필요한 사항이 있으시면 주저하지 마시고 바로 전화 주세요!',
        tag: '[문의]',
        core: true
      },
      {
        Q: '함께 안내된 문자수신전용 번호(010-2497-2433)로는 어떤 내용을 문의할 수 있고, 답변은 보통 얼마나 빨리 받을 수 있나요?',
        A: '그 번호는 사장님께서 작업 현장의 주소나 사진(카메라 촬영 등)을 문자로 보내주시면 저희가 확인 후 신속하게 스카이차를 배차해 드리기 위한 문자 수신 전용 번호입니다. 통화가 어려우실 때 지도 링크나 현장 사진을 보내주시면 더욱 빠르고 정확한 배차가 가능하니 많이 활용해주세요! 확인 후 바로 연락드리겠습니다!',
        tag: '[문자]'
      }
    ]
  },
  {
    category: '💰 5% 페이백 시스템',
    questions: [
      {
        Q: '5% 페이백은 어떻게 받을 수 있나요? 조건이 있나요?',
        A: '네, 사장님! 저희 스카이차 장비를 이용하시고 작업이 성공적으로 완료되면, 이용 금액의 5%를 페이백으로 돌려드립니다! 별도의 복잡한 조건 없이 작업 완료만 확인되면 바로 적용해 드려요. 정말 간단하죠?',
        tag: '[조건]'
      },
      {
        Q: '페이백은 언제, 어떤 방식으로 지급되나요?',
        A: '작업이 완료되면 이용 금액의 5%가 앱에 포인트로 바로 적립됩니다. 앱에서 출금 신청을 하시면 등록해주신 계좌로 현금을 보내드려요. 복잡한 절차 없이 간편하게 받으세요!',
        tag: '[지급]',
        core: true
      },
      {
        Q: '페이백은 어떻게 현금으로 받나요? 계좌를 미리 등록해야 하나요?',
        A: '페이백은 앱에 포인트로 적립되기 때문에 현장에서 따로 계좌를 알려주실 필요가 없습니다. 앱에서 출금 신청을 하실 때 계좌를 등록하시면 해당 계좌로 현금을 보내드려요. 미리 등록해두시면 더 빠르게 받으실 수 있습니다!',
        tag: '[방법]'
      },
      {
        Q: '만약 작업을 취소하게 되면 페이백은 어떻게 되나요?',
        A: '페이백은 실제 작업이 완료된 건에 대해 드리는 감사 혜택입니다. 따라서 작업이 취소될 경우에는 아쉽지만 페이백 지급이 어려운 점 너른 양해 부탁드립니다. 다음 기회에 더 좋은 서비스로 보답하겠습니다!',
        tag: '[규정]'
      }
    ]
  }
];

// 이용 안내 — 예약부터 페이백 출금까지 (아래 FAQ 답변과 같은 사실만 요약)
const GUIDE_STEPS = [
  { title: '현장 정보 전달', body: '대표번호 1877-3924로 전화하거나, 통화가 어려우면 문자 전용 번호 010-2497-2433으로 현장 주소·지도 링크·건물 사진을 보내주세요.' },
  { title: '장비·요금 안내', body: '작업 높이와 차량을 세울 공간, 이용 시간(30분·1시간·반나절 4시간·하루 8시간)을 확인해 1톤·3.5톤·5톤 등 맞는 장비와 요금을 안내합니다.' },
  { title: '배차·작업', body: '예약이 확정되면 기사와 장비가 현장으로 출동합니다. 유류비와 통행료는 별도로 청구하지 않으며, 안내 금액에는 부가세가 별도입니다.' },
  { title: '결제·5% 적립', body: '작업이 끝나면 현장 직원이 안내하는 계좌로 결제합니다. 이용 금액의 5%가 앱에 포인트로 적립되고, 앱에서 출금 신청하면 계좌로 현금 지급됩니다.' },
];

export default function SupportPage() {
  const coreItems = faqData.flatMap((section) => section.questions.filter((q) => q.core));
  // AEO: 전체 FAQ를 FAQPage 구조화 데이터로 — 화면에도 전 문항이 있으므로 일치한다
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.flatMap((section) =>
      section.questions.map((q) => ({
        '@type': 'Question',
        name: q.Q,
        acceptedAnswer: { '@type': 'Answer', text: q.A },
      }))
    ),
  };

  return (
    <div className="bg-gray-50 text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="pt-16">
        <header className="bg-white shadow-sm mb-6">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-3xl font-bold pt-8 text-black">앱 고객센터 · 자주 하는 질문</h1>
            <p className="pt-3 pb-6 text-base leading-relaxed text-gray-700">
              5프로돌려주는스카이차는 제주도와 배편이 필요한 섬을 제외한 전국에서 스카이차(고소작업차) 배차를 상담하고, 작업이 끝나면 이용 금액의 5%를 앱 포인트로 돌려드립니다.
              예약·요금·페이백 출금 방법을 아래에 정리했으며, 고객센터 1877-3924는 24시간 연중무휴로 운영합니다.
            </p>

            {/* 카테고리 = 앵커 링크 (필터 아님) */}
            <nav aria-label="질문 분류" className="flex gap-2 overflow-x-auto pb-6 scrollbar-hide">
              {faqData.map((section, i) => (
                <a
                  key={section.category}
                  href={`#faq-${i}`}
                  className="whitespace-nowrap px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors"
                >
                  {section.category}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 pb-8">
          <section aria-labelledby="support-guide" className="mb-12">
            <h2 id="support-guide" className="text-xl font-bold mb-4 text-black">스카이차 이용 안내</h2>
            <ol className="grid gap-4 md:grid-cols-2">
              {GUIDE_STEPS.map((step, i) => (
                <li key={step.title} className="bg-white rounded-lg shadow-sm p-6">
                  <p className="text-sm font-bold text-orange-700">STEP {i + 1}</p>
                  <h3 className="mt-1 text-lg font-bold text-black">{step.title}</h3>
                  <p className="mt-2 text-gray-800 leading-relaxed">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="support-core-faq" className="mb-12">
            <h2 id="support-core-faq" className="text-xl font-bold mb-4 text-black">가장 많이 묻는 질문</h2>
            <dl className="space-y-4">
              {coreItems.map((item) => (
                <div key={item.Q} className="bg-white rounded-lg shadow-sm p-6">
                  <dt className="text-lg font-medium text-black">
                    {item.Q}
                    <span className="ml-2 text-blue-500 text-sm">{item.tag}</span>
                  </dt>
                  <dd className="mt-3 border-t pt-3 text-gray-800 leading-relaxed">{item.A}</dd>
                </div>
              ))}
            </dl>
          </section>

          {faqData.map((section, i) => section.questions.some((q) => !q.core) && (
            <section key={section.category} id={`faq-${i}`} className="mb-12 scroll-mt-24">
              <h2 className="text-lg font-bold mb-4 text-black">{section.category}</h2>
              <div className="space-y-4">
                {section.questions.filter((q) => !q.core).map((item, j) => (
                  <details
                    key={`${i}-${j}`}
                    className="group bg-white rounded-lg shadow-sm overflow-hidden"
                  >
                    <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden p-6 flex justify-between items-start gap-4 hover:bg-gray-50 transition-colors text-black">
                      <span className="text-lg font-medium text-black">
                        {item.Q}
                        <span className="ml-2 text-blue-500 text-sm">{item.tag}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-gray-400 transition-transform group-open:rotate-180"
                      >
                        ▼
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-gray-800 border-t">
                      <p className="pt-4">{item.A}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
