<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'
import { events, startMs, endMs, tourCity } from '../data/events'
import { members } from '../data/members'
import { finalSongs } from '../data/setlist'

// Home card for the days right after the arena tour 'CUTIE LAND' ends (#281): every stop stamped CLEAR, the run in
// numbers (all from events.ts, the official schedule) and a 'thank you' clap counter kept on this device.
// Shown from the end of the last show until UNTIL, then it steps aside (the full stamp rally stays on /cutie-land/).
const UNTIL = Date.parse('2026-12-01T23:59:59+09:00')
const COLORS = ['#FFC93C', '#FF4757', '#3CCFA8', '#4A90D9', '#FF9F43', '#5DC8F5', '#A06CD5', '#FF6B9D']
const shows = events.filter((e) => e.ko.includes('아레나 투어')).sort((a, b) => startMs(a) - startMs(b))
const first = shows[0]
const last = shows[shows.length - 1]
const cities = [...new Set(shows.map(tourCity))]
const days = Math.round((Date.parse(`${last.date}T00:00:00+09:00`) - Date.parse(`${first.date}T00:00:00+09:00`)) / 86400e3) + 1
const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8)}`

const now = useClock()
// the build time stands in until mount, so the card is already in the server render — it used to pop in after hydration
// and, once the digest above it was a short one, push the banner and the hero out of view (home CLS 0.17 at 390, 11/30)
const visible = computed(() => { const t = now.value ?? BUILD_TIME; return t >= endMs(last) && t <= UNTIL })

// official live clip from the final weekend, once it's up (otd-videos.json is matched by performance date)
const finalClip = ref<{ id: string; title: string } | null>(null)
onMounted(async () => {
  const dated = (await import('../data/otd-videos.json')).default as { id: string; title: string; date: string }[]
  finalClip.value = dated.find((x) => (x.date === last.date || x.date === shows[shows.length - 2].date) && /LIVE|ダイジェスト/.test(x.title)) ?? null
  try { claps.value = Number(localStorage.getItem(KEY)) || 0 } catch { /* private mode */ }
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

// claps: one per show is a round; each finished round (13, 26, …) bursts confetti in the eight member colours
const KEY = 'custo-tour-clear-claps-2026'
const claps = ref(0)
const round = computed(() => Math.floor(claps.value / shows.length))
const inRound = computed(() => claps.value % shows.length)
let reduce = false
const confetti = ref<{ id: number; x: number; c: string; d: number; r: number }[]>([])
const pops = ref<{ id: number; x: number }[]>([])
let uid = 0
function clap() {
  claps.value++
  try { localStorage.setItem(KEY, String(claps.value)) } catch { /* private mode */ }
  if (reduce) return
  const p = { id: ++uid, x: 20 + Math.random() * 60 }
  pops.value.push(p)
  window.setTimeout(() => (pops.value = pops.value.filter((x) => x !== p)), 900)
  if (claps.value % shows.length === 0) {
    const cs = members.map((m) => m.color)
    confetti.value = Array.from({ length: 48 }, (_, i) => ({ id: ++uid, x: Math.random() * 100, c: cs[i % cs.length], d: Math.random() * 0.5, r: Math.random() * 360 }))
    window.setTimeout(() => (confetti.value = []), 2600)
  }
}
</script>

<template>
  <section v-if="visible" class="tc" aria-labelledby="tc-h">
    <div class="tc-confetti" aria-hidden="true"><i v-for="c in confetti" :key="c.id" :style="{ left: c.x + '%', background: c.c, animationDelay: c.d + 's', rotate: c.r + 'deg' }" /></div>
    <p class="tc-kicker">JAPAN ARENA TOUR 2026 -AUTUMN- <span lang="ja">「CUTIE LAND」</span></p>
    <h2 id="tc-h" class="tc-h"><span class="tc-clear">ALL CLEAR</span> 첫 아레나 투어 완주! <Ico n="trophy" duo /></h2>
    <p class="tc-lead">{{ md(first.date) }} 요코하마 아레나에서 시작해 {{ md(last.date) }} 아이치 IG아레나까지, 큐스트의 첫 아레나 투어가 막을 내렸어요.</p>
    <ul class="tc-stats">
      <li><b>{{ shows.length }}</b><span>공연</span></li>
      <li><b>{{ cities.length }}</b><span>도시</span></li>
      <li><b>{{ days }}</b><span>일간</span></li>
    </ul>
    <ol class="tc-stamps" aria-label="투어 도시">
      <li v-for="(c, i) in cities" :key="c" :style="{ '--sc': COLORS[i % 8], '--i': i }"><span class="ring">{{ c }}</span><span class="ink" aria-hidden="true">CLEAR</span></li>
    </ol>
    <div class="tc-clap">
      <button type="button" class="tc-btn" :aria-label="`수고했어요 박수 보내기 · 지금까지 ${claps}번`" @click="clap">
        <Ico n="hearts" duo size="20" /> 수고했어요 박수 <b>{{ claps }}</b>
        <span v-for="p in pops" :key="p.id" class="pop" :style="{ left: p.x + '%' }" aria-hidden="true">♡</span>
      </button>
      <p class="tc-meter" aria-live="polite">
        <template v-if="round > 0">{{ shows.length }}공연 박수 {{ round }}바퀴 완료<template v-if="inRound"> · 다음 바퀴 {{ inRound }}/{{ shows.length }}</template></template>
        <template v-else>공연 수만큼 {{ shows.length }}번 박수를 보내면 꽃가루가 터져요 · {{ inRound }}/{{ shows.length }}</template>
      </p>
    </div>
    <p class="tc-links">
      <a :href="withBase('/cutie-land/#stamps')"><Ico n="ticket" duo size="15" /> 스탬프 랠리 전체 보기 →</a>
      <a :href="withBase('/cutie-land/#setlist')"><Ico n="music" duo size="15" /> 파이널 세트리스트 {{ finalSongs.length }}곡 →</a>
      <a v-if="finalClip" :href="`https://www.youtube.com/watch?v=${finalClip.id}`" target="_blank" rel="noopener"><Ico n="play" duo size="15" /> 파이널 공식 영상 ↗</a>
      <span v-else class="tc-wait">파이널 공식 영상은 올라오는 대로 여기에 연결돼요</span>
    </p>
  </section>
</template>

<style scoped>
.tc { position: relative; overflow: hidden; margin: 14px 0 6px; padding: 22px 24px 20px; border-radius: 28px; color: #3a2340; text-align: center;
  background: radial-gradient(120% 90% at 50% -20%, #fff3cf 0, transparent 60%), linear-gradient(135deg, #ffe7f1, #f3e8ff 60%, #e6f6ff); border: 1.5px solid #f1d4e1; }
.tc-kicker { margin: 0 !important; font-size: 11px; font-weight: 800; letter-spacing: 0.14em; color: #a33366; }
.tc-h { margin: 6px 0 4px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(21px, 3vw, 28px) !important; line-height: 1.3; color: #3a2340; }
.tc-h .ico { color: #c2306a; }
.tc-clear { display: inline-block; margin-right: 6px; padding: 0 10px; border: 2.5px solid #d6336c; border-radius: 8px; color: #c2185b; rotate: -4deg; font-size: 0.8em; letter-spacing: 0.08em; background: #fff;
  animation: slam 0.7s cubic-bezier(.34, 1.56, .64, 1) both; }
@keyframes slam { from { scale: 2; opacity: 0; } to { scale: 1; opacity: 1; } }
.tc-lead { margin: 0 auto 12px !important; max-width: 560px; font-size: 14.5px; color: #5a4060; }
.tc-stats { list-style: none; display: flex; justify-content: center; gap: 10px; margin: 0 0 14px !important; padding: 0 !important; }
.tc-stats li { margin: 0 !important; min-width: 84px; padding: 8px 12px; border-radius: 16px; background: rgba(255, 255, 255, 0.8); box-shadow: inset 0 0 0 1.5px #f3d6e4; }
.tc-stats b { display: block; font-family: 'Zen Maru Gothic', sans-serif; font-size: 28px; line-height: 1.1; color: #c2185b; font-variant-numeric: tabular-nums; }
.tc-stats span { font-size: 12px; font-weight: 700; color: #735779; }
.tc-stamps { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 12px; margin: 0 0 16px !important; padding: 0 !important; }
.tc-stamps li { position: relative; margin: 0 !important; width: 68px; aspect-ratio: 1; animation: thunk 0.6s cubic-bezier(.34, 1.56, .64, 1) both; animation-delay: calc(var(--i) * 0.09s + 0.3s); }
.tc-stamps .ring { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%; border: 4px double color-mix(in srgb, var(--sc) 80%, #2a1030);
  background: color-mix(in srgb, var(--sc) 12%, white); color: color-mix(in srgb, var(--sc) 50%, #2a1030); font-family: 'Zen Maru Gothic', sans-serif; font-weight: 700; font-size: 13.5px; padding-bottom: 12px; rotate: -8deg; }
.tc-stamps li:nth-child(even) .ring { rotate: 7deg; }
.tc-stamps .ink { position: absolute; left: 50%; bottom: -6%; translate: -50% 0; rotate: -10deg; padding: 0 4px; border: 1.5px solid #d6336c; border-radius: 5px; background: #fff; color: #c2185b; font-size: 8.5px; font-weight: 900; letter-spacing: 0.08em; }
@keyframes thunk { from { scale: 1.7; opacity: 0; } to { scale: 1; opacity: 1; } }
.tc-clap { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.tc-btn { position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 0 22px; border-radius: 999px; border: 0; cursor: pointer;
  background: linear-gradient(100deg, #d81b60, #a3154d); color: #fff; font-size: 15px; font-weight: 800; box-shadow: 0 6px 18px -8px rgba(194, 24, 91, 0.7); } /* white text needs 4.5:1 — the lighter pink start was 3.5 */
.tc-btn:active { scale: 0.96; }
.tc-btn b { min-width: 2ch; font-variant-numeric: tabular-nums; }
.tc-btn .pop { position: absolute; bottom: 70%; color: #ff6b9d; font-size: 18px; pointer-events: none; animation: rise 0.9s ease-out forwards; }
@keyframes rise { to { translate: 0 -42px; opacity: 0; } }
.tc-meter { margin: 0 !important; font-size: 12.5px; font-weight: 700; color: #735779; font-variant-numeric: tabular-nums; }
.tc-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 18px; margin: 14px 0 0 !important; font-size: 13.5px; font-weight: 700; }
.tc-links a { color: #a33366 !important; text-decoration: none; }
.tc-links a:hover { text-decoration: underline; }
.tc-wait { color: #735779; font-weight: 600; font-size: 12.5px; }
.tc-confetti { position: absolute; inset: 0; pointer-events: none; }
.tc-confetti i { position: absolute; top: -12px; width: 8px; height: 12px; border-radius: 2px; animation: fall 2.4s ease-in forwards; }
@keyframes fall { to { translate: 0 520px; rotate: 540deg; opacity: 0.2; } }
@media (max-width: 520px) {
  .tc { padding: 18px 14px 16px; border-radius: 22px; }
  .tc-stats li { min-width: 0; flex: 1; }
  .tc-stamps { gap: 8px; } .tc-stamps li { width: 58px; } .tc-stamps .ring { font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) { .tc-clear, .tc-stamps li { animation: none; } }
</style>
