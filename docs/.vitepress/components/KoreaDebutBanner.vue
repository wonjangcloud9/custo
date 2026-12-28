<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock } from '../theme/today'

// Home headline for the Korean debut (official Short, 2026-12-25). Same look as AsiaTourBanner; gone after the KINTEX show (1/23).
const now = useClock()
const show = computed(() => now.value === null || now.value < Date.parse('2027-01-23T23:59:59+09:00'))
const isNew = computed(() => now.value !== null && now.value < Date.parse('2027-01-08T00:00:00+09:00'))
const out = computed(() => now.value !== null && now.value >= Date.parse('2027-01-18T00:00:00+09:00'))
const days = computed(() => (now.value === null ? null : Math.ceil((Date.parse('2027-01-18T00:00:00+09:00') - now.value) / 864e5)))
</script>

<template>
  <a v-if="show" class="atb" :href="withBase('/korea/#debut')">
    <span class="atb-ic" aria-hidden="true"><Ico n="sparkle" duo size="26" /></span>
    <span class="atb-txt">
      <small><i v-if="isNew">NEW</i>DEBUT IN KOREA</small>
      <b>큐스트, 1월 18일 한국 데뷔</b>
      <span>{{ out ? '1st 싱글 「두근뚜근?」 발매 · 1/23 킨텍스' : '「두근뚜근?」 예약 중 · 1/17 팬사인회 · 1/23 킨텍스' }}</span>
    </span>
    <span v-if="days !== null && days >= 0" class="atb-dd"><b>{{ days > 0 ? 'D-' + days : 'TODAY' }}</b><small>한국 데뷔</small></span>
  </a>
</template>

<style scoped>
.atb { position: relative; display: flex; align-items: center; gap: 14px; margin: 14px 0 0; padding: 14px 20px; border-radius: 22px; overflow: hidden; text-decoration: none !important; color: #fff !important;
  background: linear-gradient(105deg, #b3174f 0%, #a3154d 45%, #2b4f9e 100%); box-shadow: 0 18px 30px -22px #a3154d; transition: transform 0.45s cubic-bezier(.34, 1.56, .64, 1); }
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
