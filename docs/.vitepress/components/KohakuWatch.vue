<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'
import KohakuClips from './KohakuClips.vue'
import { kohakuClips, nhkOneUrl, atLabel } from '../data/kohakuClips'

// Home: when and where to watch 紅白, for viewers in Korea (Korean) and in Japan (Japanese) — user, 2026-12-30.
// Running order: https://realsound.jp/2026/12/post-2628083.html (NHK, 12/25). NHK gives no per-act clock time before the day itself.
// Halves 19:20–20:55 / 21:00–23:45: https://kyodonewsprwire.jp/corp/shioj/13800/
// NHK ONE simulcast, catch-up, chapters: https://www.nhk.or.jp/a-room/articles/500/004/01/ (NHK, 12/29); catch-up = one week
// Korea: NHK WORLD PREMIUM episode 424329 (same time; rerun 1/1 07:20)
const START = Date.parse('2026-12-31T19:20:00+09:00')
const END = Date.parse('2026-12-31T23:45:00+09:00')
const RERUN_END = Date.parse('2027-01-01T11:40:00+09:00')
const GONE = Date.parse('2027-01-04T00:00:00+09:00') // through the 1/3 look-back show; /kohaku/ keeps the rest
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
const show = computed(() => now.value < GONE)
const phase = computed(() => (now.value < START ? 'pre' : now.value < END ? 'live' : 'done'))
const badge = computed(() => {
  if (phase.value !== 'pre') return phase.value === 'live' ? '방송 중' : '방송 종료'
  const jst = (ms: number) => Math.floor((ms + 9 * 3600e3) / 864e5)
  const d = jst(START) - jst(now.value)
  return d === 0 ? '오늘 밤' : d === 1 ? '내일 밤' : `D-${d}`
})
</script>

<template>
  <section v-if="show" class="kw" aria-labelledby="kw-h">
    <header>
      <div>
        <p class="eb"><span lang="ja">第77回 NHK紅白歌合戦</span> <i>{{ badge }}</i></p>
        <h2 id="kw-h">{{ phase === 'done' ? '큐스트의 첫 홍백, 다시 보기' : '큐스트, 홍백 두 번째 무대!' }}</h2>
      </div>
      <p class="when"><b>12/31 (목) 19:20</b><span>한국 · 일본 같은 시각</span></p>
    </header>

    <KohakuClips v-if="phase === 'done'" />
    <ol v-else class="order" aria-label="큐스트가 나오는 순서">
      <li><small>19:20 시작</small><b>오프닝 메들리</b><span lang="ja">「アイドル」</span></li>
      <li><small>첫 번째</small><b lang="ja">Aぇ! group</b><span lang="ja">「でこぼこライフ」</span></li>
      <li class="me"><small>두 번째 · 홍조 첫 순서</small><b>CUTIE STREET</b><span lang="ja">「かわいいだけじゃだめですか？」</span></li>
      <li><small>21:00 이후 · 후반</small><b>ILLIT와 한 번 더</b><span lang="ja">「キュートなキューたい」</span></li>
    </ol>
    <p v-if="phase === 'pre'" class="tip">초반에 나오니 <b>19:20 시작부터</b> 켜 두세요. 정확한 등장 시각은 아직 발표되지 않았어요.</p>

    <div class="cols">
      <div class="col">
        <h3><i>KR</i>한국에서 보기</h3>
        <dl>
          <template v-if="phase !== 'done'"><dt>TV 생방송</dt><dd><b>NHK 월드 프리미엄</b> 채널<small>KT · SK브로드밴드 · LG유플러스 · 스카이라이프 · 일부 케이블. 요금제에 따라 다르니 고객센터에 확인하세요.</small></dd></template>
          <template v-if="now < RERUN_END"><dt>재방송</dt><dd><b>1/1 (금) 07:20</b><small>{{ phase === 'done' ? 'NHK 월드 프리미엄 채널' : '같은 채널' }}</small></dd></template>
          <dt>인터넷</dt><dd v-if="phase === 'done'"><b>위 NHK 공식 클립 3개</b><small>한국에서도 재생돼요. 전체 방송을 다시 보는 NHK ONE은 일본 안에서만 볼 수 있어요.</small></dd><dd v-else>NHK ONE은 일본 안에서만 볼 수 있어요.</dd>
        </dl>
        <a :href="withBase('/kohaku/#watch-korea')">통신사별 문의 번호 →</a>
      </div>
      <div class="col" lang="ja">
        <h3><i>JP</i>日本で見る</h3>
        <dl>
          <template v-if="phase !== 'done'">
            <dt>テレビ</dt><dd><b>NHK総合</b> · BSP4K · BS8K<small>12/31(木) 19:20〜23:45 生放送</small></dd>
            <dt>ラジオ</dt><dd>NHK AM · らじる★らじる</dd>
          </template>
          <template v-if="phase === 'done'"><dt>ネット</dt><dd><b>NHK ONE</b> 見逃し配信は1/7(木)まで<small>出演シーンから再生：<template v-for="(c, i) in kohakuClips" :key="c.id"><template v-if="i"> · </template><a class="at" :href="nhkOneUrl(c)" target="_blank" rel="noopener">{{ c.song }} {{ atLabel(c.at) }}</a></template>（要ログイン・受信契約）</small></dd></template>
          <template v-else><dt>ネット</dt><dd><b>NHK ONE</b><small>同時配信と1週間の見逃し配信。アプリのチャプター機能で出演シーンへ移動できます（要ログイン・受信契約）。</small></dd></template>
          <template v-if="phase === 'done'"><dt>特番</dt><dd><b>1/3(日) 19:20 NHK</b><small>「紅白歌合戦お正月スペシャル」に可奈・笑瑠・凪咲が出演</small></dd></template>
        </dl>
        <a href="https://www.nhk.or.jp/a-room/articles/500/004/01/" target="_blank" rel="noopener">NHKの配信案内 ↗</a>
      </div>
    </div>
    <a class="more" :href="withBase('/kohaku/')">홍백 특집 전체 보기 →</a>
  </section>
</template>

<style scoped>
.kw { margin: 14px 0 0; padding: 20px; border-radius: 24px; background: #fff; border: 1.5px solid #f0c9d2; color: #3a2340; }
header { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.eb { display: flex; align-items: center; gap: 8px; margin: 0 !important; font-size: 12.5px; font-weight: 800; color: #a3122c; }
.eb i { font-style: normal; padding: 1px 9px; border-radius: 999px; font-size: 11.5px; color: #fff; background: #b3122f; white-space: nowrap; }
h2 { margin: 4px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; line-height: 1.3 !important; font-weight: 900; }
.when { margin: 0 !important; display: flex; flex-direction: column; align-items: flex-end; line-height: 1.35 !important; white-space: nowrap; }
.when b { font-size: 20px; font-weight: 900; color: #a3122c; font-variant-numeric: tabular-nums; }
.when span { font-size: 12.5px; color: #735779; }
.order { list-style: none; display: grid; grid-template-columns: 1fr 1fr 1.5fr 1.2fr; gap: 8px; margin: 16px 0 0 !important; padding: 0 !important; }
.order li { margin: 0 !important; padding: 11px 13px; border-radius: 14px; display: flex; flex-direction: column; gap: 1px; background: #faf4f7; min-width: 0; }
.order small { font-size: 12px; font-weight: 700; color: #735779; }
.order b { font-size: 14.5px; }
.order span { font-size: 12.5px; color: #5a4060; }
.order .me { background: #b3122f; }
.order .me small, .order .me b, .order .me span { color: #fff; }
.order .me b { font-size: 17px; font-weight: 900; }
.tip { margin: 10px 0 0 !important; font-size: 13.5px; line-height: 1.6 !important; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 16px; padding-top: 16px; border-top: 1px solid #f3dbe3; }
.col { min-width: 0; }
h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 10px !important; font-size: 16px !important; font-weight: 900; }
h3 i { font-style: normal; font-size: 11px; padding: 2px 7px; border-radius: 6px; color: #a3122c; background: #fde8ec; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 8px 12px; margin: 0; font-size: 14px; line-height: 1.5; }
dt { font-weight: 700; color: #735779; white-space: nowrap; }
dd { margin: 0; }
dd small { display: block; font-size: 12.5px; color: #735779; }
.col .at { display: inline; margin: 0; padding: 0; font-size: inherit; }
.col a:not(.at), .more { display: inline-block; margin-top: 10px; padding: 4px 0; font-size: 13px; font-weight: 700; color: #a3122c !important; }
@media (max-width: 760px) {
  .kw { padding: 16px; }
  header { flex-direction: column; align-items: flex-start; gap: 8px; }
  h2 { font-size: 21px !important; }
  .when { flex-direction: row; align-items: baseline; gap: 8px; }
  .order { grid-template-columns: 1fr 1fr; }
  .order .me { grid-column: 1 / -1; }
  .order li:last-child { grid-column: 1 / -1; }
  .cols { grid-template-columns: 1fr; gap: 18px; }
}
</style>
