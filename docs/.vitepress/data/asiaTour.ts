// CUTIE STREET 1st ASIA TOUR 2027 — what the official site has published so far.
// Source: news/detail/98036 (2026-11-29) and schedule details 48079 / 48080 / 48081 (same text on all three).
// Dates, start times, venues and links are read from events.ts (matched by date); this file only adds what the
// /asia-tour/ page needs on top: Korean city names, the region chip, map position and the open questions.
// When the official site adds something (more dates, times, tickets, the Hong Kong venue, a Korea date):
// add the stop here + in events.ts + world.ts, and move the item from PENDING to KNOWN.

const O = 'https://cutiestreet.asobisystem.com'

export const ASIA_TOUR = {
  name: 'CUTIE STREET 1st ASIA TOUR 2027',
  announced: '2026-11-29',
  /** last time the official pages were re-read (shown on the page) */
  checked: '2026-11-30',
  news: `${O}/news/detail/98036`,
  schedule: `${O}/live_information/schedule/list/?viewMode=default&year=2027&month=4`,
  /** ASOBISYSTEM's press release (PR TIMES, 2026-11-29 21:00): how it was announced on stage — Ayano, after the last song of the Aichi final */
  press: 'https://prtimes.jp/main/html/rd/p/000000966.000017258.html',
}

export interface TourStop {
  date: string // YYYY-MM-DD, matches the event in events.ts
  city: string
  region: 'JP' | 'TW' | 'HK'
  regionKo: string
  ll: [number, number] // [lon, lat]
  /** Korean reading of the venue (the official spelling comes from events.ts) */
  venueKo?: string
  /** one verified line of context for fans */
  note?: string
  /** where the map label sits relative to the dot */
  label: 'below' | 'right' | 'left'
}

export const STOPS: TourStop[] = [
  // ぴあアリーナMM: the first national tour's final was here on 2025-10-13 (journey.ts)
  { date: '2027-04-24', city: '요코하마', region: 'JP', regionKo: '일본', ll: [139.63, 35.46], venueKo: '피아 아레나 MM', note: '2025.10.13 첫 전국 투어의 파이널을 했던 곳이에요', label: 'below' },
  // Taiwan: the group's first overseas stage was in Tainan on 2025-04-19 (world.ts)
  { date: '2027-05-09', city: '타이베이', region: 'TW', regionKo: '대만', ll: [121.45, 25.06], note: '대만은 2025.4.19 타이난에서 첫 해외 무대를 했던 곳이에요', label: 'right' },
  { date: '2027-05-22', city: '홍콩', region: 'HK', regionKo: '홍콩', ll: [114.17, 22.3], note: '공연장은 아직 TBA(추후 발표)예요', label: 'below' },
]

/** the Korea show that is NOT part of the tour list — drawn on the map as a separate, unconnected marker */
export const KOREA_SHOW = { date: '2027-01-23', name: 'Live in Korea 2027 WINTER', place: '고양 킨텍스', ll: [126.75, 37.67] as [number, number] }

export const KNOWN: string[] = [
  '투어 이름은 「CUTIE STREET 1st ASIA TOUR 2027」, 그룹의 첫 아시아 투어',
  '일정 3개: 4/24 (토) 요코하마 · 5/9 (일) 타이베이 · 5/22 (토) 홍콩',
  '공연장 2곳: 요코하마 피아 아레나 MM · 타이베이 Zepp New Taipei',
  '공지의 "and more…" — 추가 공연이 더 있어요',
  '11/29 아레나 투어 파이널(아이치)에서 모든 곡이 끝난 뒤, 아야노가 무대에서 직접 발표했어요',
]

export const PENDING: string[] = [
  '티켓 예매 일정 · 가격 · 예매처',
  '공연 시작 시간',
  '홍콩 공연장',
  '추가 공연의 도시와 날짜',
  '한국 공연 여부',
]

export const REGION_COLOR: Record<TourStop['region'], string> = { JP: '#FF6B9D', TW: '#3CCFA8', HK: '#FF9F43' }
