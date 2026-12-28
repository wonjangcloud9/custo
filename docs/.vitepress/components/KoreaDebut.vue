<script setup lang="ts">
import { computed } from 'vue'
import { useClock, BUILD_TIME } from '../theme/today'
import { KR_SITE, KR_PRESS, KR_SIGN, KR_TRACKS, KR_VERSIONS, KR_SHOPS } from '../data/krSingle'

// Korean debut (#357, single and fan sign #358). Date: official Short qXtc5-e7X-w (2026-12-25); single: PR TIMES 000000994 and the special
// site (2026-12-28). Fan sign rules: Apple Music's notice image. Music shows: wowKorea report, not confirmed.
// The group's schedule lists 'MEET & GREET in Korea' (live_information/detail/49103) for the same day and time as the fan sign.
const clock = useClock()
const jst = computed(() => new Date((clock.value ?? BUILD_TIME) + 9 * 3600e3).toISOString().slice(0, 10))
const signOpen = computed(() => (clock.value ?? BUILD_TIME) < Date.parse('2027-01-10T00:00:00+09:00'))
const preorder = computed(() => (clock.value ?? BUILD_TIME) < Date.parse('2027-01-18T00:00:00+09:00'))
const drops = computed(() => (clock.value ?? BUILD_TIME) < Date.parse('2027-01-05T19:00:00+09:00'))
const days = computed(() => Math.round((Date.parse('2027-01-18') - Date.parse(jst.value)) / 864e5))
const STEPS = [
  { iso: '2027-01-17', d: '1/17 (일)', t: '영상통화 · 대면 팬사인회', s: '15:00 / 16:15 · 앨범 구매자 추첨', url: '#fansign' },
  { iso: '2027-01-18', d: '1/18 (월)', t: '한국 데뷔', s: '1st 싱글 「두근뚜근?」 발매', url: '#single' },
  { iso: '2027-01-23', d: '1/23 (토)', t: '킨텍스 단독 공연', s: '18:00 · KINTEX Hall 9A', url: '#guide' },
]
</script>

<template>
  <section class="kd" aria-labelledby="debut">
    <p class="kd-eb"><i>NEW</i> 2026.12.28 싱글 예약 시작</p>
    <h2 id="debut">큐스트, 1월 18일 한국 데뷔 <Ico class="h-ico" n="sparkle" duo size="0.85em" /></h2>
    <p class="kd-lead">데뷔 싱글 「두근뚜근?」 {{ preorder ? '예약이 시작됐어요' : '발매 주간이에요' }}. 데뷔 전날 팬사인회부터 킨텍스까지 한 주에 이어져요. <b v-if="days > 0">D-{{ days }}</b><b v-else-if="days === 0">바로 오늘이에요!</b></p>
    <ol>
      <li v-for="s in STEPS" :key="s.iso" :class="{ key: s.iso === '2027-01-18', done: s.iso < jst }">
        <a :href="s.url" :target="s.url.startsWith('#') ? undefined : '_blank'" :rel="s.url.startsWith('#') ? undefined : 'noopener'"><span>{{ s.d }}</span><b>{{ s.t }}</b><small><JaText :t="s.s" /></small></a>
      </li>
    </ol>
    <div class="kd-two">
      <div class="kd-box">
        <h3 id="fansign">1/17 팬사인회 응모 <i v-if="signOpen">1/9까지</i><i v-else class="off">응모 마감</i></h3>
        <dl>
          <dt>1부 15:00</dt><dd>1:1 영상통화 · 멤버별 10명 · 약 2분</dd>
          <dt>2부 16:15</dt><dd>대면 팬사인회 · 30명 · 장소는 당첨자에게만 안내</dd>
          <dt>응모</dt><dd>애플뮤직(applemusic.co.kr)에서 응모용 <b>포토북 ver.</b> 구매 · 중복 응모 가능</dd>
          <dt>마감</dt><dd><b>1/9 (토) 23:59</b> · 입금이 확인된 시각 기준</dd>
          <dt>발표</dt><dd>1/10 (일) 12:00 이후 · 당첨자 공지 게시판</dd>
        </dl>
        <p class="kd-warn"><b>사기 전에 확인하세요:</b> 응모용 앨범은 교환·환불이 안 돼요. 당첨되면 실물 신분증이 필요하고, 모바일 신분증은 안 돼요.</p>
        <p class="kd-more"><a :href="KR_SIGN" target="_blank" rel="noopener">애플뮤직 공지 보기 →</a> 공식 사이트는 팬사인회가 더 추가될 예정이라고 해요.</p>
      </div>
      <div class="kd-box">
        <h3 id="single">데뷔 싱글 「두근뚜근?」 <i v-if="preorder">예약 중</i></h3>
        <p class="kd-tr"><span v-for="(t, i) in KR_TRACKS" :key="t"><b>{{ i + 1 }}</b> {{ t }}</span></p>
        <dl class="v"><template v-for="v in KR_VERSIONS" :key="v.n"><dt>{{ v.n }}</dt><dd>{{ v.s }}</dd></template></dl>
        <p class="kd-sh">판매처 특전 <small>한 장당 미공개 포토카드 1장 (8종 중 랜덤)</small></p>
        <ul>
          <li v-for="s in KR_SHOPS" :key="s.n"><a :href="s.url" target="_blank" rel="noopener"><b>{{ s.n }}</b><span>{{ s.card }}</span><small v-if="s.price">{{ s.price }}</small></a></li>
        </ul>
        <p class="kd-more">가격은 포토북 / 디지팩 순서, 12/28에 확인했어요. 특전은 예약 기간(~1/17) 기준이고 먼저 끝날 수 있어요.</p>
      </div>
    </div>
    <p v-if="drops" class="kd-note"><b>매일 19:00에 새 콘텐츠:</b> 12/29부터 1/5까지 <a :href="KR_SITE" target="_blank" rel="noopener">공식 특설 사이트</a>에 공개 일정이 잡혀 있어요. 내용은 아직 비공개예요.</p>
    <p class="kd-note"><b>아직 발표 전이에요:</b> 음원 공개 시각, 음악방송 출연. 음악방송은 1월 하순 출연을 조율 중이라는 보도만 있어요.</p>
    <p class="kd-src">출처: <a :href="KR_SITE" target="_blank" rel="noopener">공식 특설 사이트</a> · <a :href="KR_PRESS" target="_blank" rel="noopener">소속사 보도자료 <span lang="ja">(日本語)</span></a> · <a href="https://www.youtube.com/shorts/qXtc5-e7X-w" target="_blank" rel="noopener">공식 쇼츠</a> · <a href="https://korepo.com/archives/1745716" target="_blank" rel="noopener">wowKorea 보도 <span lang="ja">(日本語)</span></a></p>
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
.kd ol a { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 3px; padding: 14px 16px; border-radius: 18px; background: #fff; border: 1.5px solid #f1d4e1; color: #3a2340 !important; text-decoration: none !important; }
.kd ol a:focus-visible { outline: 2.5px solid #c2185b; outline-offset: 2px; }
.kd ol span { font-size: 13px; font-weight: 800; color: #a33366; }
.kd ol b { font-size: 16px; }
.kd ol small { font-size: 13px; line-height: 1.5; color: #5a4060; }
.kd ol small :deep(span) { font: inherit; color: inherit; }
.kd ol .key a { background: #a3154d; border-color: #a3154d; color: #fff !important; }
.kd ol .key span, .kd ol .key small { color: #ffe4f0; }
.kd ol .done a { opacity: 0.72; }
.kd-two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; align-items: start; }
.kd-box { min-width: 0; padding: 16px; border-radius: 18px; background: #fff; border: 1.5px solid #f1d4e1; }
.kd-box h3 { margin: 0 !important; font-size: 16.5px !important; line-height: 1.4; scroll-margin-top: 90px; }
.kd-box h3 i { display: inline-block; margin-left: 4px; padding: 2px 9px; border-radius: 999px; font-style: normal; font-size: 12px; font-weight: 800; color: #fff; background: #c2185b; vertical-align: 0.1em; }
.kd-box h3 i.off { background: #6a4f70; }
.kd-box dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 12px; margin: 12px 0 0; font-size: 13.5px; line-height: 1.55; }
.kd-box dt { font-weight: 800; color: #a33366; white-space: nowrap; }
.kd-box dd { margin: 0; }
.kd-warn { margin: 12px 0 0 !important; padding: 10px 12px; border-radius: 12px; font-size: 13px; line-height: 1.6; background: #fff1f6; }
.kd-more { margin: 10px 0 0 !important; font-size: 12.5px; line-height: 1.6; color: #5a4060; }
.kd-more a, .kd-note a { font-weight: 800; color: #a3154d !important; }
.kd-tr { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 10px 0 0 !important; font-size: 13.5px; line-height: 1.55; }
.kd-tr b { color: #a33366; }
.kd-sh { margin: 14px 0 0 !important; font-size: 13.5px; font-weight: 800; line-height: 1.5; }
.kd-sh small { font-size: 12.5px; font-weight: 500; color: #5a4060; }
.kd-box ul { list-style: none; margin: 8px 0 0 !important; padding: 0 !important; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.kd-box li a { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; padding: 9px 12px; border-radius: 12px; background: #fff6fa; color: #3a2340 !important; text-decoration: none !important; line-height: 1.45; }
.kd-box li a:hover { background: #ffe9f2; }
.kd-box li a:focus-visible { outline: 2.5px solid #c2185b; outline-offset: 2px; }
.kd-box li b { font-size: 14px; }
.kd-box li span, .kd-box li small { font-size: 12.5px; color: #5a4060; }
.kd-note { margin: 12px 0 0 !important; font-size: 13.5px; line-height: 1.6; }
.kd-src { margin: 6px 0 0 !important; font-size: 12.5px; color: #6a4f70; }
.kd-src a { color: #a33366 !important; }
@media (max-width: 760px) { .kd { padding: 18px 16px; } .kd ol, .kd-two { grid-template-columns: 1fr; } }
</style>
