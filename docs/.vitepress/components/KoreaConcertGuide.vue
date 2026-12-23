<script setup lang="ts">
import { computed } from 'vue'
import { useClock } from '../theme/today'
import { KINTEX_DATES, KINTEX_FEES } from '../data/kintexTicket'

// 'Live in Korea 2027 WINTER' trip guide (#284) — shown until the show day ends.
// Sources (checked 2026-11-29): Melon Ticket product page 213705 and its notice images (organiser LIVET / WANDERLOCH:
// entry times, pickup, ID, age, rules, transport) · official news 86456 · KAWAII LAB. Weverse 37857/37858 ·
// KINTEX transport page. Merch (MD) sales: not announced anywhere yet — say so instead of guessing.
const MELON = 'https://ticket.melon.com/performance/index.htm?prodId=213705'
const NEWS = 'https://cutiestreet.asobisystem.com/news/detail/86456'
const KINTEX = 'https://www.kintex.com/web/ko/html/service/parking_transportation.do'
const MAP = 'https://map.naver.com/p/search/' + encodeURIComponent('킨텍스 제2전시장')
const DAY = '2027-01-23'
const STEPS: [string, string, string?][] = [
  ['15:00', '티켓 부스 오픈', '현장 수령은 공연 시작 30분 뒤(18:30)까지'],
  ['17:00', '입장 시작', '현장 상황에 따라 바뀔 수 있어요'],
  ['17:50', '입장 완료 권장', '시작 10분 전까지 들어가 주세요'],
  ['18:00', '공연 시작', '공연 시간 약 90분'],
  ['18:30', '이후 도착은 입장 불가할 수 있어요'],
]
const END = Date.parse(`${DAY}T23:59:59+09:00`)
const now = useClock()
const show = computed(() => now.value === null || now.value < END)
const todayJst = computed(() => (now.value ? new Date(now.value + 9 * 3600e3).toISOString().slice(0, 10) : ''))
const at = (hm: string) => Date.parse(`${DAY}T${hm}:00+09:00`)
const stepState = (i: number) => {
  if (!now.value || todayJst.value !== DAY) return ''
  const next = STEPS[i + 1] ? at(STEPS[i + 1][0]) : Infinity
  return now.value >= next ? 'done' : now.value >= at(STEPS[i][0]) ? 'now' : ''
}
const past = (d: string) => now.value !== null && now.value > Date.parse(`${d}T23:59:59+09:00`)
</script>

<template>
  <section v-if="show" id="guide" class="kg" aria-labelledby="kg-h">
    <header>
      <p class="eb">KINTEX TRIP GUIDE</p>
      <h2 id="kg-h">1/23 킨텍스 원정 가이드 <Ico n="suitcase" duo /></h2>
      <p class="lead">멜론티켓 공연 안내(주최 측 공지) 기준으로 당일 시간표, 티켓 수령, 가는 길을 정리했어요.</p>
    </header>

    <div class="grid2">
      <article class="day" :class="{ today: todayJst === DAY }">
        <p class="dh"><b>2027.01.23 (토)</b><em>공연 당일</em><span v-if="todayJst === DAY" class="tb">TODAY</span></p>
        <ol>
          <li v-for="(s, i) in STEPS" :key="s[0]" :class="stepState(i)"><time>{{ s[0] }}</time><span>{{ s[1] }}<small v-if="s[2]">{{ s[2] }}</small></span><i v-if="stepState(i) === 'now'">지금</i></li>
        </ol>
      </article>
      <article class="day before">
        <p class="dh"><b>공연 전에 챙길 날짜</b></p>
        <ol>
          <li v-for="b in KINTEX_DATES" :key="b.until" :class="{ done: past(b.until) }"><time>{{ b.when }}</time><span>{{ b.what }}</span></li>
        </ol>
      </article>
    </div>

    <div class="cols">
      <div class="col">
        <p class="ch"><Ico n="ticket" duo /> 티켓 수령 · 본인확인</p>
        <ul>
          <li><b>현장 수령</b>은 배송 마감 뒤 예매분과 <b>글로벌 페이지 예매분</b>만 · 예매 내역(캡처본 불가) + 예매자 본인 신분증 원본 · 대리 수령은 직계 가족만 (가족관계 증명 서류 원본 필요)</li>
          <li><b>신분증</b> 외국인은 만료 전 여권·외국인등록증, 내국인은 주민등록증·운전면허증·여권·모바일 신분증 (학생은 여권·청소년증) · 학생증, 사원증, 신형 여권, 기간 만료, 캡처한 모바일 신분증은 안 돼요</li>
          <li><b>양도</b> 돈을 받고 넘기는 양도·전매는 금지예요 (<a href="https://weverse.io/kawaii_lab/notice/37857" target="_blank" rel="noopener">KAWAII LAB. 위버스 공지</a>)</li>
          <li><b>1인 1티켓</b> 소지해야 입장 · 분실·훼손 티켓은 재발행 불가</li>
          <li><b>8세 이상</b> 관람가 (티켓이 있어도 미만은 입장 불가) · 전석 지정석</li>
        </ul>
      </div>
      <div class="col" id="refund">
        <p class="ch"><Ico n="clock" duo /> 취소 수수료</p>
        <table class="fee">
          <thead><tr><th scope="col">취소하는 날</th><th scope="col">수수료</th></tr></thead>
          <tbody><tr v-for="f in KINTEX_FEES" :key="f[0]"><th scope="row">{{ f[0] }}</th><td>{{ f[1] }}</td></tr></tbody>
        </table>
        <p class="fn">예매 당일 밤 12시가 지나면 예매 수수료는 돌려받지 못해요. 배송이 시작된 티켓은 마감 전에 멜론티켓으로 반납해야 해요.</p>
      </div>
      <div class="col">
        <p class="ch"><Ico n="bus" duo /> 가는 길 · <span>킨텍스 제2전시장 9홀 A</span></p>
        <ul>
          <li><b>GTX-A</b> 킨텍스역 4·5번 출구</li>
          <li><b>지하철</b> 3호선 대화역 2번 출구</li>
          <li><b>버스</b> 킨텍스 정류장 55·89·1100·M7646·M7731 / 킨텍스 제2전시장 정류장 33-1·83·98·062</li>
          <li><b>자가용</b> 내비 '킨텍스 제2전시장' (킨텍스로 217-59) · 당일 혼잡 예상이라 대중교통 권장, 교통 체증으로 늦어도 환불 불가</li>
        </ul>
        <a class="map" :href="MAP" target="_blank" rel="noopener"><Ico n="pin" duo /> 경기도 고양시 일산서구 킨텍스로 217-59 · 지도</a>
      </div>
      <div class="col">
        <p class="ch"><Ico n="camera" duo /> 관람 매너</p>
        <ul>
          <li>사진·영상 촬영, 녹음, 라이브 방송 <b>모두 금지</b> (반복 시 퇴장될 수 있어요)</li>
          <li>생수 외 음식물 반입 금지 · 풍선·꽃다발·레이저 등 시야 방해 물품 금지 · 물품 보관소 없음</li>
          <li>빈 좌석으로 이동 금지 · 공식 예매처 외 거래 티켓은 강제 취소·입장 불가될 수 있어요</li>
        </ul>
      </div>
      <div class="col">
        <p class="ch"><Ico n="gift" duo /> 아직 공지 전</p>
        <ul>
          <li><b>굿즈(MD) 판매</b>는 아직 공식 공지가 없어요. 나오면 여기와 홈에 바로 올릴게요. 지난 7월 서울 공연에서는 응원봉이 80,000원이었어요 · <a href="/goods/#won">지난 공연 가격표 →</a></li>
          <li><b>현장 판매</b>는 예매 마감 뒤 잔여석이 있을 때만 · 공지는 주최사 LIVET 인스타그램·X (@LIVET_KR)</li>
        </ul>
      </div>
    </div>

    <p class="src"><Ico n="book" /> 출처: <a :href="MELON" target="_blank" rel="noopener">멜론티켓 공연 안내</a> · <a :href="NEWS" target="_blank" rel="noopener">공식 공지</a> · <a :href="KINTEX" target="_blank" rel="noopener">킨텍스 교통 안내</a> (2026.12.23 멜론티켓 재확인 · 변경은 공식 공지를 확인하세요)</p>
  </section>
</template>

<style scoped>
.kg { --ink: #1d2340; margin: 18px 0 26px; padding: 22px; border-radius: 26px; color: var(--ink); background: #fff; box-shadow: inset 0 0 0 1.5px #d3def3, 0 24px 44px -38px #1f4fa8; }
.eb { margin: 0 !important; font-size: 12px; font-weight: 900; letter-spacing: 0.22em; color: #1f4fa8; }
h2 { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(21px, 2.6vw, 26px) !important; }
h2 .ico { color: #1f4fa8; }
.lead { margin: 6px 0 16px !important; font-size: 14px; color: #47506e; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.day { padding: 14px 16px; border-radius: 20px; background: linear-gradient(110deg, #eaf1ff, #fff0f6); box-shadow: inset 0 0 0 1.5px #d3def3; }
.day.before { background: #f7f9ff; }
.day.today { box-shadow: inset 0 0 0 2px #c2185b, 0 16px 30px -24px #c2185b; }
.dh { margin: 0 0 8px !important; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dh b { font-size: 16px; }
.dh em { font-style: normal; font-size: 11px; font-weight: 900; letter-spacing: 0.12em; color: #1f4fa8; }
.tb { padding: 1px 8px; border-radius: 999px; font-size: 11px; font-weight: 900; color: #fff; background: #c2185b; }
.day ol { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; gap: 6px; }
.day li { margin: 0 !important; display: flex; align-items: baseline; gap: 10px; font-size: 14px; line-height: 1.45; }
.day li time { flex: none; min-width: 3.2em; font-weight: 900; font-variant-numeric: tabular-nums; color: #213a78; }
.before li time { min-width: 7.4em; font-size: 13px; }
.day li span small { display: block; font-size: 12.5px; color: #5a6380; }
.day li.done { opacity: 0.5; }
.day li.now span { font-weight: 800; }
.day li i { font-style: normal; padding: 0 7px; border-radius: 999px; font-size: 11px; font-weight: 900; color: #fff; background: #c2185b; }
.cols { margin-top: 14px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 22px; }
.ch { margin: 4px 0 6px !important; font-size: 14px; font-weight: 900; color: #213a78; }
.ch span { font-weight: 700; color: #47506e; }
.ch .ico { color: #1f4fa8; }
.col ul { margin: 0 !important; padding-left: 18px !important; font-size: 13.5px; line-height: 1.6; }
.col li { margin: 3px 0 !important; }
.col li b { color: #1d2340; margin-right: 2px; }
.fee { display: table; width: 100%; margin: 0 !important; border-collapse: collapse; font-size: 13.5px; line-height: 1.5; }
.fee tr { background: none !important; border: 0 !important; }
.fee th, .fee td { padding: 6px 4px !important; border: 0 !important; border-bottom: 1.5px solid #e3eaf7 !important; background: none !important; text-align: left !important; font-weight: 700; color: #1d2340; }
.fee thead th { font-size: 12.5px; color: #47506e; }
.fee td { text-align: right !important; font-variant-numeric: tabular-nums; }
.fee thead th:last-child { text-align: right !important; }
.fn { margin: 8px 0 0 !important; font-size: 13px; line-height: 1.6; color: #47506e; }
.map { margin-top: 8px; display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 5px 12px; border-radius: 999px; font-size: 13px; font-weight: 800; color: #1f4fa8 !important; text-decoration: none !important; background: #eaf1ff; }
.src { margin: 14px 0 0 !important; font-size: 12.5px; color: #5a6380; }
.src a { color: #a33366 !important; }
@media (max-width: 760px) { .grid2, .cols { grid-template-columns: minmax(0, 1fr); } .kg { padding: 18px 16px; } }
</style>
