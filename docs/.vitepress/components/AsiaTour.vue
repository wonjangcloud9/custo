<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock } from '../theme/today'
import { jaLang } from '../theme/lang'
import { events } from '../data/events'
import { ASIA_TOUR, STOPS, KOREA_SHOW, KNOWN, PENDING, REGION_COLOR } from '../data/asiaTour'

// /asia-tour/ — the 1st ASIA TOUR 2027 as the official site has it: the route on a map of East Asia, one card
// per stop, and two honest lists (announced / not announced yet). Venues, times and links come from events.ts,
// so a start time added there shows up here by itself.
// Map: /art/asia-tour-map.svg from loop/asiamap.mjs — Mercator, 106°E–148°E over 800 px, top edge 42°N → 800×574.
// Keep W/H/K/TX/TY in sync with that script.
const W = 800, H = 574, K = 1091.348, TX = -2019.048, TY = 883.083, rad = Math.PI / 180
const proj = ([lon, lat]: [number, number]) => ({ x: K * lon * rad + TX, y: TY - K * Math.log(Math.tan(Math.PI / 4 + (lat * rad) / 2)) })

const WD = ['일', '월', '화', '수', '목', '금', '토']
const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8)}`
const wd = (d: string) => WD[new Date(`${d}T12:00:00+09:00`).getUTCDay()]

const now = useClock()
const dday = (d: string) => (now.value === null ? null : Math.ceil((Date.parse(`${d}T00:00:00+09:00`) - now.value) / 864e5))

const stops = computed(() => STOPS.map((s, i) => {
  const e = events.find((x) => x.date === s.date && x.ja.includes('ASIA TOUR'))
  const p = proj(s.ll), d = dday(s.date)
  const missing = [!e?.venue && '공연장', !e?.time && '시간', '티켓'].filter(Boolean).join(' · ')
  return { ...s, i, n: i + 1, venue: e?.venue ?? '', time: e?.time ?? '', url: e?.url ?? ASIA_TOUR.news, color: REGION_COLOR[s.region], left: (p.x / W) * 100, top: (p.y / H) * 100, x: p.x, y: p.y, d, missing }
}))

// the route: a soft arc between consecutive stops (control point pushed off the straight line)
const route = computed(() => {
  const s = stops.value
  let d = `M${s[0].x.toFixed(1)} ${s[0].y.toFixed(1)}`
  for (let i = 1; i < s.length; i++) {
    const a = s[i - 1], b = s[i], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1
    const bulge = Math.min(70, len * 0.22)
    d += `Q${(mx + (dy / len) * bulge).toFixed(1)} ${(my - (dx / len) * bulge).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
  }
  return d
})
const kr = computed(() => {
  const p = proj(KOREA_SHOW.ll)
  return { left: (p.x / W) * 100, top: (p.y / H) * 100, x: p.x, y: p.y, past: now.value !== null && now.value > Date.parse(`${KOREA_SHOW.date}T23:59:59+09:00`) }
})
const first = computed(() => stops.value[0])
const fmt = (d: string) => d.replace(/-/g, '.')
</script>

<template>
  <section class="at" aria-labelledby="at-h">
    <div class="at-top">
      <div class="at-mapwrap">
        <div class="at-map" role="img" :aria-label="`투어 경로 지도: ${stops.map((s) => `${md(s.date)} ${s.city}`).join(', ')}. 한국 ${KOREA_SHOW.place} 공연은 경로에 포함되지 않은 별도 공연`">
          <img :src="withBase('/art/asia-tour-map.svg')" alt="" width="800" height="574" decoding="async" />
          <svg :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
            <path :d="route" class="rt-glow" />
            <path :d="route" class="rt" />
            <g v-if="!kr.past" :transform="`translate(${kr.x.toFixed(1)} ${kr.y.toFixed(1)})`"><circle r="9" class="kr-dot" /></g>
            <g v-for="s in stops" :key="s.date" :transform="`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`" :style="{ '--c': s.color, '--i': s.i }">
              <g class="pin">
                <circle r="15" class="ring" />
                <circle r="15" class="dot" />
                <text y="6">{{ s.n }}</text>
              </g>
            </g>
          </svg>
          <p v-for="s in stops" :key="'l' + s.date" class="lbl" :class="s.label" :style="{ left: s.left + '%', top: s.top + '%', '--c': s.color }" aria-hidden="true"><b>{{ s.city }}</b><small>{{ md(s.date) }} ({{ wd(s.date) }})</small></p>
          <p v-if="!kr.past" class="lbl kr left" :style="{ left: kr.left + '%', top: kr.top + '%' }" aria-hidden="true"><b>{{ KOREA_SHOW.place }}</b><small>{{ md(KOREA_SHOW.date) }} · 별도 공연</small></p>
          <p class="more" aria-hidden="true"><Ico n="sparkle" duo size="14" /> and more… <span>추가 공연 추후 발표</span></p>
        </div>
      </div>

      <div class="at-side">
        <p class="at-eb"><i>NEW</i> {{ fmt(ASIA_TOUR.announced) }} 발표</p>
        <h2 id="at-h">세 곳이 먼저 공개됐어요</h2>
        <ol class="at-stops">
          <li v-for="s in stops" :key="s.date" :style="{ '--c': s.color }">
            <a :href="s.url" target="_blank" rel="noopener" :aria-label="`${md(s.date)} ${wd(s.date)}요일 ${s.city}${s.venue ? ' ' + (s.venueKo ?? s.venue) : ''} — 공식 일정 페이지`">
              <span class="n" aria-hidden="true">{{ s.n }}</span>
              <span class="body">
                <span class="when"><b>{{ md(s.date) }}</b> ({{ wd(s.date) }})<template v-if="s.time"> · {{ s.time }}</template><i class="cc">{{ s.region }}</i><em v-if="s.d !== null && s.d > 0">D-{{ s.d }}</em><em v-else-if="s.d === 0" class="today">TODAY</em></span>
                <strong>{{ s.city }} <small v-if="s.venue"><span :lang="jaLang(s.venue)">{{ s.venue }}</span><template v-if="s.venueKo"> · {{ s.venueKo }}</template></small><small v-else>공연장 미정 (TBA)</small></strong>
                <span v-if="s.note" class="note">{{ s.note }}</span>
                <span class="miss"><Ico n="clock" size="13" /> {{ s.missing }} 미발표</span>
              </span>
              <Ico n="arrow" size="15" class="go" />
            </a>
          </li>
          <li class="and">
            <span class="n" aria-hidden="true">+</span>
            <span class="body"><strong>and more…</strong><span class="note">추가 공연이 예고돼 있어요. 도시와 날짜는 추후 발표예요.</span></span>
          </li>
        </ol>
        <p class="at-cal"><a :href="withBase(`/schedule/#d-${first.date}`)"><Ico n="calendar" duo size="15" /> 스케줄에서 캘린더에 추가</a><a :href="withBase('/world/')"><Ico n="globe" duo size="15" /> 월드맵에서 보기</a></p>
      </div>
    </div>

    <div class="at-lists">
      <article class="known" aria-labelledby="at-known">
        <h2 id="at-known"><Ico n="check" size="0.95em" /> 발표된 것</h2>
        <ul><li v-for="k in KNOWN" :key="k">{{ k }}</li></ul>
      </article>
      <article class="pend" aria-labelledby="at-pend">
        <h2 id="at-pend"><Ico n="clock" duo size="0.95em" /> 아직 발표 전</h2>
        <ul><li v-for="k in PENDING" :key="k">{{ k }}</li></ul>
        <p>공식 공지가 나오면 이 페이지와 홈 '오늘의 큐스트'에 바로 올릴게요.</p>
      </article>
    </div>

    <article class="at-kr" aria-labelledby="at-kr-h">
      <p class="kr-eb"><span class="flag" aria-hidden="true">KR</span> 한국 팬이 궁금한 것</p>
      <h2 id="at-kr-h">한국 공연은요?</h2>
      <dl>
        <div>
          <dt>아시아 투어에 한국도 있나요?</dt>
          <dd>이번 공지에는 한국 일정이 없어요. 추가 공연이 예고돼 있지만 어느 도시인지는 아직 발표되지 않아서, 한국이 포함될지는 지금은 알 수 없어요.</dd>
        </div>
        <div>
          <dt>1/23 킨텍스 공연이 아시아 투어인가요?</dt>
          <dd>아니에요. 「{{ KOREA_SHOW.name }}」는 투어 일정표에 없는 별도 단독 공연이에요. 예매와 공연 시간은 그대로예요. <a :href="withBase('/korea/')">킨텍스 공연 안내 →</a></dd>
        </div>
        <div>
          <dt>티켓은 언제 열리나요?</dt>
          <dd>예매일, 가격, 예매처 모두 아직 발표 전이에요. 세 공연 모두 시작 시간도 나오지 않았어요.</dd>
        </div>
      </dl>
    </article>

    <p class="src"><Ico n="book" /> 출처: <a :href="ASIA_TOUR.news" target="_blank" rel="noopener">공식 공지 <span lang="ja">「1st ASIA TOUR 2027 開催決定！」</span></a> · <a :href="ASIA_TOUR.schedule" target="_blank" rel="noopener">공식 스케줄</a> · <a :href="ASIA_TOUR.press" target="_blank" rel="noopener">소속사 보도자료</a> ({{ fmt(ASIA_TOUR.checked) }} 확인 · 지도 위치는 대략적인 위치예요)</p>
  </section>
</template>

<style scoped>
.at { --ink: #2f1a35; --spring: cubic-bezier(.34, 1.56, .64, 1); color: var(--ink); margin: 6px 0 10px; }
.at h2 { margin: 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; }
.at-top { display: grid; grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr); gap: 22px; align-items: start; }

/* map */
.at-mapwrap { position: sticky; top: calc(var(--vp-nav-height, 64px) + 16px); }
.at-map { position: relative; aspect-ratio: 800 / 574; border-radius: 28px; overflow: hidden; isolation: isolate;
  background: radial-gradient(120% 110% at 78% 18%, #fff 0%, #fdf1f7 45%, #ecdcf5 100%); box-shadow: inset 0 0 0 1.5px #f1d4e3, 0 26px 44px -34px rgba(90, 30, 70, 0.55); }
.at-map > img, .at-map > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.rt { fill: none; stroke: #c2185b; stroke-width: 3.2; stroke-linecap: round; stroke-dasharray: 2 11; }
.rt-glow { fill: none; stroke: #ff9cc4; stroke-width: 9; stroke-linecap: round; opacity: 0.35; }
.dot { fill: var(--c); stroke: #fff; stroke-width: 3.5; }
.ring { fill: none; stroke: var(--c); stroke-width: 3; opacity: 0; transform-box: fill-box; transform-origin: center; }
.at-map text { font: 900 17px/1 'Zen Maru Gothic', sans-serif; fill: #2a1030; text-anchor: middle; }
.kr-dot { fill: #fff; stroke: #2b5ea8; stroke-width: 3; stroke-dasharray: 4 4; }
.lbl { position: absolute; margin: 0 !important; display: flex; flex-direction: column; align-items: center; gap: 0; padding: 4px 10px 5px; border-radius: 12px; line-height: 1.2 !important; white-space: nowrap; pointer-events: none;
  background: rgba(255, 255, 255, 0.94); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--c) 55%, #fff), 0 8px 16px -10px rgba(90, 30, 70, 0.5); }
.lbl b { font-size: 13.5px; font-weight: 900; color: #2a1030; }
.lbl small { font-size: 11px; font-weight: 800; color: #5a4060; font-variant-numeric: tabular-nums; }
.lbl.below { translate: -50% 16px; }
.lbl.right { translate: 18px -50%; align-items: flex-start; }
.lbl.left { translate: calc(-100% - 16px) -50%; align-items: flex-end; }
.lbl.kr { --c: #4a90d9; background: rgba(255, 255, 255, 0.82); box-shadow: inset 0 0 0 1.5px #c5d8f2; }
.lbl.kr b { font-size: 12px; color: #213a78; }
.lbl.kr small { color: #2b5ea8; }
.more { position: absolute; left: 14px; top: 14px; margin: 0 !important; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 900; line-height: 1.3 !important; color: #6a3f9c; background: rgba(255, 255, 255, 0.92); box-shadow: inset 0 0 0 1.5px #e3d3f5; }
.more span { font-weight: 700; color: #5a4060; }

/* stop list */
.at-eb { margin: 2px 0 0 !important; display: flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 800; letter-spacing: 0.04em; color: #8a2a55; }
.at-eb i { font-style: normal; padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 900; letter-spacing: 0.12em; color: #fff; background: #c2185b; }
.at-side h2 { margin-top: 6px !important; font-size: clamp(22px, 2.6vw, 28px) !important; }
.at-stops { list-style: none; margin: 14px 0 0 !important; padding: 0 !important; display: grid; gap: 10px; }
.at-stops li { margin: 0 !important; }
.at-stops a, .at-stops .and { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 20px; text-decoration: none !important; color: var(--ink) !important;
  background: linear-gradient(110deg, color-mix(in srgb, var(--c) 9%, #fff), #fff 60%); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--c) 30%, #f3e3ec); transition: transform 0.45s var(--spring); }
.at-stops a:hover { transform: translateY(-2px) rotate(-0.3deg); }
.at-stops a:focus-visible { outline: 2.5px solid #c2185b; outline-offset: 2px; }
.n { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; font: 900 16px/1 'Zen Maru Gothic', sans-serif; color: #2a1030; background: var(--c); box-shadow: 0 0 0 3px #fff, 0 6px 12px -6px var(--c); }
.body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.when { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 13px; font-weight: 700; color: #5a4060; font-variant-numeric: tabular-nums; }
.when b { font-size: 17px; font-weight: 900; color: var(--ink); }
.cc { font-style: normal; padding: 1px 6px; border-radius: 6px; font-size: 10.5px; font-weight: 900; letter-spacing: 0.08em; color: color-mix(in srgb, var(--c) 45%, #2a1030); background: color-mix(in srgb, var(--c) 20%, #fff); }
.when em { font-style: normal; margin-left: auto; padding: 1px 9px; border-radius: 999px; font-size: 12px; font-weight: 900; color: #fff; background: #6a3f9c; }
.when em.today { background: #c2185b; }
.body strong { font-size: 17px; font-weight: 900; line-height: 1.35; }
.body strong small { margin-left: 4px; font-size: 13px; font-weight: 700; color: #5a4060; }
.note { font-size: 13px; line-height: 1.5; color: #5a4060; }
.miss { display: inline-flex; align-items: center; gap: 5px; margin-top: 2px; font-size: 12px; font-weight: 800; color: #6a4596; }
.go { color: #a33366; }
.at-stops .and { --c: #a06cd5; grid-template-columns: 34px minmax(0, 1fr); background: #fbf7ff; box-shadow: none; border: 1.5px dashed #d5c2ee; }
.at-stops .and .n { background: #fff; color: #6a3f9c; box-shadow: inset 0 0 0 1.5px #d5c2ee; }
.at-cal { margin: 12px 0 0 !important; display: flex; flex-wrap: wrap; gap: 8px; }
.at-cal a { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 800; color: #8a2a55 !important; text-decoration: none !important; background: #fff; box-shadow: inset 0 0 0 1.5px #f3cfe0; }
.at-cal a:hover { background: #fff3f8; }

/* announced / not yet */
.at-lists { margin-top: 26px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.at-lists article { padding: 20px 22px; border-radius: 24px; background: #fff; }
.at-lists h2 { display: flex; align-items: center; gap: 8px; font-size: 19px !important; }
.known { box-shadow: inset 0 0 0 1.5px #bfe8da; }
.known h2 { color: #0f5e48; }
.pend { box-shadow: inset 0 0 0 1.5px #ddcdf3; background: #fdfbff !important; }
.pend h2 { color: #5a3590; }
.at-lists ul { list-style: none; margin: 10px 0 0 !important; padding: 0 !important; display: grid; gap: 7px; }
.at-lists li { position: relative; margin: 0 !important; padding-left: 22px; font-size: 14.5px; line-height: 1.55; }
.known li::before { content: '✓'; position: absolute; left: 0; top: 0; font-weight: 900; color: #128a68; }
.pend li::before { content: ''; position: absolute; left: 3px; top: 0.55em; width: 9px; height: 9px; border-radius: 50%; border: 2px dashed #9a78cf; }
.pend p { margin: 12px 0 0 !important; font-size: 13px; color: #5a4060; }

/* Korea */
.at-kr { margin-top: 14px; padding: 22px; border-radius: 26px; background: linear-gradient(120deg, #eef4ff 0%, #fff 55%, #fff0f6 100%); box-shadow: inset 0 0 0 1.5px #d3def3; }
.kr-eb { margin: 0 !important; display: flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 900; letter-spacing: 0.04em; color: #1f4fa8; }
.flag { display: grid; place-items: center; width: 34px; height: 22px; border-radius: 6px; font-size: 11px; font-weight: 900; letter-spacing: 0.08em; color: #fff; background: linear-gradient(135deg, #cd2e3a, #0047a0); }
.at-kr h2 { margin-top: 6px !important; font-size: clamp(21px, 2.6vw, 26px) !important; }
.at-kr dl { margin: 12px 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.at-kr dl > div { padding: 14px 16px; border-radius: 18px; background: rgba(255, 255, 255, 0.86); box-shadow: inset 0 0 0 1.5px #e2e9f7; }
.at-kr dt { font-size: 14.5px; font-weight: 900; line-height: 1.45; color: #1d2340; }
.at-kr dd { margin: 6px 0 0; font-size: 13.5px; line-height: 1.65; color: #47506e; }
.at-kr dd a { font-weight: 800; color: #a33366 !important; white-space: nowrap; }
.src { margin: 16px 0 0 !important; font-size: 12.5px; color: #5a4060; }
.src a { color: #a33366 !important; }

@media (max-width: 900px) {
  .at-top { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .at-mapwrap { position: static; }
  .at-kr dl { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 640px) {
  .at-lists { grid-template-columns: minmax(0, 1fr); }
  .at-map { border-radius: 22px; }
  .lbl { padding: 3px 8px 4px; border-radius: 10px; }
  .lbl b { font-size: 12px; }
  .lbl small { font-size: 10.5px; }
  .lbl.kr b { font-size: 11px; }
  .lbl.below { translate: -50% 13px; }
  .lbl.right { translate: 14px -50%; }
  .lbl.left { translate: calc(-100% - 11px) -50%; }
  .more { left: 10px; top: 10px; font-size: 11.5px; padding: 4px 10px; }
  .pin { transform: scale(1.45); }
  .body strong small { display: block; margin-left: 0; }
  .at-stops a, .at-stops .and { padding: 12px 14px; gap: 10px; }
  .at-kr { padding: 18px 16px; }
}
@media (prefers-reduced-motion: no-preference) {
  .rt { animation: atFlow 1.8s linear infinite; }
  .ring { animation: atPing 2.6s cubic-bezier(0.2, 0.7, 0.3, 1) infinite; animation-delay: calc(var(--i) * 0.5s); }
  @keyframes atFlow { to { stroke-dashoffset: -13; } }
  @keyframes atPing { 0% { opacity: 0.8; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(2.3); } }
}
@media (prefers-reduced-motion: reduce) { .at-stops a { transition: none; } }
</style>
