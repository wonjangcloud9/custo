<script setup lang="ts">
import { computed } from 'vue'
import { useClock } from '../theme/today'
import { albumCharts } from '../data/discography'

// CUTIE LAND first-week chart watch (#286): when each chart usually comes out, then the result once the today update
// fills it in (discography.ts albumCharts). Hidden after HIDE.
const HIDE = Date.parse('2026-12-31T23:59:59+09:00')
const now = useClock()
const show = computed(() => now.value === null || now.value < HIDE)
const WD = ['日', '月', '火', '水', '木', '金', '土']
const when = (at: string) => { const d = new Date(`${at}:00+09:00`); const j = new Date(d.getTime() + 9 * 3600e3); return `${j.getUTCMonth() + 1}/${j.getUTCDate()} (${WD[j.getUTCDay()]})` }
function state(at: string, result?: string) {
  if (result) return { k: 'out', l: '결과' }
  if (now.value === null) return { k: 'wait', l: '발표 예정' }
  const t = Date.parse(`${at}:00+09:00`)
  if (now.value >= t) return { k: 'check', l: '확인 중' }
  const jd = (ms: number) => Math.floor((ms + 9 * 3600e3) / 86400e3) // JST calendar day number
  const d = jd(t) - jd(now.value)
  return { k: 'wait', l: d === 0 ? '오늘 발표' : `D-${d}` }
}
const done = computed(() => albumCharts.filter((c) => c.result).length)
</script>

<template>
  <section v-if="show" class="ac" aria-labelledby="ac-h">
    <header>
      <p class="eb">FIRST WEEK CHART WATCH</p>
      <h3 id="ac-h">「<span lang="ja">CUTIE LAND</span>」 첫 주 차트 <Ico n="chart" duo /></h3>
      <p class="lead">발매 주(11/30–12/6) 차트가 나오는 대로 순위를 채워요. 발표 시각은 각 차트의 평소 일정 기준 예상이에요. <b>{{ done }}/{{ albumCharts.length }}</b> 발표</p>
    </header>
    <ol class="ac-list">
      <li v-for="c in albumCharts" :key="c.id" :class="state(c.at, c.result).k">
        <span class="nm" lang="ja">{{ c.name }}</span>
        <span class="cv">{{ c.covers }}</span>
        <span class="rs">
          <template v-if="c.result"><b>{{ c.result }}</b> <a v-if="c.src" :href="c.src" target="_blank" rel="noopener">출처 ↗</a></template>
          <template v-else><i class="st">{{ state(c.at, c.result).l }}</i> {{ when(c.at) }}</template>
        </span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.ac { margin: 18px 0 24px; padding: 20px 22px; border-radius: 26px; background: #fff; color: #2f1a35; box-shadow: inset 0 0 0 1.5px #ead7f3; }
.eb { margin: 0 !important; font-size: 12px; font-weight: 900; letter-spacing: 0.22em; color: #6d3fb0; }
h3 { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(20px, 2.4vw, 24px) !important; }
h3 .ico { color: #6d3fb0; }
.lead { margin: 6px 0 12px !important; font-size: 13.5px; color: #5a4060; }
.lead b { color: #c2185b; }
.ac-list { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; gap: 6px; }
.ac-list li { margin: 0 !important; display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) auto; align-items: center; gap: 4px 14px; padding: 10px 14px; border-radius: 14px; background: #faf5fd; font-size: 14px; }
.nm { font-weight: 800; }
.cv { font-size: 12.5px; color: #6a4f70; }
.rs { text-align: right; font-size: 13px; font-weight: 700; color: #5a4060; font-variant-numeric: tabular-nums; white-space: nowrap; }
.rs b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 18px; color: #c2185b; }
.rs a { color: #a33366 !important; font-size: 12px; }
.st { font-style: normal; margin-right: 4px; padding: 1px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 800; background: #efe4fa; color: #5b2a86; }
.check .st { background: #fff0c9; color: #7a4b00; }
.out { background: linear-gradient(100deg, #fff3cf, #ffe7f1); }
@media (max-width: 640px) {
  .ac { padding: 16px 14px; }
  .ac-list li { grid-template-columns: minmax(0, 1fr) auto; }
  .cv { grid-column: 1; grid-row: 2; }
  .rs { grid-row: 1 / span 2; grid-column: 2; }
}
</style>
