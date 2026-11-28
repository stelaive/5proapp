// 서버 컴포넌트: 모든 카테고리·문항·답변이 서버 HTML에 들어간다.
// (이전에는 'use client' + 활성 카테고리만 렌더 + 답변은 클릭 시 생성 →
//  HTML에 질문 4개·답변 0개만 있고 FAQPage 스키마와 불일치. E-11)
// 카테고리는 렌더 필터가 아니라 앵커 이동, 답변은 <details>로 접어 둔다.

interface FAQItem {
  category: string;
  questions: {
    Q: string;
    A: string;
    tag: string;
  }[];
}

const faqData: FAQItem[] = [
  {
    category: '⚙️ 앱 기본 정보 및 이용 단가',
    questions: [
      {
        Q: '앱에 안내된 스카이차 시간당/반나절/하루 대여 비용은 전국 동일 조건인가요? 배차 가능 지역은 어디인가요?',
        A: '현재 저희 스카이차 배차 서비스는 제주도를 제외한 전국 어디든 이용 가능합니다! 서울·경기·인천은 물론 대전·충청·강원·경상·전라 등 전국으로 24시간 배차해 드리며, 안내된 대여 비용은 지역과 관계없이 전국 동일하게 적용됩니다.',
        tag: '[요금]'
      },
      {
        Q: '\'반나절\'과 \'하루\' 작업의 기준 시간은 각각 몇 시간인가요? 만약 기준 시간을 조금 넘기면 비용은 어떻게 계산되나요?',
        A: '네, 작업 시간 기준은 명확하게 정해져 있어요! 반나절은 4시간, 하루는 8시간을 기준으로 합니다. 기준 시간을 초과하면 장비별로 추가금이 붙습니다 — 1톤~3.5톤은 시간당 15만원, 5톤(45m)은 시간당 20만원이며, 8톤 이상은 협의로 정합니다. 추가금 기준도 전국 동일하게 적용됩니다. 작업 시작 전에 예상 시간을 충분히 고려해주세요!',
        tag: '[기준]'
      },
      {
        Q: '안내된 대여료 외에 유류비, 통행료 등 추가 비용이 발생할 수도 있나요? 부가세는 어떻게 되나요?',
        A: '사장님의 부담을 덜어드리기 위해 유류비와 통행료는 저희가 부담합니다! 별도로 청구되지 않으니 안심하세요. 다만, 안내된 모든 금액에는 부가세(VAT)가 별도로 적용되는 점 참고 부탁드립니다.',
        tag: '[비용]'
      },
      {
        Q: '스카이차 대여 예약은 앱에서 바로 가능한가요? 결제는 어떤 방식으로 진행되나요?',
        A: '스카이차 대여 예약은 앱 하단의 \'고객콜센터(직통전화)\' 버튼을 누르시면 바로 전화 연결이 됩니다! 전화로 편하게 오더를 접수해주시면 되고요, 결제는 작업이 모두 완료된 후 현장에 있는 저희 직원에게 안내받으시는 계좌로 입금해주시면 됩니다. 참 쉽죠?',
        tag: '[예약]'
      }
    ]
  },
  {
    category: '✨ 앱 주요 기능 활용법',
    questions: [
      {
        Q: '\'작업일지\' 기능은 어떤 내용을 기록하고 관리하는 건가요? 사용하면 어떤 점이 좋은가요?',
        A: '\'작업일지\'는 마치 사장님만의 똑똑한 작업 비서 같아요! 캘린더 형태로 언제, 어디서 어떤 작업을 했는지 한눈에 확인할 수 있고요, 해당 작업을 통해 포인트(페이백 또는 친구 초대 보상 등)를 얼마나 받으셨는지도 기록되어 자금 관리에도 도움이 된답니다. 이제 일일이 기억하거나 수기로 적을 필요 없이 앱 하나로 해결하세요!',
        tag: '[기능]'
      },
      {
        Q: '\'포인트 확인하기\'는 어떤 포인트인가요? 어떻게 모으고, 어디에 사용할 수 있나요?',
        A: '\'포인트 확인하기\'에서는 친구 초대 보상으로 적립된 포인트를 확인하실 수 있습니다! 친구 5명이 각각 1건씩 작업을 완료하면, 초대해주신 사장님께 포인트가 차곡차곡 쌓여 총 5만원이 되면! 앱에서 바로 \'출금 신청\'을 하실 수 있어요. 신청하시면 가입 시 등록해주신 은행 계좌로 신속하게 현금을 보내드립니다!',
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
        tag: '[문의]'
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
        tag: '[지급]'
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

export default function SupportPage() {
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
            <h1 className="text-3xl font-bold py-8 text-black">앱 고객센터 · 자주 하는 질문</h1>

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
          {faqData.map((section, i) => (
            <section key={section.category} id={`faq-${i}`} className="mb-12 scroll-mt-24">
              <h2 className="text-lg font-bold mb-4 text-black">{section.category}</h2>
              <div className="space-y-4">
                {section.questions.map((item, j) => (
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
