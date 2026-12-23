// Site search regression check (#348): what Korean fans type (Naver/Google suggestions) → the page that must be in the first three hits.
// Run: node loop/searchcheck.mjs            exit 1 if one misses
//      node loop/searchcheck.mjs '큐스토 굿즈'  prints the first hits of one query
import { build } from 'esbuild'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const dir = mkdtempSync(join(tmpdir(), 'sc-')), out = join(dir, 'i.mjs')
await build({ entryPoints: ['docs/.vitepress/data/searchIndex.ts'], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' })
const { search, buildIndex } = await import(out)
rmSync(dir, { recursive: true })
const idx = buildIndex((p) => p)
const top = (q, n) => search(idx, q).slice(0, n)
const EXPECT = {
  '/goods/': ['큐스토 굿즈', '큐스토 굿즈 구매 방법', '큐티스트리트 굿즈 판매처', '큐스토 응원봉', '큐스토 콘서트 md', '큐스토 쿠지', '큐스토 포토이즘', '큐스토 유니폼', '큐스토굿즈'],
  '/karaoke/': ['큐스토 노래방', '큐스토 노래방 번호 tj', '큐티스트리트 노래방', '큐스토 태진', '귀엽기만 하면 안되나요 노래방 번호', 'cutie street 노래방'],
  '/lyrics/': ['큐스토 가사', '큐티스트리트 가사', '큐스토 한국어 가사', '귀엽기만 하면 안되나요 가사', '큐티 스트리트 노래 가사'],
  '/korea/': ['큐스토 내한', '큐스토 내한 2027', '큐스토 내한 티켓팅', '큐스토 콘서트 예매', '큐티스트리트 콘서트 티켓', '큐스토 킨텍스'],
  '/members/': ['큐스토 멤버', '큐스토 멤버 키', '큐스토 나이', '큐스토 막내', '큐스토 맏언니', '쿠스토 나이순', '큐스토', '큐티스트리트', '큐티스트리트 색상 코드', '나이'],
  '/about': ['큐스토 데뷔일', '큐스토 소속사', '큐스토 몇명', '큐스토 나무위키', '큐스토', 'cutie street'],
  '/tokutenkai/': ['큐스토 대특전회', '큐스토 대특', '큐스토 체키', '큐티스트리트 사인회', '특전회'],
  '/fanclub/': ['큐티스트리트 팬클럽 가입', '큐스토 뜻'],
  '/wallpaper/': ['큐스토 배경화면', '사노 아이카 배경화면', '마스다 아야노 배경화면'],
  '/kohaku/': ['큐스토 홍백', '큐스토 홍백가합전'],
  '/stages/': ['큐스토 엠카', '큐스토 뮤직뱅크', '큐스토 음방'],
  '/schedule/': ['큐스토 스케줄', '큐스토 일정', 'cutie street concert'],
  '/kawaii-lab/': ['카와이랩 오디션', '카와이랩 나무위키'],
  '/members/haruka': ['큐스토 하루카', '큐스토 파루땅', '큐스토 핑크', '사쿠라바 하루카 생일', '사쿠라바 하루카 디시'],
  '/members/aika': ['큐스토 사노 아이카', '사노 아이카 인스타', '사노 아이카 생일'],
  '/members/ayano': ['큐스토 파랑', '마스다 아야노 나이'],
  '/members/risa': ['큐스토 후리', '큐티스트리트 노랑', '후루사와 리사 나이'],
  '/members/nagisa': ['큐스토 나베짱', '큐스토 보라색', '마나베 나기사 키'],
  '/discography/kyuutai': ['큐스토 포켓몬 노래', '큐스토 동글동글 동글이', '큐스토 피카츄'],
  '/discography/cutie-street-no-uta': ['큐스토 자기소개 노래', '큐스토의 노래', '큐스토 아기귤'],
  '/discography/kawaii-dake': ['큐티스트리트 카와이다케쟈', '큐스토 한국에 입성', '큐스토 귀여우면'],
  '/korea/#kpop': ['큐스토 체포하겠어'],
  '/discography/prima-donna': ['cutie street dreaming prima donna'],
  '/discography/nice-dane': ['큐스토 나이스단'],
  '/discography/purikyukyu': ['큐스토 프리큐큐', '큐스토 앞머리', '큐스토 앞머리 가사', '큐스토 마에가미'],
  '/discography/party-time': ['큐스토 파티타임', '큐스토 파티 타임'],
}
if (process.argv[2]) { for (const h of top(process.argv[2], 10)) console.log(h.kind, '|', h.title, '|', h.href); process.exit() }
let bad = 0, n = 0
for (const [href, qs] of Object.entries(EXPECT)) for (const q of qs) {
  n++
  const r = top(q, 3)
  if (!r.some((h) => h.href === href)) { bad++; console.log(`MISS '${q}' → ${href}; got ${r.map((h) => h.href + ' ' + h.title.slice(0, 24)).join(' | ') || 'nothing'}`) }
}
console.log(`${n} queries, ${bad} missed`)
process.exit(bad ? 1 : 0)
