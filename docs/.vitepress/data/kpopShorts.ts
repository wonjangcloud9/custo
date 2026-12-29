// K-pop challenge Shorts on the official CUTIE STREET channel (@CUTIE_STREET/shorts).
// Two kinds: `cover` = the members dance a K-pop artist's challenge; `collab` = a K-pop artist dances
// a CUTIE STREET song with a member (the channel writes those captions in Korean — that is the rule
// used to pick them; Japanese acts such as aoen / ME:I / INI are left out).
// Dates = YouTube upload date (yt-dlp `upload_date`), members = names or member-colour hearts in the
// official title. Read 2026-12-10 (+12-11) from the channel's Shorts tab (newest ~1,200). Add new ones on top.
export interface KpopShort {
  id: string // YouTube Shorts id
  date: string // YYYY-MM-DD upload date
  kind: 'cover' | 'collab'
  artist: string // K-pop act as fans write it in Korean
  who?: string // the idol(s) in the clip, Korean
  song: string // cover: their song · collab: the CUTIE STREET song (songs.ts id) or a label
  members: string[] // member ids from members.ts
  note?: string
}

export const kpopShorts: KpopShort[] = [
  { id: 'd0Xkv3ynq60', date: '2026-12-28', kind: 'cover', artist: 'BIGBANG', song: '하루하루', members: ['kana'], note: '「카나는 달린다」 — 제목도 자막도 한국어' },
  { id: 'bVEUZTGiT5o', date: '2026-12-26', kind: 'cover', artist: 'ILLIT', song: "It's Me", members: ['kana', 'aika'], note: '12/30 레코드대상 생방송을 앞두고' },
  { id: 'Wacj19tFLW0', date: '2026-12-20', kind: 'cover', artist: 'BOYNEXTDOOR', song: '#12378', members: ['haruka', 'emiru', 'risa'], note: '촬영 중간에 — 두 번째 #12378' },
  { id: 'V5xi2E5DWX8', date: '2026-12-14', kind: 'cover', artist: 'ILLIT', song: "You're Under Arrest", members: ['emiru', 'haruka'], note: '"사악한 미칸이 체포되었습니다" — 제목은 일본어·한국어 둘 다' },
  { id: 'jsD58RVeGsk', date: '2026-12-11', kind: 'cover', artist: 'A2O LITE', song: 'NEON', members: ['nagisa', 'kana'], note: '"Bright Room" 버전 — 나기사·카나 두 번째 NEON' },
  { id: 'h75KEuXe9iY', date: '2026-12-10', kind: 'cover', artist: 'A2O LITE', song: 'NEON', members: ['ayano', 'haruka'], note: '"Hard Work" — 둘째 NEON 챌린지' },
  { id: '1sm6LGAAciU', date: '2026-12-09', kind: 'cover', artist: 'A2O LITE', song: 'NEON', members: ['nagisa', 'kana'], note: '이틀 만에 56만 회 (12/10 기준)' },
  { id: 'OwshuQ0lyUY', date: '2026-12-09', kind: 'cover', artist: 'CORTIS', song: 'REDRED', members: ['risa', 'aika', 'kana', 'ayano', 'emiru', 'miyu', 'nagisa', 'haruka'] },
  { id: 'N3FuMJmgL_o', date: '2026-11-27', kind: 'collab', artist: 'SUPER JUNIOR', who: '신동', song: 'kyuutai', members: [], note: '한국 예능 녹화 날' },
  { id: 'LO8By8YEmH8', date: '2026-11-23', kind: 'cover', artist: 'BOYNEXTDOOR', song: '#12378', members: ['risa', 'aika', 'haruka'] },
  { id: 'q3im5Zf8WbA', date: '2026-11-22', kind: 'collab', artist: '최예나', who: '예나', song: 'kyuutai', members: [], note: '예나 MV에 큐스트 출연 소식과 함께' },
  { id: 'qAoMtuTvqog', date: '2026-11-15', kind: 'cover', artist: 'i-dle', who: '소연', song: 'TOESA', members: ['haruka', 'nagisa'], note: '"私、会社を辞めます。"' },
  { id: 'iF5bb4yO6gY', date: '2026-11-14', kind: 'collab', artist: 'V01D', who: 'SHINNOSUKE', song: 'kyuutai', members: ['risa'] },
  { id: 'VxoT98x6j80', date: '2026-11-12', kind: 'collab', artist: 'EVNNE', who: '박한빈 · 박지후', song: 'kyuutai', members: ['aika'] },
  { id: '05yLsQqJLvk', date: '2026-11-10', kind: 'collab', artist: 'FLARE U', who: 'CHUEI LI YU · 강우진', song: 'kyuutai', members: ['kana'] },
  { id: 'ULRqLbTKNjk', date: '2026-11-09', kind: 'collab', artist: 'YUHZ', who: 'KAI', song: 'kyuutai', members: ['emiru'] },
  { id: 'F-S7jRLTVJo', date: '2026-11-07', kind: 'collab', artist: 'DAILY:DIRECTION', who: '이원우', song: 'kyuutai', members: ['nagisa'] },
  { id: 'qJfFfP1p9EM', date: '2026-11-06', kind: 'collab', artist: 'MEOVV', who: '수인 · 안나', song: 'kyuutai', members: ['haruka'], note: '199만 회 (12/10 기준)' },
  { id: 'AYQTh77ZIJQ', date: '2026-11-05', kind: 'collab', artist: 'IVE', who: '레이', song: 'kyuutai', members: ['kana'] },
  { id: 'ompn5uXu90s', date: '2026-11-04', kind: 'collab', artist: 'NMIXX', who: '배이', song: 'kyuutai', members: ['aika'] },
  { id: 'sWauX6R-HWM', date: '2026-11-03', kind: 'collab', artist: '이한결', who: '이한결', song: 'kyuutai', members: ['ayano'] },
  { id: 'UoDTCghTtgg', date: '2026-11-02', kind: 'collab', artist: 'LIGHTSUM', song: 'kyuutai', members: [] },
  { id: '0ELkbDrLHfw', date: '2026-11-01', kind: 'collab', artist: 'AND2BLE', who: '한유진', song: 'kyuutai', members: ['kana'] },
  { id: 'NEotTl-yasc', date: '2026-10-18', kind: 'collab', artist: 'KiiiKiii', song: 'kyuutai', members: [] },
  { id: 'hapz_fWtkDQ', date: '2026-08-19', kind: 'collab', artist: 'Hearts2Hearts', who: '예온', song: '게임', members: ['haruka'], note: '하츠투하츠 콜라보 ③' },
  { id: '0kwpMIvF-is', date: '2026-08-18', kind: 'collab', artist: 'Hearts2Hearts', song: 'kawaii-dake', members: [], note: '하츠투하츠 콜라보 ②' },
  { id: 'iHTiijoCKfU', date: '2026-08-16', kind: 'collab', artist: 'Hearts2Hearts', song: 'purikyukyu', members: [], note: '하츠투하츠 콜라보 ①' },
  { id: 'mAaCuVMfEhs', date: '2026-08-05', kind: 'collab', artist: 'ILLIT', who: '민주', song: 'kyuutai', members: ['kana'] },
  { id: 'ffd1Wie1ztE', date: '2026-08-05', kind: 'cover', artist: 'ILLIT', song: 'Almond Chocolate', members: [], note: '"ILLIT 여러분, 정말 좋아해요"' },
  { id: 'c234yo8q8d0', date: '2026-08-02', kind: 'collab', artist: 'i-dle', who: '미연', song: 'kawaii-dake', members: ['haruka'] },
  { id: 'Wl5uZ5eg-b4', date: '2026-08-01', kind: 'collab', artist: '규빈', who: '규빈', song: 'purikyukyu', members: ['ayano'] },
  { id: 'cajd3SDtepc', date: '2026-07-17', kind: 'collab', artist: 'TOMORROW X TOGETHER', song: 'kawaii-dake', members: [], note: '곡을 커버해 준 날부터 이어진 만남' },
  { id: 'F9184LpgtuY', date: '2026-07-16', kind: 'collab', artist: 'NCT WISH', who: '료 · 사쿠야', song: 'kawaii-dake', members: ['risa', 'haruka'] },
  { id: 'KBguZP-hBFQ', date: '2026-07-13', kind: 'collab', artist: 'TWS', who: '경민 · 신유', song: 'kawaii-dake', members: ['ayano', 'nagisa'] },
  { id: 'W2mnKzwDJm8', date: '2026-07-12', kind: 'collab', artist: 'AND2BLE', song: 'kawaii-dake', members: [] },
  { id: 'QA0L-4_4tZA', date: '2026-07-02', kind: 'collab', artist: 'IVE', who: '레이', song: 'purikyukyu', members: ['miyu', 'haruka'] },
  { id: 'cDlZpZafqG8', date: '2026-07-01', kind: 'cover', artist: 'ILLIT', song: 'Almond Chocolate', members: [], note: 'FNS 가요제에서 ILLIT과 함께 무대' },
  { id: 'v7PjMLI5AyM', date: '2026-06-22', kind: 'collab', artist: 'PLAVE', who: '예준', song: 'purikyukyu', members: ['risa'] },
  { id: 'GByZQdh1WXk', date: '2026-06-19', kind: 'collab', artist: 'NCT', who: '재민', song: 'purikyukyu', members: ['ayano', 'haruka'] },
  { id: 'gAZIqiht5sQ', date: '2026-06-18', kind: 'collab', artist: 'MMTG', who: '재재', song: 'purikyukyu', members: ['ayano', 'haruka'] },
  { id: 'I6CIjuII43M', date: '2026-06-17', kind: 'collab', artist: 'MEOVV', who: '안나', song: 'purikyukyu', members: ['ayano'] },
  { id: 'qh4BJ8iKcA8', date: '2026-06-16', kind: 'collab', artist: 'izna', who: '방지민', song: 'purikyukyu', members: ['kana'] },
  { id: 'vNcMogQYEgc', date: '2026-06-14', kind: 'collab', artist: 'FIFTY FIFTY', who: '키나 · 아테나', song: 'purikyukyu', members: ['nagisa'] },
  { id: 'IynCvJ1JR4A', date: '2026-06-13', kind: 'collab', artist: '82MAJOR', who: '조성일 · 박석준', song: 'kawaii-dake', members: ['nagisa'] },
  { id: 'DY8Kj3WeFZA', date: '2026-06-12', kind: 'collab', artist: 'tripleS', who: '마유 · 채원', song: 'purikyukyu', members: ['ayano'] },
  { id: 'BHg1uUjsoNw', date: '2026-06-11', kind: 'collab', artist: 'ALPHA DRIVE ONE', who: '상현', song: 'purikyukyu', members: ['aika'] },
  { id: 'Tg-bxOtsLgI', date: '2026-06-10', kind: 'collab', artist: 'IDID', who: '장용훈 · 박원빈', song: 'purikyukyu', members: ['miyu'] },
  { id: '_U8J2Cb4hfc', date: '2026-03-27', kind: 'collab', artist: '최예나', who: '예나', song: 'kawaii-dake', members: ['haruka'] },
  { id: 'djPaNtCvgHA', date: '2026-03-27', kind: 'collab', artist: 'cosmosy', who: '아메이', song: 'cutie-street-no-uta', members: ['kana'], note: '로봇 댄스 버전' },
  { id: 'YJFae_qq8pA', date: '2026-03-27', kind: 'collab', artist: 'CSR (첫사랑)', who: '유나', song: 'kawaii-dake', members: ['risa', 'aika'] },
]
