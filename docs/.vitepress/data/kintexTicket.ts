// 1/23 KINTEX ticket dates — Melon Ticket product page 213705 (read again 2026-12-23): delivery cut-off and pickup from its notice
// images, cancellation fees from its table ('취소일에 따른 취소수수료'), 135,000 won a seat. Shown in the /korea/ guide; the ones with
// `deadline` also enter the home '마감 임박' strip (#356). They pass on their own.
// 'free within 7 days of booking' stops applying once the show is 10 days away or less, so its last safe day is 1/12.
export const KINTEX_DATES: { until: string; when: string; what: string; deadline?: string; dl?: string; sub?: string }[] = [
  { until: '2027-01-04', when: '1/4 (월) 23:59', what: '배송 수령 예매 마감 · 이후 예매는 현장 수령', deadline: '2027-01-04T23:59', dl: '킨텍스 공연 티켓 배송 수령 예매', sub: '이후에 예매하면 현장에서 받아요' },
  { until: '2027-01-07', when: '1/7 (목)~', what: '실물 티켓 일괄 배송 시작' },
  { until: '2027-01-13', when: '1/13 (수)', what: '취소 수수료가 장당 4,000원인 마지막 날', deadline: '2027-01-13T23:59', dl: '킨텍스 공연 취소 수수료 4,000원', sub: '1/14부터는 티켓값의 10%(13,500원)' },
  { until: '2027-01-16', when: '공연 1주 전', what: '배송 티켓이 안 왔다면 멜론티켓(1899-0042)에 미리 문의 · 당일엔 처리 불가' },
  { until: '2027-01-22', when: '1/22 (금) 11:00', what: '예매·취소 마감 · 이후 변경·환불 불가', deadline: '2027-01-22T11:00', dl: '킨텍스 공연 예매·취소', sub: '이후에는 취소와 환불이 안 돼요' },
]
export const KINTEX_FEES: [string, string][] = [
  ['예매 후 7일 이내', '없음 (1/12까지)'],
  ['예매 후 8일~1/13', '장당 4,000원'],
  ['1/14~1/16', '10% · 13,500원'],
  ['1/17~1/20', '20% · 27,000원'],
  ['1/21~1/22 11:00', '30% · 40,500원'],
]
