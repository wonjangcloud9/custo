// Karaoke numbers on Korea's two machines, read from the makers' own search pages on 2026-12-23 (KST):
//   TJ  https://www.tjmedia.com/song/accompaniment_search (가수 'CUTIE STREET', 'CUTIE' → 9 songs)
//   금영 https://kysing.kr/search/?category=7&keyword=CUTIE+STREET (→ 2 songs; each re-checked by number and by title)
// `python3 -I loop/karaoke.py` compares this file with both sites and prints songs that are new there.
export interface KaraokeSong {
  song: string // songs.ts id
  ko?: string // the Korean-version title as the machines list it (absent = the Japanese original)
  tj?: string
  ky?: string
}
export const KARAOKE_CHECKED = '2026-12-23'
export const TJ_SEARCH = 'https://www.tjmedia.com/song/accompaniment_search?strType=2&searchTxt=CUTIE+STREET'
export const KY_SEARCH = 'https://kysing.kr/search/?category=7&keyword=CUTIE+STREET'
export const karaoke: KaraokeSong[] = [
  { song: 'kawaii-dake', ko: '귀엽기만 하면 안 되나요?', tj: '52093', ky: '51322' },
  { song: 'kyuutai', ko: '동글동글 동글이', tj: '71369' },
  { song: 'purikyukyu', ko: '프리큐큐', tj: '70438' },
  { song: 'cutie-street-no-uta', ko: '큐스토의 노래', tj: '70681' },
  { song: 'kawaii-dake', tj: '52410', ky: '57750' },
  { song: 'kyuutai', tj: '52677' },
  { song: 'purikyukyu', tj: '52552' },
  { song: 'cutie-street-no-uta', tj: '52685' },
  { song: 'nice-dane', tj: '52500' },
]
export const karaokeFor = (id: string) => karaoke.filter((k) => k.song === id)
