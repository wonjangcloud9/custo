// Search index for the ⌘K palette — dynamically imported on first open so the
// full video dataset isn't part of every page's bundle.
import { members, memberById } from './members'
import { releases, melonTitle } from './discography'
import { events, catMeta } from './events'
import videosRaw from './videos.json'
import appearancesRaw from './appearances.json'
import { songs } from './songs'
import { nickWords } from './songNicks'

interface Video { id: string; title: string; duration: string; category: string; date: string; members?: string[] }
export type Kind = 'page' | 'member' | 'release' | 'event' | 'video'
export interface Hit { kind: Kind; title: string; sub: string; href: string; ext?: boolean; color?: string; icon: string; ico?: string; hay: string; t?: string; tj?: string; hj?: string; cho?: string; words?: string[]; date?: string }

// ── normalisation ─────────────────────────────────────────────
// lower-case, full/half-width folded, katakana → hiragana (キュー = きゅー), long-vowel marks and punctuation dropped
const kata2hira = (s: string) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
export const norm = (s: string) => kata2hira(s.toLowerCase().normalize('NFKC')).replace(/[\s・·、。！!？?「」『』【】()（）\-_/~〜ー'’"“”.,:;#&+*♡♥☆★…|]/g, '')

// Hangul → compatibility jamo, so a syllable that is still being typed ('산' on the way to '사노') and partial input
// match: '사노' → ㅅㅏㄴㅗ contains ㅅㅏㄴ. Double finals split into their two consonants.
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
const JUNG = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅗㅏ', 'ㅗㅐ', 'ㅗㅣ', 'ㅛ', 'ㅜ', 'ㅜㅓ', 'ㅜㅔ', 'ㅜㅣ', 'ㅠ', 'ㅡ', 'ㅡㅣ', 'ㅣ']
const JONG = ['', 'ㄱ', 'ㄲ', 'ㄱㅅ', 'ㄴ', 'ㄴㅈ', 'ㄴㅎ', 'ㄷ', 'ㄹ', 'ㄹㄱ', 'ㄹㅁ', 'ㄹㅂ', 'ㄹㅅ', 'ㄹㅌ', 'ㄹㅍ', 'ㄹㅎ', 'ㅁ', 'ㅂ', 'ㅂㅅ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']
const CLUSTER: Record<string, string> = { ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ', ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ' }
export function jamo(s: string) {
  let o = ''
  for (const ch of s) {
    const c = ch.charCodeAt(0) - 0xac00
    if (c >= 0 && c < 11172) o += CHO[Math.floor(c / 588)] + JUNG[Math.floor((c % 588) / 28)] + JONG[c % 28]
    else o += CLUSTER[ch] ?? ch
  }
  return o
}
// initials only ('사노아이카' → 'ㅅㄴㅇㅇㅋ'); non-Hangul characters are dropped
const chosung = (s: string) => { let o = ''; for (const ch of s) { const c = ch.charCodeAt(0) - 0xac00; if (c >= 0 && c < 11172) o += CHO[Math.floor(c / 588)] } return o }
const ONLY_CHO = /^[ㄱ-ㅎ]+$/

// ── what fans actually type: the same thing in Korean / Japanese / English / slang ──
const SYN: string[][] = [
  ['큐티스트리트', '큐스트', '큐스토', '큐티', 'cutiestreet', 'cutie street', 'キューティーストリート', 'きゅーすと', 'キュースト'],
  ['홍백', '홍백가합전', '紅白', '紅白歌合戦', 'kohaku', 'nhk'],
  ['엠카', '엠카운트다운', 'mcountdown', 'm countdown', 'エムカ'],
  ['뮤직뱅크', '뮤뱅', 'musicbank'], ['음악중심', '음중', 'musiccore'], ['음방', '음악방송', '音楽番組'],
  ['부도칸', '무도관', '武道館', 'budokan'],
  ['생일', '생탄제', '생탄', '생일축하', '生誕祭', 'birthday', 'お誕生日'],
  ['뮤비', '뮤직비디오', 'mv', 'music video', 'musicvideo'],
  ['직캠', '개인캠', '推しカメラ', '推しカメ', 'fancam', 'focus', 'kawaiifocus', 'ソロ'],
  ['안무', '안무영상', '연습영상', '댄스', 'dance', 'dancepractice', 'ダンス', '踊ってみた', '振り付け'],
  ['라이브', '공연', '콘서트', 'live', 'ライブ', 'コンサート'],
  ['투어', 'tour', 'ツアー', '아레나', 'arena', 'アリーナ'],
  ['예능', 'variety', 'バラエティ', '방송', 'tv', 'テレビ'],
  ['브이로그', 'vlog'], ['메이킹', '비하인드', 'making', 'behind', 'メイキング', 'オフショット'],
  ['앨범', 'album', 'アルバム'], ['큐티랜드', 'cutieland', 'cutie land'],
  ['한국', '한국어', 'korea', 'korean', '韓国', '韓国語'], ['대만', '타이베이', 'taiwan', 'taipei', '台湾', '台北'], ['홍콩', 'hongkong', 'hong kong', '香港'], ['아시아', '아시아투어', 'asia', 'アジア'], ['하와이', 'hawaii', 'ハワイ'], ['제너레이션스', '제네레이션즈', 'generations', 'ジェネレーションズ', 'ジェネ'], ['투맨', '합동공연', '대반', 'two man', 'twoman', 'ツーマン', '対バン'],
  ['세트리스트', '셋리스트', '세트리', '세토리', '셋리', 'setlist', 'set list', 'セトリ', 'セットリスト'],
  ['굿즈', '엠디', 'md', 'goods', 'グッズ', '물판', '物販'], ['애니메이트', '아니메이트', 'animate', 'アニメイト'],
  ['일정', '스케줄', '스케쥴', 'schedule', 'スケジュール', '달력', '캘린더'],
  ['퀴즈', 'quiz', '게임', 'クイズ'], ['펜라이트', '응원봉', 'penlight', 'ペンライト'],
  ['퍼스트테이크', 'thefirsttake', 'firsttake', 'first take'], ['특전회', '사인회', '특전', '特典会', 'サイン会', 'お渡し会'],
  ['노래', '곡', '가사', 'song', '曲', '歌'], ['소식', '뉴스', 'news', 'お知らせ', 'information'],
  ['멤버', '프로필', 'member', 'profile', 'メンバー'], ['유닛', 'unit', 'ユニット'], ['여정', '역사', '연혁', 'history', 'journey'],
  ['지도', '월드맵', '세계', 'map', 'world', '地図'], ['입문', '처음', '초보', '뉴비', 'start', 'beginner'],
  ['귀엽기만하면안되나요', 'かわいいだけじゃだめですか', '카와이이다케', '카와이다케쟈', '카와이다케쟈다메데스카', 'kawaiidake', '카와다메'],
  ['동글동글', '동글이', '동글동글동글이', '포켓몬', '포켓몬노래', '포켓몬스터', '피카츄', 'ポケモン', '큐트한구체', 'キュートなキューたい', 'cutiesphere', '큐타이'], ['자기소개노래', '자기소개', '큐스토의노래', '큐스트의노래', 'きゅーすとのうた'],
  ['프리큐큐', 'ぷりきゅきゅ', 'puricucu', 'purikyukyu'],
]
// colour words in Korean for each member colour
const COLOR_KO: Record<string, string> = { Yellow: '노랑 노란색 옐로우 黄色', Red: '빨강 빨간색 레드 赤', 'Mint Green': '민트 초록 그린 緑 ミント', Blue: '파랑 파랑이 파랑언니 파란색 블루 青', Orange: '주황 오렌지 オレンジ', 'Light Blue': '하늘색 스카이블루 水色', Purple: '보라 보라색 퍼플 紫', Pink: '분홍 핑크 ピンク' }
const SYN_N = SYN.map((g) => g.map(norm))
function expand(t: string, loose = true): string[] {
  const out = new Set([t])
  if (t.length < 2) return [t]
  // a word that IS a synonym (or the start of one) only brings its own group: '아시아투어' used to pull in the
  // tour/arena group too, just because it contains '투어', and 13 arena-tour dates ranked above the Asia tour (#289).
  // Only a word that is no synonym itself falls back to the groups whose words it contains ('아레나투어', '한국공연').
  const own = SYN_N.filter((g) => g.some((w) => w === t || (w.startsWith(t) && w.length - t.length <= 3)))
  const groups = own.length || !loose ? own : SYN_N.filter((g) => g.some((w) => w.length >= 2 && t.includes(w)))
  for (const g of groups) for (const w of g) out.add(w)
  return [...out]
}

// one-edit typo tolerance (insert/delete/substitute), compared on jamo so '사누' ≈ '사노'
function within1(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0, j = 0, e = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue }
    if (++e > 1) return false
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++ }
  }
  return e + (a.length - i) + (b.length - j) <= 1
}

const BOOST: Record<Kind, number> = { member: 4, page: 3, release: 2, event: 1, video: 0 }
/** Ranked search: every query word must match (via one of its synonyms); better matches score higher. */
// ── dates (#294) ──────────────────────────────────────────────
// '3월 17일', '3/17', '12.23', '1-23', '2027.2.27', '2027-02-27', '3月17日' → { y?, m, d }. The rest of the query stays a normal search.
const DATE_RE = /(?:^|\s)(?:(20\d\d)\s*[.\/\-년年]\s*)?(1[0-2]|0?[1-9])\s*(?:월|月|[.\/\-])\s*(3[01]|[12]\d|0?[1-9])\s*(?:일|日)?(?=\s|$)/
export function parseDate(q: string): { y?: number; m: number; d: number; rest: string } | null {
  const m = q.match(DATE_RE)
  if (!m) return null
  return { y: m[1] ? +m[1] : undefined, m: +m[2], d: +m[3], rest: (q.slice(0, m.index) + ' ' + q.slice(m.index! + m[0].length)).trim() }
}
function searchByDate(index: Hit[], dt: { y?: number; m: number; d: number; rest: string }, kind: 'all' | Kind): Hit[] {
  const md = `-${String(dt.m).padStart(2, '0')}-${String(dt.d).padStart(2, '0')}`
  const pool = (dt.rest ? find(index, dt.rest, kind) : index.filter((h) => kind === 'all' || h.kind === kind))
    .filter((h) => h.date && h.date.slice(4, 10) === md && (!dt.y || +h.date.slice(0, 4) === dt.y))
  // schedule first, then releases and videos; without a year the nearest year comes first (this year's or next year's date before old ones)
  const now = Date.now()
  const rank: Partial<Record<Kind, number>> = { event: 0, release: 1, video: 2 }
  return pool.sort((a, b) => (rank[a.kind] ?? 3) - (rank[b.kind] ?? 3) || Math.abs(Date.parse(a.date!) - now) - Math.abs(Date.parse(b.date!) - now))
}

// '큐스토 굿즈', '큐티스트리트 노래방': everything here is about the group, so its name says nothing. Left in, it matched the
// pages with '큐스트' in the title and the world map came first for almost every such query (#348). A name followed by
// 의/の is part of a title (큐스토의 노래, きゅーすとのうた) and stays.
const BRAND = /(?:큐스토|큐스트|쿠스토|큐티\s*스트(?:리트|릿)|cutie\s*street|きゅーすと|キュースト|キューティーストリート)(?!의|の)/gi

export function search(index: Hit[], q: string, kind: 'all' | Kind = 'all'): Hit[] {
  const bare = q.replace(BRAND, ' ').replace(/\s+/g, ' ').trim()
  if (bare !== q.trim()) {
    const about = ['/about', '/members/', '/korea/', '/start/']
    // the name alone: what the group is, who is in it, then the usual matches
    if (!norm(bare)) {
      const top = about.flatMap((x) => index.filter((h) => h.kind === 'page' && h.href.endsWith(x) && (kind === 'all' || kind === 'page')))
      return [...top, ...find(index, q, kind).filter((h) => !top.includes(h))]
    }
    const hits = find(index, bare, kind)
    if (hits.length) return hits
  }
  const hits = find(index, q, kind)
  if (hits.length) return hits
  // nothing has every word ('사노 아이카 나무위키'): drop words from the end, as long as two letters are left
  const words = (bare || q).trim().split(/\s+/)
  while (words.length > 1) {
    words.pop()
    const h = norm(words.join('')).length > 1 ? find(index, words.join(' '), kind) : []
    if (h.length) return h
  }
  return []
}
function find(index: Hit[], q: string, kind: 'all' | Kind = 'all', loose = true): Hit[] {
  const dt = parseDate(q)
  if (dt) {
    // '12/6 굿즈': that day's items matching the rest; none → everything on that day (closer to what was meant than a date-less search)
    const hits = searchByDate(index, dt, kind)
    if (hits.length || !dt.rest) return hits
    const day = searchByDate(index, { ...dt, rest: '' }, kind)
    if (day.length) return day
  }
  const raw = q.trim().split(/\s+/).filter(Boolean)
  if (!raw.length) return []
  const terms = raw.map((w) => {
    const n = norm(w)
    if (ONLY_CHO.test(w)) return { cho: w, alts: [] as { n: string; j: string }[] }
    return { cho: '', alts: expand(n, loose).map((a) => ({ n: a, j: jamo(a) })) }
  }).filter((t) => t.cho || t.alts[0]?.n)
  // 'kawaii dake' / '사노 아이카': also try the words glued together as one term (titles have no spaces after norm)
  if (raw.length > 1 && !terms.some((t) => t.cho)) {
    const glued = raw.map(norm).join('')
    const solo = find(index, glued, kind, false) // the glued form is matched as written: no synonyms of the words inside it
    if (solo.length) {
      const rest = searchSplit(index, terms, kind)
      const seen = new Set(solo.slice(0, 12))
      return [...solo.slice(0, 12), ...rest.filter((h) => !seen.has(h)), ...solo.slice(12).filter((h) => !rest.includes(h))]
    }
  }
  return searchSplit(index, terms, kind)
}
type Term = { cho: string; alts: { n: string; j: string }[] }
function searchSplit(index: Hit[], terms: Term[], kind: 'all' | Kind): Hit[] {
  const today = Date.now()
  const out: { h: Hit; s: number }[] = []
  for (const h of index) {
    if (kind !== 'all' && h.kind !== kind) continue
    let total = 0
    for (const t of terms) {
      let best = 0
      if (t.cho) { if (h.cho!.startsWith(t.cho)) best = 5; else if (h.cho!.includes(t.cho)) best = 3 }
      else for (const [k, a] of t.alts.entries()) {
        const syn = k === 0 ? 0 : 1 // a synonym hit ranks a bit below the literal word
        let s = 0
        if (h.t!.startsWith(a.n) || h.tj!.startsWith(a.j)) s = 8
        else if (h.t!.includes(a.n) || h.tj!.includes(a.j)) s = 6
        else if (h.hay.includes(a.n) || h.hj!.includes(a.j)) s = 3
        else if (k === 0 && a.j.length >= 4 && h.words!.some((w) => within1(a.j, w) || (w.length > a.j.length && within1(a.j, w.slice(0, a.j.length))))) s = 1
        if (s) best = Math.max(best, s - syn)
      }
      if (!best) { total = 0; break }
      total += best
    }
    if (!total) continue
    // newer videos/events float up a little among equally good matches
    const age = h.date ? Math.min(1, (today - Date.parse(h.date)) / (365 * 864e5)) : 0.5
    out.push({ h, s: total + BOOST[h.kind] + (1 - Math.abs(age)) * 0.9 })
  }
  return out.sort((a, b) => b.s - a.s).map((x) => x.h)
}

function finish(h: Hit): Hit {
  const t = norm(h.title)
  const words = [...new Set((h.title + ' ' + h.sub).split(/[\s・·、。「」『』【】()（）/|—-]+/).map((w) => jamo(norm(w))).filter((w) => w.length >= 3))]
  return { ...h, t, tj: jamo(t), hj: jamo(h.hay), cho: chosung(h.title.replace(/\s+/g, '')) + ' ' + chosung(h.hay), words }
}

// [title, path, icon, extra words people search for]
const PAGES: [string, string, string, string][] = [
  ['홈', '/', 'heart', '메인 오늘 오늘의큐스트 home'], ['정상까지의 여정 (3D)', '/journey/', 'mountain', '후지산 등반 연혁 역사 타임라인 데뷔 도쿄돔 東京ドーム 정상 목표'], ['큐스트 월드맵 (활동한 나라·도시)', '/world/', 'globe', '지구본 해외 공연 도시'],
  ['멤버 전체 (나이·키·생일·컬러)', '/members/', 'heart', '멤버소개 프로필 생일 나이 키 나이순 맏언니 막내 키순 색깔 색상 코드 멤버컬러 담당 색'], ['큐티스트리트(큐스토)란? — 그룹 소개', '/about', 'heart', '그룹 소개 데뷔 데뷔일 한국데뷔 소속사 하이브 아소비시스템 카와이랩 몇명 인원 수상 연혁 나무위키 wiki 뜻'], ['유닛 & 케미', '/units/', 'sparkle', '조합 케미 콤비'],
  ['영상 아카이브', '/videos/', 'film', '유튜브 youtube 공식채널'], ['디스코그래피', '/discography/', 'disc', '음반 싱글 발매 곡목록 트랙'], ['스케줄', '/schedule/', 'calendar', 'concert schedule 공연 일정 이벤트 다음 일정 카운트다운 ics'],
  ['나의 ♡ 앨범', '/likes/', 'heart', '좋아요 저장 즐겨찾기'], ['라이브 가이드 · 펜라이트', '/live-guide/', 'penlight', '응원법 준비물 체크리스트 멤버컬러'], ['나와 닮은 멤버 테스트', '/which-member/', 'target', '심리테스트 성향 결과'],
  ['공식 소식', '/news/', 'news', '공지 티켓 발표'], ['CUTIE LAND 앨범 특집', '/cutie-land/', 'disc', '1집 정규 트랙리스트 아레나 투어 스탬프 랠리 arena tour 멜론 melon 음원 스트리밍 듣기 영어 제목'], ['입문 가이드 (처음이에요)', '/start/', 'sparkle', '추천 영상 먼저 볼 것'],
  ['홍백가합전 특집 (紅白)', '/kohaku/', 'fan', '홍백 다시보기 무대 영상 클립 직캠 연말 12월31일 첫출장 시간 라인업 출연진 순서 곡순 첫순서 오프닝 메들리 아일릿 illit 앤팀 요아소비 아이돌'], ['연말 무대 가이드 2026', '/year-end/', 'tv', '연말 특집 방송 엠스테 레코드대상 레코대 홍백 카운트다운 12월'], ['2026 큐스트 연말결산', '/wrapped/', 'sparkle', '결산 랩드 wrapped 올해 2026 올해의곡'], ['큐스트 in KOREA (한국 공연·한국어 버전)', '/korea/', 'pin', '내한 서울 한국팬 내한공연 한국공연 콘서트 단독 공연 티켓 티켓팅 예매 가격 시간 좌석 킨텍스 kintex 멜론티켓 2027 선예매 취소 수수료 환불 취소표'], ['한국 데뷔 싱글 「두근뚜근?」 · 팬사인회 응모', '/korea/#debut', 'sparkle', '예약 예약판매 판매처 특전 포토카드 포토북 디지팩 팬사인회 팬싸 영통 영상통화 응모 애플뮤직 위버스 예스24 알라딘 메이크스타 앨범 한국 데뷔 한국데뷔 데뷔일 데뷔 싱글 두근뚜근 스키도키 すきどき 韓国デビュー debut in korea 1월 18일 밋앤그릿 미트앤그릿 meet greet 팬미팅 음악방송'], ['K-pop 챌린지 쇼츠 모음 (NEON·REDRED·아이돌 콜라보)', '/korea/#kpop', 'film', '쇼츠 shorts 챌린지 challenge 네온 neon a2o lite 레드레드 cortis 코르티스 보넥도 boynextdoor 아일릿 illit 체포하겠어 under arrest 아이브 ive 엔믹스 nmixx 하츠투하츠 txt 투바투 nct 플레이브 plave tws 투어스 meovv 미야오 izna 예나 콜라보 같이 춤'], ['첫 아시아 투어 2027 (1st ASIA TOUR)', '/asia-tour/', 'globe', '아시아투어 asia tour 요코하마 타이베이 대만 홍콩 해외 투어 티켓 예매 한국 일정'], ['영상 통계', '/videos/stats/', 'trophy', '조회수 차트 그래프'],
  ['레전드 무대', '/stages/', 'mic', '명무대 무대영상 음방 음악방송 엠카운트다운 뮤직뱅크 음악중심 인기가요 직캠 회차 사녹'], ['출연 아카이브 (다른 채널 출연 영상)', '/appearances/', 'tv', '외부 출연 다른채널'], ['MV 장면 퀴즈 (곡 맞히기 게임)', '/mv-quiz/', 'target', '노래 맞히기'],
  ['한국에서 홍백·NHK 방송 TV로 보는 법', '/year-end/#watch-korea', 'tv', 'NHK 월드 프리미엄 world premium 채널 지니티비 비티비 유플러스 스카이라이프 케이블 생중계 시청 방법 우타콘 베뉴101 venue101'], ['공식 응원 영상 8편 (응원법·콜 예습)', '/live-guide/#cheer', 'megaphone', '응원법 콜 구호 엘 영상 에일 떼창 예습 킨텍스 エール コール 楽しみ方'],
  ['배경화면 만들기 (멤버별)', '/wallpaper/', 'heart', '배경화면 배경 화면 폰배경 잠금화면 월페이퍼 wallpaper 壁紙 멤버컬러 최애 후루사와 리사 사노 아이카 이타쿠라 카나 마스다 아야노 카와모토 에미루 우메다 미유 마나베 나기사 사쿠라바 하루카'],
  ['가사 찾기 (한국어 가사·한글 발음)', '/lyrics/', 'music', '앞머리 가사 제목 모르는 노래 가사 발음 독음 번역 해석 한국어 가사 일본어 가사 멜론 lyrics 歌詞 귀엽기만 하면 안 되나요 프리큐큐 동글동글 동글이 큐스토의 노래'],
  ['카와이랩 그룹 · 서울 오디션', '/kawaii-lab/', 'hearts', '카와이랩 카와이 랩 나무위키 한국인 kawaii lab カワラボ 오디션 서울 오디션 한국 오디션 지원 자격 메이츠 mates 사우스 south 후르츠지퍼 후르츠 지퍼 프루츠 지퍼 fruits zipper 캔디튠 candy tune 스위트스테디 sweet steady 모어스타 more star 자매 그룹 소속사 아소비시스템 asobisystem 기무라 미사'],
  ['대특전회 · 체키 안내', '/tokutenkai/', 'ticket', '대특전회 대특 특전회 특전권 참가권 체키 투샷 프린트체키 사인회 팬미팅 팬싸 온라인특전회 빙고 신분증 여권 마스크 大特典会 特典会 チェキ sukisuki'],
  ['팬클럽 가입 · 팬덤명 뜻', '/fanclub/', 'ticket', '팬클럽 가입방법 가격 회비 위버스 weverse 멤버십 글로벌 멤버십 선예매 추첨 티켓팅 갱신 일본 팬클럽 fc ファンクラブ 팬덤명 팬덤 이름 팬네임 큐테스트 큐스토 뜻 きゅーてすと ファンネーム'],
  ['굿즈 파는 곳 · 응원봉 가격', '/goods/', 'gift', '굿즈 굿즈샵 판매처 판매장소 구매방법 파는곳 사는곳 응원봉 펜라이트 팬라이트 가격 도쿄 오사카 후쿠오카 아키하바라 일본 여행 온라인몰 통판 아소비몰 asobimall fan light MD グッズ 通販 타올 슬로건 원화 내한 콘서트 md 누이 인형 카와누이 유니폼 티셔츠 이치방쿠지 쿠지 제일복권 포토이즘 팝업 성수'],
  ['노래방 번호 (TJ·금영)', '/karaoke/', 'mic', '노래방 노방 코노 코인노래방 가라오케 karaoke カラオケ 티제이 태진 tj 금영 ky 번호 신곡 귀엽기만 하면 안 되나요 프리큐큐 동글동글 동글이 큐스토의 노래'],
  // a section, not a page — kept last, and titled so it doesn't start with a tour word: a plain '투어' still lists the Asia tour and the album page first
  ['애니메이트 굿즈 — 한국 매장에서도 판매 (파자마·크리스마스 일러스트)', '/korea/#goods', 'gift', '굿즈 MD 애니메이트 아니메이트 animate 홍대 부산 잠실 수원 온라인숍 아크릴 스탠드 캔배지 키링 스티커 LINE 스탬프 라인 이모티콘 크리스마스 파자마 アニメイト'],
  ['발매 주간 매장 캠페인 (12/1–12/7 의상 전시·추첨회)', '/cutie-land/#stores', 'pin', '매장 캠페인 의상 전시 패널전 타워레코드 타워레코 HMV 애니메이트 오시 매장 추첨회 사인 체키 영수증 등신대 포스터 일본 매장 店頭 キャンペーン 衣装展示'],
  ['파이널 세트리스트 27곡 (아레나 투어 11/29 아이치)', '/cutie-land/#setlist', 'music', '세트리스트 곡순 공연 순서 부른 곡 IG아레나 아이치 파이널 final 아레나 투어 앙코르'],
  ['세트리스트 아카이브 · 곡별 출석부 (2025 첫 단독 → 2026 파이널, 5공연)', '/cutie-land/#setlist-archive', 'music', '세트리스트 아카이브 출석부 첫 단독 첫 원맨 豊洲PIT 도요스 ぴあアリーナMM 피아 아레나 1주년 Kアリーナ K아레나 4주년 매시업 서울 파이널 신곡 첫 무대 몇 번 불렀나'],
  ['한국여행 큐티 서포터 (한국관광공사 캠페인 · 멤버들이 간 곳)', '/korea/#supporter', 'pin', '관광공사 비짓코리아 visitkorea 한국관광 홍보대사 서포터 한국 여행 vlog 브이로그 경복궁 은평한옥마을 티테라피 족욕 한복 성지순례 韓旅CUTIEサポーター 韓国観光公社'],
  ['지난 서울 공연 세트리스트 19곡 (2026.7.26 세종대)', '/korea/#seoul-setlist', 'music', '세트리스트 서울 한국 공연 세종대 대양홀 Live in Korea 2026 SUMMER 한국어 버전 킨텍스 예습 앙코르'],
]


// songs: Korean reading, meaning and romaji id, so '귀엽기만', '카와이이' or 'kawaii' find the MV too
const songAlias = songs.map((x) => ({ key: norm(x.title), words: `${x.read} ${x.meaning} ${x.id.replace(/-/g, '')} ${melonTitle(x.title) ?? ''}` }))
// how Korean fans misspell or shorten a title; kept out of SYN, where '나이' would pull the song in as a prefix
const songWords = (title: string) => { const t = norm(title); return songAlias.filter((a) => t.includes(a.key)).map((a) => a.words).join(' ') }
const memWords = (ids: string[] = []) => ids.map((id) => { const m = memberById[id]; return `${m.ko} ${m.nicknameKo} ${m.ja} ${m.en}` }).join(' ')

export function buildIndex(withBase: (p: string) => string): Hit[] {
  return [
  ...PAGES.map(([t, h, i, extra]) => ({ kind: 'page' as const, title: t, sub: '페이지', href: withBase(h), icon: '', ico: i, hay: norm(t + ' ' + extra) })),
  ...members.map((m) => ({ kind: 'member' as const, title: `${m.ja} ${m.ko}`, sub: `${m.colorName} · ${m.nickname} · ${m.birthplace}`, href: withBase(`/members/${m.id}`), color: m.color, icon: m.ja.slice(-2, -1),
    hay: norm([m.ja, m.ko, m.ko.split(' ')[1], m.en, m.kana, m.nickname, m.nicknameKo, m.colorName, COLOR_KO[m.colorName] ?? '', '프로필 나이 키 생일 본명 한자 인스타 인스타그램 틱톡 instagram tiktok', m.id, m.birthplace, ...m.hobbies].join(' ')) })),
  ...songs.map((x) => ({ kind: 'release' as const, title: `${x.title} — 곡 이야기`, sub: `${x.meaning} · ${x.tagline}`, href: withBase(`/discography/${x.id}`), icon: '', ico: 'music', hay: norm(x.title + x.read + x.meaning + x.tagline + x.id + (melonTitle(x.title) ?? '') + nickWords(x.id) + ' 곡 이야기 곡해설 song story') })),
  ...releases.map((r) => ({ kind: 'release' as const, title: r.title, sub: `${r.type} · ${r.date.replace(/-/g, '.')}`, href: withBase('/discography/'), icon: '', ico: 'disc', date: r.date, hay: norm(r.title + r.song + ' ' + songWords(r.title + r.song)) })),
  ...events.map((e) => ({ kind: 'event' as const, title: e.ja, sub: `${e.date.replace(/-/g, '.')} · ${catMeta[e.cat].ko}${e.venue ? ' · ' + e.venue : ''}`, href: e.url, ext: true, icon: '', ico: 'calendar', date: e.date, hay: norm(e.ja + e.ko + (e.venue ?? '') + ' ' + memWords([...(e.member ? [e.member] : []), ...(e.with ?? [])])) })),
  ...(videosRaw as Video[]).map((v) => ({ kind: 'video' as const, title: v.title.replace(/【CUTIE STREET[^】]*】/g, '').trim(), sub: `${v.duration || 'MV'}${v.date ? ' · ' + v.date.replace(/-/g, '.') : ''}`,
    href: `https://www.youtube.com/watch?v=${v.id}`, ext: true, icon: '', ico: 'play', date: v.date,
    hay: norm(v.title + ' ' + v.category + ' ' + memWords(v.members) + ' ' + songWords(v.title)) })),
  ...(appearancesRaw as { id: string; title: string; ch: string; date: string; members: string[] }[]).map((v) => ({ kind: 'video' as const, title: v.title, sub: `${v.ch} · ${v.date.replace(/-/g, '.')}`,
    href: `https://www.youtube.com/watch?v=${v.id}`, ext: true, icon: '', ico: 'tv', date: v.date,
    hay: norm(v.title + ' ' + v.ch + ' ' + memWords(v.members) + ' ' + songWords(v.title)) })),
  ].map(finish)
}
