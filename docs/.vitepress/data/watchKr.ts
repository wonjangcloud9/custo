// Watching the NHK shows from Korea (#316). Source: NHK WORLD PREMIUM's own site (Japan International Broadcasting),
// checked 2026-12-07 — its operator finder lists 93 entries for South Korea: the agent SUBARU KOREA, three IPTV services,
// one satellite service and regional cable companies. Channel numbers are left out on purpose: public lists disagree.
// Which shows are on that channel comes from its programme schedule (about a week ahead): `nhkwp` on the event (events.ts).
export const NHKWP = {
  finder: 'https://nhkworldpremium.com/ja/apply',
  schedule: 'https://nhkworldpremium.com/ja/schedules/',
  checked: '2026-12-07',
}
export const operators = [
  { name: 'KT (지니 TV)', kind: 'IPTV', tel: '100' },
  { name: 'SK브로드밴드 (B tv)', kind: 'IPTV', tel: '106' },
  { name: 'LG유플러스 (U+tv)', kind: 'IPTV', tel: '101' },
  { name: 'KT스카이라이프', kind: '위성', tel: '1588-3002' },
]
/** Cable companies in the same list (they serve by district). */
export const cable = ['LG헬로비전', '딜라이브', 'HCN', 'CMB', 'SK브로드밴드 케이블', '지역 케이블']
