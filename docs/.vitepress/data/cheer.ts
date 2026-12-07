import { archiveSlots, SET_ARCHIVE } from './setlist'

// Official 'how to enjoy the live' videos (#317): six demonstration videos for one song each and two where the members
// introduce the songs. All on the CUTIE STREET channel, checked 2026-12-07 (title, channel, date, length, description).
// The start times in `chapters` are the channel's own pinned comment on each video. No call texts are copied here:
// the members show them in the video.
export interface CheerChapter { title: string; at: number }
export interface CheerVideo {
  id: string
  kind: 'guide' | 'demo'
  ja: string // original title (shortened)
  ko: string
  date: string // YYYY.MM.DD (JST)
  len: string
  song?: string // demo: the song's title as in setlist.ts / songs.ts
  chapters?: CheerChapter[]
  note?: string // only what the official description says
}

export const cheerVideos: CheerVideo[] = [
  { id: 'G2q-KmnjsPM', kind: 'guide', ja: 'メンバーが今ある全7曲紹介してみた', ko: '멤버가 소개하는 첫 7곡', date: '2025.01.28', len: '8:46', note: '어떤 곡인지, 라이브를 어떻게 볼지, 펜라이트를 어디서 흔들지 알려주는 영상',
    chapters: [{ title: 'ハロハロミライ', at: 12 }, { title: 'daylight', at: 83 }, { title: 'かわいいだけじゃだめですか？', at: 122 }, { title: 'ハッピー世界！', at: 162 }, { title: 'ラブトレ', at: 340 }, { title: '解', at: 408 }, { title: 'ひたむきシンデレラ！', at: 428 }] },
  { id: 'nxKRCGFbQPQ', kind: 'guide', ja: 'メンバーが新しい4曲紹介してみた', ko: '멤버가 소개하는 다음 4곡', date: '2025.05.29', len: '5:24', note: '라이브를 어떻게 볼지, 어디서 소리를 낼지 알려주는 두 번째 영상',
    chapters: [{ title: 'ハルフレーク', at: 9 }, { title: 'ちきゅーめいくあっぷ計画', at: 41 }, { title: 'チョットヒトサジ', at: 196 }, { title: 'キューにストップできません！', at: 233 }] },
  { id: 'WOibvrrGIg8', kind: 'demo', ja: '「ぷりきゅきゅ」エール紹介動画', ko: '「프리큐큐」 응원 시범', date: '2026.02.02', len: '4:50', song: 'ぷりきゅきゅ' },
  { id: '8ibUR2QSrQ8', kind: 'demo', ja: '「ゆめみるプリマドンナ」楽しみ方講座', ko: '라이브에서 즐기는 법 강좌', date: '2026.02.08', len: '5:02', song: 'ゆめみるプリマドンナ' },
  { id: 'ftpGQMtqZLM', kind: 'demo', ja: '「でぃすこみゅーたんと！」エール紹介動画', ko: '응원 시범', date: '2026.02.26', len: '4:57', song: 'でぃすこみゅーたんと！' },
  { id: '5ESPhbCdSTg', kind: 'demo', ja: '「ホメマクリズム」エール紹介動画', ko: '응원 시범 풀버전', date: '2026.06.17', len: '3:39', song: 'ホメマクリズム' },
  { id: 'l66YG2t447o', kind: 'demo', ja: '「Top of the top」エール紹介動画', ko: '응원 시범', date: '2026.08.25', len: '4:34', song: 'Top of the top' },
  { id: 'h_oBFLYz5PQ', kind: 'demo', ja: '「モアベリサマー」エール紹介動画', ko: '응원 시범 완전판', date: '2025.08.14', len: '4:46', song: 'モアベリサマー', note: '공식 설명: 타월과 목을 준비해 주세요' },
]

const secs = (len: string) => len.split(':').reduce((a, x) => a * 60 + +x, 0)
/** Whole minutes for a set of videos, rounded up. */
export const minutes = (list: CheerVideo[]) => Math.ceil(list.reduce((a, v) => a + secs(v.len), 0) / 60)
export const clockOf = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** How many of the archived shows had the song, and whether the last Seoul show did. */
export function sungAt(title: string) {
  const slots = archiveSlots(title)
  return { n: slots.filter((x) => x.at.length).length, of: slots.length, seoul: !!slots.find((x) => x.id === 'seoul')?.at.length }
}
/** Songs sung at all but one of the archived shows, or at every one (the /korea/ 'homework' list). */
export const isStaple = (title: string) => sungAt(title).n >= SET_ARCHIVE.length - 1

/** The official cheer videos that cover a song, as extra tabs on its page. */
export const cheerFor = (title: string) =>
  cheerVideos.flatMap((v): { id: string; label: string; start?: number }[] => {
    if (v.song === title) return [{ id: v.id, label: '공식 응원 영상' }]
    const c = v.chapters?.find((x) => x.title === title)
    return c ? [{ id: v.id, label: '멤버의 곡 소개', start: c.at }] : []
  })
