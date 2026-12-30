<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { events, endMs, isOnNow, byDayTime, type CsEvent } from '../data/events'
import { NHKWP, operators, cable } from '../data/watchKr'
import { useClock, BUILD_TIME } from '../theme/today'

// 'How to watch from Korea' (#316) — on /year-end/ and /kohaku/. A show counts as confirmed only when it is on the
// NHK WORLD PREMIUM programme schedule (`nhkwp` on the event); 紅白 stays '편성 확인 전' until it appears there.
const props = defineProps<{ kohaku?: boolean }>()
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
const shows = events.filter((e) => e.cat === 'tv' && e.date >= '2026-12-08' && e.date <= '2027-01-03' && /NHK/.test(e.ja)).sort(byDayTime)
// /kohaku/: 紅白 itself first, then what is still to come, then what has aired
const rank = (e: CsEvent) => (e.pin ? 0 : endMs(e) > now.value ? 1 : 2)
const rows = computed(() => (props.kohaku ? [...shows].sort((a, b) => rank(a) - rank(b)) : shows))
const WD = ['日', '月', '火', '水', '木', '金', '土']
const day = (e: CsEvent) => `${+e.date.slice(5, 7)}/${+e.date.slice(8)} (${WD[new Date(`${e.date}T12:00:00+09:00`).getUTCDay()]})`
const title = (e: CsEvent) => e.ja.match(/『(.+)』/)?.[1] ?? e.ja
const st = (e: CsEvent) => {
  if (isOnNow(e, now.value)) return { k: 'now', l: '방송 중' }
  if (endMs(e) <= now.value) return { k: 'done', l: '방송 종료' }
  if (e.nhkwpOff) return { k: 'done', l: '한국 방송 없음' }
  return e.nhkwp ? { k: 'ok', l: '같은 시각 방송' } : { k: 'wait', l: '편성 확인 전' }
}
</script>

<template>
  <section class="wk" aria-labelledby="watch-korea">
    <p class="eb">WATCH FROM KOREA</p>
    <h2 id="watch-korea"><template v-if="kohaku">홍백가합전, </template>한국에서 TV로 보는 법 <Ico class="h-ico" n="tv" duo size="0.85em" /></h2>
    <p class="lead"><b>NHK 방송은 「NHK 월드 프리미엄」 채널로 볼 수 있어요.</b> NHK 프로그램을 해외로 보내는 일본어 채널이고, 한국 통신사와 케이블에서 제공해요.</p>

    <ul class="shows">
      <li v-for="e in rows" :key="e.date + e.ja" :class="st(e).k">
        <span class="w"><b>{{ day(e) }}</b>{{ e.time }}–{{ e.end }}</span>
        <span class="t"><b lang="ja">{{ title(e) }}</b><small v-if="e.nhkwpRe">재방송 {{ e.nhkwpRe }}</small><small v-else-if="e.nhkwpOff && endMs(e) > now">NHK 월드 프리미엄 편성표에 휴지(<span lang="ja">休止</span>)로 표시돼 있어요</small><small v-else-if="!e.nhkwp && st(e).k === 'wait'">편성표는 약 1주 전에 공개돼요. 확인되면 바로 바꿀게요</small></span>
        <span class="s"><i>{{ st(e).l }}</i><a v-if="e.nhkwp" :href="e.nhkwp" target="_blank" rel="noopener" :aria-label="`${title(e)} 편성표`">편성표 ↗</a></span>
      </li>
    </ul>

    <div class="two">
      <div class="box">
        <h3><Ico n="check" size="16" /> 보기 전에 확인할 것</h3>
        <ol>
          <li>쓰는 TV 서비스가 아래 목록에 있는지 봐요.</li>
          <li>리모컨에서 ‘NHK’를 검색하거나 고객센터에 채널 번호를 물어봐요.</li>
          <li>내 요금제에 들어 있는지도 꼭 확인해요. 따로 가입해야 할 수 있어요.</li>
        </ol>
      </div>
      <div class="box">
        <h3><Ico n="tv" duo size="16" /> 제공하는 곳</h3>
        <ul class="ops"><li v-for="o in operators" :key="o.name"><b>{{ o.name }}</b><span>{{ o.kind }}</span><a :href="`tel:${o.tel}`" :aria-label="`${o.name} 고객센터 ${o.tel}`">{{ o.tel }}</a></li></ul>
        <p class="cb">케이블: {{ cable.join(' · ') }} <a :href="NHKWP.finder" target="_blank" rel="noopener">우리 동네 찾기 ↗</a></p>
      </div>
    </div>

    <ul class="no">
      <li><b>NHK가 아닌 방송은 이 채널에 없어요.</b> <span lang="ja">CDTV</span>·레코드대상(TBS)과 M스테(테레비 아사히)가 그래요.</li>
      <li><b>「NHK ONE」은 일본 국내용이에요.</b> 해외에서는 영상이 안 나올 수 있다고 NHK가 안내해요.</li>
    </ul>
    <p class="src">출처: <a :href="NHKWP.finder" target="_blank" rel="noopener">NHK 월드 프리미엄 사업자 찾기</a> · <a :href="NHKWP.schedule" target="_blank" rel="noopener">편성표</a> ({{ NHKWP.checked.replace(/-/g, '.') }} 확인)<template v-if="kohaku"> · <a :href="withBase('/year-end/')">연말 무대 전체 →</a></template></p>
  </section>
</template>

<style scoped>
.wk { margin: 26px 0; padding: 24px; border-radius: 28px; color: #2f1a35; background: radial-gradient(110% 120% at 0% 0%, #e6eeff 0%, transparent 55%), radial-gradient(110% 120% at 100% 100%, #ffe6ef 0%, transparent 55%), #fff; box-shadow: inset 0 0 0 1.5px #d8e0f3; }
.eb { margin: 0 !important; font-size: 12px; font-weight: 900; letter-spacing: 0.2em; color: #1f4fa8; }
.wk h2 { margin: 4px 0 0 !important; padding: 0 !important; border: 0 !important; }
.h-ico { vertical-align: -0.1em; color: #1f4fa8; }
.lead { margin: 8px 0 14px !important; font-size: 15px; line-height: 1.65; color: #41324a; max-width: 64ch; }
.shows { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; gap: 8px; }
.shows li { margin: 0 !important; display: grid; grid-template-columns: 120px minmax(0, 1fr) auto; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 18px; background: #fff; box-shadow: inset 0 0 0 1.5px #dfe5f4; }
.shows .w { display: flex; flex-direction: column; font-size: 12.5px; font-weight: 700; color: #5a4060; font-variant-numeric: tabular-nums; }
.shows .w b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 18px; color: #2f1a35; }
.shows .t { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.shows .t b { font-size: 15px; overflow-wrap: anywhere; }
.shows .t small { font-size: 12.5px; color: #5a4060; }
.shows .s { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; font-size: 12.5px; }
.shows .s i { padding: 3px 11px; border-radius: 999px; font-style: normal; font-weight: 800; white-space: nowrap; color: #5a4060; background: #f0eaf3; }
.shows .ok .s i { color: #fff; background: #17714f; }
.shows .now .s i { color: #fff; background: #c2185b; }
.shows .wait .s i { color: #6b4300; background: #fff0c9; }
.shows .done { opacity: 0.75; }
.wk a { font-weight: 700; color: #1f4fa8 !important; }
.two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
.box { padding: 16px 18px; border-radius: 20px; background: rgba(255, 255, 255, 0.85); box-shadow: inset 0 0 0 1.5px #e3e6f3; }
.box h3 { display: flex; align-items: center; gap: 6px; margin: 0 0 8px !important; padding: 0 !important; font-size: 15.5px !important; }
.box ol { margin: 0 !important; padding-left: 20px !important; font-size: 14px; line-height: 1.6; }
.box ol li { margin: 4px 0 !important; }
.ops { list-style: none; margin: 0 !important; padding: 0 !important; font-size: 14px; }
.ops li { margin: 0 !important; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 10px; min-height: 32px; border-bottom: 1px dashed #dfe3f0; }
.ops span { font-size: 12px; color: #5a4060; }
.ops a { display: inline-flex; align-items: center; min-height: 28px; font-variant-numeric: tabular-nums; }
.cb { margin: 10px 0 0 !important; font-size: 12.5px; line-height: 1.6; color: #5a4060; }
.no { margin: 14px 0 0 !important; padding-left: 18px !important; font-size: 14px; line-height: 1.6; color: #41324a; }
.no li { margin: 4px 0 !important; }
.src { margin: 12px 0 0 !important; font-size: 12px; color: #5a4060; }
@media (max-width: 700px) {
  .wk { padding: 18px 14px; border-radius: 24px; }
  .two { grid-template-columns: minmax(0, 1fr); }
  .shows li { grid-template-columns: minmax(0, 1fr); gap: 5px; padding: 12px 14px; }
  .shows .w { flex-direction: row; align-items: baseline; gap: 8px; white-space: nowrap; }
  .shows .s { flex-direction: row; align-items: center; flex-wrap: wrap; justify-content: flex-start; gap: 10px; }
}
</style>
