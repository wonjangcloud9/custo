<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { events, startMs, endMs, isOnNow, byDayTime, googleCalUrl, type CsEvent } from '../data/events'
import { useClock, BUILD_TIME } from '../theme/today'
import WatchInKorea from './WatchInKorea.vue'

// December 2026 'year-end stages' (#283): the TV specials and the big shows, straight from events.ts (official
// schedule + broadcaster pages), so a new booking or an announced song shows up here with the next today update.
// Verified 11/29: FNS歌謡祭 2026 lineup (5th round, 11/24) does not include CUTIE STREET — not listed.
const Y = '2026-12'
const SPECIAL = /SUPERLIVE|うたコン|Venue101|レコード大賞|紅白|FNS|CDTV|ベストアーティスト|音楽祭|今年イチバン聴いた歌/
const list = events.filter((e) => e.date.startsWith(Y) && ((e.cat === 'tv' && SPECIAL.test(e.ja)) || e.cat === 'live')).sort(byDayTime)
const tv = list.filter((e) => e.cat === 'tv')
const lives = list.filter((e) => e.cat === 'live')

// extra context per show (each line has its source in the comment)
const NOTES: Record<string, { t: string; src: string }[]> = {
  '2026-12-08': [{ t: '이번 회 테마가 홍백 스페셜 · 첫 출장이 정해진 홍백 기자회견의 뒷이야기를 돌아봐요', src: 'https://cutiestreet.asobisystem.com/news/detail/98199' }, { t: '스튜디오에도 나와요 · 방송 중 홍백 관련 새 발표가 예고됐어요', src: 'https://www.thefirsttimes.jp/news/0000932999/' }],
  '2026-12-12': [{ t: '홍백 출장 발표 회견의 뒷모습 영상에 나와요 (Ayumu Imazu · Aぇ! group · マカロニえんぴつ도 함께)', src: 'https://x.com/nhk_venue101/status/2129222511242215861' }],
  '2026-12-14': [{ t: 'TEAM KAWAII LAB.으로 출연 · FRUITS ZIPPER · CANDY TUNE · SWEET STEADY와 함께 무대에 서요', src: 'https://cutiestreet.asobisystem.com/news/detail/98170' }],
  '2026-12-21': [{ t: '크리스마스 직전 4시간 생방송 · 「キュートなキューたい」 무대 · 12/14에 이어 2주 연속 CDTV', src: 'https://cutiestreet.asobisystem.com/news/detail/99590' }],
  '2026-12-25': [{ t: '작년에 이어 SUPERLIVE 출연 · KAWAII LAB. 5개 그룹이 함께 나와요', src: 'https://cutiestreet.asobisystem.com/news/detail/97775' }, { t: '마쿠하리 멧세 이벤트홀에서 생방송 · 유료 FC 회원 방청 모집(추첨)은 12/13 23:59까지', src: 'https://cutiestreet.asobisystem.com/news/detail/98742' }, { t: '12/18 출연 60팀의 곡 발표 · KAWAII LAB. 5개 그룹이 메들리로 이어 불러요 — 「わたしの一番かわいいところ」 「倍倍FIGHT!」 「SWEET STEP」 「キュートなキューたい」(큐스트) 「もっと、キラッと」', src: 'https://nishispo.nishinippon.co.jp/article/1067252' }, { t: '당일 타임테이블 · 17시대에 출연', src: 'https://mantan-web.jp/article/20261224dog00m200128000a.html' }],
  '2026-12-28': [{ t: 'きゃりーぱみゅぱみゅ · FRUITS ZIPPER와 함께 하라주쿠를 무대로 · 상업시설 「ハラカド」 「オモカド」를 통째로 빌린 하루뿐인 스페셜 스테이지', src: 'https://www.thefirsttimes.jp/news/0000940280/' }, { t: '17:30부터 5시간 반 생방송 · 공식 출연 공지', src: 'https://cutiestreet.asobisystem.com/news/detail/99908' }, { t: '12/24 타임테이블 발표 · 하라주쿠 기획은 18시대 (방송 시각은 바뀔 수 있어요)', src: 'https://www.tvlife.jp/music/823777' }, { t: '하라주쿠 메들리는 FRUITS ZIPPER 「わたしの一番かわいいところ」, 큐스트 「かわいいだけじゃだめですか？」, きゃりーぱみゅぱみゅ 「PONPONPON」이에요', src: 'https://www.thefirsttimes.jp/news/0000947297/' }],
  '2026-12-30': [{ t: '점프할 때마다 멤버 컬러가 보이는 의상으로 「キュートなキューたい」를 불렀어요 · 작년 신인상에 이어 2년 연속 수상', src: 'https://nishispo.nishinippon.co.jp/article/1070571' }, { t: '특별국제음악상 수상 (CORTIS · Number_i와 함께, 11/21 발표)', src: 'https://www.oricon.co.jp/news/2494363/full/' }, { t: '무대에서 「キュートなキューたい」 가창 확정 (12/11 공식 쇼츠)', src: 'https://www.youtube.com/shorts/PcU9tS2z_tw' }, { t: '12/25 하루카·나기사가 같은 날 상을 받는 M!LK의 「好きすぎて滅！」 댄스 쇼츠를 공개', src: 'https://www.youtube.com/shorts/cKRi-PZj2zc' }, { t: '12/26 카나·아이카의 ILLIT 「It’s Me」 댄스 쇼츠도 공개', src: 'https://www.youtube.com/shorts/bVEUZTGiT5o' }],
  // three shows that day → keyed by date|start time
  '2026-12-31|17:00': [{ t: '홍백 본방송 직전의 사전 방송에 생방송으로 나와요 · 끝나고 30분 뒤인 19:20에 홍백이 시작돼요', src: 'https://cutiestreet.asobisystem.com/news/detail/100984' }],
  '2026-12-31|19:20': [{ t: '무대 영상 · 오프닝 메들리 「アイドル」', src: 'https://www.youtube.com/watch?v=J0wZl2K9-AU' }, { t: '무대 영상 · 데뷔곡 「かわいいだけじゃだめですか？」', src: 'https://www.youtube.com/watch?v=-1BHHeGxY-A' }, { t: '무대 영상 · ILLIT와 「キュートなキューたい」, 한국어 버전도 섞어 불렀어요', src: 'https://www.youtube.com/watch?v=oibYWIwQB2w' }, { t: '紅組 · 첫 출장 (같은 KAWAII LAB.의 FRUITS ZIPPER도 紅組)', src: 'https://mdpr.jp/music/detail/4875525' }, { t: '12/18 곡목 발표 · 데뷔곡 「かわいいだけじゃだめですか？」로 첫 紅白 무대 (FRUITS ZIPPER는 「はちゃめちゃわちゃライフ！」)', src: 'https://realsound.jp/2026/12/post-2620473.html' }, { t: '12/23 오프닝 메들리 발표 · 堺雅人 · ILLIT · EBiDAN(선발) · &TEAM · BE:FIRST와 YOASOBI 「アイドル」', src: 'https://www.nhk.or.jp/kouhaku/topics77/topics_20261223-1.html' }, { t: '12/25 곡 순서 발표 · 紅組 첫 순서로 데뷔곡 · 후반 특별기획에서 ILLIT와 「キュートなキューたい」', src: 'https://realsound.jp/2026/12/post-2628083.html' }],
  '2026-12-31|23:45': [{ t: '紅白이 끝나는 23:45에 바로 이어지는 밤샘 생방송 · 새벽 5시까지 75팀 출연', src: 'https://www.oricon.co.jp/news/2501394/full/' }, { t: '12/31 타임테이블 발표 · 0시대 신춘 메들리에서 「かわいいだけじゃだめですか？」, 1시대에 「キュートなキューたい」 (시각은 대략적인 기준이에요)', src: 'https://mdpr.jp/music/detail/4903631' }],
}

const notesOf = (e: CsEvent) => NOTES[`${e.date}|${e.time}`] ?? NOTES[e.date]

const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
function state(e: CsEvent) {
  const t = now.value
  if (isOnNow(e, t)) return { k: 'now', l: e.cat === 'tv' ? 'ON AIR' : 'NOW' }
  if (endMs(e) <= t) return { k: 'done', l: e.cat === 'tv' ? '방송 종료' : '공연 종료' }
  const d = Math.ceil((Date.parse(`${e.date}T00:00:00+09:00`) - Date.parse(new Date(t + 9 * 3600e3).toISOString().slice(0, 10) + 'T00:00:00+09:00')) / 86400e3)
  return { k: d === 0 ? 'today' : 'soon', l: d === 0 ? '오늘' : `D-${d}` }
}
const WD = ['日', '月', '火', '水', '木', '金', '土']
const day = (e: CsEvent) => `${+e.date.slice(5, 7)}/${+e.date.slice(8)} (${WD[new Date(`${e.date}T12:00:00+09:00`).getUTCDay()]})`
const time = (e: CsEvent) => (e.time ? `${e.time}${e.end ? `–${e.end}` : ''}` : '시간 미발표')
const channel = (e: CsEvent) => e.ja.match(/^(.+?)『/)?.[1] ?? (e.ja.includes('紅白') ? 'NHK総合' : '')
const title = (e: CsEvent) => e.ja.match(/『(.+)』/)?.[1] ?? e.ja
const nextUp = computed(() => list.find((e) => endMs(e) > now.value) ?? null)
</script>

<template>
  <section class="ye">
    <p class="ye-tz"><Ico n="clock" duo size="15" /> 모든 시간은 일본 시간(JST)이에요. 한국과 시차가 없어서 <b>한국 시간과 같아요</b>.</p>
    <p v-if="nextUp" class="ye-next" aria-live="polite"><Ico n="next" size="14" /> 다음 무대 · <b>{{ day(nextUp) }}</b> <span lang="ja">{{ title(nextUp) }}</span></p>

    <h2 id="tv">TV 연말 특집 <small>{{ tv.length }}개</small></h2>
    <ol class="ye-list">
      <li v-for="e in tv" :key="e.date + e.ja" class="ye-card" :class="[state(e).k, { pin: e.pin }]">
        <div class="ye-when"><b>{{ day(e) }}</b><span>{{ time(e) }}</span><i class="st">{{ state(e).l }}</i></div>
        <div class="ye-body">
          <p class="ye-ch" lang="ja">{{ channel(e) }}</p>
          <h3 lang="ja">{{ title(e) }}</h3>
          <p class="ye-song"><Ico n="music" duo size="14" /> <template v-if="e.vtr">VTR 출연이에요 · 노래 무대는 없어요</template><template v-else-if="e.song">가창곡 · <b lang="ja">{{ e.song }}</b></template><template v-else-if="e.ja.includes('まもなく紅白')">노래 무대가 있는지는 아직 발표되지 않았어요</template><template v-else>가창곡 아직 미발표 · 발표되면 바로 반영해요</template></p>
          <p v-if="e.nhkwp && state(e).k !== 'done'" class="ye-kr"><a href="#watch-korea"><Ico n="tv" duo size="14" /> 한국에서도 같은 시각에 볼 수 있어요 →</a></p>
          <ul v-if="notesOf(e)" class="ye-notes"><li v-for="n in notesOf(e)" :key="n.t"><JaText :t="n.t" /> <a :href="n.src" target="_blank" rel="noopener">출처 ↗</a></li></ul>
          <p class="ye-acts">
            <a :href="e.url" target="_blank" rel="noopener">공식 정보 ↗</a>
            <a v-if="state(e).k !== 'done'" :href="googleCalUrl(e)" target="_blank" rel="noopener"><Ico n="calendar" duo size="13" /> 구글 캘린더에 추가</a>
            <a v-if="e.ja.includes('紅白')" :href="withBase('/kohaku/')">홍백가합전 특집 페이지 →</a>
            <a v-if="state(e).k === 'done'" :href="withBase('/appearances/')">방송 클립은 출연 아카이브에 →</a>
          </p>
        </div>
      </li>
    </ol>

    <WatchInKorea />

    <h2 id="live">연말 라이브 <small>{{ lives.length }}개</small></h2>
    <ol class="ye-list compact">
      <li v-for="e in lives" :key="e.date + e.ja" class="ye-card" :class="state(e).k">
        <div class="ye-when"><b>{{ day(e) }}</b><span>{{ time(e) }}</span><i class="st">{{ state(e).l }}</i></div>
        <div class="ye-body">
          <h3 lang="ja">{{ e.ja }}</h3>
          <p class="ye-ko">{{ e.ko }}<template v-if="e.venue"> · <span lang="ja">{{ e.venue }}</span></template></p>
          <p class="ye-acts"><a :href="e.url" target="_blank" rel="noopener">공식 정보 ↗</a></p>
        </div>
      </li>
    </ol>
    <p class="ye-foot">이 목록은 공식 스케줄과 방송국 발표로 채워요. 6시간마다 다시 확인하고, 새 출연이 나오면 여기에 추가돼요. <a :href="withBase('/schedule/')">전체 스케줄 →</a></p>
  </section>
</template>

<style scoped>
.ye-tz, .ye-next { margin: 0 0 10px !important; padding: 10px 14px; border-radius: 14px; font-size: 14px; color: #4a2a50; background: #fff6fa; box-shadow: inset 0 0 0 1.5px #f3d6e4; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.ye-next { background: linear-gradient(100deg, #fff3cf, #ffe1ee); }
.ye h2 small { font-size: 0.6em; color: #735779; font-weight: 700; margin-left: 4px; }
.ye-list { list-style: none; padding: 0 !important; display: flex; flex-direction: column; gap: 12px; }
.ye-card { margin: 0 !important; display: grid; grid-template-columns: 150px 1fr; gap: 16px; padding: 16px 18px; border-radius: 20px; background: #fff; box-shadow: inset 0 0 0 1.5px #f1d4e1; }
.ye-card.pin { background: linear-gradient(120deg, #fff 60%, #ffeef5); box-shadow: inset 0 0 0 2px #e98bb2; }
.ye-card.done { opacity: 0.72; }
.ye-when { display: flex; flex-direction: column; gap: 2px; }
.ye-when b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 21px; color: #3a2340; font-variant-numeric: tabular-nums; }
.ye-when span { font-size: 13px; font-weight: 700; color: #5a4060; font-variant-numeric: tabular-nums; }
.st { align-self: flex-start; margin-top: 6px; padding: 2px 10px; border-radius: 999px; font-style: normal; font-size: 12px; font-weight: 800; background: #f4e6ee; color: #8a2a5a; }
.today .st { background: #c2185b; color: #fff; }
.now .st { background: #d6336c; color: #fff; animation: blink 1.4s ease-in-out infinite; }
.done .st { background: #eee; color: #555; }
@keyframes blink { 50% { opacity: 0.6; } }
.ye-body > * { margin: 0 !important; }
.ye-ch { font-size: 12px; font-weight: 800; letter-spacing: 0.04em; color: #a33366; }
.ye-body h3 { margin: 2px 0 6px !important; padding: 0 !important; font-size: 17px !important; line-height: 1.4; color: #3a2340; }
.ye-song { font-size: 13.5px; line-height: 1.6; color: #5a4060; }
.ye-song :deep(svg) { vertical-align: -2px; margin-right: 4px; }
.ye-song b { color: #c2185b; }
.ye-notes { margin: 6px 0 0 !important; padding-left: 18px !important; font-size: 13.5px; color: #4a3050; }
.ye-notes li { margin: 2px 0 !important; }
.ye-notes a, .ye-acts a, .ye-foot a { color: #a33366 !important; font-weight: 700; }
.ye-kr { margin-top: 6px !important; font-size: 13px; }
.ye-kr a { display: inline-flex; align-items: center; gap: 5px; min-height: 28px; padding: 3px 12px; border-radius: 999px; font-weight: 800; color: #17553d !important; background: #e4f6ee; text-decoration: none; }
.ye-ko { font-size: 13.5px; color: #5a4060; }
.ye-acts { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 8px !important; font-size: 13px; }
.ye-acts a { display: inline-flex; align-items: center; gap: 4px; min-height: 24px; }
.compact .ye-card { padding: 12px 16px; }
.compact h3 { font-size: 15.5px !important; }
.ye-foot { margin-top: 14px !important; font-size: 13px; color: #735779; }
@media (max-width: 640px) {
  .ye-card { grid-template-columns: 1fr; gap: 6px; padding: 14px; }
  .ye-when { flex-direction: row; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; }
  .st { margin-top: 0; }
}
@media (prefers-reduced-motion: reduce) { .now .st { animation: none; } }
</style>
