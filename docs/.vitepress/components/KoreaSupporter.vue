<script setup lang="ts">
// 「韓旅CUTIEサポーター」 — Korea Tourism Organization × CUTIE STREET, announced 2026-12-21.
// Sources (all read 2026-12-21): the campaign page on VISITKOREA's Japanese site (places, survey period), the survey form it links to
// (prizes, 応募資格: 日本国内で賞品の受け取りが可能な方), Yonhap AKR20261221021200030 (2 YouTube videos + 4 Instagram posts, marketing until March 2027),
// and the two Vlogs' descriptions (協力：韓国観光公社; 景福宮の韓服体験 / 恩平韓屋村 / ティーセラピー・足湯).
// The page does not say which of its places the members went to, so only the ones named in the Vlog descriptions are marked as visited.
const PAGE = 'https://japanese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=220&vcontsId=1596272'
const YNA = 'https://www.yna.co.kr/view/AKR20261221021200030'
const VLOGS = [
  { id: 'g3sZ86cCq5Q', t: '전편', d: '11/28 공개', p: '인천 호텔 소개 · 경복궁 한복 체험' },
  { id: 'LoM6aR6s71s', t: '후편', d: '12/3 공개', p: '한복 입고 은평한옥마을 · 티테라피와 족욕' },
]
const WENT = [
  { n: '경복궁', p: '한복 체험 · 종로구 사직로 161' },
  { n: '은평한옥마을', p: '한복 산책 · 은평구 진관동' },
  { n: '티테라피', p: '한방차와 족욕 · 북촌 한옥' },
]
const MORE = ['진관사', '청계천', '하이커 그라운드 (HiKR GROUND)', '서울스카이', '성수', '더현대 서울', '한강 라면', '남산골한옥마을 한옥 카페', '남영동 카페 MUJABEE']
</script>

<template>
  <section id="supporter" class="ks" aria-labelledby="supporter-h">
    <p class="ks-eb"><i>NEW</i> 2026.12.21 발표 · 문화체육관광부 · 한국관광공사</p>
    <h2 id="supporter-h">큐스트가 「한국여행 큐티 서포터」가 됐어요 <Ico class="h-ico" n="suitcase" duo size="0.85em" /></h2>
    <p class="ks-lead">일본 팬에게 한국 여행을 알리는 「큐티(CUTIE)를 발견하는 한국여행」 캠페인이에요. 테마는 K-뷰티와 웰니스, 기간은 <b>2027년 3월까지</b>예요.</p>

    <h3 class="ks-sub">캠페인 영상 2편</h3>
    <div class="ks-v">
      <article v-for="v in VLOGS" :key="v.id">
        <YtLite :id="v.id" :title="`한국 Vlog ${v.t}`" />
        <b>한국 Vlog {{ v.t }} <small>{{ v.d }}</small></b>
        <span>{{ v.p }}</span>
      </article>
    </div>

    <h3 class="ks-sub">Vlog에서 멤버들이 간 곳</h3>
    <ul class="ks-went">
      <li v-for="x in WENT" :key="x.n"><span class="pin" aria-hidden="true"><Ico n="pin" duo size="18" /></span><span><b>{{ x.n }}</b><small>{{ x.p }}</small></span></li>
    </ul>

    <h3 class="ks-sub">특집 페이지가 함께 추천한 곳</h3>
    <ul class="ks-more"><li v-for="x in MORE" :key="x">{{ x }}</li></ul>
    <p class="ks-note">추천 목록은 관광공사가 고른 곳이에요. 멤버들이 모두 다녀왔다는 뜻은 아니에요.</p>

    <p class="ks-gift"><Ico n="gift" duo size="18" /><span><b>경품 설문은 일본에서 받을 수 있는 사람만 응모할 수 있어요.</b> 1등은 한일 왕복 항공권(1명), 응모는 2027.3.31 23:59까지예요.</span></p>

    <p class="ks-links">
      <a :href="PAGE" target="_blank" rel="noopener"><Ico n="globe" duo size="15" /> VISITKOREA 특집 페이지 <span lang="ja">(日本語)</span> ↗</a>
      <a :href="YNA" target="_blank" rel="noopener"><Ico n="news" duo size="15" /> 출처: 연합뉴스 (2026.12.21) ↗</a>
    </p>
  </section>
</template>

<style scoped>
.ks { margin: 26px 0 8px; padding: 22px 22px 18px; border-radius: 28px; color: #3a2340;
  background: radial-gradient(90% 60% at 100% 0, #fff0cf 0, transparent 60%), radial-gradient(90% 60% at 0 100%, #ffe4ef 0, transparent 60%), #fff; border: 1.5px solid #f1d9c4; }
.ks-eb { margin: 0 !important; font-size: 12px; font-weight: 800; letter-spacing: 0.04em; color: #8a4a12; }
.ks-eb i { display: inline-block; margin-right: 6px; padding: 1px 8px; border-radius: 999px; background: #c2185b; color: #fff; font-style: normal; font-size: 10.5px; letter-spacing: 0.1em; }
.ks h2 { margin: 4px 0 6px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(20px, 2.6vw, 26px) !important; line-height: 1.35; color: #3a2340; word-break: keep-all; }
.ks .h-ico { vertical-align: -0.1em; color: #c92f69; }
.ks-lead { margin: 0 !important; font-size: 14.5px; line-height: 1.7; color: #5a4060; }
.ks-lead b { color: #a3154d; }
.ks-sub { margin: 18px 2px 8px !important; padding: 0 !important; font-size: 14px !important; color: #a33366; }
.ks-v { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.ks-v article { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ks-v :deep(.yt) { margin: 0 0 8px; }
.ks-v b { font-size: 15px; }
.ks-v b small { margin-left: 4px; font-size: 12px; font-weight: 700; color: #735779; }
.ks-v article > span { font-size: 13px; line-height: 1.55; color: #5a4060; }
.ks-went { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.ks-went li { margin: 0 !important; display: flex; align-items: center; gap: 10px; padding: 11px 13px; border-radius: 16px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3cfde; }
.ks-went .pin { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 12px; background: #ffeef5; color: #c2185b; }
.ks-went li > span:last-child { display: flex; flex-direction: column; min-width: 0; }
.ks-went b { font-size: 14.5px; line-height: 1.4; }
.ks-went small { font-size: 12.5px; line-height: 1.45; color: #735779; }
.ks-more { list-style: none; margin: 0 !important; padding: 0 !important; display: flex; flex-wrap: wrap; gap: 6px; }
.ks-more li { margin: 0 !important; padding: 3px 11px; border-radius: 999px; background: #fdf1e2; color: #6e3c10; font-size: 12.5px; font-weight: 700; }
.ks-note { margin: 8px 2px 0 !important; font-size: 12.5px; line-height: 1.6; color: #735779; }
.ks-gift { margin: 14px 0 0 !important; display: flex; gap: 10px; padding: 12px 14px; border-radius: 16px; background: #fff; border: 1.5px dashed #e9bfa0; font-size: 13.5px; line-height: 1.65; color: #5a4060; }
.ks-gift > :first-child { flex: none; margin-top: 2px; color: #c2185b; }
.ks-gift b { color: #3a2340; }
.ks-links { display: flex; flex-wrap: wrap; gap: 4px 18px; margin: 10px 2px 0 !important; font-size: 13px; font-weight: 700; }
.ks-links a { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; color: #a33366 !important; text-decoration: none !important; }
.ks-links a:hover { text-decoration: underline !important; }
@media (max-width: 760px) { .ks-went { grid-template-columns: 1fr; } }
@media (max-width: 520px) { .ks { padding: 16px 12px 14px; border-radius: 22px; } .ks-v { grid-template-columns: 1fr; } }
</style>
