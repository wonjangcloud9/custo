// Hand-picked "today" highlights that don't come from the official feeds (e.g. appearances on
// other artists' channels). Every item must be verified (oEmbed / official description) — see ROADMAP.
export type HighlightKind = 'feature' | 'tv' | 'web' | 'press'
export interface Highlight {
  date: string // YYYY-MM-DD (JST) — the day it appeared
  kind: HighlightKind
  title: string // original title
  ko: string // Korean one-liner
  url: string
  video?: string // YouTube id → thumbnail
  source: string // where it was verified
}

export const highlights: Highlight[] = [
  {
    date: '2026-12-28', kind: 'press',
    title: 'CUTIE STREET、1月18日に韓国デビュー決定　デビューシングル『두근뚜근?』（すきどき？）予約開始',
    ko: '한국 데뷔 싱글 「두근뚜근?」 예약 시작 — 1/18 발매, 포토북과 디지팩 2종이에요. 1/17 팬사인회 응모도 열렸어요',
    url: 'https://prtimes.jp/main/html/rd/p/000000994.000017258.html',
    source: '아소비시스템 보도자료 2026/12/28',
  },
  {
    date: '2026-12-28', kind: 'press',
    title: '【紅白リハ】CUTIE STREET “道”がつながった1年の締めくくりに夢の紅白「踊りまくってほしいです！」',
    ko: '홍백 리허설 인터뷰 — 올해의 한자는 「道」, 2027년 목표는 「톱 오브 더 톱」이에요',
    url: 'https://www.tvlife.jp/music/824494',
    source: 'TV LIFE web 2026/12/28',
  },
  {
    date: '2026-12-28', kind: 'press',
    title: '「かわいいだけじゃだめですか？」CUTIE STREET、紅白初出場までの快進撃！　今年は韓国でもブレイク',
    ko: '홍백 첫 출장까지의 길을 돌아본 칼럼 — 작년에 못 나가 분했다는 에미루의 말, ILLIT와 함께 나가서 기쁘다는 카나의 말도 실렸어요',
    url: 'https://www.crank-in.net/column/196727/1',
    source: '크랭크인! 2026/12/28',
  },
  {
    date: '2026-12-27', kind: 'feature',
    title: '【人格】これは車ではなく、遊園地の乗り物です。 #PARTYTIME',
    ko: '「이건 차가 아니라 유원지 놀이기구예요」 — 핸들을 잡은 카나의 「PARTY TIME」 쇼츠',
    url: 'https://www.youtube.com/shorts/N-_JZq4sfjM', video: 'N-_JZq4sfjM',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/27 공개',
  },
  {
    date: '2026-12-27', kind: 'feature',
    title: 'ノンストップで9曲⁉️ #CDJ2627',
    ko: '카운트다운 재팬 세트리스트 공개 — 「キュートなキューたい」부터 「Top of the top」까지 9곡 논스톱',
    url: 'https://www.youtube.com/shorts/VsogbUAYMD8', video: 'VsogbUAYMD8',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/27 공개',
  },
  {
    date: '2026-12-26', kind: 'feature',
    title: '【レコ大】ILLITさん『It’s Me』を踊らせて頂きました by 板倉可奈・佐野愛花',
    ko: '카나·아이카가 춘 ILLIT 「It’s Me」 — 12/30 레코드대상 생방송을 앞두고 올라왔어요',
    url: 'https://www.youtube.com/shorts/bVEUZTGiT5o', video: 'bVEUZTGiT5o',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/26 공개',
  },
  {
    date: '2026-12-26', kind: 'feature',
    title: '昨日からずっと、待ってるよ #ふりあいのふれあい',
    ko: '크리스마스 다음 날 아침에 올라온 공식 쇼츠 — 「어제부터 계속 기다리고 있어」',
    url: 'https://www.youtube.com/shorts/UOcYlm2zdaE', video: 'UOcYlm2zdaE',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/26 공개',
  },
  {
    date: '2026-12-25', kind: 'feature',
    title: '【レコ大】M!LKさん『好きすぎて滅！』を踊らせて頂きました by 桜庭遥花・真鍋凪咲',
    ko: '하루카·나기사가 춘 M!LK 「好きすぎて滅！」 — 12/30 레코드대상 생방송을 앞두고 올라왔어요',
    url: 'https://www.youtube.com/shorts/cKRi-PZj2zc', video: 'cKRi-PZj2zc',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/25 공개',
  },
  {
    date: '2026-12-25', kind: 'feature',
    title: '【Debut in KOREA】2027/1/18 #原宿から世界へ',
    ko: '한국 데뷔 발표 — 2027년 1월 18일이에요. 크리스마스 아침에 공식 쇼츠로 알려졌어요',
    url: 'https://www.youtube.com/shorts/qXtc5-e7X-w', video: 'qXtc5-e7X-w',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/25 공개',
  },
  {
    date: '2026-12-25', kind: 'press',
    title: '『第77回NHK紅白歌合戦』曲順発表　紅組トップバッターはCUTIE STREET、大トリはMrs. GREEN APPLEに',
    ko: '홍백 곡 순서 발표 — 큐스트가 홍조 첫 순서예요. 후반에는 ILLIT와 「キュートなキューたい」로 한 번 더 나와요',
    url: 'https://realsound.jp/2026/12/post-2628083.html',
    source: 'Real Sound 2026/12/25 (NHK 발표 곡 순서)',
  },
  {
    date: '2026-12-23', kind: 'tv',
    title: '第77回NHK紅白歌合戦 オープニング企画『こえていこう、歌とともに。』SPメドレー',
    ko: '홍백 오프닝에도 나와요 — 큐스트가 ILLIT, &TEAM, BE:FIRST 등과 YOASOBI 「アイドル」를 함께 불러요 (12/31 19:20 시작)',
    url: 'https://www.nhk.or.jp/kouhaku/topics77/topics_20261223-1.html',
    source: 'NHK 紅白 공식 사이트 12/23 발표',
  },
  {
    date: '2026-12-21', kind: 'press',
    title: '관광공사, 日 아이돌과 한국여행 캠페인…젊은 관광객 공략',
    ko: '큐스트가 한국관광공사의 「한국여행 큐티 서포터」가 됐어요 — 경복궁·은평한옥마을을 다닌 한국 Vlog 2편이 캠페인 영상이에요',
    url: 'https://www.yna.co.kr/view/AKR20261221021200030', video: 'LoM6aR6s71s',
    source: '연합뉴스 2026/12/21 · VISITKOREA 일본어 특집 페이지',
  },
  {
    date: '2026-12-20', kind: 'feature',
    title: 'とある撮影の合間〜♪ 🩷桜庭遥花 🧡川本笑瑠 💛古澤里紗 #BOYNEXTDOOR #12378_challenge #CUTIESTREET #きゅーすと',
    ko: '하루카·에미루·리사가 촬영 중간에 춘 BOYNEXTDOOR 「#12378」 챌린지 — 11/23에 이은 두 번째예요',
    url: 'https://www.youtube.com/shorts/Wacj19tFLW0', video: 'Wacj19tFLW0',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/20 공개',
  },
  {
    date: '2026-12-18', kind: 'press',
    title: '『第77回NHK紅白歌合戦』曲目決定 Ado、Mrs. GREEN APPLE、M!LK、きゃりーぱみゅぱみゅらメドレー披露',
    ko: '홍백 곡목 발표 — 큐스트는 데뷔곡 「かわいいだけじゃだめですか？」로 12/31 첫 홍백 무대에 서요 (곡 순서는 아직)',
    url: 'https://realsound.jp/2026/12/post-2620473.html',
    source: 'Real Sound 2026/12/18 (NHK 발표 곡목 일람)',
  },
  {
    date: '2026-12-18', kind: 'press',
    title: '『Mステ SUPER LIVE』全60組出演者＆楽曲を一挙解禁　STARTO勢名曲コラボメドレーも【一覧あり】',
    ko: '12/25 M스테 SUPER LIVE 곡 발표 — KAWAII LAB. 5개 그룹이 SP 메들리로 한 무대, 큐스트 곡은 「큐트한 큐-타이」',
    url: 'https://nishispo.nishinippon.co.jp/article/1067252',
    source: '西スポWEB OTTO! 2026/12/18 (출연 60팀 곡 일람)',
  },
  {
    date: '2026-12-18', kind: 'press',
    title: 'ふるっぱー月足天音 ＆ きゅーすと佐野愛花、サンタ衣装で小池都知事と点灯式',
    ko: '아이카가 FRUITS ZIPPER 츠키아시 아마네와 산타 의상으로 오다이바 「TokyoBay Light Wish」 오프닝 세리머니 점등식에 참석 (도쿄도지사와 함께)',
    url: 'https://www.youtube.com/watch?v=mYxoXVO2HYA', video: 'mYxoXVO2HYA',
    source: 'vois 공식 YouTube 12/18 · WEBザテレビジョン thetv.jp/news/detail/1469628/',
  },
  {
    date: '2026-12-18', kind: 'press',
    title: 'CUTIE STREET板倉可奈「家ではかわいいデコレーション担当」　FRUITS ZIPPER櫻井優衣らと「KAWAII LAB.」オープニングセレモニーに登場',
    ko: '카나·하루카가 시부야 미야시타 파크 「Merry KAWAII X\'mas」 오프닝 세리머니에 올라 크리스마스 트리 숲을 점등 — 이벤트는 12/25까지, 입장 무료',
    url: 'https://www.youtube.com/watch?v=LJ0VMAgDGDg', video: 'LJ0VMAgDGDg',
    source: 'MANTAN TV 공식 YouTube 12/18 · 아소비시스템 보도자료 PR TIMES 000000984',
  },
  {
    date: '2026-12-17', kind: 'tv',
    title: '【モニタリング出演中🌈】透明カラオケBOX全国大会にサプライズ登場‼️‼️ どうだった可奈？？👀👀 #かわいいだけじゃだめですか？ #CUTIESTREET #きゅーすと',
    ko: 'TBS 「모니터링」 방송 중 올라온 공식 쇼츠 — 「투명 노래방 BOX」 전국 대회에 깜짝 등장한 날',
    url: 'https://www.youtube.com/shorts/QPZI9Coc1bw', video: 'QPZI9Coc1bw',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/17 공개',
  },
  {
    date: '2026-12-16', kind: 'feature',
    title: '女の子達、撮影の裏側 | 소녀들의 촬영 현장 뒷이야기#キュートなキューたい #CUTIESTREET #きゅーすと#포켓몬스터  #포켓몬애니메이션 #원더보야지',
    ko: '한국어 자막이 붙은 공식 쇼츠 — 「큐트한 큐-타이」 한국어 버전(재능TV 「포켓몬스터: 원더보야지」 엔딩) 촬영 현장 뒷이야기 · 같은 날 「ご褒美しよっ！」 MV 메이킹(25분)도 공개',
    url: 'https://www.youtube.com/shorts/FGo2a_-UL3E', video: 'FGo2a_-UL3E',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/16 공개',
  },
  {
    date: '2026-12-15', kind: 'feature',
    title: '韓国語で歌っています🌈🎤 우리는 한국어로 노래하고 있습니다🌈🎤#キュートなキューたい #CUTIESTREET #きゅーすと#포켓몬스터  #포켓몬애니메이션 #원더보야지',
    ko: '「큐트한 큐-타이」 한국어 버전 「동글동글 동글이」를 부르는 공식 쇼츠 — 재능TV 「포켓몬스터: 원더보야지」 엔딩 곡이에요',
    url: 'https://www.youtube.com/shorts/1DrDRKfczD4', video: '1DrDRKfczD4',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/15 공개',
  },
  {
    date: '2026-12-14', kind: 'tv',
    title: '【CDTV⚡️🧪】観てくれましたか👀👀 #CUTIESTREET #きゅーすと #PARTYTIME #カワラボ',
    ko: 'CDTV 크리스마스 LOVE SONG Fes. 방송 후 공식 쇼츠 — 「CHU CHU CHU 연구중!」 지상파 첫 무대, 다음 주 12/21 CDTV에서는 「큐트한 큐-타이」',
    url: 'https://www.youtube.com/shorts/HvitG1iyn1o', video: 'HvitG1iyn1o',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/14 공개',
  },
  {
    date: '2026-12-11', kind: 'feature',
    title: '【決定】㊗️🎉日本レコード大賞で #キュートなキューたい 歌唱します🎉㊗️ #CUTIESTREET #きゅーすと',
    ko: '12/30 일본 레코드대상 무대 확정 — 특별국제음악상 수상과 함께 「큐트한 큐-타이」를 불러요 (TBS 생방송 17:30~, 출연 시각은 미발표)',
    url: 'https://www.youtube.com/shorts/PcU9tS2z_tw', video: 'PcU9tS2z_tw',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/11 공개',
  },
  {
    date: '2026-12-11', kind: 'web',
    title: 'Bright Room NEON #NEON #真鍋凪咲 🟪 #板倉可奈 🟩 #CUTIESTREET #A2OLITE',
    ko: '공식 쇼츠 — 나기사·카나의 A2O LITE 「NEON」 챌린지 \'Bright Room\' 버전 (12/9 편에 이어 두 번째)',
    url: 'https://www.youtube.com/shorts/jsD58RVeGsk', video: 'jsD58RVeGsk',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/11 공개',
  },
  {
    date: '2026-12-10', kind: 'web',
    title: 'Hard Work #増田彩乃 #桜庭遥花 #CUTIESTREET #NEON #A2OLITE',
    ko: '공식 쇼츠 — 아야노·하루카의 A2O LITE 「NEON」 챌린지 (어제 나기사·카나 편에 이어 두 번째) · 지금까지의 K-pop 챌린지 쇼츠 45편은 「큐스트 in KOREA」 페이지에 모았어요',
    url: 'https://www.youtube.com/shorts/h75KEuXe9iY', video: 'h75KEuXe9iY',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/10 공개',
  },
  {
    date: '2026-12-09', kind: 'web',
    title: 'NEON #NEON #真鍋凪咲 #板倉可奈 #CUTIESTREET #A2OLITE ／ 【🟥】#REDRED #CORTIS #CUTIESTREET',
    ko: '공식 쇼츠 두 편 — 나기사·카나의 A2O LITE 「NEON」 챌린지(이틀 만에 56만 회) + 8명 전원의 CORTIS 「REDRED」 챌린지',
    url: 'https://www.youtube.com/shorts/1sm6LGAAciU', video: '1sm6LGAAciU',
    source: 'CUTIE STREET 공식 YouTube 쇼츠 · 12/9 공개 (REDRED: youtube.com/shorts/OwshuQ0lyUY · 조회수 12/10 기준)',
  },
  {
    date: '2026-12-09', kind: 'press',
    title: 'ONE N\u2019 ONLY、週間音楽ランキング2冠 自己最高週間ポイントで合算アルバム1位',
    ko: '오리콘 주간 차트(12/14付 · 11/30–12/6) — 「CUTIE LAND」 주간 앨범 2위(172,961장) · 합산 앨범 2위(174,174PT)! 합산 앨범 TOP3는 그룹 처음이에요',
    url: 'https://www.cdjournal.com/news/one-n-only/131829',
    source: 'CDJournal 뉴스 2026/12/09 13:38 · 오리콘 순위 페이지 rank/ja/w/2026-12-14 · rank/coa/w/2026-12-14 (12/9 19:30 확인)',
  },
  {
    date: '2026-12-07', kind: 'press',
    title: '【ビルボード】ONE N\' ONLY『MEGA GOLDEN』23.5万枚でアルバム・セールス首位獲得 CUTIE STREET／&TEAMが続く',
    ko: 'Billboard JAPAN 주간 앨범 판매 — 「CUTIE LAND」 첫 주(11/30–12/6) 198,871장으로 2위! 그룹 첫 앨범의 첫 주 성적이에요',
    url: 'https://www.billboard-japan.com/d_news/detail/168164',
    source: 'Billboard JAPAN 뉴스 2026/12/07 18:50',
  },
  {
    date: '2026-12-07', kind: 'press',
    title: '『うたコン 紅白SP』初出場のモナキ・CUTIE STREET歓喜の瞬間に密着',
    ko: '12/8(화) 19:57 NHK 「우타콘」 홍백 스페셜 생방송 — 큐티스트리트 스튜디오 출연 + 홍백 첫 출장 발표 회견 밀착 · 방송 중 홍백 관련 새 발표도 예고',
    url: 'https://www.thefirsttimes.jp/news/0000932999/',
    source: 'THE FIRST TIMES · 音楽ナタリー · WEBザテレビジョン 2026/12/07',
  },
  {
    date: '2026-12-06', kind: 'press',
    title: 'Billboard JAPAN 2026年 年間チャート発表',
    ko: 'Billboard JAPAN 2026 연간 차트 — 큐티스트리트 Artist 100 83위 · 3rd 싱글 「キュートなキューたい / ナイスだね」 연간 싱글 판매 20위 (집계 2025.11.24–2026.11.22)',
    url: 'https://www.billboard-japan.com/charts/detail?a=artist_year&year=2026',
    source: 'Billboard JAPAN 연간 차트 페이지 (artist_year · sales_year 2026) · 특집 special/detail/5544',
  },
  {
    date: '2026-12-03', kind: 'press',
    title: '【先ヨミ】CUTIE STREET『CUTIE LAND』17.4万枚で現在アルバム首位 ONE N\' ONLYが僅差で追う',
    ko: 'Billboard JAPAN 先ヨミ — 「CUTIE LAND」 발매 첫 3일(11/30–12/2) 174,837장으로 앨범 판매 현재 1위! 최종 주간 결과는 12/7 발표',
    url: 'https://www.billboard-japan.com/d_news/detail/168037',
    source: 'Billboard JAPAN 뉴스 2026/12/03 19:30',
  },
  {
    date: '2026-11-21', kind: 'web',
    title: '【裏側密着】ランウェイでとんでもないことが起きました…CUTIE STREETとのマル秘コラボも！',
    ko: 'TVQ 규슈 오카다 모모카 아나운서의 KAWAII LAB. COLLECTION(기타큐슈) 무대 뒤 밀착 — 큐티스트리트와의 비밀 콜라보도!',
    url: 'https://www.youtube.com/watch?v=JQV5Xi0av4M', video: 'JQV5Xi0av4M',
    source: '岡田桃佳アナの【モモック】チャンネル (TVQ 공식 아나운서 페이지 tvq.co.jp/ana 에 링크된 채널 · 설명란 #cutiestreet)',
  },
  {
    date: '2026-11-19', kind: 'web',
    title: 'オトバズ収録現場に10時間密着したら…チョコプラ、CUTIE STREET、マルシィ、GENERATIONS、こっちのけんと、ICEx、GENTA YAMAGUCHI、ME:Iに遭遇しました…#281',
    ko: '키타야마 히로미츠가 「オトバズ」 녹화 현장 10시간 밀착 — 큐티스트리트도 등장!',
    url: 'https://www.youtube.com/watch?v=C3lx7V1_L2s', video: 'C3lx7V1_L2s',
    source: '北山宏光 공식 채널 @k_hiro_mitsu917 (TOBE 공식 채널 설명란에 기재된 핸들)',
  },
  {
    date: '2026-11-17', kind: 'feature',
    title: '[MV] YENA (최예나)_사쿠란보 (Sakuranbo) : J-POP REMAKE Vol.5',
    ko: '최예나 「사쿠란보」 J-POP 리메이크 MV에 큐티스트리트 출연!',
    url: 'https://www.youtube.com/watch?v=S5dTQf2y3iA', video: 'S5dTQf2y3iA',
    source: '동네친구 강나미 공식 채널 (설명란 #큐티스트리트 #CUTIESTREET)',
  },
]

export const kindMeta: Record<HighlightKind, { ko: string; emoji: string; ico: string }> = {
  feature: { ico: 'sparkle', ko: '출연', emoji: '🌟' },
  tv: { ico: 'tv', ko: 'TV', emoji: '📺' },
  web: { ico: 'globe', ko: '웹', emoji: '🌐' },
  press: { ico: 'news', ko: '기사', emoji: '📰' },
}
