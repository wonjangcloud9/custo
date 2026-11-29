// Set list of the arena tour final — CUTIE STREET JAPAN ARENA TOUR 2026 -AUTUMN- 『CUTIE LAND』, 2026-11-29, IGアリーナ (Aichi).
// Source: ASOBISYSTEM's own press release, section '＜11月29日愛知公演 SET LIST＞' (27 lines; the encore heading is printed 'ENCOLE'):
// https://prtimes.jp/main/html/rd/p/000000966.000017258.html (published 2026-11-29 21:00 JST, read 2026-11-30).
// Titles and unit line-ups are as printed there. The six blocks are this site's grouping; each `note` paraphrases the report
// in the same release (table opening, umbrellas, trolleys, the park video, 'ミステリアスランド', the letters in the encore).
// This is the 11/29 show only — the release gives no set list for the other twelve shows.
export interface SetSong { n: number; title: string; unit?: string[]; again?: boolean }
export interface SetBlock { id: string; name: string; note: string; songs: SetSong[] }

const s = (n: number, title: string, extra: Partial<SetSong> = {}): SetSong => ({ n, title, ...extra })

export const FINAL_SET = {
  date: '2026-11-29',
  venue: 'IGアリーナ',
  src: 'https://prtimes.jp/main/html/rd/p/000000966.000017258.html',
  blocks: [
    {
      id: 'gate', name: '게이트 오픈',
      note: 'CUTIE LAND의 게이트가 열리고, 멤버들이 가로로 길게 놓인 테이블에 앉아 「ナイスだね」로 시작했어요. MV의 한 장면이 떠오르는 연출이었대요.',
      songs: [s(1, 'ナイスだね'), s(2, 'ゆめみるプリマドンナ'), s(3, 'かわいいさがしてくれますか？'), s(4, 'ひたむきシンデレラ！'), s(5, 'ちきゅーめいくあっぷ計画')],
    },
    {
      id: 'unit', name: '유닛 스페셜 쇼',
      note: '이번 투어에서 팬들 사이에 특히 화제였던 유닛 무대 3곡이에요.',
      songs: [
        s(6, 'どんどんどん！', { unit: ['risa', 'aika', 'miyu'] }),
        s(7, 'おやすみサイレンナイト', { unit: ['nagisa', 'haruka'] }),
        s(8, '君なんだ', { unit: ['emiru', 'kana', 'ayano'] }),
      ],
    },
    {
      id: 'ride', name: '우산과 토롯코',
      note: '「ラブトレ」는 우산을 쓴 이 투어만의 어레인지, 「モアベリサマー」「TREASURES」는 토롯코(이동 무대차)를 타고 객석 가까이로. 이어진 두 곡으로 분위기를 바꿨어요.',
      songs: [s(9, 'ラブトレ'), s(10, 'モアベリサマー'), s(11, 'TREASURES'), s(12, 'daylight'), s(13, '多元幸福論')],
    },
    {
      id: 'mystery', name: '미스테리어스 랜드',
      note: 'CUTIE LAND 원내를 소개하는 영상이 흐른 뒤, 안쪽에 있다는 조금 다크한 구역으로. 레이저와 불꽃 속에서 쿨한 곡이 이어졌어요.',
      songs: [s(14, 'チョットヒトサジ'), s(15, '解'), s(16, 'PARTY TIME'), s(17, 'ホメマクリズム'), s(18, 'キューにストップできません！')],
    },
    {
      id: 'last', name: '라스트 스퍼트',
      note: '앨범 리드곡 「ご褒美しよっ！」에 이어 「Error404♡」「ハッピー世界！」는 다시 토롯코로. 본편의 마지막은 대표곡 「かわいいだけじゃだめですか？」였어요.',
      songs: [
        s(19, 'ご褒美しよっ！'), s(20, 'Error404♡'), s(21, 'ハッピー世界！'), s(22, 'キュートなキューたい'),
        s(23, 'でぃすこみゅーたんと！'), s(24, 'Top of the top'), s(25, 'かわいいだけじゃだめですか？'),
      ],
    },
    {
      id: 'encore', name: '앙코르',
      note: '「ご褒美しよっ！」를 한 번 더 부른 뒤, 멤버들이 투어를 함께해 준 팬에게 쓴 편지를 읽었어요. 마지막 곡은 팬과의 유대를 노래하는 「Top of the top」.',
      songs: [s(26, 'ご褒美しよっ！', { again: true }), s(27, 'Top of the top', { again: true })],
    },
  ] as SetBlock[],
  // two lines quoted in the release
  letter: {
    member: 'emiru',
    ja: '『夢は一緒だね』っていつも信じてくれて応援してくれて本当にありがとう！これからも沢山のCUTIEと感謝を全力で届けます！一緒に夢を叶えていきましょう！末永くよろしくお願いします！',
    ko: '“꿈은 같네” 하고 늘 믿어 주고 응원해 줘서 정말 고마워요! 앞으로도 많은 CUTIE와 감사를 온 힘을 다해 전할게요! 함께 꿈을 이뤄 가요! 오래오래 잘 부탁해요!',
  },
  announce: {
    member: 'ayano',
    ja: '私たち、2027年4月からきゅーすと初のアジアツアーを開催します！',
    ko: '저희, 2027년 4월부터 큐스트 첫 아시아 투어를 엽니다!',
  },
}

// One verified line for the set-list songs that have no page on this site (#298), from two other ASOBISYSTEM releases:
// 000000451 (2025-02-03, the first one-man at 豊洲PIT on 2025-02-02 — its set list has 'M03 解 / M04 daylight') and
// 000000945 (2026-11-11, album details — 'アリーナツアーで初披露した新曲「PARTY TIME」'; the limited editions' video disc opens with 'daylight').
export const SONG_NOTES: Record<string, string> = {
  'daylight': '2025.2.2 첫 단독 공연 세트리스트에도 있던 곡 · 라이브 영상이 앨범 초회한정반 영상 1번에 수록',
  '解': '2025.2.2 첫 단독 공연 세트리스트에도 있던 곡',
  'PARTY TIME': '이번 아레나 투어에서 처음 선보인 신곡 · 앨범 8번 트랙',
}

export const finalSongs = FINAL_SET.blocks.flatMap((b) => b.songs)
/** Positions of a song in the final's set list (two for the songs repeated in the encore). */
export const finalSlots = (title: string) => finalSongs.filter((x) => x.title === title).map((x) => x.n)
