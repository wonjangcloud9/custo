// CUTIE STREET on 第77回 NHK紅白歌合戦 (2026-12-31): NHK MUSIC's own clips and the matching NHK ONE positions.
// Checked 2027-01-01 03:30: all three play in Korea (KR in the watch page's country list) but cannot be embedded (oEmbed 401) → link out.
// `at` = startOffset (seconds) in the NHK ONE link of each clip's description; catch-up ends 1/7 (same description).
const EP = 'https://www.web.nhk/tv/pl/series-tep-PYMK55V1PN/ep/P24MWMWQJC'
export interface KohakuClip { id: string; when: string; name: string; song: string; ko: string; len: string; at: number }
export const kohakuClips: KohakuClip[] = [
  { id: 'J0wZl2K9-AU', when: '오프닝', name: '오프닝 메들리', song: 'アイドル', ko: 'ILLIT · &TEAM · BE:FIRST, 사회자 사카이 마사토와 함께', len: '0:54', at: 199 },
  { id: '-1BHHeGxY-A', when: '홍조 첫 순서', name: '첫 홍백 무대', song: 'かわいいだけじゃだめですか？', ko: '등에 커다란 리본을 단 의상으로 데뷔곡', len: '1:08', at: 702 },
  { id: 'oibYWIwQB2w', when: '후반 특별기획', name: 'ILLIT와 한 번 더', song: 'キュートなキューたい', ko: '한국어 버전도 섞어 부르고 피카츄도 등장', len: '0:30', at: 8477 },
]
export const clipUrl = (c: KohakuClip) => `https://www.youtube.com/watch?v=${c.id}`
export const nhkOneUrl = (c: KohakuClip) => `${EP}?startOffset=${c.at}`
export const atLabel = (s: number) => {
  const p = (n: number) => String(n).padStart(2, '0'), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60)
  return h ? `${h}:${p(m)}:${p(s % 60)}` : `${m}:${p(s % 60)}`
}
/** NHK ONE catch-up is over from here on */
export const CATCHUP_END = Date.parse('2027-01-08T00:00:00+09:00')
