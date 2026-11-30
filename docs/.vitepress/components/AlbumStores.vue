<script setup lang="ts">
import { computed, ref } from 'vue'
import { members, memberById } from '../data/members'
import { spots, PREFS, prefKo, storeName, HMV_RECEIPT, SRC, START, END, ENTRY_END, type Chain, type Spot, type SpotKind } from '../data/albumCampaign'
import { useClock, BUILD_TIME } from '../theme/today'
import { useOshi } from '../theme/oshi'

// 「CUTIE LAND」 release-week store campaign (official news 98056, 2026-11-30): which Japanese shop has which member's
// costume, standee, lottery and message receipt — by member ('내 최애는 어느 매장에?') or by prefecture ('도쿄에 가면').
// Everything shown comes from data/albumCampaign.ts; nothing here is inferred (no opening hours, no stock).
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME) // the build time stands in until mount: same HTML on both sides
const T0 = Date.parse(`${START}T00:00:00+09:00`), T1 = Date.parse(`${END}T23:59:59+09:00`), T2 = Date.parse(`${ENTRY_END}:59+09:00`)
const jd = (ms: number) => Math.floor((ms + 9 * 3600e3) / 86400e3) // JST calendar day number
const state = computed(() => {
  const t = now.value
  if (t < T0) return { k: 'soon', l: `D-${jd(T0) - jd(t)} · 12/1 시작` }
  if (t <= T1) return { k: 'on', l: jd(T1) === jd(t) ? '오늘까지' : '진행 중 · 12/7까지' }
  if (t <= T2) return { k: 'entry', l: '전시 종료 · 포스터 응모는 12/14까지' }
  return { k: 'over', l: '종료' }
})
const show = computed(() => now.value <= T2)
const todayYmd = computed(() => new Date(now.value + 9 * 3600e3).toISOString().slice(0, 10))

const short = (id: string) => (id === 'all' ? '전원' : memberById[id].ko.split(' ')[1])
const WD = ['일', '월', '화', '수', '목', '금', '토']
const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8)} (${WD[new Date(`${d}T12:00:00+09:00`).getUTCDay()]})`

const KIND: Record<SpotKind, { l: string; ico: string; rank: number }> = {
  check: { l: '체크 의상 전시', ico: 'ribbon', rank: 0 },
  jewel: { l: '주얼 퍼프 의상 전시', ico: 'sparkle', rank: 1 },
  standee: { l: '등신대 스탠디', ico: 'camera', rank: 2 },
  towerOshi: { l: '오시 매장 · 사인 체키 추첨회 + 메시지 영수증', ico: 'heart', rank: 3 },
  animateOshi: { l: '사인 체키 추첨회 + 메시지 영수증', ico: 'heart', rank: 3 },
  hmvLottery: { l: '추첨회 (체키 멤버 랜덤)', ico: 'gift', rank: 4 },
  panel: { l: '투어 라이브 사진 패널전', ico: 'film', rank: 5 },
}
const CHAIN: Record<Chain, string> = { tower: 'TOWER', hmv: 'HMV', animate: 'animate', other: 'SHOP' }
const prefOrder = Object.fromEntries(PREFS.map((p, i) => [p[0], i]))

// one card per shop, carrying everything that happens there
interface Shop { key: string; chain: Chain; name: string; pref: string; tags: Spot[] }
const shops: Shop[] = (() => {
  const map = new Map<string, Shop>()
  for (const s of spots) {
    const key = storeName(s)
    if (!map.has(key)) map.set(key, { key, chain: s.chain, name: key, pref: s.pref, tags: [] })
    map.get(key)!.tags.push(s)
  }
  for (const x of map.values()) x.tags.sort((a, b) => KIND[a.kind].rank - KIND[b.kind].rank)
  return [...map.values()].sort((a, b) => prefOrder[a.pref] - prefOrder[b.pref])
})()

const mode = ref<'member' | 'pref'>('member')
const oshi = useOshi()
const picked = ref('')
const cur = computed(() => picked.value || oshi.value || members[0].id)
const pref = ref('東京都')
const prefCount = (p: string) => shops.filter((s) => s.pref === p).length

const curM = computed(() => memberById[cur.value])
const costume = (kind: 'check' | 'jewel') => spots.find((s) => s.kind === kind && s.member === cur.value)!
const receiptDay = computed(() => HMV_RECEIPT.find(([, m]) => m === cur.value)![0])
const list = computed(() => {
  if (mode.value === 'pref') return shops.filter((s) => s.pref === pref.value)
  // that member's shops; costume shops first, then north → south
  const rank = (s: Shop) => Math.min(...s.tags.filter((t) => t.member === cur.value).map((t) => KIND[t.kind].rank))
  return shops.filter((s) => s.tags.some((t) => t.member === cur.value)).sort((a, b) => rank(a) - rank(b) || prefOrder[a.pref] - prefOrder[b.pref])
})
const tagColor = (t: Spot) => (t.member && t.member !== 'all' ? memberById[t.member].color : '#c2185b')
</script>

<template>
  <section v-if="show" id="stores" class="as" aria-labelledby="as-h">
    <header class="as-head">
      <p class="eb">RELEASE WEEK IN STORES<span class="st" :class="state.k">{{ state.l }}</span></p>
      <h2 id="as-h">발매 주간 매장 캠페인 <Ico n="pin" duo /></h2>
      <p class="lead">12/1 (화) – 12/7 (월), 일본 전국의 타워레코드·HMV·애니메이트에서 멤버가 실제로 입었던 의상과 아레나 투어 라이브 사진을 전시하고, 앨범을 사면 사인 체키 추첨회에 참가할 수 있어요. 일본에 가는 날, 어느 매장에 들를지 골라 보세요.</p>
    </header>

    <div class="seg" role="group" aria-label="보는 방법">
      <button type="button" :aria-pressed="mode === 'member'" @click="mode = 'member'"><Ico n="heart" duo size="15" /> 멤버별</button>
      <button type="button" :aria-pressed="mode === 'pref'" @click="mode = 'pref'"><Ico n="pin" duo size="15" /> 지역별</button>
    </div>

    <div v-if="mode === 'member'" class="chips" role="group" aria-label="멤버 고르기">
      <button v-for="m in members" :key="m.id" type="button" class="chip" :style="{ '--mc': m.color }" :aria-pressed="cur === m.id" @click="picked = m.id">
        <i aria-hidden="true"></i>{{ short(m.id) }}<Ico v-if="oshi === m.id" n="heart" duo size="12" class="mine" /><span v-if="oshi === m.id" class="sr-only"> (내 최애)</span>
      </button>
    </div>
    <div v-else class="chips prefs" role="group" aria-label="지역 고르기">
      <button v-for="[p, ko] in PREFS" :key="p" type="button" class="chip" :aria-pressed="pref === p" @click="pref = p">{{ ko }}<small>{{ prefCount(p) }}</small></button>
    </div>

    <div v-if="mode === 'member'" class="hero3" :style="{ '--mc': curM.color }">
      <div class="h3c"><small>체크 의상 <span lang="ja">チェック衣装</span></small><b lang="ja">{{ storeName(costume('check')) }}</b><em>{{ prefKo[costume('check').pref] }}</em></div>
      <div class="h3c"><small>주얼 퍼프 의상 <span lang="ja">ジュエルパフ衣装</span></small><b lang="ja">{{ storeName(costume('jewel')) }}</b><em>{{ prefKo[costume('jewel').pref] }}</em></div>
      <div class="h3c"><small>HMV 메시지 영수증의 날</small><b>{{ md(receiptDay) }}</b><em>전국 HMV 매장</em></div>
    </div>

    <p class="cnt" aria-live="polite">
      <template v-if="mode === 'member'"><b>{{ short(cur) }}</b>의 매장 {{ list.length }}곳 — 의상이 있는 매장부터, 그다음은 북쪽에서 남쪽 순서예요.</template>
      <template v-else><b>{{ prefKo[pref] }}</b>의 매장 {{ list.length }}곳</template>
    </p>
    <ul class="shops" :key="mode + cur + pref">
      <li v-for="s in list" :key="s.key" class="shop">
        <p class="nm"><i class="ch" :class="s.chain">{{ CHAIN[s.chain] }}</i><b lang="ja">{{ s.name }}</b><span class="pf">{{ prefKo[s.pref] }}</span></p>
        <ul class="tags">
          <li v-for="(t, i) in s.tags" :key="i" :class="{ dim: mode === 'member' && t.member && t.member !== cur && t.member !== 'all' }" :style="{ '--tc': tagColor(t) }">
            <Ico :n="KIND[t.kind].ico" duo size="13" /><span><b v-if="t.member">{{ short(t.member) }}</b> {{ KIND[t.kind].l }}</span>
          </li>
        </ul>
      </li>
    </ul>

    <div class="rc">
      <h3>HMV 메시지 영수증 — 하루에 한 멤버 <Ico n="calendar" duo size="0.95em" /></h3>
      <p>기간 중 HMV 매장에서 앨범을 사면 그날의 멤버가 쓴 사인·메시지가 인쇄된 영수증을 줘요 (일부 매장 제외).</p>
      <ol>
        <li v-for="[d, m] in HMV_RECEIPT" :key="d" :class="{ today: d === todayYmd, mine: mode === 'member' && m === cur }" :style="{ '--mc': memberById[m].color }">
          <small>{{ md(d) }}</small><b><i aria-hidden="true"></i>{{ short(m) }}</b><span v-if="d === todayYmd" class="now">오늘</span>
        </li>
      </ol>
    </div>

    <details class="how">
      <summary>추첨회·응모 조건 한눈에 보기</summary>
      <dl>
        <div><dt>대상 상품</dt><dd>「<span lang="ja">CUTIE LAND</span>」 초회한정반 A·B (각 6,600엔), 통상반 (3,300엔)</dd></div>
        <div><dt>추첨회</dt><dd>12/1부터 특전이 없어질 때까지 · 꽝 없음 — A상 사인 체키 1장 또는 B상 매장 한정 브로마이드 2장. 타워레코드 오시 매장과 애니메이트는 그 매장 멤버의 체키, HMV(8곳)는 멤버 랜덤이에요.</dd></div>
        <div><dt>영수증</dt><dd>타워레코드 오시 매장·애니메이트 12/1–12/7 (매장별 멤버), HMV 12/1–12/8 (날짜별 멤버)</dd></div>
        <div><dt>사인 포스터</dt><dd>타워레코드(B1)·HMV(B2) 각 10명 추첨 — 응모는 <b>12/14 (월) 23:59</b>까지. 애니메이트는 직필 사인 브로마이드 8장 세트 2명 WEB 추첨 (응모 12/14까지)</dd></div>
        <div><dt>주의</dt><dd>특전은 선착순이라 먼저 끝날 수 있고, 전시는 예고 없이 끝나거나 연장될 수 있어요. 릴리즈 이벤트·라이브·대특전회 현장 예약분은 대상이 아니에요. 매장 영업 시간과 재고는 방문 전에 각 매장에 확인해 주세요.</dd></div>
      </dl>
    </details>
    <p class="src"><a :href="SRC" target="_blank" rel="noopener"><Ico n="news" duo size="15" /> 출처: 공식 공지 (2026.11.30) — 타워레코드 개별 포스터 게시 매장 등 전체 내용 ↗</a></p>
  </section>
</template>

<style scoped>
.as { --ink: #2f1a35; margin: 44px 0 10px; padding: 24px 24px 18px; border-radius: 30px; color: var(--ink); border: 1.5px solid #f1d4e1;
  background: radial-gradient(80% 60% at 0 0, #fff1f7 0, transparent 62%), radial-gradient(70% 60% at 100% 0, #eef3ff 0, transparent 60%), #fff; }
.eb { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin: 0 !important; font-size: 12px; font-weight: 900; letter-spacing: 0.22em; color: #c92f69; }
.st { padding: 2px 11px; border-radius: 999px; background: #c2185b; color: #fff; font-size: 12px; font-weight: 800; letter-spacing: 0; font-variant-numeric: tabular-nums; white-space: nowrap; }
.st.on { background: #1f7a4d; }
.st.entry, .st.over { background: #6b5a70; }
.as-head h2 { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(24px, 3vw, 32px) !important; line-height: 1.3; }
.lead { margin: 6px 0 16px !important; font-size: 14.5px; line-height: 1.75; color: #5a4060; }

.seg { display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: #f7eaf1; }
.seg button { display: inline-flex; align-items: center; gap: 6px; min-height: 38px; padding: 0 16px; border-radius: 999px; font-size: 14px; font-weight: 800; color: #6b4a63; transition: background 0.2s, color 0.2s, box-shadow 0.2s; }
.seg button[aria-pressed='true'] { background: #fff; color: #a3154d; box-shadow: 0 6px 14px -10px #7a2350, inset 0 0 0 1.5px #f0c5d8; }

.chips { display: flex; flex-wrap: wrap; gap: 7px; margin: 12px 0 14px; }
.chip { --mc: #c2185b; display: inline-flex; align-items: center; gap: 6px; min-height: 38px; padding: 0 13px; border-radius: 999px; background: #fff; color: var(--ink); font-size: 14px; font-weight: 800;
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--mc) 34%, white); transition: background 0.2s, box-shadow 0.2s, transform 0.3s cubic-bezier(.34, 1.56, .64, 1); }
.chip i { width: 10px; height: 10px; border-radius: 50%; background: var(--mc); box-shadow: 0 0 0 2px color-mix(in srgb, var(--mc) 25%, white); }
.chip small { font-size: 11.5px; font-weight: 800; color: #735779; font-variant-numeric: tabular-nums; }
.chip .mine { color: #c2185b; }
.chip:hover { transform: translateY(-2px); }
.chip[aria-pressed='true'] { background: color-mix(in srgb, var(--mc) 24%, white); box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--mc) 62%, #2a1030); }
.prefs .chip { min-height: 34px; padding: 0 11px; font-size: 13px; }

.hero3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; }
.h3c { display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 18px; background: color-mix(in srgb, var(--mc) 13%, white); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--mc) 36%, white); }
.h3c small { font-size: 11.5px; font-weight: 800; color: #5a4060; }
.h3c b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 16px; line-height: 1.4; overflow-wrap: anywhere; }
.h3c em { font-style: normal; font-size: 12.5px; font-weight: 700; color: #5a4060; }

.cnt { margin: 0 2px 8px !important; font-size: 13px; color: #5a4060; }
.cnt b { color: #a3154d; }
.shops { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 10px; animation: as-in 0.35s ease both; }
@keyframes as-in { from { opacity: 0; translate: 0 6px; } }
.shop { margin: 0 !important; padding: 12px 14px; border-radius: 18px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3d6e4; }
.nm { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; margin: 0 0 8px !important; line-height: 1.45; }
.nm b { font-size: 14.5px; overflow-wrap: anywhere; }
.pf { margin-left: auto; font-size: 12px; font-weight: 800; color: #735779; white-space: nowrap; }
.ch { align-self: center; padding: 1px 7px; border-radius: 6px; font-style: normal; font-size: 10px; font-weight: 900; letter-spacing: 0.06em; color: #3a2340; background: #f1e6ee; }
.ch.tower { background: #fff0b8; }
.ch.hmv { background: #ffd9e6; }
.ch.animate { background: #d9e8ff; }
.tags { list-style: none; margin: 0 !important; padding: 0 !important; display: flex; flex-direction: column; gap: 5px; }
.tags li { --tc: #c2185b; display: flex; align-items: flex-start; gap: 6px; margin: 0 !important; padding: 5px 9px; border-radius: 10px; background: color-mix(in srgb, var(--tc) 13%, white); font-size: 12.5px; line-height: 1.5; color: #3a2340; }
.tags li :deep(svg) { flex: none; margin-top: 3px; color: color-mix(in srgb, var(--tc) 55%, #2a1030); }
.tags li.dim { background: #f6f1f4; color: #5f4a66; }

.rc { margin-top: 18px; padding: 14px 16px 12px; border-radius: 20px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3d6e4; }
.rc h3 { margin: 0 !important; padding: 0 !important; font-size: 15.5px !important; line-height: 1.4; color: var(--ink); }
.rc p { margin: 4px 0 10px !important; font-size: 13px; line-height: 1.65; color: #5a4060; }
.rc ol { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px; }
.rc li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; margin: 0 !important; padding: 8px 2px 7px; border-radius: 14px; background: color-mix(in srgb, var(--mc) 12%, white); text-align: center; }
.rc li small { font-size: 11px; font-weight: 700; color: #5a4060; font-variant-numeric: tabular-nums; white-space: nowrap; }
.rc li b { display: inline-flex; align-items: center; gap: 4px; font-size: 13.5px; }
.rc li b i { width: 8px; height: 8px; border-radius: 50%; background: var(--mc); }
.rc li.mine { box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--mc) 62%, #2a1030); }
.rc li.today { background: color-mix(in srgb, var(--mc) 30%, white); }
.now { position: absolute; top: -8px; padding: 0 7px; border-radius: 999px; background: #c2185b; color: #fff; font-size: 10px; font-weight: 800; line-height: 16px; }

.how { margin-top: 12px; border-radius: 18px; background: #fdf6fa; }
.how summary { display: flex; align-items: center; min-height: 44px; margin: 0 !important; padding: 0 16px; font-size: 14px; font-weight: 800; color: #a3154d; cursor: pointer; }
.how dl { margin: 0 !important; padding: 0 16px 12px; }
.how dl div { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 10px; padding: 8px 0; border-top: 1.5px solid #f3dfe9; }
.how dt { font-size: 12.5px; font-weight: 800; color: #a3154d; line-height: 1.8; }
.how dd { margin: 0; font-size: 13.5px; line-height: 1.7; color: #3a2340; }
.src { margin: 10px 2px 0 !important; font-size: 13px; font-weight: 700; }
.src a { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; color: #a33366 !important; text-decoration: none !important; }
.src a:hover { text-decoration: underline !important; }

@media (max-width: 720px) {
  .hero3 { grid-template-columns: 1fr; gap: 8px; }
  .rc ol { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 12px; }
}
@media (max-width: 520px) {
  .as { padding: 18px 12px 14px; border-radius: 24px; }
  .how dl div { grid-template-columns: 1fr; gap: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .shops { animation: none; }
  .chip { transition: none; }
  .chip:hover { transform: none; }
}
</style>
