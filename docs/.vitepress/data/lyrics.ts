import { songs, songById } from './songs'
// Where to read a song's lyrics legally: its Melon page. Links only — lyrics are copyrighted, never copy a line into this site.
// Checked 2026-12-23: each page has a lyrics section and its release date matches songs.ts (first release; `ja` rows use the album version).
//   ko   = the Korean version's lyrics        pron = the Japanese song written out in Hangul
//   all  = Japanese, Hangul and a Korean translation together        ja = Japanese only
// No lyrics on Melon yet: おやすみサイレンナイト, 君なんだ, TREASURES, daylight/解 have no song page here.
export type LyricKind = 'ko' | 'pron' | 'all' | 'ja'
export interface Lyric { song: string; melon: number; kind: LyricKind; ko?: string }
export const LYRICS_CHECKED = '2026-12-23'
export const KIND: Record<LyricKind, string> = { ko: '한국어 가사', pron: '한글 발음', all: '일본어 · 발음 · 번역', ja: '일본어 가사' }
export const melonSong = (id: number) => `https://www.melon.com/song/detail.htm?songId=${id}`
export const lyrics: Lyric[] = [
  { song: 'kawaii-dake', melon: 601740234, kind: 'ko', ko: '귀엽기만 하면 안 되나요?' },
  { song: 'kyuutai', melon: 603539454, kind: 'ko', ko: '동글동글 동글이' },
  { song: 'purikyukyu', melon: 602125345, kind: 'ko', ko: '프리큐큐' },
  { song: 'cutie-street-no-uta', melon: 602606109, kind: 'ko', ko: '큐스토의 노래' },
  { song: 'kawaii-dake', melon: 38909774, kind: 'all' },
  { song: 'kyuutai', melon: 601949945, kind: 'pron' },
  { song: 'purikyukyu', melon: 600701663, kind: 'pron' },
  { song: 'cutie-street-no-uta', melon: 603725239, kind: 'ja' },
  { song: 'gohoubi', melon: 603131042, kind: 'pron' },
  { song: 'nice-dane', melon: 601516758, kind: 'pron' },
  { song: 'kawaii-sagashite', melon: 600308171, kind: 'pron' },
  { song: 'error404', melon: 602449712, kind: 'pron' },
  { song: 'prima-donna', melon: 601159972, kind: 'pron' },
  { song: 'discommutant', melon: 601281186, kind: 'pron' },
  { song: 'top-of-the-top', melon: 602872335, kind: 'pron' },
  { song: 'homemakurhythm', melon: 602236981, kind: 'pron' },
  { song: 'crush-on-you', melon: 601816872, kind: 'pron' },
  { song: 'i-amai-me-mind', melon: 601816869, kind: 'pron' },
  { song: 'shooting-star', melon: 600278378, kind: 'pron' },
  { song: 'tagen-koufukuron', melon: 600168639, kind: 'pron' },
  { song: 'more-berry-summer', melon: 39572869, kind: 'pron' },
  { song: 'kyu-ni-stop', melon: 39143100, kind: 'pron' },
  { song: 'chikyu-makeup', melon: 39070071, kind: 'pron' },
  { song: 'chotto-hitosaji', melon: 39143065, kind: 'pron' },
  { song: 'haru-flake', melon: 38978976, kind: 'pron' },
  { song: 'lovetore', melon: 38909784, kind: 'pron' },
  { song: 'happy-sekai', melon: 38909782, kind: 'pron' },
  { song: 'hello-hello-mirai', melon: 38909776, kind: 'pron' },
  { song: 'hitamuki-cinderella', melon: 38909779, kind: 'pron' },
  { song: 'don-don-don', melon: 603725249, kind: 'ja' },
  { song: 'party-time', melon: 603725245, kind: 'ja' },
]
export const lyricsFor = (id: string) => lyrics.filter((l) => l.song === id)
export const noLyrics = songs.filter((s) => !lyrics.some((l) => l.song === s.id))
export const lyricName = (l: Lyric) => l.ko ?? songById[l.song].title
