<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock } from '../theme/today'
import { ASIA_TOUR, STOPS } from '../data/asiaTour'

// Home headline for the 1st ASIA TOUR 2027 (announced 2026-11-29): the stops on one line, D-day to the opener,
// link to /asia-tour/. 'NEW' for two weeks after the announcement; gone once the last announced stop has passed.
const now = useClock()
const first = STOPS[0], last = STOPS[STOPS.length - 1]
const END = Date.parse(`${last.date}T23:59:59+09:00`)
const show = computed(() => now.value === null || now.value < END)
const isNew = computed(() => now.value !== null && now.value - Date.parse(`${ASIA_TOUR.announced}T00:00:00+09:00`) < 14 * 864e5)
const next = computed(() => (now.value === null ? null : STOPS.find((s) => Date.parse(`${s.date}T23:59:59+09:00`) > now.value!) ?? null))
const days = computed(() => (next.value && now.value !== null ? Math.ceil((Date.parse(`${next.value.date}T00:00:00+09:00`) - now.value) / 864e5) : null))
const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8)}`
const line = STOPS.map((s) => `${md(s.date)} ${s.city}`).join(' · ')
</script>

<template>
  <a v-if="show" class="atb" :href="withBase('/asia-tour/')">
    <span class="atb-ic" aria-hidden="true"><Ico n="globe" duo size="26" /></span>
    <span class="atb-txt">
      <small><i v-if="isNew">NEW</i>첫 아시아 투어 결정</small>
      <b><span class="atb-g">CUTIE STREET </span>1st ASIA TOUR 2027</b>
      <span>{{ line }} · 추가 공연 추후 발표</span>
    </span>
    <span v-if="days !== null && next" class="atb-dd"><b>{{ days > 0 ? 'D-' + days : 'TODAY' }}</b><small>{{ next.city }} {{ next === first ? '개막' : '' }}</small></span>
  </a>
</template>

<style scoped>
.atb { position: relative; display: flex; align-items: center; gap: 14px; margin: 14px 0 0; padding: 14px 20px; border-radius: 22px; overflow: hidden; text-decoration: none !important; color: #fff !important;
  background: linear-gradient(105deg, #a3154d 0%, #7a2a86 55%, #4b2f8f 100%); box-shadow: 0 18px 30px -22px #7a2a86; transition: transform 0.45s cubic-bezier(.34, 1.56, .64, 1); }
.atb::after { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 120% at 88% 0%, rgba(255, 255, 255, 0.22), transparent 70%); pointer-events: none; }
.atb:hover { transform: translateY(-2px); }
.atb:focus-visible { outline: 2.5px solid #c2185b; outline-offset: 3px; }
.atb-ic { flex: none; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 15px; color: #fff; --ico-fill: rgba(255, 255, 255, 0.3); background: rgba(255, 255, 255, 0.16); box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.35); }
.atb-txt { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.atb-txt small { display: flex; align-items: center; gap: 7px; font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; color: #ffe4f0; }
.atb-txt small i { font-style: normal; padding: 1px 7px; border-radius: 999px; font-size: 10px; font-weight: 900; letter-spacing: 0.12em; color: #7a1540; background: #fff; }
.atb-txt b { font-size: 17px; font-weight: 900; font-family: 'Zen Maru Gothic', sans-serif; letter-spacing: 0.01em; }
.atb-txt > span { font-size: 13px; color: #f6e6f4; }
.atb-dd { margin-left: auto; flex: none; display: flex; flex-direction: column; align-items: flex-end; line-height: 1.1; }
.atb-dd b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
.atb-dd small { font-size: 11px; font-weight: 800; color: #ffe4f0; }
.atb-txt small { white-space: nowrap; }
@media (max-width: 640px) {
  /* phones: no icon tile, the D-day becomes a pill in the top-right corner, the text takes the full width */
  .atb { padding: 13px 16px 14px; border-radius: 20px; }
  .atb-ic, .atb-g { display: none; }
  .atb-txt b { font-size: 17px; }
  .atb-txt > span { font-size: 12.5px; line-height: 1.5; }
  .atb-dd { position: absolute; top: 11px; right: 14px; z-index: 1; flex-direction: row; align-items: center; }
  .atb-dd b { font-size: 13px; padding: 2px 10px; border-radius: 999px; color: #7a1540; background: #fff; font-family: inherit; font-weight: 900; }
  .atb-dd small { display: none; }
}
@media (prefers-reduced-motion: reduce) { .atb { transition: none; } }
</style>
