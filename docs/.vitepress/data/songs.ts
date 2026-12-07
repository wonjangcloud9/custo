// Song spotlight pages (/discography/<id>). Credits/dates from the official discography pages,
// charts from Wikipedia JA / Oricon / Billboard JAPAN; every video id verified via oEmbed (see loop/ROADMAP.md).
// kyuutai credits: pocketmonsters.net song DB + j-lyric (official detail page lists none) — shown with that source.
export interface Song {
  id: string
  title: string
  read: string // how to say it (Korean)
  meaning: string
  tagline: string
  grad: [string, string, string]
  facts: { k: string; v: string }[]
  badges: string[]
  story: string[]
  videos: { id: string; label: string }[]
  quiz: { q: string; options: string[]; answer: number }[]
}

export const songs: Song[] = [
  {
    id: 'kawaii-dake', title: 'かわいいだけじゃだめですか？', read: '카와이이 다케쟈 다메데스카', meaning: '귀엽기만 하면 안 되나요?',
    tagline: '데뷔곡이자 큐스트의 시그니처 송', grad: ['#FF6B9D', '#FFC93C', '#A06CD5'],
    facts: [
      { k: '발매', v: '2024.09.09 디지털 · 2024.11.13 CD' },
      { k: '작사', v: '早川博隆' },
      { k: '작곡', v: '早川博隆 · 渡邉俊彦' },
      { k: '편곡', v: '渡邉俊彦 · 早川博隆' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 4번 트랙' },
    ],
    badges: ['Billboard JAPAN Hot 100 2위', '1st CD 오리콘 주간 3위', 'RIAJ 골드 (스트리밍)', '한국어 버전 2026.04.10'],
    story: [
      '큐티스트리트를 단숨에 알린 곡이에요. Billboard JAPAN Hot 100 2위, 1st CD 싱글 오리콘 주간 3위, RIAJ 스트리밍 골드 인증까지 받았어요.',
      '2026년에는 한국어 버전 「귀엽기만 하면 안 되나요?」가 나왔고, Mnet 엠카운트다운 스페셜 스테이지도 이 곡으로 꾸몄어요.',
    ],
    videos: [
      { id: 'jZqTz1G8G04', label: '공식 MV' },
      { id: 'H4ZRCW5HamI', label: 'THE FIRST TAKE' },
      { id: 'sB1Mr-eXR3c', label: '한국어 버전 MV' },
      { id: 'aanKhmeCl-s', label: '엠카운트다운 무대' },
    ],
    quiz: [
      { q: '이 곡의 Billboard JAPAN Hot 100 최고 순위는?', options: ['1위', '2위', '3위', '5위'], answer: 1 },
      { q: '이 곡의 발매 형식은?', options: ['디지털만', 'CD만', '디지털 + CD', 'LP'], answer: 2 },
      { q: '작사가는?', options: ['Yuki.KT', '早川博隆', '渡邉俊彦', '秋元康'], answer: 1 },
    ],
  },
  {
    id: 'hello-hello-mirai', title: 'ハロハロミライ', read: '하로하로 미라이', meaning: '안녕 안녕, 미래야',
    tagline: '8명의 우정과 미래를 노래한 두 번째 곡', grad: ['#3CCFA8', '#5DC8F5', '#4A90D9'],
    facts: [
      { k: '발매', v: '2024.10.21 디지털' },
      { k: '작사·작곡·편곡', v: 'Yuki.KT (CK Creative Studio)' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 14번 트랙' },
    ],
    badges: ['두 번째 디지털 싱글', '라이브 단골곡'],
    story: [
      '데뷔곡에 이어 한 달여 만에 나온 두 번째 디지털 싱글이에요. 손을 맞잡고 함께 달려 나가는 8명의 모습을 그린, 밝고 힘찬 곡이에요.',
      '전국 투어 파이널 ぴあアリーナMM 등 큰 무대마다 불러 온 곡으로, 1st 앨범에도 실렸어요.',
    ],
    videos: [
      { id: 'NCo7KGszkzg', label: 'ぴあアリーナMM (2025.10.12)' },
      { id: 'YFb3f7f5nQs', label: '恵比寿 The Garden Hall (2025.12.01)' },
    ],
    quiz: [
      { q: '이 곡의 작사·작곡가는?', options: ['早川博隆', 'Yuki.KT', '渡邉俊彦', '秋元康'], answer: 1 },
      { q: '이 곡의 주요 테마는?', options: ['사랑', '이별', '우정과 미래', '여름'], answer: 2 },
    ],
  },
  {
    id: 'happy-sekai', title: 'ハッピー世界！', read: '핫피 세카이', meaning: '행복한 세계!',
    tagline: '저마다의 귀여움을 축하하는 세 번째 곡', grad: ['#FFC93C', '#FF9F43', '#FF6B9D'],
    facts: [
      { k: '발매', v: '2025.01.24 디지털' },
    ],
    badges: ['세 번째 디지털 싱글', 'KAWAII MAKER'],
    story: [
      '"하라주쿠에서 세계로 KAWAII를 발신한다"는 큐스트의 컨셉이 담긴 곡이에요. 긴 머리도 짧은 머리도, 활발해도 조용해도 — 모두 귀엽다는 메시지로 개성을 축하해요.',
      '"나에게서 너에게, 너에게서 세계로" 기쁨을 전하자는 노랫말처럼, 첫 단독 공연부터 도쿄 가든 시어터까지 무대를 밝혀 왔어요.',
    ],
    videos: [
      { id: '4j2aQHAmvJs', label: '첫 단독 공연 (2024.10.07)' },
      { id: 'WsumMB5dGEc', label: '東京ガーデンシアター (2025.09.09)' },
    ],
    quiz: [
      { q: '이 곡의 핵심 메시지는?', options: ['이별의 슬픔', '개성과 다양한 귀여움', '여름 바다', '학교 생활'], answer: 1 },
      { q: '큐티스트리트의 컨셉명은?', options: ['COOL MAKER', 'KAWAII MAKER', 'HAPPY MAKER', 'DREAM MAKER'], answer: 1 },
    ],
  },
  {
    id: 'kyuutai', title: 'キュートなキューたい', read: '큐토나 큐-타이', meaning: '큐트한 구체 (CUTIE SPHERE)',
    tagline: '첫 오리콘 1위 · 포켓몬 엔딩 테마', grad: ['#5DC8F5', '#FFC93C', '#3CCFA8'],
    facts: [
      { k: '발매', v: '2026.05.15 디지털 (TV size) · 2026.05.27 3rd SINGLE' },
      { k: '작사', v: 'ジンツチハシ · 早川博隆 · ポケモン音楽歌い隊' },
      { k: '작곡', v: 'ジンツチハシ · 早川博隆 · 宇田川翔' },
      { k: '편곡', v: '宇田川翔 · 早川博隆' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 7번 트랙' },
    ],
    badges: ['Billboard JAPAN Hot 100 1위', '오리콘 주간 합산 싱글 1위', 'Billboard JAPAN Top Singles Sales 1위', 'TV 애니메이션 「포켓몬스터」 엔딩', '한국어 ver. 2026.10.21'],
    story: [
      '「ナイスだね」와 함께 더블 A면으로 나온 3rd 싱글의 타이틀곡이에요. 오리콘 주간 합산 싱글·주간 싱글 랭킹에서 그룹 첫 1위를 했고, Billboard JAPAN에서는 Top Singles Sales 1위와 함께 그룹 첫 종합 Hot 100 1위(2026.6.3 공개)에 올랐어요. 2026 연간 싱글 판매 차트에서는 20위예요.',
      '일본 TV 애니메이션 「포켓몬스터」의 엔딩 테마예요. 한국어 버전 「동글동글 동글이」는 재능TV 「포켓몬스터: 원더보야지」 엔딩으로 11월 3일부터 방송돼, 일본과 한국 양쪽에서 엔딩을 맡게 됐어요.',
      '2026년 10월에는 엠카운트다운·뮤직뱅크·음악중심·인기가요 무대에서 한국어 버전을 선보였어요.',
    ],
    videos: [
      { id: 'VQmdUnlNnds', label: '공식 MV' },
      { id: 'J7osyzGsxZs', label: '한국어 ver. MV' },
      { id: 'K8Ve15WbM_0', label: '엠카운트다운 (10.22)' },
      { id: 'hyZLLImDeds', label: '뮤직뱅크 (10.23)' },
      { id: '4-t2sNCZIX4', label: '음악중심' },
      { id: 'ArJmURaeilo', label: '인기가요 (10.25)' },
    ],
    quiz: [
      { q: '이 곡이 엔딩 테마로 쓰인 TV 애니메이션은?', options: ['포켓몬스터', '원피스', '프리큐어', '짱구는 못말려'], answer: 0 },
      { q: '한국어 버전의 제목은?', options: ['귀엽기만 하면 안 되나요?', '동글동글 동글이', '프리큐큐', '큐스토의 노래'], answer: 1 },
      { q: '3rd 싱글에서 이 곡과 더블 A면인 곡은?', options: ['ナイスだね', 'ラブトレ', 'Error404♡', 'ご褒美しよっ！'], answer: 0 },
    ],
  },
  {
    id: 'purikyukyu', title: 'ぷりきゅきゅ', read: '푸리큐큐', meaning: '한국어 버전 「프리큐큐」',
    tagline: '한국 지상파 뮤직뱅크 무대에 오른 곡', grad: ['#FF6B9D', '#A06CD5', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2026.01.10 디지털 · 한국어 ver. 2026.06.06' },
      { k: '작사·작곡·편곡', v: 'YUPPA' },
      { k: '안무', v: 'えりなっち' },
      { k: '수록', v: '3rd SINGLE 초회한정반 · 1st ALBUM 「CUTIE LAND」 10번 트랙' },
    ],
    badges: ['한국어 ver. 「프리큐큐」', 'KBS 뮤직뱅크 2026.06.05', 'Dance Practice 공개'],
    story: [
      '2026년 1월에 나온 디지털 싱글이에요. 작사·작곡·편곡은 YUPPA, 안무는 えりなっち가 맡았어요.',
      '6월에는 한국어 버전 「프리큐큐」를 발매하고 한국판 MV를 공개했어요. 그 직전인 6월 5일 KBS 뮤직뱅크에서 무대를 선보였어요.',
      '3rd 싱글 초회한정반에 커플링으로 실렸고, 1st 앨범 「CUTIE LAND」에도 들어가요. 7월 서울 단독 공연에서도 불렀어요.',
    ],
    videos: [
      { id: '65u0ucGOkiI', label: '공식 MV' },
      { id: 'xF8hmrm6DaA', label: '한국판 MV' },
      { id: 'IFi5hMA7ec0', label: 'Dance Practice' },
      { id: 'H7eA_BhHssM', label: '뮤직뱅크 (06.05)' },
      { id: 'RTdR7dlS9BA', label: '서울 단독 (07.25)' },
    ],
    quiz: [
      { q: '이 곡의 작사·작곡·편곡을 맡은 사람은?', options: ['早川博隆', 'YUPPA', 'Yuki.KT', '宇田川翔'], answer: 1 },
      { q: '한국어 버전 「프리큐큐」 발매일은?', options: ['2026.01.10', '2026.03.26', '2026.06.06', '2026.10.21'], answer: 2 },
      { q: '이 곡으로 무대에 오른 한국 음악방송은?', options: ['뮤직뱅크', '쇼챔피언', '더쇼', '인기가요'], answer: 0 },
    ],
  },
  {
    id: 'gohoubi', title: 'ご褒美しよっ！', read: '고호-비 시욧', meaning: '나에게 상 주자!',
    tagline: '첫 아레나 투어 개막날에 나온 곡', grad: ['#FF4757', '#FFC93C', '#FF6B9D'],
    facts: [
      { k: '발매', v: '2026.09.23 디지털' },
      { k: '작사', v: '敬也-amazuti- · 安部大希-amazuti-' },
      { k: '작곡', v: '敬也-amazuti- · 安部大希-amazuti- · 宮崎諒-amazuti-' },
      { k: '편곡', v: '宮崎諒-amazuti-' },
      { k: '아트워크', v: '鵜飼まなみ (yenter)' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 6번 트랙' },
    ],
    badges: ['아레나 투어 개막일 발매', 'KAWAII FOCUS 공개', '안무 영상 MV edition'],
    story: [
      '첫 아레나 투어 「CUTIE LAND」가 요코하마 아레나에서 막을 올린 2026년 9월 23일 0시에 공개된 디지털 싱글이에요. 그날 밤 투어 첫 공연에서도 무대를 선보였어요.',
      'amazuti의 敬也·安部大希·宮崎諒이 곡을 만들었고, 아트워크는 鵜飼まなみ(yenter)가 맡았어요. 1st 앨범 「CUTIE LAND」의 6번 트랙으로도 실려요.',
    ],
    videos: [
      { id: '4P1atWgZfAg', label: '공식 MV' },
      { id: 'wnyI9_sELF0', label: '안무 영상 (MV edition)' },
      { id: '8ANTz7OrAJI', label: 'KAWAII FOCUS' },
      { id: 'W9FWnBUw-9U', label: '요코하마 아레나 (09.23)' },
    ],
    quiz: [
      { q: '이 곡이 공개된 날 시작한 것은?', options: ['첫 아레나 투어', '첫 해외 공연', '紅白 출장', '첫 팬미팅'], answer: 0 },
      { q: '이 곡의 편곡을 맡은 사람은?', options: ['YUPPA', '宮崎諒-amazuti-', 'Yuki.KT', '早川博隆'], answer: 1 },
      { q: '1st 앨범 「CUTIE LAND」에서 이 곡은 몇 번 트랙?', options: ['2번', '4번', '6번', '9번'], answer: 2 },
    ],
  },
  {
    id: 'kawaii-sagashite', title: 'かわいいさがしてくれますか？', read: '카와이이 사가시테 쿠레마스카', meaning: '귀여움을 찾아 줄래요?',
    tagline: '데뷔곡 「かわいいだけじゃだめですか？」의 속편', grad: ['#4A90D9', '#5DC8F5', '#FF6B9D'],
    facts: [
      { k: '발매', v: '2025.08.27 디지털' },
      { k: '작사·작곡·편곡', v: '早川博隆' },
      { k: '안무', v: 'SACO MAKITA' },
      { k: '스트링 편곡', v: '早川博隆 · 川村祐寧' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 5번 트랙' },
    ],
    badges: ['데뷔곡의 속편', '첫 전국 투어 개막일 초공개', 'CDTV 출연'],
    story: [
      '첫 전국 투어 「1st ANNIVERSARY JAPAN TOUR 2025 『CAN\'T STOP CUTIE』」가 사이타마 와코 시민문화센터에서 막을 올린 2025년 8월 27일, 같은 날 배포와 함께 처음 무대에서 선보인 곡이에요.',
      '데뷔곡 「かわいいだけじゃだめですか？」의 속편으로, 눈에 띄지 않는 장점이나 단점이라 여겨지는 부분에도 \'귀여움\'이 있다는 마음을 담았다고 나기사가 소개했어요. 데뷔곡과 같은 早川博隆이 작사·작곡·편곡을 맡았어요.',
    ],
    videos: [
      { id: '4mPtFbzszCk', label: '공식 MV' },
      { id: 'jP1q8TUmNV0', label: '안무 영상 (MV edition)' },
      { id: '8SOiZrfloV0', label: 'Dance Practice' },
      { id: '1sr_FN9T3V0', label: 'CDTV' },
      { id: '5OAoDd4ZbKA', label: 'ぴあアリーナMM (2025.10.13)' },
    ],
    quiz: [
      { q: '이 곡은 어떤 곡의 속편일까요?', options: ['ハロハロミライ', 'かわいいだけじゃだめですか？', 'ラブトレ', 'ハッピー世界！'], answer: 1 },
      { q: '이 곡이 처음 공개된 날 시작한 것은?', options: ['첫 전국 투어', '첫 아레나 투어', '한국 공연', 'FC 투어'], answer: 0 },
      { q: '안무를 맡은 사람은?', options: ['えりなっち', 'SACO MAKITA', 'YUPPA', '川谷絵音'], answer: 1 },
    ],
  },
  {
    id: 'nice-dane', title: 'ナイスだね', read: '나이스다네', meaning: '나이스야!',
    tagline: '롯데 「アジアに恋して」 CM 송 · 川谷絵音 제공', grad: ['#FF9F43', '#FFC93C', '#3CCFA8'],
    facts: [
      { k: '발매', v: '2026.03.25 디지털 · 2026.05.27 3rd SINGLE (더블 A면)' },
      { k: '작사·작곡·편곡', v: '川谷絵音' },
      { k: '안무', v: 'えりなっち' },
      { k: '아트워크', v: 'kogiso rio' },
      { k: '타이업', v: '롯데 아이스 「アジアに恋して」 CM' },
    ],
    badges: ['川谷絵音 제공곡', '롯데 CM 타이업', '앨범 Blu-ray/DVD에 영상 수록'],
    story: [
      '川谷絵音이 작사·작곡·편곡을 맡은 곡으로, 롯데의 새 아이스크림 「アジアに恋して」 CM 송이에요. 2026년 3월 25일 디지털로 먼저 나왔고, 3rd 싱글에는 「キュートなキューたい」와 함께 더블 A면으로 실렸어요.',
      'CM 속 \'스푼 댄스\'가 화제가 됐고, 신상품·신 CM 발표회에서도 직접 선보였어요. 1st 앨범 「CUTIE LAND」의 CD 트랙에는 없지만, 초회한정반 Blu-ray/DVD 영상에 들어가요.',
    ],
    videos: [
      { id: 'gf6ycMwbBSs', label: '공식 MV' },
      { id: 'tsC2xV-2Be0', label: '롯데 TVCM 30초' },
      { id: 'hl-Xz04hr5Q', label: '안무 영상 (MV edition)' },
      { id: 'KMr_GpOTKrU', label: 'KAWAII FOCUS' },
      { id: 'hdBdL6iWq_0', label: 'GLION ARENA KOBE (2026.05.30)' },
    ],
    quiz: [
      { q: '이 곡을 작사·작곡·편곡한 사람은?', options: ['早川博隆', '川谷絵音', 'YUPPA', 'Yuki.KT'], answer: 1 },
      { q: '이 곡이 쓰인 CM의 상품은?', options: ['초콜릿', '아이스크림', '음료수', '과자'], answer: 1 },
      { q: '3rd 싱글에서 이 곡과 더블 A면인 곡은?', options: ['キュートなキューたい', 'ぷりきゅきゅ', 'ゆめみるプリマドンナ', 'Crush on you'], answer: 0 },
    ],
  },
  {
    id: 'kyu-ni-stop', title: 'キューにストップできません！', read: '큐-니 스톱푸 데키마센', meaning: '갑자기는 멈출 수 없어요!',
    tagline: '2nd CD 싱글 타이틀곡 · 오사카에서 첫 공개', grad: ['#FF4757', '#FF9F43', '#FFC93C'],
    facts: [
      { k: '발매', v: '2025.05.07 디지털 · 2025.07.23 2nd SINGLE' },
      { k: '작사', v: '早川博隆' },
      { k: '작곡', v: '早川博隆 · 宇田川翔' },
    ],
    badges: ['2nd CD 싱글 오리콘 주간 2위', '첫 공개 2025.03.22 Zepp Namba'],
    story: [
      '2025년 3월 22일 Zepp Namba(오사카) 공연에서 처음 선보였고, 5월 7일 디지털로 발매됐어요. 7월 23일에는 「ちきゅーめいくあっぷ計画」와 함께 2nd CD 싱글로 나와 오리콘 주간 2위를 기록했어요.',
      '데뷔곡과 같은 早川博隆이 작사했어요. (작사·작곡은 j-lyric 기준 — 공식 상세 페이지엔 크레딧이 없어요)',
    ],
    videos: [
      { id: '_gfwU-heIkA', label: '공식 MV' },
      { id: 'XNBoWiocpVY', label: '안무 영상 (MV edition)' },
      { id: 'ZqJldGGRXdQ', label: 'Dance Practice' },
      { id: 'WB9EpqF08Yg', label: '첫 공개 Zepp Namba (2025.03.22)' },
      { id: 'FBv42i82w2w', label: 'K아레나 요코하마 (2026.02.12)' },
    ],
    quiz: [
      { q: '이 곡을 처음 무대에서 선보인 곳은?', options: ['Zepp Namba (오사카)', '日本武道館', '豊洲PIT', '横浜アリーナ'], answer: 0 },
      { q: '2nd CD 싱글에서 이 곡과 함께 실린 곡은?', options: ['ラブトレ', 'ちきゅーめいくあっぷ計画', 'ハルフレーク', 'ナイスだね'], answer: 1 },
      { q: '2nd CD 싱글의 오리콘 주간 최고 순위는?', options: ['1위', '2위', '3위', '5위'], answer: 1 },
    ],
  },
  {
    id: 'chikyu-makeup', title: 'ちきゅーめいくあっぷ計画', read: '치큐- 메이쿠앗푸 케이카쿠', meaning: '지구 메이크업 계획',
    tagline: 'ヤバイTシャツ屋さん ありぼぼ 작사·작곡', grad: ['#3CCFA8', '#5DC8F5', '#A06CD5'],
    facts: [
      { k: '발매', v: '2025.04.16 디지털 · 2025.07.23 2nd SINGLE' },
      { k: '작사·작곡', v: 'ありぼぼ (ヤバイTシャツ屋さん)' },
      { k: '편곡', v: '大久保薫' },
      { k: '안무', v: 'SACO MAKITA' },
    ],
    badges: ['ありぼぼ 제공곡', '2nd CD 싱글 더블 A면'],
    story: [
      '록 밴드 ヤバイTシャツ屋さん의 ありぼぼ가 작사·작곡하고 大久保薫가 편곡한 곡이에요. 안무는 SACO MAKITA가 맡았어요.',
      '2025년 4월 16일 디지털로 나왔고, 7월에는 「キューにストップできません！」와 함께 2nd CD 싱글에 실렸어요. 발매 전부터 라이브에서 불러 온 곡이에요.',
    ],
    videos: [
      { id: 'nB2qTzs2HTk', label: '공식 MV' },
      { id: '_MRgkpeDdvU', label: '안무 영상 (MV edition)' },
      { id: 'Gh4UJ4MSO5s', label: 'Dance Practice' },
      { id: 'zhcLLEPhkww', label: 'K아레나 요코하마 (2025.02.22)' },
    ],
    quiz: [
      { q: '이 곡을 작사·작곡한 ありぼぼ가 속한 밴드는?', options: ['ヤバイTシャツ屋さん', 'King Gnu', 'Mrs. GREEN APPLE', '緑黄色社会'], answer: 0 },
      { q: '이 곡의 안무가는?', options: ['えりなっち', 'SACO MAKITA', 'YUPPA', '大久保薫'], answer: 1 },
    ],
  },
  {
    id: 'shooting-star', title: 'Shooting Star', read: '슈팅 스타', meaning: '별똥별',
    tagline: '데뷔 1주년 기념곡 · 멤버들의 마음을 노래로', grad: ['#A06CD5', '#4A90D9', '#FFC93C'],
    facts: [
      { k: '발매', v: '2025.10.14 디지털' },
      { k: '작사·작곡·편곡', v: '早川博隆' },
      { k: '안무', v: 'UGA · カンナ' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 16번 트랙 (마지막 곡)' },
    ],
    badges: ['데뷔 1주년 기념곡', '앨범 마지막 트랙', '武道館 라이브 영상'],
    story: [
      '공식 디스코그래피가 \'1주년 기념곡\'으로 소개하는 곡으로, 멤버들의 마음을 노래로 만들었어요. 데뷔 무렵의 자신과 지금의 자신, CUTIE STREET에 대한 고마움, 앞으로의 각오를 담았어요.',
      '데뷔곡과 같은 早川博隆이 작사·작곡·편곡을 맡았고, 1년간의 발자취를 담은 리릭 비디오가 공개됐어요. 1st 앨범 「CUTIE LAND」의 마지막 16번 트랙이에요.',
    ],
    videos: [
      { id: 'o2D-8CDM_0o', label: '리릭 비디오 (1년간의 발자취)' },
      { id: 'UeZGVygmcrk', label: '日本武道館 라이브' },
    ],
    quiz: [
      { q: '이 곡은 무엇을 기념하는 곡일까요?', options: ['데뷔 1주년', '紅白 출장', '첫 아레나 투어', '한국 데뷔'], answer: 0 },
      { q: '1st 앨범 「CUTIE LAND」에서 이 곡의 위치는?', options: ['첫 곡', '4번 트랙', '10번 트랙', '마지막 16번 트랙'], answer: 3 },
    ],
  },
  {
    id: 'lovetore', title: 'ラブトレ', read: '라부토레', meaning: '러브 트레인',
    tagline: '4th 디지털 싱글 · 빌보드 재팬 Hot 100 진입', grad: ['#FF6B9D', '#FF4757', '#FFC93C'],
    facts: [
      { k: '발매', v: '2025.02.26 디지털 (4th Single)' },
      { k: '수록', v: '2nd SINGLE CUTIE STREET盤 (2025.07.23)' },
    ],
    badges: ['Billboard JAPAN Hot 100 100위', '2nd 싱글 CUTIE STREET盤 수록'],
    story: [
      '2025년 2월 26일에 나온 4th 디지털 싱글이에요. Billboard JAPAN Hot 100에 100위로 진입했어요.',
      '7월에 나온 2nd CD 싱글의 CUTIE STREET盤에 커플링으로 실렸고, 발매 전인 2024년 12월 恵比寿 공연에서도 불렀어요. (공식 상세 페이지엔 크레딧이 없어 생략했어요)',
    ],
    videos: [
      { id: '0DkagMiDNf0', label: '공식 MV' },
      { id: 'MRBEPtFNgPo', label: '안무 영상 (MV edition)' },
      { id: 'RTRTTDRFZmc', label: 'Dance Practice' },
      { id: 'SWt_St__0yo', label: 'Zepp Namba (2025.03.22)' },
    ],
    quiz: [
      { q: '「ラブトレ」가 실린 2nd CD 싱글의 반은?', options: ['초회한정반', 'CUTIE STREET盤', '통상반', '아니포케반'], answer: 1 },
      { q: '「ラブトレ」의 Billboard JAPAN Hot 100 최고 순위는?', options: ['2위', '36위', '67위', '100위'], answer: 3 },
    ],
  },
  {
    id: 'prima-donna', title: 'ゆめみるプリマドンナ', read: '유메미루 프리마돈나', meaning: '꿈꾸는 프리마돈나',
    tagline: 'FC 투어 개막 공연에서 첫 공개', grad: ['#A06CD5', '#FF6B9D', '#FFC93C'],
    facts: [
      { k: '발매', v: '2026.02.04 디지털' },
      { k: '작사', v: 'Orca' },
      { k: '작곡·편곡', v: '塩原大貴' },
      { k: '안무', v: 'SACO MAKITA' },
      { k: '아트워크', v: 'meeco' },
      { k: '수록', v: '3rd SINGLE (아니포케반 제외 4형태)' },
    ],
    badges: ['3rd 싱글 커플링', 'Choreography Video 공개'],
    story: [
      '첫 팬클럽 투어 「きゅーてすとのつどい」 오사카 공연에서 처음 선보였고(koubo 보도), 2월 4일 0시에 배포가 시작됐어요. 3rd 싱글 「キュートなキューたい / ナイスだね」의 초회한정반·CUTIE盤·STREET盤·통상반에 실렸어요.',
      '작사는 Orca, 작곡·편곡은 塩原大貴, 안무는 SACO MAKITA, 아트워크는 meeco가 맡았어요.',
    ],
    videos: [
      { id: 'xwAQL_BSfxo', label: '공식 MV' },
      { id: 'lqKglr_iN4M', label: '안무 영상' },
      { id: 'cq6tPSg0930', label: 'Dance Practice' },
      { id: 'g3-C6JfgryM', label: 'K아레나 요코하마 (2026.02.14)' },
    ],
    quiz: [
      { q: '이 곡을 처음 선보인 투어는?', options: ['FC 투어 「きゅーてすとのつどい」', '첫 아레나 투어', '첫 전국 투어', 'KAWAII LAB. 5주년 투어'], answer: 0 },
      { q: '이 곡의 안무가는?', options: ['えりなっち', 'SACO MAKITA', 'UGA', 'カンナ'], answer: 1 },
    ],
  },
  {
    id: 'error404', title: 'Error404♡', read: '에러 404', meaning: '~君とあたし永久不滅♡~ (너와 나 영원불멸)',
    tagline: 'SILENT SIREN すぅ 작사', grad: ['#FF4757', '#A06CD5', '#4A90D9'],
    facts: [
      { k: '발매', v: '2026.07.10 디지털' },
      { k: '부제', v: '~君とあたし永久不滅♡~' },
      { k: '작사', v: 'すぅ (SILENT SIREN)' },
      { k: '작곡·편곡', v: 'クボナオキ (M-AG)' },
      { k: '아트워크', v: 'Miki Taguchi' },
    ],
    badges: ['すぅ (SILENT SIREN) 작사', 'KAWAII FOCUS 공개'],
    story: [
      '2026년 7월 10일에 나온 디지털 싱글로, 부제는 「~君とあたし永久不滅♡~」예요. 밴드 SILENT SIREN의 すぅ가 작사하고, クボナオキ(M-AG)가 작곡·편곡했어요.',
      '발매 다음 날인 7월 11일 요요기 제1체육관 무대에서 불렀고, 7월 19일 이와미자와 공원 공연에서도 선보였어요.',
    ],
    videos: [
      { id: 'eAFzQwArpFM', label: '공식 MV' },
      { id: 'FBuBwOYfadY', label: '안무 영상 (MV edition)' },
      { id: 'w8xfJYASmvE', label: 'KAWAII FOCUS' },
      { id: 'RkYdZaQU3n8', label: '代々木第一体育館 (2026.07.11)' },
    ],
    quiz: [
      { q: '이 곡의 작사가 すぅ가 속한 밴드는?', options: ['SILENT SIREN', 'SCANDAL', 'ヤバイTシャツ屋さん', 'Mrs. GREEN APPLE'], answer: 0 },
      { q: '이 곡의 부제는?', options: ['~君とあたし永久不滅♡~', '~かわいいだけじゃ~', '~Welcome to CUTIE LAND~', '~ナイスだね~'], answer: 0 },
    ],
  },
  {
    id: 'discommutant', title: 'でぃすこみゅーたんと！', read: '디스코뮤-탄토', meaning: '디스코뮤턴트!',
    tagline: 'ナユタン星人 제공 · 애니메이션 MV', grad: ['#5DC8F5', '#A06CD5', '#FF6B9D'],
    facts: [
      { k: '발매', v: '2026.02.18 디지털' },
      { k: '작사·작곡·편곡', v: 'ナユタン星人' },
      { k: '안무', v: 'カミヤサキ' },
      { k: '아트워크', v: '逢編いあむ' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 9번 트랙' },
    ],
    badges: ['ナユタン星人 제공곡', 'Animated MV', '앨범 Blu-ray/DVD 영상 수록'],
    story: [
      '보카로 P로 알려진 ナユタン星人이 작사·작곡·편곡을 맡은 곡이에요. 공식 소개 문구는 「かわいいに相対性っていりますか？」(귀여움에 상대성이 필요한가요?)예요.',
      'MV는 큐스트 첫 애니메이션 MV로 나왔고, 멤버들이 직접 실사로 찍은 리릭 비디오도 공개됐어요. 1st 앨범 9번 트랙이고, 초회한정반 Blu-ray/DVD 영상에도 들어가요.',
    ],
    videos: [
      { id: 'a-F6kP71dk0', label: 'Animated MV' },
      { id: '7HTduQEJpNE', label: '리릭 비디오 (실사판)' },
      { id: 'dnd39eq6HJM', label: 'Dance Practice' },
      { id: 'qvEvkpanIuw', label: 'KAWAII FOCUS' },
      { id: 'HYY4_kKyj2w', label: 'GLION ARENA KOBE (2026.05.31)' },
    ],
    quiz: [
      { q: '이 곡의 MV 형식은?', options: ['실사 MV', '애니메이션 MV', '세로 MV', '라이브 MV'], answer: 1 },
      { q: '이 곡을 작사·작곡·편곡한 사람은?', options: ['ナユタン星人', '川谷絵音', 'YUPPA', '塩原大貴'], answer: 0 },
    ],
  },
  {
    id: 'top-of-the-top', title: 'Top of the top', read: '톱 오브 더 톱', meaning: '정상 중의 정상',
    tagline: '첫 무도관 첫날 공개 · 紅白 결정의 눈물', grad: ['#FFC93C', '#FF6B9D', '#A06CD5'],
    facts: [
      { k: '발매', v: '2026.08.25 디지털' },
      { k: '작사', v: '安部大希-amazuti-' },
      { k: '작곡', v: '安部大希-amazuti- · 宮崎諒-amazuti-' },
      { k: '편곡', v: '宮崎諒-amazuti-' },
      { k: '아트워크', v: '鵜飼まなみ (yenter)' },
    ],
    badges: ['첫 日本武道館 첫날 공개', '紅白 결정 라이브'],
    story: [
      '데뷔 2주년, 첫 日本武道館 공연(2026년 8월 25–26일) 첫날 0시에 공개된 디지털 싱글이에요. 무도관 라이브 영상이 공식 채널에 올라와 있어요.',
      '紅白 첫 출장이 결정된 직후인 11월 15일 히로시마 그린 아레나 공연에서 부른 무대가 「涙の紅白決定LIVE映像」(눈물의 紅白 결정 라이브 영상)으로 공개됐어요.',
    ],
    videos: [
      { id: 'KGFOrSUL-uc', label: '日本武道館 라이브' },
      { id: 'CWFV3vJm5QA', label: '紅白 결정 라이브 · 히로시마 (11.15)' },
    ],
    quiz: [
      { q: '이 곡이 공개된 날 열린 공연은?', options: ['첫 日本武道館', '첫 아레나 투어', '紅白歌合戦', '한국 단독 공연'], answer: 0 },
      { q: '이 곡의 히로시마 라이브 영상 제목에 담긴 소식은?', options: ['紅白 첫 출장 결정', '1st 앨범 발매', '한국 공연', '하와이 공연'], answer: 0 },
    ],
  },
  {
    id: 'cutie-street-no-uta', title: 'きゅーすとのうた', read: '큐-스토노 우타', meaning: '큐스토의 노래',
    tagline: '8명을 소개하는 멤버 소개 송 · 한국어 버전도', grad: ['#FFC93C', '#FF4757', '#3CCFA8'],
    facts: [
      { k: '발매', v: '2025.08.27 디지털 (보도자료 기준) · 한국어 ver. 2026.07.26' },
      { k: '작사', v: '早川博隆' },
      { k: '작곡·편곡', v: '早川博隆 · 宇田川翔' },
      { k: '한국어 가사', v: 'Junghun · Yoogyeong · NICE73' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 2번 트랙 · 초회반 영상' },
    ],
    badges: ['멤버 소개 송', '한국어 ver. 「큐스토의 노래」', '첫 전국 투어 개막일 공개'],
    story: [
      '첫 전국 투어가 시작된 2025년 8월 27일, 「かわいいさがしてくれますか？」와 함께 배포가 시작된 곡이에요(보도자료 기준 — 공식 디스코그래피 목록에는 한국어 버전만 올라 있어요). 그날 투어 첫 공연에서도 불렀어요.',
      '2025년 11월 한국 킨텍스 「WONDERLIVET 2025」 무대에서도 불렀고, 2026년 7월 서울 단독(앙코르) 공연에서 한국어 버전을 처음 선보인 뒤 7월 26일 「큐스토의 노래」로 배포했어요. 1st 앨범의 2번 트랙이에요.',
    ],
    videos: [
      { id: 'plklYajMpvM', label: 'Dance Practice' },
      { id: 'DIlD51Q8KPg', label: '전국 투어 첫날 (2025.08.27)' },
      { id: 'ksgYbSPHaJI', label: '킨텍스 (2025.11.15)' },
      { id: 'HTEAgH2gK-k', label: '서울 단독 (2026.07.25)' },
    ],
    quiz: [
      { q: '이 곡의 한국어 버전 제목은?', options: ['큐스토의 노래', '동글동글 동글이', '프리큐큐', '귀엽기만 하면 안 되나요?'], answer: 0 },
      { q: '1st 앨범 「CUTIE LAND」에서 이 곡은 몇 번 트랙?', options: ['1번', '2번', '9번', '16번'], answer: 1 },
    ],
  },
  {
    id: 'homemakurhythm', title: 'ホメマクリズム', read: '호메마쿠리즈무', meaning: '칭찬 폭격 리듬',
    tagline: 'MUTEKI DEAD SNAKE 제공 · 발매 당일 아리아케 아레나에서', grad: ['#FF9F43', '#FF6B9D', '#FFC93C'],
    facts: [
      { k: '발매', v: '2026.06.17 디지털' },
      { k: '작사·작곡·편곡', v: 'MUTEKI DEAD SNAKE' },
      { k: '안무', v: 'SACO MAKITA' },
    ],
    badges: ['MUTEKI DEAD SNAKE 제공곡'],
    story: [
      'MUTEKI DEAD SNAKE가 작사·작곡·편곡을 맡고 SACO MAKITA가 안무를 만든 디지털 싱글이에요. 2026년 6월 17일 0시에 공개됐어요.',
      '발매 당일 아리아케 아레나 무대에서 불렀고, 10월 고베 월드 기념홀 공연에서도 선보였어요.',
    ],
    videos: [
      { id: 'kyuYOe7-G48', label: '有明アリーナ (2026.06.17)' },
      { id: 'BRk7MBFFoks', label: '神戸ワールド記念ホール (2026.10.31)' },
    ],
    quiz: [
      { q: '이 곡을 작사·작곡·편곡한 사람은?', options: ['MUTEKI DEAD SNAKE', 'ナユタン星人', '川谷絵音', 'ありぼぼ'], answer: 0 },
      { q: '발매 당일 이 곡을 부른 공연장은?', options: ['有明アリーナ', '日本武道館', '横浜アリーナ', 'Kアリーナ横浜'], answer: 0 },
    ],
  },
  {
    id: 'haru-flake', title: 'ハルフレーク', read: '하루후레-쿠', meaning: '봄(ハル) + 플레이크',
    tagline: '2025년 봄의 디지털 싱글 · 久下真音 작곡', grad: ['#FF6B9D', '#FFC93C', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2025.03.26 디지털' },
      { k: '작사', v: 'つむぎしゃち' },
      { k: '작곡·편곡', v: '久下真音' },
      { k: '안무', v: 'カンナ' },
    ],
    badges: ['Dance Practice 공개'],
    story: [
      '2025년 3월 26일에 나온 디지털 싱글이에요. 작사는 つむぎしゃち, 작곡·편곡은 久下真音, 안무는 カンナ가 맡았어요.',
      '발매 나흘 전인 3월 22일 Zepp Namba(오사카) 공연에서도 불렀어요.',
    ],
    videos: [
      { id: 'jHAFmuO2rPc', label: 'Dance Practice' },
      { id: 'RmIZT__aF-M', label: 'Zepp Namba (2025.03.22)' },
    ],
    quiz: [
      { q: '이 곡의 안무가는?', options: ['カンナ', 'SACO MAKITA', 'えりなっち', 'カミヤサキ'], answer: 0 },
      { q: '이 곡의 발매 시기는?', options: ['2025년 3월', '2025년 8월', '2026년 2월', '2026년 6월'], answer: 0 },
    ],
  },
  {
    id: 'chotto-hitosaji', title: 'チョットヒトサジ', read: '춋토 히토사지', meaning: '조금, 한 스푼',
    tagline: '2nd 싱글 초회반 수록 · ジンツチハシ 작사·작곡', grad: ['#3CCFA8', '#FFC93C', '#FF9F43'],
    facts: [
      { k: '발매', v: '2025.06.25 디지털' },
      { k: '작사·작곡', v: 'ジンツチハシ' },
      { k: '편곡', v: '河原レオ · ジンツチハシ' },
      { k: '안무', v: 'カミヤサキ' },
      { k: '사운드 프로듀스', v: '早川博隆' },
      { k: '수록', v: '2nd SINGLE 초회한정반 (2025.07.23)' },
    ],
    badges: ['2nd 싱글 초회반 수록', 'Dance Practice 공개'],
    story: [
      '2025년 6월 25일 디지털로 먼저 나왔고, 7월 2nd CD 싱글의 초회한정반에 실렸어요. 작사·작곡은 「キュートなキューたい」에도 참여한 ジンツチハシ, 사운드 프로듀스는 早川博隆이에요.',
      '공식 배포 링크 이름은 \'A Little Spoonful\'(한 스푼만)이에요. 발매 전인 2025년 2월 豊洲PIT 공연에서도 불렀어요.',
    ],
    videos: [
      { id: 'i8J-zHUTvGk', label: 'Dance Practice' },
      { id: 'ECr1Fvn_lcM', label: '豊洲PIT (2025.02.02)' },
    ],
    quiz: [
      { q: '이 곡이 실린 2nd CD 싱글의 반은?', options: ['초회한정반', 'CUTIE STREET盤', '통상반', 'STREET盤'], answer: 0 },
      { q: '이 곡의 작사·작곡가가 참여한 또 다른 곡은?', options: ['キュートなキューたい', 'ナイスだね', 'ハロハロミライ', 'Error404♡'], answer: 0 },
    ],
  },
  {
    id: 'more-berry-summer', title: 'モアベリサマー', read: '모아베리 사마-', meaning: '모어 베리 서머',
    tagline: 'ARTribe 제공 여름 노래 · 메모리 비디오', grad: ['#FF4757', '#FF9F43', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2025.08.13 디지털' },
      { k: '작사', v: 'YouToPure · Yamato Ito (ARTribe)' },
      { k: '작곡', v: 'DjeDje · YouToPure · N1K0 (ARTribe)' },
      { k: '트랙 프로듀스', v: 'DjeDje (ARTribe)' },
      { k: '아트워크', v: '3DCG かざまりさ · 로고 鵜飼まなみ (yenter)' },
    ],
    badges: ['ARTribe 제공곡', 'Memory Video 공개'],
    story: [
      '2025년 8월 13일 0시에 공개된 여름 디지털 싱글이에요. ARTribe 소속 크리에이터들이 작사·작곡을 맡았고, 아트워크는 3DCG 일러스트로 꾸몄어요.',
      '공개 전인 7월 21일 마쿠하리 메세 무대에서 불렀고, 9월 21일 ROCK IN JAPAN FESTIVAL(소가 스포츠 공원) 무대에서도 선보였어요. 공식 채널에는 \'Memory Video\'가 공개됐어요.',
    ],
    videos: [
      { id: 'z2oi4uftfLA', label: 'Memory Video' },
      { id: 'DCnRMSD8Ixc', label: '幕張メッセ (2025.07.21)' },
      { id: 'TbbmWKG0zTk', label: 'ROCK IN JAPAN (2025.09.21)' },
    ],
    quiz: [
      { q: '이 곡을 작사·작곡한 크리에이터들의 소속은?', options: ['ARTribe', 'amazuti', 'M-AG', 'CK Creative Studio'], answer: 0 },
      { q: '이 곡과 함께 공개된 영상의 종류는?', options: ['Memory Video', 'Animated MV', '세로 MV', '리액션 MV'], answer: 0 },
    ],
  },
  {
    id: 'tagen-koufukuron', title: '多元幸福論', read: '타겐 코-후쿠론', meaning: '다원 행복론',
    tagline: '큐스트의 첫 발라드', grad: ['#4A90D9', '#A06CD5', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2025.09.29 디지털' },
      { k: '작사', v: '吉田司' },
      { k: '작곡', v: '吉田司 · 川村祐寧' },
      { k: '편곡', v: '川村祐寧' },
      { k: '안무', v: 'カンナ' },
      { k: '아트워크', v: 'Miki Taguchi' },
    ],
    badges: ['첫 발라드', '도쿄 가든 시어터 라이브'],
    story: [
      '공식 디스코그래피가 \'첫 발라드 작품\'으로 소개하는 곡이에요. 작사는 吉田司, 작곡은 吉田司·川村祐寧, 편곡은 川村祐寧, 안무는 カンナ가 맡았어요.',
      '배포 전인 2025년 9월 9일 도쿄 가든 시어터 공연에서 불렀고, 2026년 아레나 투어 후쿠오카 공연에서도 선보였어요.',
    ],
    videos: [
      { id: '0zGUexG3Wa8', label: '東京ガーデンシアター (2025.09.09)' },
      { id: 'ROQLsgWCENI', label: 'マリンメッセ福岡 (2026.10.29)' },
    ],
    quiz: [
      { q: '이 곡은 큐스트의 첫 번째 무엇일까요?', options: ['발라드', '록 넘버', '영어 곡', '유닛곡'], answer: 0 },
      { q: '이 곡의 안무가는?', options: ['カンナ', 'SACO MAKITA', 'えりなっち', 'カミヤサキ'], answer: 0 },
    ],
  },
  {
    id: 'crush-on-you', title: 'Crush on you', read: '크러시 온 유', meaning: '너에게 반했어',
    tagline: '유닛 ちーむすとりーと (5인)의 곡', grad: ['#FF4757', '#4A90D9', '#A06CD5'],
    facts: [
      { k: '발매', v: '2026.04.21 디지털' },
      { k: '유닛', v: 'ちーむすとりーと — 아이카 · 카나 · 아야노 · 나기사 · 하루카' },
      { k: '작사·작곡·편곡', v: '板垣祐介' },
      { k: '안무', v: 'GENTA YAMAGUCHI' },
      { k: '수록', v: '3rd SINGLE STREET盤' },
    ],
    badges: ['5인 유닛곡', '「I Amai Me Mind」와 동시 공개'],
    story: [
      '아이카·카나·아야노·나기사·하루카 5명의 유닛 ちーむすとりーと의 곡이에요. 같은 날 공개된 ちーむきゅーてぃー의 「I Amai Me Mind」와 짝을 이루고, 두 곡의 MV 메이킹도 함께 공개됐어요.',
      '작사·작곡·편곡은 板垣祐介, 안무는 GENTA YAMAGUCHI가 맡았어요. 3rd 싱글의 STREET盤에 실렸어요.',
    ],
    videos: [
      { id: '_LbnAnoHOFQ', label: '공식 MV' },
      { id: 'pdl8ZDlFZ-M', label: '안무 영상' },
      { id: 'Wcm2NTyNouA', label: 'MV 메이킹 (두 유닛)' },
      { id: 'QNv5g3fi_5E', label: 'Zepp Haneda 라이브' },
      { id: 'yhWv_FO9R0o', label: '有明アリーナ (유닛곡 메들리)' },
    ],
    quiz: [
      { q: 'ちーむすとりーと에 속하지 않는 멤버는?', options: ['아이카', '나기사', '리사', '하루카'], answer: 2 },
      { q: '이 곡이 실린 3rd 싱글의 반은?', options: ['STREET盤', 'CUTIE盤', '초회한정반', '아니포케반'], answer: 0 },
    ],
  },
  {
    id: 'i-amai-me-mind', title: 'I Amai Me Mind', read: '아이 아마이 미 마인드', meaning: '달콤한(甘い) 마음',
    tagline: '유닛 ちーむきゅーてぃー (3인)의 곡', grad: ['#FFC93C', '#FF9F43', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2026.04.21 디지털' },
      { k: '유닛', v: 'ちーむきゅーてぃー — 리사 · 에미루 · 미유' },
      { k: '작사', v: 'ウエノトモコ' },
      { k: '작곡', v: '蒔田貴幸' },
      { k: '편곡', v: '川村祐寧' },
      { k: '안무', v: 'らん先生' },
      { k: '수록', v: '3rd SINGLE CUTIE盤' },
    ],
    badges: ['3인 유닛곡', '「Crush on you」와 동시 공개'],
    story: [
      '리사·에미루·미유 3명의 유닛 ちーむきゅーてぃー의 곡이에요. ちーむすとりーと의 「Crush on you」와 같은 날 공개됐어요.',
      '작사 ウエノトモコ, 작곡 蒔田貴幸, 편곡 川村祐寧, 안무 らん先生. 3rd 싱글의 CUTIE盤에 실렸어요.',
    ],
    videos: [
      { id: '6PdFLmbZAjs', label: '공식 MV' },
      { id: 'Wcm2NTyNouA', label: 'MV 메이킹 (두 유닛)' },
      { id: 'dFJ671XjT5o', label: 'Zepp Haneda 라이브' },
      { id: 'yhWv_FO9R0o', label: '有明アリーナ (유닛곡 메들리)' },
    ],
    quiz: [
      { q: 'ちーむきゅーてぃー의 멤버 수는?', options: ['2명', '3명', '5명', '8명'], answer: 1 },
      { q: '이 곡이 실린 3rd 싱글의 반은?', options: ['CUTIE盤', 'STREET盤', '통상반', '아니포케반'], answer: 0 },
    ],
  },
  {
    id: 'hitamuki-cinderella', title: 'ひたむきシンデレラ！', read: '히타무키 신데레라', meaning: '한결같은 신데렐라!',
    tagline: '데뷔 초부터 불러 온 곡 · 단독 발매 없이 MV로', grad: ['#4A90D9', '#A06CD5', '#FF6B9D'],
    facts: [
      { k: '공식 영상', v: '2024.09.08 恵比寿 라이브부터 (단독 발매 없음)' },
      { k: '작사', v: 'Orca' },
      { k: '작곡·편곡', v: '塩原大貴' },
      { k: '수록', v: '2nd SINGLE CUTIE STREET盤 (라이브 음원) · 1st ALBUM 「CUTIE LAND」 3번 트랙' },
    ],
    badges: ['Billboard JAPAN Hot 100 36위', '앨범 3번 트랙'],
    story: [
      '공식 디스코그래피에 단독 발매로는 올라 있지 않지만, 공식 MV가 있고 데뷔 직후인 2024년 9월 공연부터 불러 온 곡이에요. Billboard JAPAN Hot 100에는 36위로 진입했어요.',
      '2nd CD 싱글 CUTIE STREET盤에 라이브 음원이 실렸고, 1st 앨범 「CUTIE LAND」에 3번 트랙으로 들어가요. (작사·작곡은 UtaTen·ChordWiki 기준 — 공식 크레딧은 확인되지 않았어요)',
    ],
    videos: [
      { id: 'AtDErGSpfYQ', label: '공식 MV' },
      { id: 'bGkgQ-BXxm0', label: '안무 영상 (MV edition)' },
      { id: 'oSAbW5HXNxY', label: 'Dance Practice' },
      { id: 'ouG5yFJVQBo', label: '恵比寿 (2024.09.08)' },
      { id: 'H87dEasUmSM', label: '日本武道館 라이브' },
    ],
    quiz: [
      { q: '1st 앨범 「CUTIE LAND」에서 이 곡은 몇 번 트랙?', options: ['2번', '3번', '7번', '13번'], answer: 1 },
      { q: '이 곡의 라이브 음원이 실린 싱글은?', options: ['2nd 싱글 CUTIE STREET盤', '1st 싱글 초회반', '3rd 싱글 통상반', '3rd 싱글 STREET盤'], answer: 0 },
    ],
  },
  // 2026-11-29 (#285): CUTIE LAND new songs. Credits from the official CUTIE STREET live-video descriptions
  // (9MkHcqsXvHI / v8_ulAC-Ucw / z4LR0FoTKxk); release + lineups + blurbs from ASOBISYSTEM's PR TIMES release
  // https://prtimes.jp/main/html/rd/p/000000945.000017258.html (some press copies still swap the two 3-member lineups —
  // the PR text and the official video titles agree on the lineups below). TREASURES: Oricon news 2475133 + official clip.
  {
    id: 'oyasumi-siren-night', title: 'おやすみサイレンナイト', read: '오야스미 사이렌 나이토', meaning: '잘 자, 사이렌 나이트 (Goodnight Siren Night)',
    tagline: '나기사 · 하루카 유닛 コットンキャンディー의 곡', grad: ['#A06CD5', '#FF6B9D', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2026.11.11 디지털 (앨범 선행 배신)' },
      { k: '유닛', v: 'コットンキャンディー — 나기사 · 하루카' },
      { k: '작사·작곡', v: 'ひろせひろせ' },
      { k: '편곡', v: '大石捷人 (YCM)' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 11번 트랙' },
    ],
    badges: ['2인 유닛곡', '아레나 투어에서 첫 공개', '앨범 선행 배신 3곡 중 하나'],
    story: [
      '마나베 나기사와 사쿠라바 하루카, 두 사람의 유닛 コットンキャンディー(코튼캔디)의 곡이에요. 아레나 투어 「CUTIE LAND」에서 처음 공개됐고, 앨범 발매 전인 11월 11일에 먼저 배신됐어요.',
      '공식 소개로는 묵직하고 힘 있는 사운드에 달콤하고 중독성 있는 멜로디를 더해, 귀여움 속에 단단함과 미스터리한 매력이 느껴지는 곡이에요. 작사·작곡은 ひろせひろせ, 편곡은 大石捷人(YCM).',
    ],
    videos: [
      { id: '9MkHcqsXvHI', label: '첫 공개 LIVE 영상' },
      { id: '5bt7_XlD1VQ', label: '새 유닛 밀착 ③' },
    ],
    quiz: [
      { q: 'コットンキャンディー의 두 멤버는?', options: ['리사 · 미유', '나기사 · 하루카', '카나 · 아야노', '아이카 · 에미루'], answer: 1 },
      { q: '이 곡이 처음 공개된 무대는?', options: ['日本武道館', '아레나 투어 「CUTIE LAND」', 'TIF 2026', '紅白'], answer: 1 },
    ],
  },
  {
    id: 'don-don-don', title: 'どんどんどん！', read: '돈돈돈!', meaning: '쭉쭉 앞으로! (DON DON DON!)',
    tagline: '리사 · 아이카 · 미유 유닛 チーム占い의 곡', grad: ['#FFC93C', '#FF4757', '#5DC8F5'],
    facts: [
      { k: '발매', v: '2026.11.11 디지털 (앨범 선행 배신)' },
      { k: '유닛', v: 'チーム占い — 리사 · 아이카 · 미유' },
      { k: '작사·작곡', v: 'ひろせひろせ' },
      { k: '편곡', v: '大石捷人 (YCM)' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 12번 트랙' },
    ],
    badges: ['3인 유닛곡', '아레나 투어에서 첫 공개', '앨범 선행 배신 3곡 중 하나'],
    story: [
      '후루사와 리사, 사노 아이카, 우메다 미유 3명의 유닛 チーム占い(팀 점술)의 곡이에요. 아레나 투어에서 처음 공개됐고, 11월 11일에 앨범보다 먼저 배신됐어요.',
      '반짝반짝한 행복감이 넘치는 곡으로, 긍정적인 가사와 멜로디가 듣는 사람의 일상에 다가가 자연스럽게 힘을 준다는 소개예요. 「おやすみサイレンナイト」와 같은 ひろせひろせ 작사·작곡, 大石捷人(YCM) 편곡이에요.',
    ],
    videos: [
      { id: 'v8_ulAC-Ucw', label: '첫 공개 LIVE 영상' },
      { id: 'dF1w4o1V1UQ', label: '새 유닛 밀착 ①' },
    ],
    quiz: [
      { q: 'チーム占い에 속하지 않는 멤버는?', options: ['리사', '아이카', '에미루', '미유'], answer: 2 },
      { q: '이 곡의 작사·작곡가는?', options: ['ひろせひろせ', '早川博隆', 'Yuki.KT', '板垣祐介'], answer: 0 },
    ],
  },
  {
    id: 'kimi-nanda', title: '君なんだ', read: '키미난다', meaning: '바로 너야 (You\'re the One.)',
    tagline: '카나 · 아야노 · 에미루 유닛 自然의 곡', grad: ['#3CCFA8', '#4A90D9', '#FF9F43'],
    facts: [
      { k: '발매', v: '2026.11.11 디지털 (앨범 선행 배신)' },
      { k: '유닛', v: '自然 — 카나 · 아야노 · 에미루' },
      { k: '작사', v: '安部大希 (amazuti)' },
      { k: '작곡', v: '安部大希 · 宮崎諒 (amazuti)' },
      { k: '편곡', v: '宮崎諒 (amazuti)' },
      { k: '수록', v: '1st ALBUM 「CUTIE LAND」 13번 트랙' },
    ],
    badges: ['3인 유닛곡', '아레나 투어에서 첫 공개', '앨범 선행 배신 3곡 중 하나'],
    story: [
      '이타쿠라 카나, 마스다 아야노, 카와모토 에미루 3명의 유닛 自然(자연)의 곡이에요. 아레나 투어에서 처음 공개됐고, 11월 11일에 앨범보다 먼저 배신됐어요.',
      '곧은 메시지를 담은 정통 아이돌 송으로, 열심히 하는 모든 사람의 등을 밀어 주는 용기가 되는 곡이라는 소개예요. 작사 安部大希, 작곡 安部大希·宮崎諒, 편곡 宮崎諒 (amazuti).',
    ],
    videos: [
      { id: 'z4LR0FoTKxk', label: '첫 공개 LIVE 영상' },
      { id: 'megDg5UnaKI', label: '새 유닛 밀착 ②' },
    ],
    quiz: [
      { q: '유닛 自然의 멤버가 아닌 사람은?', options: ['카나', '아야노', '에미루', '나기사'], answer: 3 },
      { q: '「君なんだ」는 앨범 몇 번 트랙?', options: ['8번', '11번', '13번', '15번'], answer: 2 },
    ],
  },
  // PARTY TIME (#307): credits from the official MV's description (cehi0vYK9hQ, 2026-12-02); theme and MV notes from ASOBISYSTEM's
  // press release 000000971 (2026-12-02 21:00); first performed on the arena tour (000000945), 16th song at the 11/29 final (000000966).
  {
    id: 'party-time', title: 'PARTY TIME', read: '파티 타임', meaning: '파티 시간!',
    tagline: '아레나 투어에서 처음 선보인 신곡 · 앨범 발매일에 MV 공개', grad: ['#4b2a8f', '#c2185b', '#1d6fb8'],
    facts: [
      { k: '발매', v: '2026.12.02 1st ALBUM 「CUTIE LAND」 8번 트랙 (첫 음원)' },
      { k: 'MV', v: '2026.12.02 공개 · 촬영지 横浜・八景島シーパラダイス' },
      { k: '작사', v: 'NATSUKI FUJIKAWA · YouToPure (ARTribe)' },
      { k: '작곡', v: 'SAKEN ICHIKABE · NATSUKI FUJIKAWA · YouToPure (ARTribe)' },
      { k: '편곡', v: 'SAKEN ICHIKABE (ARTribe)' },
      { k: '안무', v: 'GENTA YAMAGUCHI' },
      { k: 'MV 감독', v: 'YUSUKE OHCHI (Village Inc.)' },
    ],
    badges: ['아레나 투어 첫 공개 신곡', '앨범 발매일 MV', '8명 전원'],
    story: [
      '첫 아레나 투어 「CUTIE LAND」에서 처음 선보인 신곡이에요. 정식 음원은 12월 2일 발매된 1st 앨범에 8번 트랙으로 처음 실렸고, 같은 날 MV도 공개됐어요. 11/29 아이치 파이널에서는 조금 다크한 \'미스테리어스 랜드\' 구간의 16번째 곡이었어요.',
      '테마는 \'아양 떨지 않는 영악함(媚びないあざとさ)\'. 자기 매력을 누구보다 잘 알고 귀여움도, 강함도, 여유도 전부 무기로 쓰는 \'죄 많은 여자(罪な女)\'를 그린, 달콤하면서 매운 라이브 곡이라는 소개예요.',
      'MV의 무대는 밤의 유원지. 레이저가 회전목마를 비추는 가운데 쿨한 모노톤 의상의 8명이 날카로운 댄스를 보여줘요.',
    ],
    videos: [
      { id: 'cehi0vYK9hQ', label: 'MV' },
    ],
    quiz: [
      { q: '「PARTY TIME」 MV의 무대는?', options: ['학교', '밤의 유원지', '바닷가', '우주선'], answer: 1 },
      { q: '「PARTY TIME」은 앨범 몇 번 트랙?', options: ['6번', '8번', '13번', '16번'], answer: 1 },
    ],
  },
  // TREASURES credits: Melon song 603725252 (album 15085941), read 2026-12-02 21:45 — the same pages match the MV credits of PARTY TIME and the known credits of Shooting Star (早川博隆) and ひたむきシンデレラ！ (Orca / 塩原大貴).
  {
    id: 'treasures', title: 'TREASURES', read: '트레저스', meaning: '보물들',
    tagline: '데뷔 2주년 기념곡 · 부도칸에서 깜짝 첫 공개', grad: ['#FFC93C', '#FF6B9D', '#A06CD5'],
    facts: [
      { k: '첫 공개', v: '2026.08.26 日本武道館 「8TREASURES」 (2주년 공연)' },
      { k: '발매', v: '2026.12.02 1st ALBUM 「CUTIE LAND」 15번 트랙' },
      { k: '멤버', v: '8명 전원' },
      { k: '작사·작곡·편곡', v: 'Yuki.KT (멜론 곡 정보, 앨범 발매 후 확인)' },
    ],
    badges: ['2주년 기념곡', '부도칸 깜짝 첫 공개', '공연 제목 「8TREASURES」에서 온 곡'],
    story: [
      '데뷔 2주년을 기념해 만든 곡으로, 첫 日本武道館 공연 「8TREASURES」에서 깜짝 첫 공개됐어요. 공연 제목처럼 8명의 보물 같은 추억을 가사에 담아, 크게 성장해 온 지금까지와 앞으로를 노래한다는 소개예요.',
      '정식 음원은 1st 앨범 「CUTIE LAND」(12/2)에 15번 트랙으로 처음 실렸어요. 작사·작곡·편곡은 Yuki.KT. 공식 영상은 부도칸 라이브의 짧은 버전이 있어요.',
    ],
    videos: [
      { id: 'n_-qi2cyToA', label: '日本武道館 LIVE (짧은 버전)' },
    ],
    quiz: [
      { q: '「TREASURES」가 처음 공개된 곳은?', options: ['横浜アリーナ', '日本武道館', '豊洲PIT', 'IGアリーナ'], answer: 1 },
      { q: '이 곡은 데뷔 몇 주년 기념곡?', options: ['1주년', '2주년', '3주년', '5주년'], answer: 1 },
    ],
  },
]
export const songById = Object.fromEntries(songs.map((s) => [s.id, s]))
