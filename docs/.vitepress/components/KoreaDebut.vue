<script setup lang="ts">
import { computed } from 'vue'
import { useClock, BUILD_TIME } from '../theme/today'

// Korean debut (#357). Date: official Short qXtc5-e7X-w (2026-12-25). Single title: Kstyle only. Music shows: wowKorea report,
// not confirmed. MEET & GREET: live_information/detail/49103. Replace the 'not announced' rows when the official posts are out.
const clock = useClock()
const jst = computed(() => new Date((clock.value ?? BUILD_TIME) + 9 * 3600e3).toISOString().slice(0, 10))
const days = computed(() => Math.round((Date.parse('2027-01-18') - Date.parse(jst.value)) / 864e5))
const STEPS = [
  { iso: '2027-01-17', d: '1/17 (일)', t: 'MEET & GREET in Korea', s: '15:00 시작 · 장소와 참가 방법은 미발표', url: 'https://cutiestreet.asobisystem.com/live_information/detail/49103' },
  { iso: '2027-01-18', d: '1/18 (월)', t: '한국 데뷔', s: '1st 싱글 「두근뚜근?(すきどき？)」 · 제목은 Kstyle 보도', url: 'https://www.youtube.com/shorts/qXtc5-e7X-w' },
  { iso: '2027-01-23', d: '1/23 (토)', t: '킨텍스 단독 공연', s: '18:00 · KINTEX Hall 9A', url: '#guide' },
]
</script>

<template>
  <section class="kd" aria-labelledby="debut">
    <p class="kd-eb"><i>NEW</i> 2026.12.25 발표</p>
    <h2 id="debut">큐스트, 1월 18일 한국 데뷔 <Ico class="h-ico" n="sparkle" duo size="0.85em" /></h2>
    <p class="kd-lead">크리스마스 아침, 공식 쇼츠로 한국 데뷔 날짜가 나왔어요. 데뷔 전날부터 킨텍스까지 한 주에 이어져요. <b v-if="days > 0">D-{{ days }}</b><b v-else-if="days === 0">바로 오늘이에요!</b></p>
    <ol>
      <li v-for="s in STEPS" :key="s.iso" :class="{ key: s.iso === '2027-01-18', done: s.iso < jst }">
        <a :href="s.url" :target="s.url.startsWith('#') ? undefined : '_blank'" :rel="s.url.startsWith('#') ? undefined : 'noopener'"><span>{{ s.d }}</span><b>{{ s.t }}</b><small><JaText :t="s.s" /></small></a>
      </li>
    </ol>
    <p class="kd-note"><b>아직 공식 발표 전이에요:</b> 음원 공개 시각, 음반 판매처, 음악방송 출연. 음악방송은 1월 하순 출연을 조율 중이라는 보도만 있어요.</p>
    <p class="kd-src">출처: <a href="https://www.youtube.com/shorts/qXtc5-e7X-w" target="_blank" rel="noopener">공식 쇼츠</a> · <a href="https://news.yahoo.co.jp/articles/40578e1dab48a5776931558cb10995f26f3dec01" target="_blank" rel="noopener">Kstyle <span lang="ja">(日本語)</span></a> · <a href="https://korepo.com/archives/1745716" target="_blank" rel="noopener">wowKorea 보도 <span lang="ja">(日本語)</span></a></p>
  </section>
</template>

<style scoped>
.kd { margin: 16px 0 6px; padding: 20px; border-radius: 24px; color: #3a2340; background: linear-gradient(120deg, #ffeaf3 0%, #fff 50%, #e8f0ff 100%); box-shadow: inset 0 0 0 1.5px #f1c6d8; }
.kd-eb { margin: 0 !important; display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; color: #8a2450; }
.kd-eb i { font-style: normal; padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 900; letter-spacing: 0.12em; color: #fff; background: #c2185b; }
.kd h2 { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(21px, 3vw, 28px) !important; }
.kd .h-ico { vertical-align: -0.1em; color: #c92f69; }
.kd-lead { margin: 6px 0 0 !important; font-size: 14.5px; line-height: 1.65; }
.kd ol { list-style: none; margin: 14px 0 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.kd li { margin: 0 !important; }
.kd li a { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 3px; padding: 14px 16px; border-radius: 18px; background: #fff; border: 1.5px solid #f1d4e1; color: #3a2340 !important; text-decoration: none !important; }
.kd li a:focus-visible { outline: 2.5px solid #c2185b; outline-offset: 2px; }
.kd li span { font-size: 13px; font-weight: 800; color: #a33366; }
.kd li b { font-size: 16px; }
.kd li small { font-size: 13px; line-height: 1.5; color: #5a4060; }
.kd li small :deep(span) { font: inherit; color: inherit; }
.kd li.key a { background: #a3154d; border-color: #a3154d; color: #fff !important; }
.kd li.key span, .kd li.key small { color: #ffe4f0; }
.kd li.done a { opacity: 0.72; }
.kd-note { margin: 12px 0 0 !important; font-size: 13.5px; line-height: 1.6; }
.kd-src { margin: 6px 0 0 !important; font-size: 12.5px; color: #6a4f70; }
.kd-src a { color: #a33366 !important; }
@media (max-width: 760px) { .kd { padding: 18px 16px; } .kd ol { grid-template-columns: 1fr; } }
</style>
