// CUTIE STREET schedule (verified 2026-11-17)
// Sources: https://cutiestreet.asobisystem.com/live_information/schedule/list (Nov 2026)
//          https://cutiestreet.asobisystem.com/feature/autumntour (tour dates + OPEN/START)
//          album https://cutiestreet.asobisystem.com/discography/detail/8458/ · Kohaku news 2026-11-13
//          Dec: news/detail/96353 (Osaka 12/6), 96002 (Christmas SESSION 12/12-13), 96078 (KAWAII CLOSET)
//          Times verified 2026-11-17 from each official detail page (TV: news/detail/96460, 96005, 95695, 95696; stream 96086; online sign 47537). GIFT (43800) & Sapporo (47104) list no start time — GIFT's slot comes from the festival's own timetable (below).
//          Kohaku broadcast 19:20–23:45 JST: https://natalie.mu/music/news/697917
// time: JST start time when officially published (HH:MM), else omitted (all-day).

export type EventCat = 'live' | 'tv' | 'event' | 'release' | 'other'
export interface CsEvent {
  date: string // YYYY-MM-DD (JST)
  time?: string // HH:MM JST start
  end?: string // HH:MM JST end when officially published (calendar export)
  pin?: boolean // featured and always on the home countdown (the headline event), the rest fill by date
  icon?: string // Ico glyph name on the home countdown card (defaults to catMeta[cat].ico)
  through?: string // YYYY-MM-DD: a featured multi-day run (e.g. a two-day final) keeps its home card until the end of this date
  cat: EventCat
  ja: string
  ko: string
  venue?: string
  url: string
  member?: string // member id for birthday shows
  with?: string[] // member ids when only some members appear (e.g. runway)
  featured?: boolean // shown in the home countdown
  short?: string // compact label for the home countdown
  vtr?: boolean // TV: the group appears in a recorded segment, no stage (/year-end/ says so instead of '가창곡 미발표')
  nhkwp?: string // the show's page on NHK WORLD PREMIUM's schedule, once listed → 'same time in Korea' (data/watchKr.ts)
  nhkwpOff?: boolean // listed there as 休止 (suspendFlg): not shown on that channel
  nhkwpRe?: string // its reruns there, e.g. '12/9 04:15 · 10:05'
  song?: string // announced song(s) for a TV special (/year-end/ shows '가창곡 미발표' until set)
}

const O = 'https://cutiestreet.asobisystem.com'
const TOUR = 'CUTIE STREET JAPAN ARENA TOUR 2026 -AUTUMN- CUTIE LAND'
const tour = (date: string, time: string, venue: string, ko: string, id?: number): CsEvent => ({
  date, time, cat: 'live', ja: TOUR, ko, venue, url: id ? `${O}/live_information/detail/${id}` : `${O}/feature/autumntour`,
})

export const events: CsEvent[] = [
  tour('2026-09-23', '17:00', '横浜アリーナ', '첫 아레나 투어 개막 · 요코하마'),
  tour('2026-09-29', '18:00', '有明アリーナ', '아레나 투어 · 도쿄 DAY1'),
  tour('2026-09-30', '17:30', '有明アリーナ', '아레나 투어 · 도쿄 DAY2'),
  tour('2026-10-03', '18:00', 'セキスイハイムスーパーアリーナ', '아레나 투어 · 미야기 DAY1'),
  tour('2026-10-04', '17:00', 'セキスイハイムスーパーアリーナ', '아레나 투어 · 미야기 DAY2'),
  tour('2026-10-28', '18:00', 'マリンメッセ福岡A館', '아레나 투어 · 후쿠오카 DAY1'),
  tour('2026-10-29', '17:00', 'マリンメッセ福岡A館', '아레나 투어 · 후쿠오카 DAY2'),
  tour('2026-10-31', '18:00', '神戸ワールド記念ホール', '아레나 투어 · 고베 DAY1'),
  tour('2026-11-01', '16:30', '神戸ワールド記念ホール', '아레나 투어 · 고베 DAY2', 40365),
  { date: '2026-11-03', cat: 'event', ja: '大特典会 in 神奈川', ko: '대특전회 · 가나가와', venue: 'パシフィコ横浜 展示ホールD', url: `${O}/live_information/detail/45469` },
  { date: '2026-11-03', cat: 'tv', ja: 'テレビ朝日『musicるTV』', ko: 'TV 출연', url: `${O}/news/detail/94818` },
  { date: '2026-11-03', cat: 'tv', ja: '中京テレビ『オモウマい店』', ko: 'TV 출연', url: `${O}/news/detail/95014` },
  { date: '2026-11-05', cat: 'other', ja: 'Amazon Music presents『オトバズ』', ko: '음악 프로그램', url: `${O}/news/detail/94554` },
  { date: '2026-11-05', cat: 'tv', ja: 'TBS『ニンゲン観察バラエティ モニタリング』', ko: 'TV 출연', url: `${O}/news/detail/94640` },
  { date: '2026-11-06', cat: 'live', ja: 'KAWAII LAB. ファンクラブ限定フリーライブ', ko: 'FC 한정 프리 라이브', url: `${O}/live_information/detail/46742` },
  { date: '2026-11-07', cat: 'event', ja: "LARME FES'26", ko: '라르메 페스', venue: '東京ガーデンシアター', url: `${O}/live_information/detail/46327` },
  { date: '2026-11-08', cat: 'event', ja: 'ミニライブ＆お渡し会', ko: '미니 라이브 & 전달회', venue: 'イオンモール白山', url: `${O}/live_information/detail/45466` },
  { date: '2026-11-09', cat: 'live', ja: '古澤里紗 生誕祭 2026', ko: '후루사와 리사 생탄제', venue: 'SGCホール有明', url: `${O}/live_information/detail/46336`, member: 'risa' },
  { date: '2026-11-10', cat: 'tv', ja: 'テレビ朝日『musicるTV』', ko: 'TV 출연', url: `${O}/news/detail/95048` },
  { date: '2026-11-11', cat: 'live', ja: '板倉可奈 生誕祭 2026', ko: '이타쿠라 카나 생탄제', venue: 'SGCホール有明', url: `${O}/live_information/detail/46338`, member: 'kana' },
  { date: '2026-11-11', cat: 'other', ja: '小学館『週刊少年サンデー』', ko: '잡지 게재', url: `${O}/news/detail/95939` },
  tour('2026-11-14', '18:00', '広島グリーンアリーナ', '아레나 투어 · 히로시마 DAY1', 40366),
  tour('2026-11-15', '16:30', '広島グリーンアリーナ', '아레나 투어 · 히로시마 DAY2', 40367),
  { date: '2026-11-19', time: '19:00', cat: 'tv', ja: 'TBS『ニンゲン観察バラエティ モニタリング』', ko: 'TV 출연 · 미유·리사 코너 (미유가 변장한 미즈타니 준을 알아챌까? 탁구 실력도) + 스튜디오 출연', url: `${O}/news/detail/96460` },
  { date: '2026-11-20', time: '12:00', cat: 'event', ja: '1st アルバム オンラインサイン会', ko: '1st 앨범 온라인 사인회 · 공식 유튜브 생방송 (빙고 추첨 포함 · 사인 상품 신청은 11/15 마감·유료 FC 한정)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/47537` },
  { date: '2026-11-20', time: '21:00', end: '22:52', cat: 'tv', ja: '関西テレビ『さんまのまんま』', ko: 'TV 출연 · 8명 전원 · 「秋のさんまはしゃべりごろSP」 · 산마와 첫 공동 출연', url: `${O}/news/detail/96005` },
  { date: '2026-11-21', time: '11:00', end: '11:55', cat: 'tv', ja: 'テレビQ九州『土曜のド！』', ko: 'TV 출연 · 아야노·미유·하루카 VTR 인터뷰 (10/12 KAWAII LAB. COLLECTION produced by TGC 기타큐슈 이야기)', with: ['ayano', 'miyu', 'haruka'], url: `${O}/news/detail/97167` },
  { date: '2026-11-21', time: '17:00', cat: 'other', ja: '配信『ROCK IN JAPAN FESTIVAL 2026』', ko: '록 인 재팬 2026 무료 송출 (9/19 공연 · JフェスOFFICIAL 유튜브 · 아카이브 ~12/7 18:00)', url: `${O}/news/detail/96086` },
  { date: '2026-11-22', time: '19:00', end: '21:00', cat: 'tv', ja: 'フジテレビ『千鳥の鬼レンチャン』', ko: 'TV 출연 · 아야노·나기사 태그 (2주 연속 「カラオケタッグモード大会」 · 나기사 첫 출연, 아야노는 지난번 아쉬움의 눈물 설욕전)', with: ['ayano', 'nagisa'], url: `${O}/news/detail/95695` },
  { date: '2026-11-23', time: '10:00', end: '18:50', cat: 'event', ja: '大特典会 in 北海道', ko: '대특전회 · 홋카이도 (현장 특별 추첨회)', venue: 'アクセスサッポロ', url: `${O}/live_information/detail/47104`, featured: true, icon: 'snow' },
  { date: '2026-11-24', time: '15:30', cat: 'event', ja: 'オンライン特典会', ko: '온라인 특전회 (빙고 추첨)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/47626` },
  { date: '2026-11-26', time: '19:00', cat: 'live', ja: '佐野愛花 生誕祭 2026', ko: '사노 아이카 생탄제 · 현장 특별 추첨회(CUTIE LAND CD 구매자)', venue: 'SGCホール有明', url: `${O}/live_information/detail/46341`, member: 'aika' },
  { date: '2026-11-26', time: '20:00', cat: 'other', ja: '配信『KAWAII LAB. リズムゲームプロジェクト』特番', ko: 'KAWAII LAB. 리듬게임 프로젝트 특별 방송 · 하루카 출연 (프로젝트 공식 유튜브 송출)', with: ['haruka'], url: `${O}/news/detail/97192` },
  // GIFT DAY-1 slot: official timetable image gift-idol.jp/images/timetable/tt-1127.jpg (checked 2026-11-25) — CUTIE STREET opens the day
  { date: '2026-11-27', time: '18:00', end: '18:30', cat: 'live', ja: 'GIFT〜Girls Idol Festival Tokyo〜 DAY-1', ko: '아이돌 페스티벌 DAY-1 · 개회식 직후 첫 순서 18:00–18:30 (개장 17:00 · 공식 타임테이블)', venue: 'SGCホール有明', url: `${O}/live_information/detail/43800` },
  { ...tour('2026-11-28', '18:00', 'IGアリーナ', '아레나 투어 FINAL · 아이치 DAY1 · 당일권 13:00 현장 판매', 40368), featured: true, short: 'ARENA TOUR FINAL', through: '2026-11-29', icon: 'ferris' },
  tour('2026-11-29', '16:30', 'IGアリーナ', '아레나 투어 FINAL · 아이치 DAY2', 40369),
  { date: '2026-11-29', time: '19:00', end: '21:00', cat: 'tv', ja: 'フジテレビ『千鳥の鬼レンチャン』', ko: 'TV 출연 · 아야노·나기사 태그 (2주 연속 「カラオケタッグモード大会」 · 나기사 첫 출연, 아야노는 지난번 아쉬움의 눈물 설욕전)', with: ['ayano', 'nagisa'], url: `${O}/news/detail/95696` },
  // news/detail/97781 (on the Dec list 2026-11-26, dated 12/2): 12/1 (Tue) 26:35 = 12/2 02:35 JST; time may shift for table-tennis coverage
  { date: '2026-12-02', time: '02:35', cat: 'tv', ja: 'テレビ東京『KAWAII FARM』', ko: 'TV 출연 · 리사·아야노 (12/1 화요일 심야 26:35 · KAWAII LAB. MATES 멤버와 벼베기 도전 · 탁구 중계로 시간 변동 가능)', with: ['risa', 'ayano'], url: `${O}/news/detail/97781` },
  { date: '2026-12-02', cat: 'release', ja: '1st ALBUM「CUTIE LAND」', ko: '첫 정규 앨범 발매', url: `${O}/discography/detail/8458/`, featured: true },
  // live_information/detail/47877 (on the Dec list 2026-11-25): 13:30 on the official YouTube; Miyu absent (schedule); SUKISUKI lottery ~11/26 23:59, signed items paid-FC only
  { date: '2026-12-02', time: '13:30', cat: 'event', ja: '1st アルバム オンラインサイン会 @ CUTIE STREET YouTube', ko: '앨범 발매일 온라인 사인회 · 공식 유튜브 생방송 (빙고 추첨 포함 · 미유는 스케줄로 불참 · 사인 상품 추첨 신청 11/26 23:59 마감·유료 FC 한정)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/47877` },
  // news/detail/98469 + 98470 (both on the Dec list 2026-12-03): TBS 『モニタリング』 studio guests Emiru·Risa·Miyu 20:00~; MUSIC ON! TV MV special for the album 22:00–22:30
  { date: '2026-12-03', time: '20:00', cat: 'tv', ja: 'TBSテレビ『ニンゲン観察バラエティ モニタリング』', ko: 'TV 출연 · 에미루·리사·미유 스튜디오 게스트 (TBS 「모니터링」)', with: ['emiru', 'risa', 'miyu'], url: `${O}/news/detail/98469` },
  { date: '2026-12-03', time: '22:00', end: '22:30', cat: 'tv', ja: 'MUSIC ON! TV（エムオン!）CUTIE STREET MV特集', ko: 'TV · 엠온! 「CUTIE LAND」 발매 기념 MV 특집 방송 (30분)', url: `${O}/news/detail/98470` },
  // news/detail/98608 (Dec list, 2026-12-05 entry seen 12/4 23:57): comment appearance recorded at MIYAKO ISLAND ROCK FESTIVAL 2026; Okinawa TV only, the show's YouTube (@asobisystemokinawa) streams it 12/12 19:00
  { date: '2026-12-05', time: '10:50', end: '11:20', cat: 'tv', ja: '沖縄テレビ（OTV）『アソガク！沖縄校』', ko: 'TV · 오키나와TV 「아소가쿠! 오키나와교」 코멘트 출연 (미야코지마 록 페스 때 수록 · 공식 유튜브 12/12 19:00 공개 예정)', url: `${O}/news/detail/98608` },
  { date: '2026-12-05', time: '14:30', cat: 'live', ja: 'HIROSHIMA CONTI-NeW FeS 2026', ko: '히로시마 페스티벌 출연 (DAY1 · 14:30~ 출연 시간 · 물판 10:00–20:00 예정)', venue: '広島グリーンアリーナ', url: `${O}/live_information/detail/42404` },
  // official schedule detail 46743 (listed via the news post below)
  { date: '2026-12-06', time: '10:00', end: '18:50', cat: 'event', ja: '大特典会 in 大阪（1stアルバム発売記念）', ko: '대특전회 · 오사카 (참가권 당일 판매 2·4·5부 + 현장 추첨회 · 신분증 필수)', venue: 'インテックス大阪 3号館', url: `${O}/news/detail/96353`, featured: true, short: '大特典会 in 大阪', icon: 'gift' },
  // news/detail/98199 (on the Dec list 2026-12-02): NHK『うたコン』 12/8 19:57–20:42, theme 紅白SP — looks back behind the scenes of the 紅白 first-appearance press conference; songs not announced. 12/7 press (thefirsttimes 0000932999, natalie): live, studio guests CUTIE STREET / 純烈 / 天童よしみ / モナキ, a new 紅白 announcement during the show, NHK ONE catch-up for a week
  { date: '2026-12-08', time: '19:57', end: '20:42', cat: 'tv', ja: 'NHK総合『うたコン』紅白SP', ko: 'TV 출연 · NHK 「우타콘」 홍백 스페셜 생방송 (스튜디오 출연 · 홍백 첫 출장 발표 회견 밀착)', url: `${O}/news/detail/98199`, nhkwp: 'https://nhkworldpremium.com/ja/episode/423260', nhkwpRe: '12/9 04:15 · 10:05' },
  // official schedule detail 46376 (listed via the news post below)
  // news/detail/99064 (Dec list, 2026-12-09): MUSIC ON! TV MV special 12/9 22:00–22:30
  { date: '2026-12-09', time: '22:00', end: '22:30', cat: 'tv', ja: 'MUSIC ON! TV（エムオン!）CUTIE STREET MV特集', ko: 'TV · 엠온! 큐스트 MV 특집 방송 (30분)', url: `${O}/news/detail/99064` },
  { date: '2026-12-12', time: '17:00', cat: 'live', ja: 'KAWAII LAB. Christmas SESSION 2026 DAY1', ko: '카와이랩 크리스마스 세션 (합동)', venue: '有明アリーナ', url: `${O}/news/detail/96002`, featured: true, short: 'KAWAII LAB. Christmas SESSION', through: '2026-12-13', icon: 'tree' },
  // KAWAII LAB. site news 98812 = PR TIMES 000000975 (2026-12-08): five groups' hit songs in Christmas arrangements, digital only; track 04 is CUTIE STREET's
  { date: '2026-12-12', cat: 'release', ja: '『TEAM KAWAII LAB. HOLIDAY COLLECTION』配信（かわいいだけじゃだめですか？ HOLIDAY ver.）', ko: '음원 공개 · 「귀엽기만 하면 안 되나요?」 크리스마스 편곡 HOLIDAY ver. (KAWAII LAB. 5개 그룹 컴필레이션 4번 트랙)', url: 'https://kawaii-lab.lnk.to/TEAM_KAWAII_LAB_HOLIDAY_COLLECTION' },
  // not on the group's own schedule (found 2026-12-07): NHK's episode page (23:00–23:30; live stage = =LOVE, EBiDAN, 乃木坂46 only) and the
  // show's X post https://x.com/nhk_venue101/status/2129222511242215861 — CUTIE STREET is in the recorded part about the 紅白 press conference
  { date: '2026-12-12', time: '23:00', end: '23:30', cat: 'tv', ja: 'NHK総合『Venue101 紅白SPECIAL』', ko: 'TV · NHK 「Venue101」 홍백 스페셜 VTR 출연 (홍백 출장 발표 회견의 뒷모습 · 스튜디오 무대는 없음)', url: 'https://www.web.nhk/tv/an/venue101/pl/series-tep-WX1N9WR8GY/ep/986UZ7X96D', vtr: true, nhkwp: 'https://nhkworldpremium.com/ja/episode/423396' },
  // official schedule detail 46375 (listed via the news post below)
  { date: '2026-12-13', time: '16:00', cat: 'live', ja: 'KAWAII LAB. Christmas SESSION 2026 DAY2', ko: '카와이랩 크리스마스 세션 (합동)', venue: '有明アリーナ', url: `${O}/news/detail/96002` },
  { date: '2026-12-14', time: '18:30', end: '21:30', cat: 'tv', ja: 'TBSテレビ『CDTV ライブ！ライブ！クリスマスLOVE SONG Fes.』', ko: 'TV 출연 · CDTV 크리스마스 특집 (TEAM KAWAII LAB. · FRUITS ZIPPER · CANDY TUNE · SWEET STEADY와 함께 · 출연 시각은 미발표)', url: `${O}/news/detail/98170`, song: 'CHU CHU CHU研究中！（지상파 첫 공개）' },
  // official news 99481 (on the Dec 2026 schedule list 2026-12-14): 12/14(月)24:15〜 = 12/15 00:15 JST, KAWAII LAB. 5 groups' fitness-test segment
  { date: '2026-12-15', time: '00:15', cat: 'tv', ja: 'テレビ朝日『START UP！ドリームエンタ』', ko: 'TV 출연 · 12/14(월) 심야 24:15 「드림엔타」 · KAWAII LAB. 5개 그룹 「체력 측정」 대결 (악력·윗몸 앞으로 굽히기·윗몸 일으키기 3종목, 누가 1등일지 예상하며 보기)', url: `${O}/news/detail/99481` },
  // official schedule detail 48775 (Dec list, 2026-12-15): 12/15(火)15:00〜 on YouTube, birthday costume
  { date: '2026-12-15', time: '15:00', cat: 'event', ja: '古澤里紗 生誕オンライン特典会', ko: '리사 생탄 기념 온라인 특전회 (생탄 의상 · 빙고 추첨 · CUTIE STREET YouTube)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/48775`, with: ['risa'] },
  // official news 99671 (Dec list, 2026-12-15): Ayano's first appearance, 8:00–9:55
  { date: '2026-12-17', time: '08:00', end: '09:55', cat: 'tv', ja: 'TBSテレビ『ラヴィット！』', ko: 'TV 출연 · TBS 아침 방송 「라빗!」 · 아야노 첫 출연', with: ['ayano'], url: `${O}/news/detail/99671` },
  // official schedule detail 48776 (Dec list, 2026-12-15): 12/17(木)12:30〜, Christmas costume 2026; signed items paid-FC only, bingo print cheki open to all
  { date: '2026-12-17', time: '12:30', cat: 'event', ja: 'CUTIE STREET クリスマス オンライン特典会', ko: '크리스마스 온라인 특전회 (2026 크리스마스 의상 · 빙고 추첨 · 사인 상품은 유료 FC 한정, 빙고 프린트 체키는 누구나)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/48776` },
  { date: '2026-12-17', cat: 'event', ja: '1stアルバム発売記念 スペシャル抽選イベント（すきトーク）', ko: '앨범 발매 기념 영상 토크 추첨 이벤트', url: 'https://cutiestreet.asobisystem.com/feature/1stalbumcutieland' },
  // official news 99793 (Dec schedule list, read 2026-12-19): on sale 12/17(木); Haruka in the 《SWEET TEXTURES》 feature, shot with 長浜広奈
  { date: '2026-12-17', cat: 'other', ja: '『LARME 071 Winter2027』', ko: '잡지 게재 · 12/17 발매 「LARME 071」 · 하루카가 《SWEET TEXTURES》 기획에 등장 (나가하마 히로나와 촬영)', with: ['haruka'], url: `${O}/news/detail/99793` },
  // official schedule detail 99248 (Dec list, 2026-12-11): all eight surprise-appear in the 透明カラオケBOX 年間王者決定戦 corner; Emiru in studio + gets pranked; Risa·Miyu in studio
  { date: '2026-12-17', time: '18:30', cat: 'tv', ja: 'TBSテレビ『ニンゲン観察バラエティ モニタリング』', ko: 'TV 출연 · TBS 「모니터링」 · 8명 전원 「투명 노래방 BOX 연간 왕자 결정전」 깜짝 등장 + 에미루 스튜디오 출연·몰래카메라 + 리사·미유 스튜디오 출연', with: ['emiru', 'risa', 'miyu'], url: `${O}/news/detail/99248` },
  // KAWAII LAB. site news 98812 = PR TIMES 000000975 (2026-12-08): free entry; 12/18 18:00–21:00, 12/19–20 11:00–21:00, 12/21–25 11:00–20:00. Not on the group's own schedule list.
  // Group trees carry the members' message ornaments; which members visit the Holiday Studio, and when, is not stated. Goods lineup to follow on KAWAII LAB.'s SNS.
  // PR TIMES 000000984 (2026-12-18 21:50): opening ceremony before the 18:00 public opening — 櫻井優衣 (FRUITS ZIPPER), 小川奈々子・南なつ (CANDY TUNE), 板倉可奈・桜庭遥花 (CUTIE STREET),
  // 遠藤まりん・高梨ゆな (MORE STAR): talk session + 'スターライトセレモニー' (tree lighting). ねがいごとオーナメント ¥500, ornament workshop ¥1,500, wreath workshop ¥2,500.
  { date: '2026-12-18', time: '18:00', end: '21:00', cat: 'other', ja: 'KAWAII LAB.『Merry KAWAII X\'mas』（〜12/25）', ko: 'KAWAII LAB. 크리스마스 이벤트 · 입장 무료 · 멤버 메시지 오너먼트로 꾸민 그룹별 트리, 포토 스폿, 한정 푸드·굿즈 (첫날 18:00–21:00 · 12/19–20 11:00–21:00 · 12/21–25 11:00–20:00 · 첫날 오프닝 세리머니에 카나·하루카가 올라 트리 점등 · 이후 멤버 방문 일정은 발표 없음)', venue: 'MIYASHITA PARK 渋谷区立宮下公園 芝生ひろば', url: 'https://kawaiilab.asobisystem.com/news/detail/98812' },
  // official news 96078, re-read 2026-12-19: exhibition 12/19–1/31 at hmv museum 渋谷 (11:00–20:30, entry until 20:00) · 栄 (same) · なんば (11:00–20:00, entry until 19:30); timed tickets every 30 min —
  // advance ¥1,000 (until 12/18), from 12/19 ¥1,400 adults / ¥1,200 primary-school age and under (Lawson Ticket until 22:00 the day before, or the venue counter). Goods-only POP UP in 札幌・仙台・博多 from 12/22.
  { date: '2026-12-19', time: '11:00', end: '20:30', cat: 'other', ja: '〜KAWAII LAB. 衣装展〜 KAWAII CLOSET 2026（〜1/31）', ko: '의상 전시 12/19 개막 · KAWAII LAB. 5개 그룹 36명의 무대 의상 · 시부야·사카에(나고야)·난바 hmv museum 11:00–20:30 (난바는 20:00까지) · 30분 단위 일시 지정 입장권, 당일권 어른 1,400엔 (로손 티켓·현장 창구) · 삿포로·센다이·하카타 굿즈 POP UP은 12/22부터', venue: 'hmv museum 渋谷・栄・なんば', url: `${O}/news/detail/96078` },
  // official schedule details 48770 / 48771 (Dec list, 2026-12-15): sales at sukisuki-shop until 12/16(水)23:59; Kana's starts 18:00頃
  { date: '2026-12-22', time: '15:30', cat: 'event', ja: '佐野愛花 生誕オンライン特典会', ko: '아이카 생탄 기념 온라인 특전회 (생탄 의상 · 빙고 추첨 · 상품 접수 12/16 23:59까지)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/48770`, with: ['aika'] },
  { date: '2026-12-22', time: '18:00', cat: 'event', ja: '板倉可奈 生誕オンライン特典会', ko: '카나 생탄 기념 온라인 특전회 (18:00경 시작 · 생탄 의상 · 빙고 추첨 · 상품 접수 12/16 23:59까지)', venue: 'CUTIE STREET YouTube', url: `${O}/live_information/detail/48771`, with: ['kana'] },
  // news/detail/100207 (Dec schedule list, read 2026-12-23): 12/22(火) 27:00–27:30 = 12/23 03:00 JST
  { date: '2026-12-23', time: '03:00', end: '03:30', cat: 'tv', ja: 'テレビ東京『KAWAII FARM』', ko: 'TV 출연 · 리사 (12/22 화요일 심야 27:00 · 직접 수확한 재료로 요리 도전)', with: ['risa'], url: `${O}/news/detail/100207` },
  // news/detail/97775 (on the Dec list 2026-11-28, dated 12/25): broadcast 16:30–23:10, five KAWAII LAB. groups
  // official schedule detail 99590 (Dec list, 2026-12-15): 4-hour live broadcast, song stated in the post
  { date: '2026-12-21', time: '18:00', end: '22:00', cat: 'tv', ja: 'TBSテレビ『CDTV ライブ！ライブ！クリスマス年間ランキングFes.』', ko: 'TV 출연 · CDTV 크리스마스 연간 랭킹 페스 (4시간 생방송 · 「큐트한 큐-타이」 무대 · 출연 시각은 미발표)', url: `${O}/news/detail/99590`, song: 'キュートなキューたい' },
  { date: '2026-12-25', time: '16:30', end: '23:10', cat: 'tv', ja: 'テレビ朝日『ミュージックステーション SUPERLIVE 2026』', ko: 'TV 출연 · M스테 크리스마스 SUPERLIVE (작년에 이어 출연 · KAWAII LAB. 5개 그룹이 한 무대에서 「KAWAII LAB. SP 메들리」 — 큐스트 곡은 「큐트한 큐-타이」 · 마쿠하리 멧세 이벤트홀 생방송 · 17시대 출연)', url: `${O}/news/detail/97775`, song: 'KAWAII LAB. SPメドレー（キュートなキューたい ほか）' }, // songs (all 60 acts, 2026-12-18): https://nishispo.nishinippon.co.jp/article/1067252 · // venue + audience call (paid FC, until 12/13 23:59): news/detail/98742
  // news/detail/100497 · 100669 · 100670 (Dec schedule list, read 2026-12-25). GIFT digest: 12/25(金) 24:40–26:00 = 12/26 00:40 JST
  { date: '2026-12-24', time: '18:10', end: '19:00', cat: 'tv', ja: 'NHK『ほっとニュース北海道』', ko: 'TV 출연 · NHK 홋카이도 저녁 뉴스 (홍백을 앞둔 멤버들의 마음을 이야기 · 홋카이도 지역 방송)', url: `${O}/news/detail/100497` },
  { date: '2026-12-25', cat: 'release', ja: '『NYLON JAPAN 2027年2月号』佐野愛花・増田彩乃', ko: '잡지 발매 · 아이카·아야노 (DIOR 립 맥시마이저 20주년 특별 기획)', with: ['aika', 'ayano'], url: `${O}/news/detail/100669` },
  { date: '2026-12-26', time: '00:40', end: '02:00', cat: 'tv', ja: 'テレビ朝日『とっておきのクリスマスプレゼント！GIFT〜Girls Idol Festival Tokyo〜』', ko: 'TV 방송 · 11/27에 출연한 「GIFT」 페스티벌 다이제스트 (12/25 금요일 심야 24:40)', url: `${O}/news/detail/100670` },
  // CDJ slot: official timetable image countdownjapan.s3.amazonaws.com/2627/img/timetable/1111_hz8dnswxxn/tt_1227.png (checked 2026-11-25)
  { date: '2026-12-27', time: '13:10', cat: 'live', ja: 'COUNTDOWN JAPAN 26/27', ko: '카운트다운 재팬 26/27 · GALAXY STAGE 13:10~ · 세트리스트 9곡: 「キュートなキューたい」 → 「キューにストップできません！」 → 「PARTY TIME」 → 「でぃすこみゅーたんと！」 → 「ちきゅーめいくあっぷ計画」 → 「Error404♡」 → 「ハッピー世界！」 → 「かわいいだけじゃだめですか？」 → 「Top of the top」', venue: '幕張メッセ', url: `${O}/live_information/detail/46324`, featured: true, icon: 'firework' }, // set list: official Short VsogbUAYMD8 (2026-12-27)
  // weekly radio きゅーラジ, Sundays 21:30–21:55 (12/6, 12/13 and 12/20 shows: official schedule detail 100574 · official schedule detail 100572 · official schedule detail 100568; read 2026-12-25)
  { date: '2026-12-27', time: '21:30', end: '21:55', cat: 'other', ja: 'TOKYO FM『CUTIE STREET♡ KAWAII MAKERラジオ』', ko: '라디오 · 매주 일요일 「큐라지」 (나기사·하루카)', with: ['nagisa', 'haruka'], url: `${O}/news/detail/100566` },
  // official news 99908 (Dec schedule list, read 2026-12-19): 12/28(月)17:30〜22:54, live. Second line-up round 2026-12-18 (https://www.thefirsttimes.jp/news/0000940280/):
  // きゃりーぱみゅぱみゅ × FRUITS ZIPPER × CUTIE STREET 'jack' Harajuku — special stage with ハラカド and オモカド rented out whole. MC 岡田准一・上白石萌音. Songs not announced (only 橋本環奈's as of 12/18).
  { date: '2026-12-28', time: '17:30', end: '22:54', cat: 'tv', ja: '日本テレビ『発表！今年イチバン聴いた歌〜年間ミュージックアワード 2026〜』', ko: 'TV 출연 · 니혼TV 「발표! 올해 가장 많이 들은 노래 ~연간 뮤직 어워드 2026~」 (5시간 반 생방송 · 캬리 파뮤파뮤·FRUITS ZIPPER와 함께 하라주쿠 「하라카도」·「오모카도」를 통째로 빌린 하루뿐인 스페셜 스테이지 · 18시대 하라주쿠 메들리에서 「귀엽기만 하면 안 되나요?」)', url: `${O}/news/detail/99908`, song: 'かわいいだけじゃだめですか？' }, // song: https://www.thefirsttimes.jp/news/0000947297/ (read 2026-12-29) · // slot (18時台): official timetable 2026-12-24, https://www.tvlife.jp/music/823777
  // cutiestreet-sukidoki.com 'CONTENTS SCHEDULE' (read 2026-12-28): one item a day at 19:00 KST, 12/29–1/5, contents not named
  { date: '2026-12-29', time: '19:00', cat: 'release', ja: '『두근뚜근?』コンテンツ公開スタート', ko: '한국 데뷔 싱글 콘텐츠 첫 공개 · 1/5까지 매일 19:00 공식 특설 사이트에서 (첫날은 후루사와 리사)', url: 'https://cutiestreet-sukidoki.com/' },
  // official schedule detail 98224 (posted 2026-12-01): the group's thank-you for the award — 5 trips to Korea, 4 solo shows and 4 Korean-version releases since Nov 2025; no stage or song stated.
  { date: '2026-12-30', time: '17:30', end: '22:00', cat: 'tv', ja: 'TBS『第68回 輝く！日本レコード大賞』', ko: '일본 레코드대상 생방송 · 특별국제음악상 수상 (CORTIS·Number_i와 함께 · 공식 수상 소감: 2025년 11월부터 5번의 방한, 단독 라이브 4회, 한국어 버전 음원 4곡 · 무대에서 「큐트한 큐-타이」 가창 확정 (12/11 공식 쇼츠))', url: `${O}/news/detail/98224`, song: 'キュートなキューたい' }, // song: official Shorts https://www.youtube.com/shorts/PcU9tS2z_tw (2026-12-11) // award list 11/21: https://www.oricon.co.jp/news/2494363/full/ · realsound.jp/2026/11/post-2590886.html
  // news/detail/101059 (Dec schedule list, read 2026-12-30)
  { date: '2026-12-30', time: '21:15', end: '23:15', cat: 'other', ja: 'NHK-FM『ミュージックライン 紅白スペシャル』', ko: '라디오 · 홍백 특집에 코멘트 게스트로 출연', url: `${O}/news/detail/101059` },
  // news/detail/100984 (Dec schedule list, read 2026-12-29); NHK WORLD PREMIUM lists it in two parts: 429005 (17:00–18:00) and 429006 (18:05–18:50)
  { date: '2026-12-31', time: '17:00', end: '18:50', cat: 'tv', ja: 'NHK『まもなく紅白！今年もすごいぞスペシャル 2026』', ko: 'TV 생방송 출연 · 홍백 직전 사전 방송 (본방송은 19:20부터)', url: `${O}/news/detail/100984`, nhkwp: 'https://nhkworldpremium.com/ja/episode/429005' },
  { date: '2026-12-31', time: '19:20', end: '23:45', cat: 'tv', ja: '第77回 NHK紅白歌合戦', ko: '홍백가합전 첫 출장 (NHK 종합 생방송 · 가창곡은 데뷔곡 「かわいいだけじゃだめですか？」 · 오프닝 메들리에서 ILLIT·&TEAM 등과 YOASOBI 「アイドル」도 함께 · 홍조 첫 순서 · 후반에 ILLIT와 「キュートなキューたい」도)', url: `${O}/news/detail/96337`, featured: true, pin: true, icon: 'fan', song: 'かわいいだけじゃだめですか？ ／ キュートなキューたい（ILLITと）', nhkwp: 'https://nhkworldpremium.com/ja/episode/424329', nhkwpRe: '1/1 07:20' }, // running order (NHK, 2026-12-25): https://realsound.jp/2026/12/post-2628083.html · // song list (NHK, 2026-12-18): https://realsound.jp/2026/12/post-2620473.html
  // news/detail/100199 (Dec schedule list, read 2026-12-23; the post says 12/31(月), the day is a Thursday). 75 acts: oricon.co.jp/news/2501394/full/ (2026-12-21); full songs and timetable due on 12/31
  { date: '2026-12-31', time: '23:45', end: '05:00', cat: 'tv', ja: 'TBSテレビ『CDTVライブ！ライブ！年越しカウントダウンFes. 2026→2027』', ko: 'TV 출연 · TBS 「CDTV 라이브! 라이브! 해넘이 카운트다운 페스」 (홍백 직후 23:45부터 1/1 새벽 5:00까지 · 75팀 출연 · 타임테이블 기준 0시대와 1시대에 한 곡씩)', url: `${O}/news/detail/100199`, song: 'かわいいだけじゃだめですか？ ／ キュートなキューたい' }, // timetable 2026-12-31: https://mdpr.jp/music/detail/4903631,
  // news/detail/100498 · 100678 (no time in the post) · 100499 (Jan 2027 schedule list, read 2026-12-25)
  { date: '2027-01-01', time: '07:00', end: '14:50', cat: 'tv', ja: 'フジテレビ『爆笑ヒットパレード』', ko: 'TV 출연 · 아이카·에미루 새해 첫날 생방송 (출연 시각은 미발표)', with: ['aika', 'emiru'], url: `${O}/news/detail/100498` },
  // news/detail/100789 (Jan 2027 schedule list, read 2026-12-26)
  { date: '2027-01-02', time: '18:25', end: '22:00', cat: 'tv', ja: 'フジテレビ『爆笑レッドカーペット2027新春SP』', ko: 'TV 출연 · 하루카 (1분 개그 쇼 「폭소 레드카펫」 신춘 스페셜 · 패널 「레드카펫 회원」으로 출연)', with: ['haruka'], url: `${O}/news/detail/100789` },
  // news/detail/100985 (Jan 2027 schedule list, read 2026-12-29); NHK WORLD PREMIUM lists it as episode 429021 with suspendFlg = 休止, i.e. not shown there (read 2026-12-30)
  { date: '2027-01-03', time: '19:20', end: '20:48', cat: 'tv', ja: 'NHK『生放送！紅白歌合戦お正月スペシャル』', ko: 'TV 생방송 출연 · 카나·에미루·나기사가 홍백 무대를 돌아봐요', with: ['kana', 'emiru', 'nagisa'], url: `${O}/news/detail/100985`, nhkwpOff: true },
  { date: '2027-01-03', time: '21:30', end: '21:55', cat: 'other', ja: 'TOKYO FM『CUTIE STREET♡ KAWAII MAKERラジオ』', ko: '라디오 · 매주 일요일 「큐라지」', url: `${O}/news/detail/100570` },
  { date: '2027-01-04', cat: 'tv', ja: 'TBSテレビ『ラヴィット！』', ko: 'TV 출연 · 아야노 (2027년 첫 방송 · 12/17에 이어 두 번째)', with: ['ayano'], url: `${O}/news/detail/100678` },
  // news/detail/100340 (Jan 2027 schedule list, read 2026-12-23): 1/4(月) 25:25–25:55 = 1/5 01:25 JST, Kanto time slot
  { date: '2027-01-05', time: '01:25', end: '01:55', cat: 'tv', ja: 'テレビ朝日系『musicるTV』', ko: 'TV 출연 · 아이카·카나 (1/4 월요일 심야 25:25 · 1집 「CUTIE LAND」의 매력을 직접 이야기 · 간토 지역 방송 시간)', with: ['aika', 'kana'], url: `${O}/news/detail/100340` },
  { date: '2027-01-05', time: '07:45', end: '08:00', cat: 'tv', ja: 'NHK『おはよう北海道』', ko: 'TV 출연 · 홍백 출연 소감 인터뷰 (홋카이도 지역 방송)', url: `${O}/news/detail/100499` },
  // January 2027 — official schedule month page (year=2027&month=1), each detail page checked 2026-11-17
  // KAWAII LAB. site news 97963 = PR TIMES 000000967 (2026-11-30): exhibition 1/9–1/24, 11:00–20:00 (last entry 19:30); all five groups in the photo exhibit; tickets from 12/1 12:00. Not on the group's own schedule list.
  { date: '2027-01-09', time: '11:00', end: '20:00', cat: 'other', ja: 'KAWAII LAB. 5th Anniversary『DECODING KAWAII』（〜1/24）', ko: 'KAWAII LAB. 5주년 전시 · 큐스트 포함 5개 그룹 멤버 사진 전시 + 한정 굿즈(공식 아트북 · 멤버 손글씨 프로필을 인쇄한 수량 한정 프로필 노트 등) (1/24까지 매일 11:00–20:00 · 예매 2,000엔, 12/1 12:00 판매 시작)', venue: '表参道ヒルズ 本館B3F スペースオー', url: 'https://kawaiilab.asobisystem.com/news/detail/97963' },
  { date: '2027-01-09', time: '14:00', end: '18:30', cat: 'other', ja: 'SDGs推進 TGC しずおか 2027', ko: 'TGC 시즈오카 런웨이 (카나·나기사 출연 · 개장 12:30, 종연 18:30 예정 · 출연 시각 미발표)', venue: 'ツインメッセ静岡', url: `${O}/live_information/detail/47476`, with: ['kana', 'nagisa'] },
  { date: '2027-01-10', time: '14:00', cat: 'event', ja: 'KAWAII LAB. COLLECTION SHIZUOKA 2027 produced by TGC', ko: '카와이랩 컬렉션 시즈오카 (합동 · OPEN 12:00 / 종연 17:00 예정)', venue: 'ツインメッセ静岡 北館大展示場', end: '17:00', url: `${O}/live_information/detail/47607`, featured: true, short: 'KAWAII LAB. COLLECTION', icon: 'sparkle' },
  { date: '2027-01-10', time: '21:30', end: '21:55', cat: 'other', ja: 'TOKYO FM『CUTIE STREET♡ KAWAII MAKERラジオ』', ko: '라디오 · 매주 일요일 「큐라지」', url: `${O}/news/detail/100571` },
  // live_information/detail/49102 (read 2026-12-25): venue '東京都 某所', no time yet
  { date: '2027-01-11', cat: 'event', ja: '大特典会 in 東京', ko: '대특전회 · 도쿄 (2027년 첫 대특전회 · 장소·시간·참가 방법 미발표)', venue: '東京都 某所', url: `${O}/live_information/detail/49102` },
  // official news 99431 (on the Jan 2027 schedule list 2026-12-13): magazine cover + feature
  { date: '2027-01-14', cat: 'release', ja: '『ぴあMUSIC COMPLEX（PMC）Vol.42』表紙 & 大特集', ko: '잡지 표지 · 「피아 MUSIC COMPLEX」 Vol.42 표지 + 대특집 (롱 인터뷰 · 100문 100답 · 타워레코드·HMV·라쿠텐북스·세븐넷 구매 시 점포별 포스트카드 특전)', url: `${O}/news/detail/99431` },
  // live_information/detail/49103 (read 2026-12-25): '韓国', 15:00〜 only
  { date: '2027-01-17', time: '15:00', cat: 'event', ja: 'MEET & GREET in Korea', ko: '한국 팬 행사 · 같은 시각 애플뮤직 팬사인회: 15:00 1:1 영상통화(멤버별 10명), 16:15 대면 팬사인회(30명) · 포토북 ver. 구매자 추첨, 응모 1/9 23:59까지 · 장소는 당첨자에게만 안내', venue: '韓国', url: `${O}/live_information/detail/49103` },
  // official Short 2026-12-25 05:30 JST (date); title from Kstyle https://news.yahoo.co.jp/articles/40578e1dab48a5776931558cb10995f26f3dec01 — replace url/title when the official post is out
  { date: '2027-01-18', cat: 'release', ja: 'CUTIE STREET 韓国デビュー（Debut in KOREA）', ko: '큐스트 한국 데뷔 · 1st 싱글 「두근뚜근?(すきどき？)」 발매 · 포토북 / 디지팩 2종 · 3곡 수록', url: 'https://cutiestreet-sukidoki.com/', featured: true, short: '한국 데뷔 (Debut in KOREA)', icon: 'sparkle' },
  { date: '2027-01-23', cat: 'live', time: '18:00', ja: 'CUTIE STREET Live in Korea 2027 WINTER', ko: '한국 공연 · 킨텍스 · 멜론티켓 예매 (135,000원) · 입장 17:00 · 약 90분', venue: 'KINTEX Hall 9A', url: `${O}/live_information/detail/42855`, featured: true, short: 'Live in Korea 2027' },
  { date: '2027-01-24', time: '21:30', end: '21:55', cat: 'other', ja: 'TOKYO FM『CUTIE STREET♡ KAWAII MAKERラジオ』', ko: '라디오 · 매주 일요일 「큐라지」', url: `${O}/news/detail/100575` },
  // news/detail/100288 (Jan 2027 schedule list, read 2026-12-23): 1/26(火) 24:26–24:56 = 1/27 00:26 JST; TVer; GAORA SPORTS 2/1(月) 23:30–24:00
  { date: '2027-01-27', time: '00:26', end: '00:56', cat: 'tv', ja: 'MBS『ライバルたちがめっちゃ褒めてくる！〜アイドル同士の本音レビューSP〜』', ko: 'TV 출연 · MBS 「라이벌들이 엄청 칭찬해 준다!」 아이돌끼리의 진심 리뷰 스페셜 (1/26 화요일 심야 24:26 · TVer 배신 · GAORA SPORTS 2/1 23:30)', url: `${O}/news/detail/100288` },
  { date: '2027-01-29', time: '19:00', cat: 'live', ja: '桜庭遥花 生誕祭 2027', ko: '사쿠라바 하루카 생탄제 (지정석 6,500엔)', venue: 'SGCホール有明', url: `${O}/live_information/detail/46962`, member: 'haruka', featured: true, short: '桜庭遥花 生誕祭', icon: 'cake' },
  { date: '2027-01-30', time: '17:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 미야기 DAY1 (합동)', venue: 'セキスイハイムスーパーアリーナ', url: `${O}/live_information/detail/46247`, featured: true, short: 'KAWAII LAB. 5th ANNIV.', through: '2027-01-31', icon: 'ferris' },
  { date: '2027-01-31', time: '16:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 미야기 DAY2 (합동)', venue: 'セキスイハイムスーパーアリーナ', url: `${O}/live_information/detail/46315` },
  { date: '2027-01-31', time: '21:30', end: '21:55', cat: 'other', ja: 'TOKYO FM『CUTIE STREET♡ KAWAII MAKERラジオ』', ko: '라디오 · 매주 일요일 「큐라지」', url: `${O}/news/detail/100576` },
  // February 2027 — official schedule month page (year=2027&month=2), detail pages checked 2026-11-17
  { date: '2027-02-13', time: '17:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 요코하마 DAY1 (합동)', venue: 'Kアリーナ横浜', url: `${O}/live_information/detail/46316` },
  { date: '2027-02-14', time: '16:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 요코하마 DAY2 (합동)', venue: 'Kアリーナ横浜', url: `${O}/live_information/detail/46317` },
  { date: '2027-02-20', time: '17:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 아이치 DAY1 (합동)', venue: 'IGアリーナ', url: `${O}/live_information/detail/46318` },
  { date: '2027-02-21', time: '16:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 아이치 DAY2 (합동)', venue: 'IGアリーナ', url: `${O}/live_information/detail/46319` },
  // PR TIMES 000000980 (2026-12-11): TEAM KAWAII LAB. 1st single CD release events — 2/23 is SWEET STEADY + CUTIE STREET; times and entry rules not posted yet
  { date: '2027-02-23', cat: 'event', ja: 'TEAM KAWAII LAB.『5EVER KAWAII♡』大特典会（SWEET STEADY／CUTIE STREET）', ko: '대특전회 · TEAM KAWAII LAB. 싱글 발매 기념 (스위트 스테디와 합동 · 시간·참가 방법 미발표)', venue: 'ベルサール渋谷ガーデン B1F', url: 'https://prtimes.jp/main/html/rd/p/000000980.000017258.html' },
  // official schedule detail 48193 (on the Feb 2027 list 2026-12-02 ~15:40): USJ student campaign live, the group's second year (2026-02-07 too); FC pre-sale 12/23 18:00~.
  // Times, venue, price and the general sale from the USJ announcement as carried by crank-in (https://www.crank-in.net/trend/trip/195299/1) and
  // Oricon (https://www.oricon.co.jp/news/2496769/full/), both 2026-12-02 14:00: OPEN 10:00 / START 11:15 (every day), グラマシーパーク特設会場,
  // ¥11,900 incl. a 1-Day Studio Pass (age 4+), ローチケ, general sale for the CUTIE STREET / CANDY TUNE days 2027-02-06 12:00. Seven acts this year, CANDY TUNE on 2/28.
  { date: '2027-02-27', time: '11:15', cat: 'live', ja: 'ユニ春！ライブ 2027', ko: 'USJ 학생 응원 캠페인 「유니하루」 스페셜 라이브 · 작년에 이어 두 번째 출연 (개장 10:00 · 11,900엔, 1데이 스튜디오 패스 포함 · 유료 FC 선행 12/23 18:00~1/19 23:59 · 일반 판매 2027.2.6 12:00 로치케)', venue: 'ユニバーサル・スタジオ・ジャパン グラマシーパーク特設会場', url: `${O}/live_information/detail/48193` },
  // official schedule detail 48783 (on the Mar 2027 list, read 2026-12-19; TGC's own announcement 2026-12-16): 開場 12:00 / 開演 14:00; the five KAWAII LAB. groups appear together for the 5th anniversary. tgc.girlswalker.com/27ss/
  { date: '2027-03-06', time: '14:00', cat: 'live', ja: '第44回 マイナビ 東京ガールズコレクション 2027 SPRING/SUMMER', ko: 'TGC 2027 S/S 출연 결정 · KAWAII LAB. 5주년 기념으로 5개 그룹(FRUITS ZIPPER·CANDY TUNE·SWEET STEADY·CUTIE STREET·MORE STAR)이 함께 서는 하루뿐인 스페셜 스테이지 (개장 12:00 · 다음 날 3/7은 같은 곳에서 IRC)', venue: '国立代々木競技場 第一体育館', url: `${O}/live_information/detail/48783` },
  // official schedule detail 48719 (on the Mar 2027 list 2026-12-14): OPEN 11:00 / START 12:00 per the detail fields (the post text swaps 開演/開場); YOAKE SPACE member lottery until 12/31 23:59; idolrunwaycollection.jp
  { date: '2027-03-07', time: '12:00', cat: 'live', ja: '第5回 IDOL RUNWAY COLLECTION 2027 SPRING/SUMMER Supported by TGC', ko: '아이돌 런웨이 컬렉션(IRC) 2027 S/S 출연 결정 · 라이브와 이날만의 런웨이 (개장 11:00 · YOAKE SPACE 앱 회원 선행 추첨 12/31 23:59까지)', venue: '国立代々木競技場 第一体育館', url: `${O}/live_information/detail/48719` },
  // March–April 2027 — official schedule month pages (month=3, 4), detail pages checked 2026-11-17
  { date: '2027-03-08', cat: 'live', ja: 'ASOBIEXPO HAWAII 2027 - Japanese Pop Culture Experience', ko: '첫 하와이 · ASOBIEXPO (시간 미발표 · 공식 FC 투어 3차 추첨 11/20–11/29, 일반 티켓 2026년 12월경 예정)', venue: 'TOM MOFFATT WAIKIKI SHELL', url: `${O}/live_information/detail/43881` },
  // official schedule detail 47809 — on the March 2027 month page since about 11/21 but only found on 11/30: it sat outside schedcheck's old 3-month window (now 8).
  // The group's own post came on 11/30 (news/detail/95754): paid-FC pre-sale 11/30 15:00–12/6 23:00 via ticketbook, max 4. Price and the other sale steps are from the host's notice
  // https://gene.exfamily.jp/s/ldh04/news/detail/251192 (2026-11-21): 全自由 ¥12,100 + drink, max 4; GENERATIONS FC 11/30 15:00–12/6 23:00 → EXILE TRIBE FC 12/9–12/13
  // → Lawson Ticket / ticketbook 12/16 15:00–12/20 23:00 → 一般先行 12/30 → 一般発売 2027-02-13. Six Zepp nights; other guests: Saucy Dog (3/16), [Alexandros] (3/31).
  { date: '2027-03-17', time: '18:30', cat: 'live', ja: 'GENERATIONS TWO MAN LIVE 2027 “OFF WE GO!!”', ko: 'GENERATIONS(제너레이션스)의 투맨 라이브에 게스트 출연 · 도쿄 (개장 17:30 · 전석 자유 12,100엔+드링크 · 유료 FC 선행 11/30 15:00–12/6 23:00 · 일반 발매 2027.2.13)', venue: 'Zepp Haneda (TOKYO)', url: `${O}/live_information/detail/47809` },
  { date: '2027-03-20', time: '17:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 고베 DAY1 (합동 · 나기사 학업으로 불참, 7명 출연)', venue: 'GLION ARENA KOBE', url: `${O}/live_information/detail/46320` },
  { date: '2027-03-21', time: '16:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 고베 DAY2 (합동)', venue: 'GLION ARENA KOBE', url: `${O}/live_information/detail/46321` },
  { date: '2027-04-03', time: '17:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 후쿠오카 DAY1 (합동)', venue: 'マリンメッセ福岡A館', url: `${O}/live_information/detail/46322` },
  { date: '2027-04-04', time: '16:00', cat: 'live', ja: 'KAWAII LAB. 5th ANNIVERSARY TOUR', ko: '카와이랩 5주년 투어 · 후쿠오카 DAY2 (합동)', venue: 'マリンメッセ福岡A館', url: `${O}/live_information/detail/46323` },
  { date: '2027-04-07', cat: 'release', ja: 'TEAM KAWAII LAB. 1stシングルCD『5EVER KAWAII♡』発売', ko: '발매 · KAWAII LAB. 5개 그룹 합동곡 + 각 그룹 곡 수록 싱글 CD (5주년 기념)', url: 'https://lnk.to/KWL_5EVERKAWAII_CD' },
  // 1st ASIA TOUR 2027 — news/detail/98036 (2026-11-29) + the three schedule details below (April/May month pages, checked 2026-11-29):
  // dates, cities and two venues only. No start times or tickets yet, Hong Kong venue 'TBA', 'and more…' = further dates later. No Korea date in the post.
  // official schedule detail 48559 (on the Apr 2027 list 2026-12-10): outdoor festival, start time not in the post; ぴあ 最速先行 lottery until 12/21 23:59
  { date: '2027-04-17', cat: 'live', ja: '『ぴあふぇす in OKINAWA 2027〜琉球海遊祭〜』', ko: '페스 출연 · 오키나와 기노완 야외 공연장 「피아페스 in OKINAWA」 (시간 미발표 · 피아 최속 선행 추첨 12/21 23:59까지)', venue: 'AECオープンエアーシアターぎのわん', url: `${O}/live_information/detail/48559` },
  { date: '2027-04-24', cat: 'live', ja: 'CUTIE STREET 1st ASIA TOUR 2027', ko: '첫 아시아 투어 · 요코하마 (개막 · 시간·티켓 미발표)', venue: 'ぴあアリーナMM', url: `${O}/live_information/detail/48079`, featured: true, short: '1st ASIA TOUR 2027', icon: 'globe' },
  // live_information/detail/48969 (Apr 2027 schedule list, read 2026-12-23) + asobiexpo.com (tickets, line-up)
  { date: '2027-04-27', time: '17:00', cat: 'live', ja: 'ASOBIEXPO OSAKA 2027', ko: '오사카 첫 ASOBIEXPO · 캬리 파뮤파뮤·FRUITS ZIPPER·新しい学校のリーダーズ 등과 합동 (개장 15:00 · 지정석 9,500엔 · 최속 선행 1/5 23:59까지)', venue: '大阪城ホール', url: `${O}/live_information/detail/48969` },
  // official schedule detail 48842 (on the May 2027 list, read 2026-12-19; first line-up of 26 acts 2026-12-17): third year running; no slot time yet. japanjam.jp
  { date: '2027-05-01', cat: 'live', ja: 'JAPAN JAM 2027', ko: '페스 출연 · JAPAN JAM 2027 (3년 연속 출연 · 출연 시각 미발표)', venue: '千葉市蘇我スポーツ公園', url: `${O}/live_information/detail/48842` },
  { date: '2027-05-09', cat: 'live', ja: 'CUTIE STREET 1st ASIA TOUR 2027', ko: '첫 아시아 투어 · 타이베이 (시간·티켓 미발표)', venue: 'Zepp New Taipei', url: `${O}/live_information/detail/48080` },
  { date: '2027-05-22', cat: 'live', ja: 'CUTIE STREET 1st ASIA TOUR 2027', ko: '첫 아시아 투어 · 홍콩 (공연장·시간·티켓 미발표)', url: `${O}/live_information/detail/48081` },
]

export const catMeta: Record<EventCat, { ko: string; emoji: string; ico: string; color: string }> = {
  live: { ico: 'mic', ko: 'LIVE', emoji: '🎤', color: '#ff6b9d' },
  tv: { ico: 'tv', ko: 'TV', emoji: '📺', color: '#4a90d9' },
  event: { ico: 'gift', ko: 'EVENT', emoji: '🎁', color: '#ff9f43' },
  release: { ico: 'disc', ko: 'RELEASE', emoji: '💿', color: '#a06cd5' },
  other: { ico: 'sparkle', ko: 'ETC', emoji: '✨', color: '#3ccfa8' },
}

/** Epoch ms of the event start in JST (00:00 JST when no time). */
/** Day order for lists: by date, then timed events by start time, then all-day ones (a release with no time
 *  no longer sits above a 02:35 broadcast on the same day). Countdowns keep using startMs. */
/** City of an arena-tour show: the second '·' part of its Korean line ('아레나 투어 FINAL · 아이치 DAY1 · 당일권 …' → '아이치'),
 *  so notes added after it (same-day tickets etc.) never turn into a city name. */
export const tourCity = (e: CsEvent) => (e.ko.split('·')[1] ?? '').replace(/DAY\s*\d+/, '').trim()

export function byDayTime(a: CsEvent, b: CsEvent): number {
  return a.date.localeCompare(b.date) || (a.time ? 0 : 1) - (b.time ? 0 : 1) || (a.time ?? '').localeCompare(b.time ?? '')
}

export function startMs(e: CsEvent): number {
  return new Date(`${e.date}T${e.time ?? '00:00'}:00+09:00`).getTime()
}

/** Epoch ms of the end: the published end (past midnight → next day), else start + 3 h for timed events,
 *  else the next JST midnight for all-day ones. Used for calendar exports and 'hide once aired'. */
export function endMs(e: CsEvent): number {
  if (!e.time) return new Date(`${e.date}T00:00:00+09:00`).getTime() + 86400e3
  if (!e.end) return startMs(e) + 3 * 3600e3
  const t = new Date(`${e.date}T${e.end}:00+09:00`).getTime()
  return t > startMs(e) ? t : t + 86400e3
}

/** Happening right now: from the start until the published end — or, when no end is published, only for the
 *  first hour (we can't know the real end). Shared by the home ON AIR bar, schedule cards and the on-air strip. */
export function isOnNow(e: CsEvent, t: number): boolean {
  return !!e.time && startMs(e) <= t && t < (e.end ? endMs(e) : startMs(e) + 3600e3)
}
/** Label for something happening now: ON AIR for TV, NOW otherwise. */
export const nowWord = (e: CsEvent) => (e.cat === 'tv' ? 'ON AIR' : 'NOW')

function hash(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0
  return h.toString(36)
}

/** Minimal RFC5545 .ics for one event. */
const icsUtc = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
function vevent(e: CsEvent, stamp: string): string[] {
  const d = e.date.replace(/-/g, '')
  const esc = (s: string) => s.replace(/[\\;,]/g, (c) => '\\' + c)
  const lines = ['BEGIN:VEVENT', `UID:${d}-${hash(e.ja + (e.time ?? ''))}@custo`, `DTSTAMP:${stamp}`]
  if (e.time) {
    // explicit UTC so every calendar app places it correctly (no VTIMEZONE needed)
    lines.push(`DTSTART:${icsUtc(startMs(e))}`, `DTEND:${icsUtc(endMs(e))}`)
  } else {
    const next = new Date(`${e.date}T00:00:00Z`); next.setUTCDate(next.getUTCDate() + 1)
    lines.push(`DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next.toISOString().slice(0, 10).replace(/-/g, '')}`)
  }
  lines.push(`SUMMARY:${esc('CUTIE STREET · ' + e.ja)}`, `DESCRIPTION:${esc(e.ko + ' — ' + e.url)}`)
  if (e.venue) lines.push(`LOCATION:${esc(e.venue)}`)
  // reminders (RFC 5545 VALARM): a day before and an hour before; all-day items at 09:00 the day before
  const alarm = (trigger: string, when: string) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(`${when} · CUTIE STREET · ${e.ja}`)}`, `TRIGGER:${trigger}`, 'END:VALARM']
  if (e.time) lines.push(...alarm('-P1D', '내일'), ...alarm('-PT1H', '1시간 뒤'))
  else lines.push(...alarm('-PT15H', '내일'))
  lines.push(`URL:${e.url}`, 'END:VEVENT')
  return lines
}
/** One calendar file for one or many events. */
export function toIcs(e: CsEvent | CsEvent[], feed = false): string {
  const list = Array.isArray(e) ? e : [e]
  const stamp = icsUtc(Date.now())
  // subscription feed (/cutiestreet.ics, written at build): ask calendar apps to re-fetch every 6 h, matching the today update
  const head = feed ? ['METHOD:PUBLISH', 'X-WR-CALDESC:CUTIE STREET 공식 일정 (비공식 팬허브 Custo · 공식 사이트 기준\\, 6시간마다 확인)', 'X-WR-TIMEZONE:Asia/Tokyo', 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H'] : []
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//custo//cutie street fan hub//KO', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:CUTIE STREET (Custo)', ...head,
    ...list.flatMap((x) => vevent(x, stamp)), 'END:VCALENDAR'].map(fold).join('\r\n')
}
/** RFC 5545 §3.1: lines over 75 octets continue on the next line after CRLF + space (split on whole UTF-8 characters). */
function fold(line: string): string {
  const enc = new TextEncoder()
  if (enc.encode(line).length <= 75) return line
  const out: string[] = []
  let cur = '', n = 0, max = 75
  for (const ch of line) {
    const b = enc.encode(ch).length
    if (n + b > max) { out.push(cur); cur = ''; n = 0; max = 74 } // continuation lines start with a space
    cur += ch; n += b
  }
  out.push(cur)
  return out.join('\r\n ')
}

export function googleCalUrl(e: CsEvent): string {
  const d = e.date.replace(/-/g, '')
  let dates: string
  if (e.time) {
    const s = new Date(startMs(e)), en = new Date(endMs(e))
    const f = (x: Date) => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
    dates = `${f(s)}/${f(en)}`
  } else {
    const next = new Date(`${e.date}T00:00:00Z`); next.setUTCDate(next.getUTCDate() + 1)
    dates = `${d}/${next.toISOString().slice(0, 10).replace(/-/g, '')}`
  }
  const p = new URLSearchParams({ action: 'TEMPLATE', text: `CUTIE STREET · ${e.ja}`, dates, details: `${e.ko}\n${e.url}`, location: e.venue ?? '' })
  return `https://calendar.google.com/calendar/render?${p}`
}
