<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { milestones, altOf } from '../data/journey'
import { releases } from '../data/discography'
import { events, endMs, byDayTime, tourCity } from '../data/events'
import { CHAPTERS } from '../data/world'
import { members } from '../data/members'
import { useClock, BUILD_TIME } from '../theme/today'
import videosRaw from '../data/videos.json'
import appearancesRaw from '../data/appearances.json'
import status from '../data/status.json'
import ShareButton from './ShareButton.vue'

// 2026 year in review (#282): every number is counted from the site's own verified data files, so the cards grow
// as the 6-hourly updates add videos, appearances and the December shows.
const Y = '2026'
interface Video { id: string; title: string; category: string; members: string[]; date: string }
interface Ap { id: string; kind: string; ch: string; date: string }
const videos = videosRaw as Video[]
const aps = (appearancesRaw as Ap[]).filter((a) => a.date.startsWith(Y))

// 1 · the climb: altitude at the end of last year → at this year's last camp (紅白)
const firstIdx = milestones.findIndex((m) => m.date.startsWith(Y))
const yearMs = milestones.map((m, i) => ({ m, i })).filter((x) => x.m.date.startsWith(Y))
const fromAlt = altOf(firstIdx - 1) // last stage reached before this year
const toAlt = altOf(yearMs[yearMs.length - 1].i)
const gained = toAlt - fromAlt

// 2 · songs
const rel = releases.filter((r) => r.date.startsWith(Y)).sort((a, b) => a.date.localeCompare(b.date))
const relKo: Record<string, string> = { ALBUM: '앨범', SINGLE: 'CD 싱글', DIGITAL: '디지털', VIDEO: '영상' }
const relCount = Object.entries(rel.reduce<Record<string, number>>((a, r) => ((a[r.type] = (a[r.type] || 0) + 1), a), {}))
// one chip per song: the primary song name, Korean versions marked, the TV-size cut folded into its song
const label = (r: (typeof rel)[number]) => (r.type === 'ALBUM' ? `${r.song} (앨범)` : /Korean|韓国|한국어|귀엽기만/.test(r.title + (r.note ?? '')) ? `${r.song} 한국어 ver.` : r.song)
const chips = [...new Map(rel.map((r) => [label(r), r])).entries()].map(([t, r]) => ({ t, hi: r.type !== 'DIGITAL' }))

// 3 · stages
const tourShows = events.filter((e) => e.ko.includes('아레나 투어'))
const tourCities = new Set(tourShows.map(tourCity)).size
const stageVids = videos.filter((v) => v.date.startsWith(Y))
const CAT_KO: Record<string, string> = { live: '라이브', digest: '다이제스트', birthday: '생탄제', variety: '버라이어티', dance: '안무', mv: 'MV', vlog: '브이로그', making: '메이킹' }
const stageCats = Object.entries(stageVids.reduce<Record<string, number>>((a, v) => ((a[v.category] = (a[v.category] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1])
const abroad = CHAPTERS.filter((c) => c.iso.startsWith(Y) && c.country !== 'JP')

// 4 · other channels
const KIND_KO: Record<string, string> = { fancam: '직캠', collab: '콜라보', stage: '음악방송 무대', event: '이벤트', variety: '예능', news: '뉴스', unit: '유닛' }
const apChannels = Object.entries(aps.reduce<Record<string, number>>((a, x) => ((a[x.ch] = (a[x.ch] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1]).slice(0, 3)
const apKinds = Object.entries(aps.reduce<Record<string, number>>((a, x) => ((a[x.kind] = (a[x.kind] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1]).slice(0, 3)

// 5 · what's still ahead this year (BUILD_TIME until mounted, so the list hydrates the same)
const clock = useClock()
const nowMs = computed(() => clock.value ?? BUILD_TIME)
const ahead = computed(() => events.filter((e) => e.date.startsWith(Y) && endMs(e) > nowMs.value && (e.featured || e.cat === 'tv' || e.cat === 'live')).sort(byDayTime).slice(-6))
const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8)}`
const asOf = `${+status.checkedAt.slice(5, 7)}월 ${+status.checkedAt.slice(8, 10)}일`

// 6 · my song of the year (this device only)
const KEY = 'custo-wrapped-2026-song'
const pickable = [...new Set(rel.filter((r) => r.type !== 'VIDEO' && r.type !== 'ALBUM').map((r) => r.song))]
const mine = ref('')
onMounted(() => { try { mine.value = localStorage.getItem(KEY) || '' } catch { /* private mode */ } })
function pick(t: string) { mine.value = mine.value === t ? '' : t; try { mine.value ? localStorage.setItem(KEY, mine.value) : localStorage.removeItem(KEY) } catch { /* */ } }

// carousel
const track = ref<HTMLElement | null>(null)
const cur = ref(0)
const N_CARDS = 7
// phones: one card centred; wider screens: cards line up from the left edge (snap 'start')
const wide = () => matchMedia('(min-width: 760px)').matches
const target = (el: HTMLElement, c: HTMLElement) => (wide() ? c.offsetLeft - el.offsetLeft - 4 : c.offsetLeft - el.offsetLeft - (el.clientWidth - c.clientWidth) / 2)
function go(i: number) {
  const el = track.value; if (!el) return
  const card = el.children[Math.max(0, Math.min(N_CARDS - 1, i))] as HTMLElement
  el.scrollTo({ left: target(el, card), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
function onScroll() {
  const el = track.value; if (!el) return
  let best = 0, d = Infinity
  ;[...el.children].forEach((c, i) => { const x = Math.abs(target(el, c as HTMLElement) - el.scrollLeft); if (x < d) { d = x; best = i } })
  // at the far end on wide screens the last cards can't reach the left edge: count the end as the last card
  if (wide() && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = N_CARDS - 1
  cur.value = best
}
const fmt = (n: number) => n.toLocaleString('ko-KR')
</script>

<template>
  <section class="wr" aria-roledescription="carousel" aria-label="2026 큐스트 연말결산 카드">
    <p class="wr-asof"><Ico n="refresh" size="13" /> {{ asOf }} 기준 · 사이트 데이터로 세었어요. 12월 무대가 끝날 때마다 숫자가 늘어나요.</p>
    <div ref="track" class="wr-track" tabindex="0" @scroll.passive="onScroll">
      <!-- 0 cover -->
      <article class="card c-cover" aria-roledescription="slide" aria-label="1 / 7 표지">
        <p class="k">CUTIE STREET</p>
        <h2 class="big"><span>2026</span> 큐스트<br />연말결산</h2>
        <p class="sub">귀여움으로 세계까지 — 큐스트와 큐티즈가 함께한 한 해를 카드 7장에 담았어요.</p>
        <div class="beads" aria-hidden="true"><i v-for="m in members" :key="m.id" :style="{ background: m.color }" /></div>
        <p class="hint">옆으로 넘겨 보세요 →</p>
      </article>
      <!-- 1 climb -->
      <article class="card c-climb" aria-roledescription="slide" aria-label="2 / 7 올해 오른 고도">
        <p class="k"><Ico n="mountain" duo size="15" /> 올해 오른 고도</p>
        <p class="num"><b>+{{ fmt(gained) }}</b><span>m</span></p>
        <p class="sub">정상까지의 여정(후지산 3,776m 지도) 기준 · {{ fmt(fromAlt) }}m → {{ fmt(toAlt) }}m</p>
        <ol class="steps">
          <li v-for="x in yearMs" :key="x.m.date"><time>{{ x.m.date.slice(5).replace('.', '/') }}</time><span>{{ x.m.flag }}</span><small>{{ fmt(altOf(x.i)) }}m</small></li>
        </ol>
        <a class="go" :href="withBase('/journey/')">여정 3D로 보기 →</a>
      </article>
      <!-- 2 songs -->
      <article class="card c-songs" aria-roledescription="slide" aria-label="3 / 7 올해 낸 노래">
        <p class="k"><Ico n="disc" duo size="15" /> 올해 낸 노래</p>
        <p class="num"><b>{{ rel.length }}</b><span>번 발매</span></p>
        <p class="sub">{{ relCount.map(([t, n]) => `${relKo[t]} ${n}`).join(' · ') }}</p>
        <ul class="chips"><li v-for="c in chips" :key="c.t" :class="{ hi: c.hi }" lang="ja">{{ c.t }}</li></ul>
        <p class="foot"><Ico n="trophy" duo size="14" /> 3rd 싱글 오리콘 주간 1위 · 12/2 첫 정규 앨범</p>
      </article>
      <!-- 3 stages -->
      <article class="card c-stage" aria-roledescription="slide" aria-label="4 / 7 올해의 무대">
        <p class="k"><Ico n="penlight" duo size="15" /> 올해의 무대</p>
        <div class="duo">
          <p class="num"><b>{{ tourShows.length }}</b><span>공연</span><small>첫 아레나 투어 · {{ tourCities }}도시</small></p>
          <p class="num"><b>{{ stageVids.length }}</b><span>편</span><small>올해 무대의 공식 영상</small></p>
        </div>
        <ul class="bars">
          <li v-for="[c, n] in stageCats.slice(0, 4)" :key="c"><span>{{ CAT_KO[c] ?? c }}</span><i :style="{ width: (n / stageCats[0][1]) * 100 + '%' }" /><b>{{ n }}</b></li>
        </ul>
        <p class="foot"><Ico n="flag" duo size="14" /> 첫 日本武道館 · 해외 무대 {{ abroad.length }}번 ({{ abroad.map((c) => c.title.split(' ')[0]).join(', ') }})</p>
      </article>
      <!-- 4 other channels -->
      <article class="card c-aps" aria-roledescription="slide" aria-label="5 / 7 다른 채널에서도">
        <p class="k"><Ico n="tv" duo size="15" /> 다른 채널에서도</p>
        <p class="num"><b>{{ aps.length }}</b><span>편</span></p>
        <p class="sub">음악방송·직캠·콜라보로 다른 채널에 나온 공식 영상</p>
        <ol class="rank"><li v-for="([ch, n], i) in apChannels" :key="ch"><em>{{ i + 1 }}</em><span>{{ ch }}</span><b>{{ n }}편</b></li></ol>
        <p class="foot">많았던 종류 · {{ apKinds.map(([k, n]) => `${KIND_KO[k] ?? k} ${n}`).join(' · ') }}</p>
        <a class="go" :href="withBase('/appearances/')">출연 아카이브 →</a>
      </article>
      <!-- 5 still ahead -->
      <article class="card c-ahead" aria-roledescription="slide" aria-label="6 / 7 올해 남은 무대">
        <p class="k"><Ico n="calendar" duo size="15" /> 올해 남은 무대</p>
        <p class="num"><b>{{ ahead.length }}</b><span>개 남았어요</span></p>
        <ol class="agenda">
          <li v-for="e in ahead" :key="e.date + e.ja" :class="{ last: e.pin }"><time>{{ md(e.date) }}</time><span lang="ja">{{ e.short ?? e.ja.replace(/^[^『]*『|』.*$/g, '') }}</span></li>
        </ol>
        <p class="foot"><Ico n="fan" duo size="14" /> 마지막은 12/31 紅白 첫 출장</p>
        <a class="go" :href="withBase('/year-end/')">연말 무대 가이드 →</a>
      </article>
      <!-- 6 my song -->
      <article class="card c-mine" aria-roledescription="slide" aria-label="7 / 7 나의 올해의 곡">
        <p class="k"><Ico n="heart" duo size="15" /> 나의 2026 큐스트 송</p>
        <p class="pick-out" aria-live="polite"><template v-if="mine"><b lang="ja">{{ mine }}</b></template><template v-else>아래에서 한 곡을 골라 주세요</template></p>
        <div class="picks" role="group" aria-label="올해 발매곡에서 고르기">
          <button v-for="t in pickable" :key="t" type="button" :aria-pressed="mine === t" lang="ja" @click="pick(t)">{{ t }}</button>
        </div>
        <ShareButton :title="mine ? `나의 2026 큐스트 송은 「${mine}」 — 2026 큐스트 연말결산` : '2026 큐스트 연말결산'" :text="mine ? `나의 2026 큐스트 송: ${mine}` : undefined" label="결산 공유하기" dark />
      </article>
    </div>
    <div class="wr-nav">
      <button type="button" class="arr" aria-label="이전 카드" :disabled="cur === 0" @click="go(cur - 1)"><Ico n="arrow" size="18" class="flip" /></button>
      <div class="dots"><button v-for="i in N_CARDS" :key="i" type="button" :class="{ on: cur === i - 1 }" :aria-label="`${i}번 카드`" :aria-current="cur === i - 1 ? 'true' : undefined" @click="go(i - 1)" /></div>
      <button type="button" class="arr" aria-label="다음 카드" :disabled="cur === N_CARDS - 1" @click="go(cur + 1)"><Ico n="arrow" size="18" /></button>
    </div>
  </section>
</template>

<style scoped>
.wr { margin: 8px 0 24px; }
.wr-asof { margin: 0 0 12px !important; font-size: 12.5px; color: #735779; text-align: center; }
.wr-track { display: flex; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px max(16px, calc(50% - 200px)) 18px; scrollbar-width: none; overscroll-behavior-x: contain; }
.wr-track::-webkit-scrollbar { display: none; }
@media (min-width: 760px) { .wr-track { padding: 6px 4px 18px; } .card { scroll-snap-align: start; } }
.wr-track:focus-visible { outline: 2px solid #c2185b; outline-offset: 2px; border-radius: 20px; }
.card { flex: none; scroll-snap-align: center; width: min(400px, 84vw); min-height: 500px; display: flex; flex-direction: column; gap: 8px; padding: 26px 24px 22px; border-radius: 28px;
  color: #fff; position: relative; overflow: hidden; box-shadow: 0 14px 34px -18px rgba(60, 20, 60, 0.55); }
.card > * { position: relative; margin: 0 !important; }
.card::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.16) 1px, transparent 0) 0 0 / 14px 14px; pointer-events: none; }
.c-cover { background: linear-gradient(160deg, #c92f69, #a3175a 55%, #6d3fb0); justify-content: center; }
.c-climb { background: linear-gradient(165deg, #2a64aa, #24508f 60%, #3a2368); }
.c-songs { background: linear-gradient(165deg, #7d47b8, #6d3fb0 60%, #3a2368); }
.c-stage { background: linear-gradient(165deg, #b8461f, #b3264f 60%, #8a1f53); }
.c-aps { background: linear-gradient(165deg, #0f7562, #0e6658 60%, #164e63); }
.c-ahead { background: linear-gradient(165deg, #c2185b, #7b1fa2 70%, #2a1040); }
.c-mine { background: linear-gradient(165deg, #fff3cf, #ffe1ee 50%, #efe2ff); color: #3a2340; }
.k { font-size: 12.5px; font-weight: 800; letter-spacing: 0.08em; opacity: 0.92; display: flex; align-items: center; gap: 6px; }
.big { padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 44px !important; line-height: 1.15 !important; color: #fff; letter-spacing: 0; }
.big span { display: block; font-size: 1.7em; letter-spacing: 0.02em; text-shadow: 0 4px 0 rgba(0, 0, 0, 0.12); }
.sub { font-size: 14px; line-height: 1.55; opacity: 0.92; }
.beads { display: flex; gap: 7px; margin-top: 10px !important; }
.beads i { width: 16px; height: 16px; border-radius: 50%; box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85); }
.hint { margin-top: auto !important; padding-top: 18px; font-size: 13px; font-weight: 700; opacity: 0.85; }
.num { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 6px; }
.num b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 64px; line-height: 1; font-variant-numeric: tabular-nums; }
.num span { font-size: 17px; font-weight: 800; }
.num small { flex-basis: 100%; font-size: 12.5px; opacity: 0.9; }
.duo { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.duo .num b { font-size: 50px; }
.steps, .rank, .agenda, .bars, .chips { list-style: none; padding: 0 !important; }
.steps { display: flex; flex-direction: column; gap: 6px; margin-top: 6px !important; }
.steps li, .agenda li { margin: 0 !important; display: grid; grid-template-columns: 52px 1fr auto; align-items: baseline; gap: 8px; padding: 7px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.14); font-size: 14px; }
.steps time, .agenda time { font-weight: 800; font-variant-numeric: tabular-nums; opacity: 0.9; }
.steps span { font-weight: 700; }
.steps small { font-size: 12px; opacity: 0.85; font-variant-numeric: tabular-nums; }
.steps li:last-child { background: rgba(255, 255, 255, 0.28); }
.agenda li { grid-template-columns: 52px 1fr; }
.agenda li span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
.agenda li.last { background: rgba(255, 255, 255, 0.3); }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px !important; }
.chips li { margin: 0 !important; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 4px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.16); font-size: 12.5px; font-weight: 700; }
.chips li.hi { background: #fff; color: #5b2a86; }
.bars { display: flex; flex-direction: column; gap: 6px; margin-top: 8px !important; }
.bars li { margin: 0 !important; display: grid; grid-template-columns: 72px 1fr 30px; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; }
.bars i { height: 12px; border-radius: 0 4px 4px 0; background: rgba(255, 255, 255, 0.9); }
.bars b { text-align: right; font-variant-numeric: tabular-nums; }
.rank { display: flex; flex-direction: column; gap: 6px; margin-top: 6px !important; }
.rank li { margin: 0 !important; display: grid; grid-template-columns: 26px 1fr auto; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.14); font-size: 14px; }
.rank em { font-style: normal; font-family: 'Zen Maru Gothic', sans-serif; font-size: 18px; font-weight: 700; }
.rank span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.foot { margin-top: auto !important; padding-top: 10px; font-size: 13px; font-weight: 700; line-height: 1.5; opacity: 0.95; display: flex; gap: 6px; align-items: baseline; }
.go { align-self: flex-start; margin-top: 4px !important; font-size: 13px; font-weight: 800; color: #fff !important; text-decoration: underline; text-underline-offset: 3px; }
.c-mine .k { color: #a33366; }
.pick-out { min-height: 64px; display: flex; align-items: center; font-size: 15px; font-weight: 700; color: #735779; }
.pick-out b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 28px; line-height: 1.25; color: #c2185b; }
.picks { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: auto !important; }
.picks button { min-height: 34px; padding: 4px 12px; border-radius: 999px; border: 1.5px solid #e9bfd3; background: #fff; color: #5a3060; font-size: 13px; font-weight: 700; cursor: pointer; }
.picks button[aria-pressed='true'] { background: #c2185b; border-color: #c2185b; color: #fff; }
.c-mine :deep(.share) { align-self: flex-start; margin-top: 14px; }
.wr-nav { display: flex; align-items: center; justify-content: center; gap: 14px; }
.arr { width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid #f1d4e1; background: #fff; color: #a33366; display: grid; place-items: center; cursor: pointer; }
.arr:disabled { opacity: 0.35; cursor: default; }
.arr .flip { rotate: 180deg; }
.dots { display: flex; gap: 2px; }
.dots button { width: 24px; height: 24px; border: 0; background: none; cursor: pointer; display: grid; place-items: center; padding: 0; }
.dots button::after { content: ''; width: 8px; height: 8px; border-radius: 999px; background: #e6c9d8; transition: width 0.2s; }
.dots button.on::after { width: 20px; background: #c2185b; }
@media (max-width: 520px) { .card { min-height: 470px; padding: 22px 18px 18px; } .big { font-size: 38px !important; } .num b { font-size: 56px; } }
@media (prefers-reduced-motion: reduce) { .dots button::after { transition: none; } }
</style>
