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

// The first one-man, 『CUTIE STREET 1stワンマンライブ -CROSS STREET-』 Tokyo, 2025-02-02, 豊洲PIT (#299).
// Source: ASOBISYSTEM's press release 000000451.000017258 (2025-02-03 09:00), section '＜SET LIST＞' — M01–M12, read 2026-12-06.
// The release calls チョットヒトサジ, ちきゅーめいくあっぷ計画 and ハルフレーク '新曲' (premiered that day), and says the main set ended
// with かわいいだけじゃだめですか？ (M10), so M11–M12 are the encore. The surprise before M12 (1st anniversary at ぴあアリーナMM,
// 2025-10-12/13) and the other notes are paraphrased in `notes`. The official full-song live video is E_WBxfXU1BA (15:31).
export const TOYOSU_SET = {
  date: '2025-02-02',
  venue: '豊洲PIT',
  src: 'https://prtimes.jp/main/html/rd/p/000000451.000017258.html',
  video: 'E_WBxfXU1BA',
  premiere: ['チョットヒトサジ', 'ちきゅーめいくあっぷ計画', 'ハルフレーク'],
  songs: [
    s(1, 'ハロハロミライ'), s(2, 'ラブトレ'), s(3, '解'), s(4, 'daylight'), s(5, 'チョットヒトサジ'),
    s(6, 'ちきゅーめいくあっぷ計画'), s(7, 'ひたむきシンデレラ！'), s(8, 'ハルフレーク'), s(9, 'ハッピー世界！'),
    s(10, 'かわいいだけじゃだめですか？'),
  ],
  encore: [s(11, 'ちきゅーめいくあっぷ計画', { again: true }), s(12, 'かわいいだけじゃだめですか？', { again: true })],
  notes: [
    '데뷔 반년 만의 첫 단독. 티켓은 일반 판매 직후 매진됐고, 눈 예보가 나올 만큼 추운 날이었어요.',
    '새 의상으로 「ハロハロミライ」「ラブトレ」를 이어 부르며 시작했고, 이날 신곡을 세 곡이나 처음 공개했어요.',
    '앙코르 마지막 곡 직전, 화면에 영상이 흐르며 데뷔 1주년 ぴあアリーナMM 공연(2025.10.12–13)이 깜짝 발표됐어요. 여덟 명 모두 눈물을 참지 못했대요.',
  ],
}

// Seoul encore one-man, 2026-07-26 (DAY2 of 'CUTIE STREET Live in Korea 2026 SUMMER', 7/25–26, 世宗大学 大洋ホール, about 4,000 over two days).
// Source: ASOBISYSTEM's press release 000000838.000017258 (2026-07-26 21:02), section '【SET LIST】' — Overture + 19 lines, read 2026-12-02.
// Korean-version songs keep the Korean title as printed (`ko`) and point at the original song (`title`) for the song page.
// The release prints the trio's song as 'I Amai Me Mine'; the official discography (7528) and the MV say 'I Amai Me Mind'.
// The report's notes (Korean greetings in the MC, the KINTEX announcement before the encore, the walk through the seats) are paraphrased in `note`.
export interface SeoulSong extends SetSong { ko?: string }
export const SEOUL_SET = {
  date: '2026-07-26',
  venue: '세종대학교 대양홀',
  src: 'https://prtimes.jp/main/html/rd/p/000000838.000017258.html',
  songs: [
    s(1, 'ゆめみるプリマドンナ'),
    { ...s(2, 'ぷりきゅきゅ'), ko: '프리큐큐' },
    { ...s(3, 'きゅーすとのうた'), ko: '큐스토의 노래' },
    s(4, 'Error404♡'), s(5, 'ハロハロミライ'), s(6, 'ラブトレ'), s(7, 'モアベリサマー'),
    s(8, 'I Amai Me Mind', { unit: ['risa', 'emiru', 'miyu'] }),
    s(9, 'かわいいさがしてくれますか？'), s(10, 'ナイスだね'),
    s(11, 'Crush on you', { unit: ['aika', 'kana', 'ayano', 'nagisa', 'haruka'] }),
    s(12, 'チョットヒトサジ'), s(13, 'キューにストップできません！'), s(14, 'でぃすこみゅーたんと！'),
    s(15, 'ちきゅーめいくあっぷ計画'), s(16, 'ハッピー世界！'),
    { ...s(17, 'かわいいだけじゃだめですか？'), ko: '귀엽기만 하면 안 되나요?' },
  ] as SeoulSong[],
  encore: [s(18, 'キュートなキューたい'), s(19, 'かわいいだけじゃだめですか？', { again: true })] as SeoulSong[],
  notes: [
    'Overture에 맞춰 등장해 「ゆめみるプリマドンナ」로 시작했어요. 이어서 한국어 버전 「프리큐큐」, 그리고 그날 음원이 막 공개된 「큐스토의 노래」 한국어 버전을 이 무대에서 처음 불렀어요.',
    'MC에서는 멤버 한 명 한 명이 한국어로 인사했어요. 에미루는 손바닥에 적은 한국어를 보면서 감사 인사를 전했대요.',
    '본편 마지막은 「귀엽기만 하면 안 되나요?」 한국어 버전. 앙코르로 다시 나온 무대에서 1/23 킨텍스 단독 공연이 깜짝 발표됐어요.',
    '앙코르 마지막 「かわいいだけじゃだめですか？」는 멤버들이 객석을 돌며 촬영도 할 수 있는 특별 연출이었어요.',
  ],
}

// The first national tour's final, 『CUTIE STREET 1st ANNIVERSARY JAPAN TOUR 2025「CAN'T STOP CUTIE」-TOUR FINAL-』,
// 2025-10-12/13, ぴあアリーナMM (12 cities 15 shows, about 48,000 in all; about 18,000 over the two final days).
// Source: ASOBISYSTEM's press release 000000588.000017258 (2025-10-14 16:00), '【SET LIST】' 01–19 with 'ENCORE' before 17 — read 2026-12-06.
// The release prints one list for the two days and doesn't say which day. It calls 「Shooting Star」 a new song first performed
// at this show (out 10/14), 「ぷりきゅきゅ」 a first performance ('初披露') and 「多元幸福論」 the group's first ballad, unveiled on this tour.
export const PIA_SET = {
  date: '2025-10-13',
  dateLabel: '2025.10.12–13',
  venue: 'ぴあアリーナMM',
  src: 'https://prtimes.jp/main/html/rd/p/000000588.000017258.html',
  premiere: ['ぷりきゅきゅ', 'Shooting Star'],
  songs: [
    s(1, 'かわいいだけじゃだめですか？'), s(2, 'ひたむきシンデレラ！'), s(3, 'きゅーすとのうた'), s(4, 'ラブトレ'), s(5, 'チョットヒトサジ'),
    s(6, '解'), s(7, 'daylight'), s(8, 'ちきゅーめいくあっぷ計画'), s(9, 'かわいいさがしてくれますか？'), s(10, 'キューにストップできません！'),
    s(11, 'ハルフレーク'), s(12, '多元幸福論'), s(13, 'ぷりきゅきゅ'), s(14, 'モアベリサマー'), s(15, 'ハッピー世界！'), s(16, 'ハロハロミライ'),
  ],
  encore: [s(17, 'Shooting Star'), s(18, 'かわいいさがしてくれますか？', { again: true }), s(19, 'かわいいだけじゃだめですか？', { again: true })],
  notes: [
    '첫 전국 투어(12개 도시 15공연, 약 48,000명)의 파이널이에요. 이틀 동안 약 18,000명이 함께했고, 보도자료는 두 날을 합쳐 세트리스트 하나만 실었어요.',
    '이 투어에서 처음 공개된 첫 발라드 「多元幸福論」, 이날 첫 무대인 신곡 「ぷりきゅきゅ」를 불렀어요. 본편 마지막 「ハロハロミライ」에서 리사가 눈물을 보였어요.',
    '앙코르에서 멤버들이 팬에게 쓴 편지를 읽고, 1주년 기념곡 「Shooting Star」를 처음 불렀어요. 이 곡은 다음 날(10/14) 음원으로 나왔어요.',
  ],
}

// 『KAWAII LAB. 4th Anniversary Special LIVE ~CUTIE STREET~』, 2026-02-15, Kアリーナ横浜 (the last of five KAWAII LAB. 4th anniversary days).
// Source: OTOTOY live report https://ototoy.jp/news/128617 (2026-02-15 18:20), 'セットリスト' 01–11 + [ENCORE] EN1–EN3 — read 2026-12-06.
// ASOBISYSTEM's own release on the show (000000693) prints no set list. 05 「ゆめみるシンデレラ！」 is, per the report, a one-day mashup of
// 「ひたむきシンデレラ！」 and 「ゆめみるプリマドンナ」; EN1 was picked on stage with a roulette; the Budokan shows were announced after EN2.
export const KARENA_SET = {
  date: '2026-02-15',
  dateLabel: '2026.02.15',
  venue: 'Kアリーナ横浜',
  src: 'https://ototoy.jp/news/128617',
  premiere: [] as string[],
  mashup: { 'ゆめみるシンデレラ！': ['ひたむきシンデレラ！', 'ゆめみるプリマドンナ'] } as Record<string, string[]>,
  songs: [
    s(1, 'ハッピー世界！'), s(2, 'キューにストップできません！'), s(3, 'きゅーすとのうた'), s(4, 'ラブトレ'), s(5, 'ゆめみるシンデレラ！'),
    s(6, 'チョットヒトサジ'), s(7, '解'), s(8, 'ぷりきゅきゅ'), s(9, 'ひたむきシンデレラ！'), s(10, 'ちきゅーめいくあっぷ計画'), s(11, 'ハロハロミライ'),
  ],
  encore: [s(12, 'daylight'), s(13, 'ゆめみるプリマドンナ'), s(14, 'かわいいだけじゃだめですか？')],
  notes: [
    'KAWAII LAB. 4주년 기념 5일 공연의 마지막 날 단독 무대예요. 멤버 모두 각자의 생탄제 의상을 입고 나왔어요.',
    '5번째 곡은 「ひたむきシンデレラ！」와 「ゆめみるプリマドンナ」를 섞은 이날 한정 매시업 「ゆめみるシンデレラ！」였어요.',
    '앙코르 첫 곡은 무대에서 룰렛을 돌려 「daylight」로 정했어요. 「ゆめみるプリマドンナ」 MV를 다 같이 본 뒤 데뷔 2주년 日本武道館 공연이 깜짝 발표됐어요.',
  ],
}

/** Every show with a verified set list, oldest first — the archive on /cutie-land/#setlist-archive and its song × show table. */
export interface ArchiveShow {
  id: string; date: string; dateLabel: string; venue: string; name: string; short: string; src: string; srcLabel: string
  main: SetSong[]; encore: SetSong[]; premiere: string[]; notes: string[]; video?: string; videoTitle?: string; mashup?: Record<string, string[]>
  more?: { href: string; label: string }
}
const finalEncore = FINAL_SET.blocks.find((b) => b.id === 'encore')!.songs
export const SET_ARCHIVE: ArchiveShow[] = [
  { id: 'toyosu', date: TOYOSU_SET.date, dateLabel: '2025.02.02', venue: TOYOSU_SET.venue, name: '첫 단독 라이브 「CROSS STREET」', short: '25.02 첫 단독',
    src: TOYOSU_SET.src, srcLabel: '소속사 ASOBISYSTEM 보도자료 (2025.02.03)', main: TOYOSU_SET.songs, encore: TOYOSU_SET.encore, premiere: TOYOSU_SET.premiere,
    notes: TOYOSU_SET.notes, video: TOYOSU_SET.video, videoTitle: '【全曲LIVE映像】CUTIE STREET 1stワンマンライブ -CROSS STREET- Live at 豊洲PIT(2025/2/2)' },
  { id: 'pia', date: PIA_SET.date, dateLabel: PIA_SET.dateLabel, venue: PIA_SET.venue, name: '첫 전국 투어 FINAL · 데뷔 1주년', short: '25.10 1주년',
    src: PIA_SET.src, srcLabel: '소속사 ASOBISYSTEM 보도자료 (2025.10.14)', main: PIA_SET.songs, encore: PIA_SET.encore, premiere: PIA_SET.premiere, notes: PIA_SET.notes },
  { id: 'karena', date: KARENA_SET.date, dateLabel: KARENA_SET.dateLabel, venue: KARENA_SET.venue, name: 'KAWAII LAB. 4주년 단독 공연', short: '26.02 K아레나',
    src: KARENA_SET.src, srcLabel: 'OTOTOY 라이브 리포트 (2026.02.15)', main: KARENA_SET.songs, encore: KARENA_SET.encore, premiere: KARENA_SET.premiere,
    notes: KARENA_SET.notes, mashup: KARENA_SET.mashup },
  { id: 'seoul', date: SEOUL_SET.date, dateLabel: '2026.07.26', venue: '세종대 대양홀 (서울)', name: '서울 단독 공연 둘째 날', short: '26.07 서울',
    src: SEOUL_SET.src, srcLabel: '소속사 ASOBISYSTEM 보도자료 (2026.07.26)', main: SEOUL_SET.songs, encore: SEOUL_SET.encore, premiere: [],
    notes: SEOUL_SET.notes.slice(0, 1), more: { href: '/korea/#seoul-setlist', label: '한국 페이지에서 자세히' } },
  { id: 'final', date: FINAL_SET.date, dateLabel: '2026.11.29', venue: FINAL_SET.venue, name: '첫 아레나 투어 FINAL 「CUTIE LAND」', short: '26.11 파이널',
    src: FINAL_SET.src, srcLabel: '소속사 ASOBISYSTEM 보도자료 (2026.11.29)', main: finalSongs.filter((x) => !finalEncore.includes(x)), encore: finalEncore,
    premiere: [], notes: [], more: { href: '#setlist', label: '파이널 무대 구성 자세히' } },
]

/** Where a song came in each archived show (empty = not sung there) — the 'set-list attendance' strip on song pages. */
export const archiveSlots = (title: string) =>
  SET_ARCHIVE.map((s) => ({ id: s.id, short: s.short, label: `${s.dateLabel} ${s.venue}`, at: [...s.main, ...s.encore].filter((x) => x.title === title).map((x) => x.n) }))
