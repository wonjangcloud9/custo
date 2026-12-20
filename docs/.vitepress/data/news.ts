// Official news digest with Korean summaries.
// Source: https://cutiestreet.asobisystem.com/news/1 (titles in `ja`, lightly shortened) — refreshed by the loop.
// The Kohaku item links to 音楽ナタリー because the official post is FC-members-only.
// The Record Award item links to TBS's own award list; the group's own post came on 2026-12-01 as schedule entry news/detail/98224 (linked from the 12/30 event).
// Korean text summarizes the official title only; details live on the linked official page.

export type NewsTag = 'ticket' | 'event' | 'release' | 'tv' | 'info'
export interface News {
  date: string; ja: string; ko: string; tag: NewsTag; url: string; internal?: string
  /** when a fan action closes (JST, 'YYYY-MM-DDTHH:MM'), copied from the official post's 受付期間 — feeds the home '마감 임박' strip */
  deadline?: string
  /** when a fan action opens (JST, 'YYYY-MM-DDTHH:MM'), e.g. a ticket pre-sale — the home digest lists it on that day as '접수 시작' (uses `dl` as its name) */
  opens?: string
  /** short name for that action, e.g. '하루카 생탄제 FC 선행' */
  dl?: string
  /** what opens — '접수' (default) or e.g. '판매'. A date-only `opens` ('YYYY-MM-DD', a sale that starts that day) reads '오늘부터 판매' and links to `internal` */
  openWord?: string
}

const O = 'https://cutiestreet.asobisystem.com'
export const news: News[] = [
  // news/detail/100021 (news p1, read 2026-12-20 04:00): item list is an image on the post; payment = cash / au PAY·PayPay / cards / IC
  { date: '2026-12-18', tag: 'event', ja: '12/27（日）「COUNTDOWN JAPAN 26/27」CUTIE STREET 物販情報', ko: '12/27(일) 카운트다운 재팬 26/27 굿즈 판매 안내 · 마쿠하리 멧세 아티스트 굿즈 매장 9:30~20:00 · 큐스트 무대는 GALAXY STAGE 13:10~ · 현금·PayPay·카드·교통계 IC 결제 가능 · 품목·구매 수량 제한은 공식 페이지 이미지 참고', url: `${O}/news/detail/100021`, internal: '/schedule/' },
  // NHK announced the 紅白 song list on 2026-12-18 (Real Sound's list read 12/19 01:10; also asahi / mainichi). Order and halves not out yet.
  { date: '2026-12-18', tag: 'tv', ja: '『第77回NHK紅白歌合戦』曲目決定　CUTIE STREETは「かわいいだけじゃだめですか？」（Real Sound）', ko: '12/31 홍백가합전 곡목 발표 · 큐스트는 데뷔곡 「かわいいだけじゃだめですか？」로 첫 홍백 무대 · 같은 소속사 FRUITS ZIPPER는 「はちゃめちゃわちゃライフ！」, 캬리 파뮤파뮤는 2곡 메들리 · 곡 순서는 미발표', url: 'https://realsound.jp/2026/12/post-2620473.html', internal: '/kohaku/' },
  // Mステ SUPER LIVE 2026 (12/25): songs for all 60 acts, 2026-12-18 — KAWAII LAB.（FRUITS ZIPPER・CANDY TUNE・SWEET STEADY・CUTIE STREET・MORE STAR）
  // 「KAWAII LAB.SPメドレー『わたしの一番かわいいところ・倍倍FIGHT!・SWEET STEP・キュートなキューたい・もっと、キラッと』」. Timetable not out.
  { date: '2026-12-18', tag: 'tv', ja: '『Mステ SUPER LIVE』全60組出演者＆楽曲を一挙解禁　KAWAII LAB.は5組でSPメドレー（西スポWEB OTTO!）', ko: '12/25 M스테 SUPER LIVE 출연 60팀의 곡 발표 · KAWAII LAB. 5개 그룹이 「KAWAII LAB. SP 메들리」로 한 무대 — 큐스트 곡은 「큐트한 큐-타이」 · 출연 시각은 미발표', url: 'https://nishispo.nishinippon.co.jp/article/1067252', internal: '/year-end/' },
  // news/detail/99908 (Dec schedule list, read 2026-12-19); second line-up round 12/18: thefirsttimes.jp/news/0000940280/ (Harajuku 'jack' with ハラカド・オモカド)
  { date: '2026-12-18', tag: 'tv', ja: '日本テレビ『発表！今年イチバン聴いた歌〜年間ミュージックアワード 2026〜』出演決定', ko: '12/28(월) 17:30~22:54 니혼TV 「발표! 올해 가장 많이 들은 노래 ~연간 뮤직 어워드 2026~」 출연 결정 · 캬리 파뮤파뮤·FRUITS ZIPPER와 함께 하라주쿠를 점령하는 하루뿐인 스페셜 스테이지 · 가창곡은 미발표', url: `${O}/news/detail/99908`, internal: '/year-end/' },
  // ASOBISYSTEM press release (PR TIMES 000000984, 2026-12-18 21:50): opening ceremony with seven members of four groups — CUTIE STREET: 板倉可奈・桜庭遥花
  { date: '2026-12-18', tag: 'event', ja: 'KAWAII LAB.のクリスマスイベント「Merry KAWAII X\'mas」が本日開幕！4グループから7名のメンバーが登壇し、クリスマスツリーの森を点灯！（アソビシステム プレスリリース）', ko: '「Merry KAWAII X\'mas」 12/18 개막 · 오프닝 세리머니에 큐스트 카나·하루카 등 4개 그룹 7명이 올라 크리스마스 트리 숲을 점등 · 시부야 미야시타 파크에서 12/25까지, 입장 무료 · 소원 오너먼트 500엔 · 오너먼트 만들기 1,500엔 · 리스 만들기 2,500엔', url: 'https://prtimes.jp/main/html/rd/p/000000984.000017258.html', internal: '/schedule/' },
  // live_information/detail/48842 (May 2027 schedule list, read 2026-12-19); the festival's first line-up (26 acts) came on 2026-12-17
  { date: '2026-12-17', tag: 'event', ja: '『JAPAN JAM 2027』出演決定', ko: '2027.5.1(토) 지바시 소가 스포츠 공원 「JAPAN JAM 2027」 출연 결정 · 3년 연속 출연 · 출연 시각은 미발표', url: `${O}/live_information/detail/48842`, internal: '/schedule/' },
  // news/detail/99793 (Dec schedule list, read 2026-12-19): MAGAZINE, on sale 12/17(木)
  { date: '2026-12-17', tag: 'info', ja: '『LARME 071 Winter2027』桜庭遥花 掲載', ko: '12/17 발매 잡지 「LARME 071 Winter2027」에 하루카 등장 · 《SWEET TEXTURES》 기획, 나가하마 히로나와 함께 촬영', url: `${O}/news/detail/99793`, internal: '/members/haruka' },
  // Host-side sale step for the 3/17 two-man (schedule detail 47809): not posted on the group's site — LDH's notice gene.exfamily.jp/s/ldh04/news/detail/251192, re-read 2026-12-20 12:40.
  { date: '2026-12-16', tag: 'ticket', ja: 'GENERATIONS TWO MAN LIVE 2027 "OFF WE GO!!" ローソンチケット先行・ticketbook先行（主催 LDH 告知）', ko: '3/17(수) GENERATIONS 투맨 라이브(Zepp Haneda) 로손 티켓·ticketbook 선행 추첨 12/16 15:00–12/20 23:00 · 1회 4장까지 · 전석 자유 12,100엔+드링크 · 다음은 일반 선행 12/30, 일반 발매 2027.2.13 (주최 LDH 공지 기준)', url: 'https://gene.exfamily.jp/s/ldh04/news/detail/251192', internal: '/schedule/', deadline: '2026-12-20T23:00', dl: 'GENERATIONS 투맨 라이브(3/17) 로손·ticketbook 선행' },
  // live_information/detail/48783 (Mar 2027 schedule list, read 2026-12-19); TGC's own announcement 2026-12-16 (girlswalker.com/archives/331985/)
  { date: '2026-12-16', tag: 'event', ja: '『第44回 マイナビ 東京ガールズコレクション 2027 SPRING/SUMMER』出演決定', ko: '2027.3.6(토) 국립 요요기 경기장 제1체육관 「마이나비 TGC 2027 S/S」 출연 결정 · KAWAII LAB. 5주년 기념, 5개 그룹이 함께 서는 하루뿐인 스페셜 스테이지 · 개장 12:00 / 개연 14:00 · 다음 날 3/7 IRC도 같은 곳', url: `${O}/live_information/detail/48783`, internal: '/schedule/' },
  // news/detail/99671 (Dec schedule list, 2026-12-15)
  { date: '2026-12-15', tag: 'tv', ja: '増田彩乃 TBSテレビ『ラヴィット！』出演決定', ko: '12/17(목) 8:00~9:55 TBS 아침 방송 「라빗!」에 아야노 첫 출연', url: `${O}/news/detail/99671`, internal: '/members/ayano' },
  // live_information/detail/48770 · 48771 · 48776 (Dec schedule list, 2026-12-15); Risa's 48775 was the same day 15:00
  { date: '2026-12-15', tag: 'event', ja: '佐野愛花・板倉可奈 生誕オンライン特典会／クリスマス オンライン特典会 開催決定', ko: '온라인 특전회 3건 결정 · 12/17(목) 12:30 크리스마스 (2026 크리스마스 의상) · 12/22(화) 15:30 아이카 · 18:00경 카나 생탄 기념 (생탄 의상) · 아이카·카나 상품은 SUKISUKI SHOP에서 12/16(수) 23:59까지 · 리사 생탄 특전회는 12/15 15:00 진행', url: `${O}/live_information/detail/48770`, internal: '/schedule/', deadline: '2026-12-16T23:59', dl: '아이카·카나 생탄 온라인 특전회 상품 접수' },
  // news/detail/99590 (Dec schedule list, 2026-12-15): 12/21(月)18:00〜22:00 live, song キュートなキューたい
  { date: '2026-12-15', tag: 'tv', ja: 'TBSテレビ『CDTV ライブ！ライブ！クリスマス年間ランキングFes.』出演決定', ko: '12/21(월) 18:00~22:00 TBS 「CDTV 라이브! 라이브! 크리스마스 연간 랭킹 페스」 출연 결정 · 4시간 생방송에서 「큐트한 큐-타이」 무대 (12/14 LOVE SONG Fes.에 이어 2주 연속 CDTV)', url: `${O}/news/detail/99590`, internal: '/year-end/' },
  // live_information/detail/48719 (schedule entry, 2026-12-14): YOAKE SPACE member lottery https://x.gd/cTrHk until 12/31(木) 23:59, app sign-up required
  { date: '2026-12-14', tag: 'ticket', ja: '『第5回 IDOL RUNWAY COLLECTION 2027 SPRING/SUMMER Supported by TGC』出演決定', ko: '2027.3.7(일) 국립 요요기 경기장 제1체육관 「아이돌 런웨이 컬렉션 2027 S/S」 출연 결정 · 라이브와 이날만의 런웨이 · 개장 11:00 / 개연 12:00 · YOAKE SPACE 앱 회원 선행 추첨 12/31(목) 23:59까지 (앱 회원 가입 필요)', url: `${O}/live_information/detail/48719`, internal: '/schedule/', deadline: '2026-12-31T23:59', dl: '아이돌 런웨이 컬렉션(3/7) 앱 회원 선행' },
  // PR TIMES 000000980 (2026-12-11 19:00): KAWAII LAB. 5th project 「5EVER KAWAII」 — site kawaiilab-5th.com; single CD 4/7 with release events (CS: 2/23 ベルサール渋谷ガーデン B1F with SWEET STEADY);
  // BEST ALBUM vinyl 2/10 (limited); KAWAII LAB. × TOWER RECORDS CAFE in Shibuya/Nagoya/Umeda (dates TBA; pre-ordering at a store gives a cafe lottery serial); KAWAII LAB. MUSEUM in Harajuku, mid-Feb 2027
  { date: '2026-12-11', tag: 'release', ja: 'TEAM KAWAII LAB. 1stシングルCD『5EVER KAWAII♡』発売決定　KAWAII LAB. 5周年特設サイトもオープン（アソビシステム プレスリリース）', ko: 'KAWAII LAB. 5주년 프로젝트 「5EVER KAWAII」 시작 · 5개 그룹 합동 싱글 CD 2027.4.7 발매 (큐스트 곡도 수록) · 큐스트 대특전회 2/23 시부야 · 베스트 앨범 LP 2/10 한정 발매 · 타워레코드 콜라보 카페(시부야·나고야·우메다) · 하라주쿠 「KAWAII LAB. MUSEUM」 2월 중순 오픈', url: 'https://prtimes.jp/main/html/rd/p/000000980.000017258.html', internal: '/schedule/' },
  // live_information/detail/48559 (schedule entry, 2026-12-10): ぴあ 最速先行 lottery w.pia.jp/t/piafes/ until 12/21(月) 23:59; festival site piafes.com/okinawa
  { date: '2026-12-10', tag: 'ticket', ja: '『ぴあふぇす in OKINAWA 2027〜琉球海遊祭〜』出演決定&最速先行受付開始', ko: '2027.4.17(토) 오키나와 「피아페스 in OKINAWA 2027 ~류큐 카이유사이~」 출연 결정 · 해변 옆 야외 공연장(AEC 오픈에어 시어터 기노완) · 티켓 피아 최속 선행 추첨 12/21(월) 23:59까지', url: `${O}/live_information/detail/48559`, internal: '/schedule/', deadline: '2026-12-21T23:59', dl: '피아페스 오키나와 최속 선행' },
  // 98742 (2026-12-08, FC post): Mステ SUPER LIVE 2026 studio-audience call — live 12/25 16:30–23:10 at 幕張メッセ イベントホール (doors 15:00, seat exchange 11:30–14:30),
  // paid-FC members only, 18+, lottery, entries until 12/13 23:59; winners get a postcard (sent 12/18). One win across the KAWAII LAB. groups' calls.
  { date: '2026-12-08', tag: 'tv', ja: '【CUTIE STREET OFFICIAL FANCLUB】テレビ朝日系「ミュージックステーションSUPER LIVE 2026」出演決定！＆番組観覧募集！', ko: '12/25 M스테 SUPER LIVE 2026 방청 모집 · 마쿠하리 멧세 이벤트홀 생방송 16:30–23:10 (KAWAII LAB. 5개 그룹 출연) · 유료 FC 회원 본인만, 만 18세 이상 · 추첨 응모 12/13 23:59까지 · 당첨은 엽서 발송(12/18 예정)으로 알림 · 당일 좌석 교환 11:30–14:30, 사진 있는 신분증 원본 필요', url: `${O}/news/detail/98742`, internal: '/year-end/', deadline: '2026-12-13T23:59', dl: 'M스테 SUPER LIVE(12/25) 방청 모집 (유료 FC)' },
  // 98789 (2026-12-08): venue goods for the 12/12–13 Christmas SESSION. CUTIE STREET's lineup image (…/information/1351/ffc2ee6f47a4440ad1afeeddefdf694c.JPG, read 12/8 23:58) = items 35–46:
  // fan light ¥5,700, ボアマフラータオル ¥2,500 (new), member acrylic stands ¥1,500 (new), L-size photo sets ¥400 (new), random ornament acrylic key ring ¥1,000 (new), clear trading card ¥500 (new),
  // random trading card ¥200 (new), にゃんすと puffy sticker ¥1,200, fluffy multi case ¥2,200, OSHI API VEST ¥4,000, blanket ¥4,000, logo zip-up hoodie ¥8,500; plus the shared random capsules ¥500.
  // App pre-pay (会場受取): 12/12 show from 12/8 20:00, 12/13 show from 12/8 22:00, both until 12/10 23:59. Queue tickets in the app: 12/9 12:00 (12/12 show) / 12/9 20:00 (12/13 show).
  { date: '2026-12-08', tag: 'event', ja: '12/12(土)〜13(日)「KAWAII LAB. Christmas SESSION 2026」@有明アリーナ会場グッズ販売情報', ko: '12/12–13 크리스마스 세션(아리아케 아레나) 현장 굿즈 공개 · 큐스트 12종 — 새 상품은 보아 머플러 타월 2,500엔 · 멤버별 아크릴 스탠드 1,500엔 · 랜덤 오너먼트 아크릴 키홀더 1,000엔 · 트레이딩 카드 등 · 선행 판매 12일 11:00~ / 13일 10:30~ (서브 아레나) · KAWAII LAB. STORE 앱 사전 결제(현장 수령)는 12/10 23:59까지, 정리권은 12/9부터 앱에서 · 티켓 없어도 구매 가능', url: `${O}/news/detail/98789`, internal: '/schedule/', opens: '2026-12-08T20:00', deadline: '2026-12-10T23:59', dl: '크리스마스 세션 굿즈 앱 사전 결제 (현장 수령)' },
  // ASOBISYSTEM press release (PR TIMES 000000975, 2026-12-08 15:00) = KAWAII LAB. site news 98812; not on the group's own news page 1 as of 12/8 23:50.
  // Free entry; 12/18 18:00–21:00, 12/19–20 11:00–21:00, 12/21–25 11:00–20:00. Which members visit, and when, is not stated; goods lineup '決定次第'.
  // 『TEAM KAWAII LAB. HOLIDAY COLLECTION』 (digital, 12/12): track 04 = かわいいだけじゃだめですか？ HOLIDAY ver. ／ CUTIE STREET — kawaii-lab.lnk.to/TEAM_KAWAII_LAB_HOLIDAY_COLLECTION
  { date: '2026-12-08', tag: 'event', ja: 'KAWAII LAB.のクリスマスイベント『Merry KAWAII X\'mas』@MIYASHITA PARK 開催決定！', ko: 'KAWAII LAB. 크리스마스 이벤트 「Merry KAWAII X\'mas」 개최 결정 · 12/18–12/25 도쿄 시부야 미야시타 파크 잔디 광장 · 입장 무료 · 멤버 메시지 오너먼트로 꾸민 그룹별 트리, 포토 스폿, 한정 푸드·굿즈 · 5개 그룹 인기곡의 크리스마스 편곡 모음 「TEAM KAWAII LAB. HOLIDAY COLLECTION」 12/12 음원 공개 — 큐스트는 「かわいいだけじゃだめですか？ HOLIDAY ver.」', url: 'https://kawaiilab.asobisystem.com/news/detail/98812', internal: '/schedule/', opens: '2026-12-12', openWord: '음원 공개', dl: '「かわいいだけじゃだめですか？ HOLIDAY ver.」 (TEAM KAWAII LAB. HOLIDAY COLLECTION)' },
  // 98519 + 98516 (2026-12-04): day-of sales for the 12/6 Osaka mega-fansign. Ticket sale = 通常盤 (KLC-90016) only, parts 2/4/5 (print-cheki), members listed in ko; parts 1/3/6 are FC-only 2-shot (lottery, not sold here).
  // CD counter 9:00–18:30 (sale ends 20 min before each part's 受付終了 → part 5 = 16:50). Lottery: any of the three editions, 10:00–18:30, max 50 per checkout, 3 scratch cards per CD, no blanks.
  { date: '2026-12-04', tag: 'ticket', ja: '1stアルバム発売記念！12/6(日) CUTIE STREET大特典会＠インテックス大阪3号館の特典会参加券当日販売が決定！', ko: '12/6 오사카 대특전회 특전회 참가권 현장 당일 판매 결정 · 통상반 CD 구매 시 선착순 · 프린트 체키 전달회 2부(카나·나기사)·4부(미유·나기사)·5부(카나·미유·나기사)만 · CD 판매 9:00–18:30 예정 · 1·3·6부 투샷 체키는 FC 추첨 한정 · 신분증 원본 + SUKISUKI QR 필요', url: `${O}/news/detail/98519`, internal: '/schedule/', opens: '2026-12-06T09:00', openWord: '판매', deadline: '2026-12-06T16:50', dl: '오사카 대특전회 참가권 당일 판매 (현장)' },
  { date: '2026-12-04', tag: 'event', ja: 'CUTIE STREET大特典会＠インテックス大阪3号館にて特別抽選会開催決定！', ko: '12/6 오사카 대특전회 현장 특별 추첨회 · 「CUTIE LAND」 CD 1장당 스크래치 3장 + 멤버 포스트카드, 꽝 없음 · S상 TikTok 촬영회(80명)·A상 직필 사인 체키(80장)·B상 CUTIE LAND 스티커 · 10:00–18:30 예정 · 특전권 없어도 참여 가능 · 1회 계산 최대 50장', url: `${O}/news/detail/98516`, internal: '/schedule/' },
  // live_information/detail/48193 (schedule entry, 2026-12-02): 『ユニ春！ライブ 2027』 2/27 @ USJ — FC-only pre-sale from 12/23 18:00 (no end time in the post). Details: events.ts.
  { date: '2026-12-02', tag: 'ticket', ja: '『ユニ春！ライブ 2027』@ユニバーサル・スタジオ・ジャパン 出演決定', ko: '2027.2.27(토) 오사카 USJ 「유니하루! 라이브 2027」 출연 결정 · 작년에 이어 두 번째 · 11:15 시작 · 유료 FC 선행 12/23 18:00부터 · 일반 판매 2027.2.6 12:00', url: `${O}/live_information/detail/48193`, internal: '/schedule/', opens: '2026-12-23T18:00', dl: 'USJ 유니하루 라이브(2/27) FC 선행' },
  // 98137 (2026-12-01): venue goods for the 12/6 Osaka mega-fansign (the post's title says 12/6（土）, the lineup image says (sun) — 12/6 is a Sunday).
  // Item list + prices only in the lineup image (cloudfront …/information/1351/9ddd60e92bd0aac4e302e362ececebdb.jpg), read 12/1 20:40: FC-only T-shirt ¥4,500, OSHI API UNIFORM (kids) ¥6,500, 2nd Anniv. member trading-card set ¥2,400, にゃんすと sticker ¥1,200, random badges/cards ¥200–500 … No ticket needed to buy; cash or cashless, lump-sum only.
  { date: '2026-12-01', tag: 'event', ja: '12/6（日）CUTIE STREET 大特典会 物販情報', ko: '12/6 오사카 대특전회 현장 굿즈 13종 공개 · 판매 9:30–18:00 예정 · 티켓 없어도 구매 가능', url: `${O}/news/detail/98137`, internal: '/schedule/' },
  // 98056 (2026-11-30): release-week store campaign, 12/1–12/7 — costume displays at 16 stores (one member each, two costumes), live-photo panels at 31 stores,
  // TOWER RECORDS '推し店' / HMV / animate lotteries and message receipts; signed-poster entries (TOWER, HMV) until 12/14 23:59. Store lists per member: data/albumCampaign.ts → /cutie-land/#stores
  { date: '2026-11-30', tag: 'release', ja: '12/2発売 1stアルバム『CUTIE LAND』発売記念店頭キャンペーンが決定！', ko: '1st 앨범 「CUTIE LAND」 발매 기념 일본 매장 캠페인 결정 · 12/1–12/7 멤버별 의상 전시(16곳) + 투어 라이브 사진 패널전(31곳) · 타워레코드·HMV·애니메이트 사인 체키 추첨회, 멤버 메시지 영수증 · 사인 포스터 응모 12/14 23:59까지', url: `${O}/news/detail/98056`, internal: '/cutie-land/#stores', opens: '2026-12-01', openWord: '진행', dl: '앨범 발매 기념 매장 캠페인 (일본 타워레코드·HMV·애니메이트)' },
  // ASOBISYSTEM press release (PR TIMES 000000967, 2026-11-30 13:00) = KAWAII LAB. site news 97963; not on the group's own news page 1 as of 11/30 20:30.
  // All five KAWAII LAB. groups take part in the photo exhibit (shot by RK); tickets from 12/1 12:00 at decodingkawaii.ticketme.world, advance sales until 2027-01-08 23:59.
  { date: '2026-11-30', tag: 'event', ja: 'KAWAII LAB. 5周年エキシビション『DECODING KAWAII』開催決定！（表参道ヒルズ スペースオー）', ko: 'KAWAII LAB. 5주년 전시 「DECODING KAWAII」 개최 결정 · 2027.1.9–1.24 도쿄 오모테산도 힐즈 · 큐스트 포함 5개 그룹 멤버의 새 촬영 사진 전시 + 한정 굿즈 · 티켓 12/1 12:00 판매 시작 (예매 2,000엔 / 당일 2,200엔)', url: 'https://kawaiilab.asobisystem.com/news/detail/97963', internal: '/schedule/', opens: '2026-12-01T12:00', openWord: '판매', dl: 'DECODING KAWAII 전시(1/9–1/24 오모테산도) 티켓' },
  // 97975 (2026-11-30): mail-order for the arena tour goods and the four autumn birthday shows' goods. The title also carries an older period (11/25–12/6); the body gives 11/30 20:00–12/9 23:59 only.
  { date: '2026-11-30', tag: 'info', ja: '「JAPAN ARENA TOUR 2026 AUTUMN -CUTIE LAND-」・梅田みゆ、古澤里紗、板倉可奈、佐野愛花 生誕祭 2026 グッズ 期間限定販売！', ko: '아레나 투어 「CUTIE LAND」 굿즈 + 미유·리사·카나·아이카 생탄제 굿즈 기간 한정 온라인 판매 · 11/30 20:00–12/9 23:59 (편의점 결제는 12/6 23:59까지) · 배송은 2027년 2월 초~중순부터 순차 발송', url: `${O}/news/detail/97975`, internal: '/cutie-land/', opens: '2026-11-30T20:00', openWord: '판매', deadline: '2026-12-09T23:59', dl: '아레나 투어·생탄제 굿즈 온라인 판매' },
  // 95754 (2026-11-30): the group's own post for the 3/17 two-man (schedule detail 47809, on the site since the morning) — paid-FC pre-sale 11/30 15:00–12/6 23:00 via ticketbook, max 4 per entry.
  // The rolling 'チケット先行まとめ情報' post 43664 (updated 11/30) lists the same period and nothing else new.
  { date: '2026-11-30', tag: 'ticket', ja: '2027年3月17日(水)「GENERATIONS TWO MAN LIVE 2027」出演決定！FC先行受付開始！', ko: '2027.3.17 GENERATIONS(제너레이션스) 투맨 라이브 출연 결정 (도쿄 Zepp Haneda · 개장 17:30 / 개연 18:30 · 전석 자유 12,100엔+드링크) · 유료 FC 선행 11/30 15:00–12/6 23:00 (추첨 · 1회 4장까지)', url: `${O}/news/detail/95754`, internal: '/schedule/', opens: '2026-11-30T15:00', deadline: '2026-12-06T23:00', dl: 'GENERATIONS 투맨 라이브(3/17) FC 선행' },
  // ASOBISYSTEM's press release on PR TIMES (2026-11-29 21:00): report of the 11/29 Aichi final with its 27-song set list (data/setlist.ts); the group's own site has no post for it
  { date: '2026-11-29', tag: 'info', ja: 'CUTIE STREET、7都市13公演を巡ったアリーナツアーを完走（アソビシステム プレスリリース）', ko: '첫 아레나 투어 7도시 13공연 완주 · 소속사 보도자료에 11/29 아이치 파이널 세트리스트 27곡 공개 (본편 25곡 + 앙코르 2곡)', url: 'https://prtimes.jp/main/html/rd/p/000000966.000017258.html', internal: '/cutie-land/#setlist' },
  // 98036 (2026-11-29 night, announced after the arena tour final): dates + cities only — no times, tickets or Korea date; Hong Kong venue TBA; schedule details 48079–48081
  { date: '2026-11-29', tag: 'info', ja: 'CUTIE STREET 1st ASIA TOUR 2027 開催決定！', ko: '그룹 첫 아시아 투어 「1st ASIA TOUR 2027」 개최 결정 · 4/24 요코하마(피아 아레나 MM) · 5/9 타이베이(Zepp New Taipei) · 5/22 홍콩(공연장 미정) · 추가 공연과 티켓은 추후 발표 (한국 일정은 이번 공지에 없어요)', url: `${O}/news/detail/98036`, internal: '/asia-tour/' },
  { date: '2026-11-28', tag: 'event', ja: '12/5（土）HIROSHIMA CONTI-NeW FeS 2026の物販情報', ko: '12/5 히로시마 CONTI-NeW FeS 2026(히로시마 그린아레나) 물판(굿즈 판매) 정보 · 판매 10:00–20:00 예정 · 큐스트 출연 14:30~ · 현금 외 캐시리스 결제 가능', url: `${O}/news/detail/97940`, internal: '/schedule/' },
  { date: '2026-11-28', tag: 'ticket', ja: '11/28(土) CUTIE STREET JAPAN ARENA TOUR 2026 -AUTUMN- 『CUTIE LAND』愛知公演 Day1 当日券販売のお知らせ', ko: '오늘 아레나 투어 FINAL 아이치 DAY1(IG아레나) 좌석 개방 당일권 판매 · 12:00 줄서기, 13:00부터 선착순 (일반 지정석 10,500엔 · 현금만 · 1인 1장 · 신분증 원본 필요)', url: `${O}/live_information/detail/40368` /* news 97948 was taken down after the day (302 → top, linkcheck 12/6) */, internal: '/schedule/', deadline: '2026-11-28T18:00', dl: '아이치 DAY1 당일권 (현장 판매)' },
  { date: '2026-11-26', tag: 'ticket', ja: '「KAWAII LAB. COLLECTION SHIZUOKA 2027 produced by TGC」@ツインメッセ静岡 北館大展示場 開催決定！FC先行開始！', ko: '2027.1.10 카와이랩 컬렉션 시즈오카(트윈메세 시즈오카) 개최 결정 · 유료 FC 선행 11/29 23:59까지 (지정석 11,000엔 · OPEN 12:00 / START 14:00)', url: `${O}/news/detail/96506`, internal: '/schedule/', deadline: '2026-11-29T23:59', dl: '카와이랩 컬렉션 시즈오카(1/10) FC 선행' },
  { date: '2026-11-25', tag: 'event', ja: '1st アルバム オンラインサイン会 @ CUTIE STREET YouTube（12/2 13:30〜）', ko: '12/2 발매일 13:30 온라인 사인회 결정 · 공식 유튜브 (미유 불참 · 사인 생사진 등 추첨 판매는 유료 FC 한정, 11/26 23:59 마감)', url: `${O}/live_information/detail/47877`, internal: '/cutie-land/', deadline: '2026-11-26T23:59', dl: '발매일 온라인 사인회 추첨 신청' },
  { date: '2026-11-23', tag: 'ticket', ja: '『CUTIE STREET 佐野愛花 生誕祭 2026』公演 リセールサービスのお知らせ', ko: '11/26 아이카 생탄제 공연 리세일(공식 티켓 재판매) 서비스 안내', url: `${O}/news/detail/96162`, internal: '/members/aika', deadline: '2026-11-25T23:59', dl: '아이카 생탄제 리세일 접수' },
  // ASOBISYSTEM press release (PR TIMES 000000958, 2026-11-20 17:00) — not on the group's own site (news pages 1–3 checked 11/30); found 11/30 while looking for set lists.
  // Lineup, prices and the store list are on /korea/#goods (components/KoreaGoods.vue). The release gives no time of day and says '順次販売予定'.
  { date: '2026-11-20', tag: 'info', ja: 'KAWAII LAB. 5グループの「パジャマ」イラストLINEスタンプが配信開始 12月1日よりオリジナルイラストのクリスマス限定グッズも発売（アソビシステム プレスリリース）', ko: 'KAWAII LAB. 5그룹 「파자마」 일러스트 LINE 스탬프 배포 · 12/1부터 애니메이트에서 일러스트 굿즈 판매 — 한국 애니메이트(홍대·부산·잠실 롯데·수원·온라인숍)에서도 · 크리스마스 한정 굿즈는 12/31까지, 해외는 큐스트만 한국에서', url: 'https://prtimes.jp/main/html/rd/p/000000958.000017258.html', internal: '/korea/#goods', opens: '2026-12-01', openWord: '판매', dl: '애니메이트 일러스트 굿즈 (한국 매장 포함)' },
  { date: '2026-11-21', tag: 'info', ja: 'CUTIE STREETが「第68回 輝く！日本レコード大賞」特別国際音楽賞を受賞（TBS 各賞発表）', ko: '제68회 일본 레코드대상 특별국제음악상 수상 (작년 신인상에 이어 2년 연속 수상 · 시상식은 12/30 17:30 TBS 생방송)', url: 'https://www.tbs.co.jp/recordaward/', internal: '/about' },
  { date: '2026-11-21', tag: 'event', ja: 'CUTIE STREET JAPAN ARENA TOUR 2026 -AUTUMN- CUTIE LAND ＠愛知県 IGアリーナにて特別抽選会開催が決定！', ko: '아레나 투어 FINAL 아이치 IG아레나(11/28·29) 현장 특별 추첨회 결정 (CD 예약자 대상 · 전원 체키 촬영회·배웅회 참가권 등)', url: `${O}/news/detail/96912`, internal: '/schedule/' },
  { date: '2026-11-21', tag: 'event', ja: '11/26（木）佐野愛花 生誕祭 2026 物販情報', ko: '11/26 아이카 생탄제 물판(굿즈 판매) 정보 · 선행 판매 14:00–17:00 예정 (SGC홀 아리아케)', url: `${O}/news/detail/96840`, internal: '/members/aika' },
  { date: '2026-11-20', tag: 'ticket', ja: '11/23(月・祝) CUTIE STREET大特典会@アクセスサッポロ 特典会参加券当日販売決定！', ko: '11/23 삿포로 대특전회 특전회 참가권 당일 판매 결정 (라쿠텐북스 당일 예약 · 2·4·5부 대상, 1·3·6부는 FC 한정)', url: `${O}/news/detail/96950`, internal: '/schedule/' },
  { date: '2026-11-20', tag: 'event', ja: '11/23(月・祝) CUTIE STREET大特典会@アクセスサッポロにて特別抽選会開催決定！', ko: '11/23 삿포로 대특전회 현장 특별 추첨회 (라쿠텐북스 『CUTIE LAND』 CD 구매 1장당 1회, 꽝 없음 · TikTok 촬영회·사인 체키 등)', url: `${O}/news/detail/96949`, internal: '/schedule/' },
  { date: '2026-11-20', tag: 'ticket', ja: '「ASOBIEXPO HAWAII 2027」JTBオフィシャルファンクラブツアー3次募集決定！', ko: '하와이 ASOBIEXPO(2027.3.8) JTB 공식 팬클럽 투어 3차 모집 · 11/20 15:00–11/29 23:59 추첨 (현지 집합 플랜, VVIP 코스 신설)', url: `${O}/news/detail/96621`, internal: '/world/', deadline: '2026-11-29T23:59', dl: '하와이 ASOBIEXPO JTB 팬클럽 투어 3차 추첨' },
  { date: '2026-11-20', tag: 'ticket', ja: '2027年1月29日(金)「CUTIE STREET 桜庭遥花 生誕祭 2027」開催決定！OFFICIAL FANCLUB会員先行開始！', ko: '2027.1.29 하루카 생탄제(SGC홀 아리아케, 19시 개연) 개최 결정 · 팬클럽 선행 11/29 23:59까지 (지정석 6,500엔)', url: `${O}/news/detail/96701`, internal: '/members/haruka', deadline: '2026-11-29T23:59', dl: '하루카 생탄제(1/29) FC 선행 추첨' },
  { date: '2026-11-18', tag: 'event', ja: '2026/11/26(木)開催CUTIE STREET佐野愛花 生誕祭 2026にて特別抽選会開催決定！', ko: '11/26 아이카 생탄제 현장 특별 추첨회 (CUTIE LAND CD 구매자 대상, 선행 판매 14–17시 예정)', url: `${O}/news/detail/96698`, internal: '/members/aika' },
  { date: '2026-11-17', tag: 'release', ja: 'CUTIE STREET 1st アルバム『CUTIE LAND』リリース記念 楽天ブックスオンライン予約抽選会の開催が決定！', ko: '1st 앨범 발매 기념 라쿠텐북스 온라인 예약 추첨회 (11/25 23:59까지)', url: `${O}/news/detail/96630`, internal: '/cutie-land/', deadline: '2026-11-25T23:59', dl: '라쿠텐북스 앨범 예약 추첨회' },
  { date: '2026-11-17', tag: 'event', ja: '11/23（月・祝）CUTIE STREET 大特典会 物販情報', ko: '11/23 삿포로 대특전회 물판(굿즈 판매) 정보', url: `${O}/news/detail/96574`, internal: '/schedule/' },
  { date: '2026-11-15', tag: 'ticket', ja: '11/15(日) JAPAN ARENA TOUR 2026 -AUTUMN-『CUTIE LAND』広島公演 Day2 当日券販売のお知らせ', ko: '아레나 투어 히로시마 DAY2 당일권 판매 안내', url: `${O}/news/detail/96456`, internal: '/schedule/' },
  { date: '2026-11-14', tag: 'ticket', ja: '11/14(土) JAPAN ARENA TOUR 2026 -AUTUMN-『CUTIE LAND』広島公演 Day1 当日券販売のお知らせ', ko: '아레나 투어 히로시마 DAY1 당일권 판매 안내', url: `${O}/news/detail/96381`, internal: '/schedule/' },
  { date: '2026-11-14', tag: 'event', ja: '11/23(月・祝) CUTIE STREET大特典会＠アクセスサッポロのファンクラブ限定部 2次応募の抽選受付が決定！', ko: '11/23 삿포로 대특전회 FC 한정부 2차 추첨 접수 결정', url: `${O}/news/detail/96375`, internal: '/schedule/' },
  { date: '2026-11-14', tag: 'event', ja: '1stアルバム発売記念！12/6(日) CUTIE STREET大特典会をインテックス大阪 3号館にて開催決定！', ko: '1st 앨범 발매 기념 12/6 오사카(인텍스 오사카 3호관) 대특전회 개최 결정', url: `${O}/news/detail/96353`, internal: '/schedule/' },
  { date: '2026-11-13', tag: 'tv', ja: 'CUTIE STREETが「NHK紅白歌合戦」初出場決定！（音楽ナタリー 会見レポート）', ko: '제77회 NHK 홍백가합전 첫 출장 결정! (출장자 발표 회견)', url: 'https://natalie.mu/music/news/697917', internal: '/journey/' },
  { date: '2026-11-13', tag: 'event', ja: '12/6(日)開催 大特典会＠インテックス大阪 3号館 私物サイン会・直筆お名前入りCUTIE LANDシールお渡し会 事前抽選会開催決定！', ko: '12/6 오사카 대특전회 사인회·이름 스티커 전달회 사전 추첨 결정', url: `${O}/news/detail/96212` },
  { date: '2026-11-13', tag: 'event', ja: '11/23(月・祝)開催 大特典会＠アクセスサッポロ 私物サイン会・直筆お名前入りCUTIE LANDシールお渡し会 事前抽選会開催決定！', ko: '11/23 삿포로 대특전회 사인회·이름 스티커 전달회 사전 추첨 결정', url: `${O}/news/detail/96209` },
  { date: '2026-11-12', tag: 'info', ja: '『～KAWAII LAB. 衣装展～ KAWAII CLOSET 2026』開催決定！', ko: '카와이랩 의상전 「KAWAII CLOSET 2026」 개최 결정 (12/19~)', url: `${O}/news/detail/96078`, internal: '/schedule/' },
  { date: '2026-11-12', tag: 'ticket', ja: '1stアルバム発売記念！11/23(月・祝) 大特典会@アクセスサッポロ 特典会参加券2次販売が決定！', ko: '11/23 삿포로 대특전회 참가권 2차 판매 결정', url: `${O}/news/detail/96191` },
  { date: '2026-11-12', tag: 'ticket', ja: '「KAWAII LAB. Christmas SESSION 2026」@有明アリーナ アップグレード2次抽選受付のお知らせ', ko: '크리스마스 세션(아리아케 아레나) 업그레이드 2차 추첨 접수', url: `${O}/news/detail/96002`, internal: '/schedule/' },
  { date: '2026-11-11', tag: 'release', ja: 'CUTIE STREET 1st アルバム『CUTIE LAND』収録曲公開！', ko: '1st 앨범 「CUTIE LAND」 수록곡 16곡 공개', url: `${O}/news/detail/95941`, internal: '/discography/' },
]

export const tagMeta: Record<NewsTag, { ko: string; emoji: string; ico: string; color: string }> = {
  ticket: { ico: 'ticket', ko: '티켓', emoji: '🎫', color: '#c92f69' },
  event: { ico: 'gift', ko: '이벤트', emoji: '🎁', color: '#b4560f' },
  release: { ico: 'disc', ko: '릴리즈', emoji: '💿', color: '#7a3fb0' },
  tv: { ico: 'tv', ko: 'TV', emoji: '📺', color: '#2b5ea8' },
  info: { ico: 'sparkle', ko: '소식', emoji: '✨', color: '#136b53' },
}
