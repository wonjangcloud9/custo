<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'

// Official goods Korean fans can buy at animate's Korean stores — everything here is from ASOBISYSTEM's press release
// 「KAWAII LAB. 5グループの「パジャマ」イラストLINEスタンプが配信開始 12月1日より…クリスマス限定グッズも発売」
// (PR TIMES 000000958.000017258, 2026-11-20 17:00; not posted on the group's own site — news pages 1–3 checked 11/30).
// Prices are the release's Japanese prices (tax included). It gives no won prices and no per-store arrival dates
// ('順次販売予定'), so the page says so instead of guessing.
const SRC = 'https://prtimes.jp/main/html/rd/p/000000958.000017258.html'
const LINE = 'https://store.line.me/stickershop/product/38016818' // the CUTIE STREET set, from the same release
const KR_STORES = ['홍대 (KOREA main store)', '부산', '잠실 롯데', '수원', 'animate KOREA 온라인숍']
const START = Date.parse('2026-12-01T00:00:00+09:00')
const XMAS_END = Date.parse('2026-12-31T23:59:59+09:00')
const ITEMS = [
  { ko: '메시지 아크릴 스탠드 컬렉션', ja: 'メッセージアクリルスタンドコレクション', price: '900', how: '그룹별 랜덤' },
  { ko: '글리터 캔배지 컬렉션', ja: 'グリッター缶バッジコレクション', price: '600', how: '그룹별 랜덤' },
  { ko: '앞머리 클립 컬렉션', ja: '前髪クリップコレクション', price: '800', how: '그룹별 랜덤' },
  { ko: '회전 클립 메모 스탠드', ja: '回転クリップメモスタンド', price: '800', how: '그룹별 랜덤' },
  { ko: '와이어 키링', ja: 'ワイヤーキーリング', price: '1,500', how: '5그룹 전 41종' },
  { ko: '슬라이더 파우치 스티커 세트', ja: 'スライダーポーチ付ステッカーセット', price: '1,200', how: '그룹별' },
]

// the build time stands in until mount so the chips are already in the server render (no pop-in)
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
const dTo = (t: number) => Math.ceil((t - now.value) / 86400e3)
const pajama = computed(() => (now.value < START ? `D-${dTo(START)} · 12/1 시작` : '판매 중'))
const xmas = computed(() => (now.value < START ? `D-${dTo(START)} · 12/1 시작` : now.value <= XMAS_END ? '판매 중 · 12/31까지' : '판매 종료'))
const xmasOver = computed(() => now.value > XMAS_END)
</script>

<template>
  <section id="goods" class="kg" aria-labelledby="goods-h">
    <p class="kg-eb"><i>NEW</i> 12/1 (화)부터 · 한국 애니메이트에서도</p>
    <h2 id="goods-h">한국에서 사는 공식 굿즈 <Ico class="h-ico" n="gift" duo size="0.85em" /></h2>
    <p class="kg-lead">KAWAII LAB. 다섯 그룹의 오리지널 일러스트 굿즈가 애니메이트에 나와요. 한국 매장에서도 살 수 있고, <b>크리스마스 한정 굿즈는 해외 중 한국에서만, 그것도 큐스트만</b> 판매해요.</p>

    <div class="kg-lines">
      <article class="line pj">
        <header><span class="ic" aria-hidden="true"><Ico n="moon" duo size="20" /></span><h3>「파자마」 일러스트 굿즈</h3><span class="st">{{ pajama }}</span></header>
        <p>멤버들을 파자마 차림으로 그린 일러스트예요. 큐스트는 일러스트레이터 <span lang="ja">佐藤なつみ</span>가 그렸어요.</p>
        <dl>
          <div><dt>기간</dt><dd>12/1 (화)부터 순차 판매</dd></div>
          <div><dt>한국</dt><dd><span v-for="s in KR_STORES" :key="s" class="store">{{ s }}</span></dd></div>
          <div><dt>그 외</dt><dd>일본 14개 매장·통판, 중국·홍콩·대만·태국·말레이시아·미국 매장</dd></div>
        </dl>
      </article>
      <article class="line xm" :class="{ over: xmasOver }">
        <header><span class="ic" aria-hidden="true"><Ico n="tree" duo size="20" /></span><h3>「크리스마스」 일러스트 굿즈</h3><span class="st">{{ xmas }}</span></header>
        <p>크리스마스를 주제로 새로 그린 일러스트예요. 12월 한 달만 파는 기간 한정이에요.</p>
        <dl>
          <div><dt>기간</dt><dd>12/1 (화) – 12/31 (목)</dd></div>
          <div><dt>한국</dt><dd><span v-for="s in KR_STORES" :key="s" class="store">{{ s }}</span></dd></div>
          <div><dt>그 외</dt><dd>일본 14개 매장·통판 (해외 판매는 큐스트의 한국 매장뿐)</dd></div>
        </dl>
      </article>
    </div>

    <h3 class="kg-sub">두 라인 공통 상품 6종</h3>
    <ul class="kg-items">
      <li v-for="x in ITEMS" :key="x.ko">
        <span class="nm"><b>{{ x.ko }}</b><small lang="ja">{{ x.ja }}</small></span>
        <span class="how">{{ x.how }}</span>
        <span class="pr"><b>{{ x.price }}</b>엔</span>
      </li>
    </ul>
    <p class="kg-note">가격은 보도자료에 적힌 일본 판매가(세금 포함)예요. 한국 매장의 원화 가격, 매장별 입고일과 재고는 보도자료에 없으니 방문 전에 매장 공지를 확인해 주세요.</p>
    <p class="kg-links">
      <a :href="withBase('/goods/')"><Ico n="pin" duo size="15" /> 응원봉 가격 · 일본 매장 · 공식 몰까지 보기 →</a>
      <a :href="LINE" target="_blank" rel="noopener"><Ico n="heart" duo size="15" /> 같은 그림의 LINE 스탬프 (11/20 배포 · 250엔) ↗</a>
      <a :href="SRC" target="_blank" rel="noopener"><Ico n="news" duo size="15" /> 출처: ASOBISYSTEM 보도자료 (2026.11.20) ↗</a>
    </p>
  </section>
</template>

<style scoped>
.kg { margin: 26px 0 8px; padding: 22px 22px 18px; border-radius: 28px; color: #3a2340;
  background: radial-gradient(90% 70% at 0 0, #e8f4ff 0, transparent 60%), radial-gradient(90% 70% at 100% 100%, #ffe9f1 0, transparent 60%), #fff; border: 1.5px solid #f1d4e1; }
.kg-eb { margin: 0 !important; font-size: 12px; font-weight: 800; letter-spacing: 0.04em; color: #a33366; }
.kg-eb i { display: inline-block; margin-right: 6px; padding: 1px 8px; border-radius: 999px; background: #c2185b; color: #fff; font-style: normal; font-size: 10.5px; letter-spacing: 0.1em; }
.kg h2 { margin: 4px 0 6px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(20px, 2.6vw, 26px) !important; line-height: 1.35; color: #3a2340; }
.kg .h-ico { vertical-align: -0.1em; color: #c92f69; }
.kg-lead { margin: 0 0 14px !important; font-size: 14.5px; line-height: 1.7; color: #5a4060; }
.kg-lead b { color: #a3154d; }

.kg-lines { display: grid; gap: 12px; }
.line { padding: 14px 16px 12px; border-radius: 20px; background: #fff; box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--lc) 26%, white); }
.line.pj { --lc: #3d5fc4; }
.line.xm { --lc: #1f7a4d; }
.line header { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.line .ic { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; background: color-mix(in srgb, var(--lc) 12%, white); color: var(--lc); }
.line h3 { flex: 1 1 auto; margin: 0 !important; padding: 0 !important; font-size: 16px !important; line-height: 1.4; color: #2f1c36; }
.line .st { padding: 3px 11px; border-radius: 999px; background: var(--lc); color: #fff; font-size: 12px; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
.line.over .st { background: #6b5a70; }
.line p { margin: 8px 0 8px !important; font-size: 13.5px; line-height: 1.65; color: #5a4060; }
.line dl { margin: 0 !important; display: grid; gap: 0; border-top: 1.5px solid color-mix(in srgb, var(--lc) 14%, white); }
.line dl div { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 10px; padding: 8px 0; border-bottom: 1.5px solid color-mix(in srgb, var(--lc) 10%, white); }
.line dl div:last-child { border-bottom: 0; }
.line dt { font-size: 12px; font-weight: 800; color: var(--lc); line-height: 1.9; }
.line dd { margin: 0; font-size: 13.5px; line-height: 1.7; color: #3a2340; }
.store { display: inline-block; margin: 2px 5px 2px 0; padding: 1px 9px; border-radius: 999px; background: color-mix(in srgb, var(--lc) 9%, white); color: color-mix(in srgb, var(--lc) 75%, #201028); font-size: 12.5px; font-weight: 700; }

.kg-sub { margin: 18px 2px 8px !important; padding: 0 !important; font-size: 14px !important; color: #a33366; }
.kg-items { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; gap: 8px; }
/* price tags: a punched corner on the left, the price on the right */
.kg-items li { position: relative; margin: 0 !important; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 10px; padding: 10px 14px 10px 30px; border-radius: 12px 16px 16px 12px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3d6e4; }
.kg-items li::before { content: ''; position: absolute; left: 11px; top: 50%; width: 9px; height: 9px; margin-top: -4.5px; border-radius: 50%; background: #fff4f8; box-shadow: inset 0 0 0 1.5px #e7b7cb; }
.nm { display: flex; flex-direction: column; min-width: 0; }
.nm b { font-size: 14px; line-height: 1.45; color: #2f1c36; }
.nm small { font-size: 11.5px; color: #735779; overflow-wrap: anywhere; }
.how { padding: 1px 9px; border-radius: 999px; background: #f7eef3; color: #6b4a63; font-size: 11.5px; font-weight: 700; white-space: nowrap; }
.pr { min-width: 62px; text-align: right; font-size: 12.5px; font-weight: 700; color: #735779; white-space: nowrap; }
.pr b { margin-right: 1px; font-family: 'Zen Maru Gothic', sans-serif; font-size: 18px; color: #c2185b; font-variant-numeric: tabular-nums; }
.kg-note { margin: 12px 2px 0 !important; font-size: 12.5px; line-height: 1.7; color: #735779; }
.kg-links { display: flex; flex-wrap: wrap; gap: 4px 18px; margin: 8px 2px 0 !important; font-size: 13px; font-weight: 700; }
.kg-links a { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; color: #a33366 !important; text-decoration: none !important; }
.kg-links a:hover { text-decoration: underline !important; }

@media (min-width: 860px) {
  .kg-lines { grid-template-columns: 1fr 1fr; }
  .kg-items { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 520px) {
  .kg { padding: 16px 12px 14px; border-radius: 22px; }
  .line { padding: 12px 12px 10px; }
  .kg-items li { grid-template-columns: minmax(0, 1fr) auto; padding-right: 12px; }
  .how { grid-column: 1; justify-self: start; }
  .pr { grid-column: 2; grid-row: 1 / span 2; }
}
</style>
