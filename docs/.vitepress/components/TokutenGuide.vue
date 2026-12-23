<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'
import { events, startMs } from '../data/events'

// '큐스토 대특전회 · 대특 · 체키' (Naver·Google suggestions, 2026-12-23). Everything is from the group's own notices, read 2026-12-23:
//   98519 same-day tickets for 12/6 Osaka: sessions, payment, identity check, mask, no transfer
//   96353 how the Osaka tickets were sold (Tower Records Online, first come), 1 regular-edition CD = 1 print-cheki ticket
//   96212 lottery for the signing / name-sticker sessions (SUKISUKI, no overseas shipping)
//   schedule 48776 and 48771: online events (Christmas, Kana's birthday)
// No Korean 특전회 notice has been found, so the page says nothing more than that.
const CHECKED = '2026.12.23'
const O = 'https://cutiestreet.asobisystem.com'
const SESSIONS = [
  { n: 1, t: '10:00–11:00', k: '2shot' }, { n: 2, t: '11:20–12:20', k: 'print' }, { n: 3, t: '12:50–13:50', k: '2shot' },
  { n: 4, t: '15:00–16:00', k: 'print' }, { n: 5, t: '16:30–17:30', k: 'print' }, { n: 6, t: '17:50–18:50', k: '2shot' },
]
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
const next = computed(() => events.find((e) => e.ja.includes('大特典会') && startMs(e) + 864e5 > now.value))
const wd = (d: string) => '일월화수목금토'[new Date(`${d}T00:00:00Z`).getUTCDay()]
</script>

<template>
  <div class="tk">
    <aside v-if="next" class="next" aria-label="다음 대특전회">
      <p class="k">다음 대특전회</p>
      <p class="d"><b>{{ +next.date.slice(5, 7) }}월 {{ +next.date.slice(8) }}일 ({{ wd(next.date) }})</b> <span lang="ja">{{ next.venue }}</span></p>
      <p><JaText :t="next.ko" /></p>
      <p class="go"><a :href="next.url" target="_blank" rel="noopener">발표 원문 ↗</a><a :href="withBase('/schedule/')">전체 일정 →</a></p>
    </aside>

    <section aria-labelledby="tk-what">
      <h2 id="tk-what">어떤 체키를 받나요?</h2>
      <p>체키는 즉석 사진이에요. 대특전회의 회차는 두 종류로 나뉘어요.</p>
      <div class="two">
        <div class="shot">
          <h3>투샷 체키 촬영회</h3>
          <p>고른 멤버와 둘이 즉석 사진을 찍어요.</p>
          <p class="who">유료 팬클럽 회원만 추첨으로</p>
        </div>
        <div class="print">
          <h3>프린트 체키 전달회</h3>
          <p>고른 멤버에게 인쇄된 체키를 직접 받아요.</p>
          <p class="who">CD를 사면 누구나 · 선착순</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="tk-time">
      <h2 id="tk-time">하루 6회차로 진행돼요</h2>
      <p>12/6 오사카 대특전회의 시간표예요. 다음 행사는 시간이 바뀔 수 있어요.</p>
      <ol class="ses">
        <li v-for="s in SESSIONS" :key="s.n" :class="s.k"><b>{{ s.n }}부</b><span class="t">{{ s.t }}</span><span>{{ s.k === '2shot' ? '투샷 체키 (팬클럽)' : '프린트 체키' }}</span></li>
      </ol>
      <p>접수는 각 회차 15분 전에 열리고, 끝나기 20분 전에 닫혀요. 회차마다 나오는 멤버는 공지에서 확인해 주세요.</p>
    </section>

    <section aria-labelledby="tk-how">
      <h2 id="tk-how">참가권은 이렇게 구해요</h2>
      <ol class="steps">
        <li><b>공지에서 판매처 확인</b><span>오사카는 타워레코드 온라인, 삿포로는 라쿠텐북스였어요. 행사마다 달라요.</span></li>
        <li><b>‘참가권 포함’ CD 예약</b><span>상품 이름에 <span lang="ja">【参加券付】</span>가 있어야 해요. 멤버와 회차를 골라서 사요.</span></li>
        <li><b>참가권 받기</b><span>통상반 CD(3,300엔) 1장에 프린트 체키 참가권 1장이었어요.</span></li>
        <li><b>당일 QR 코드 제시</b><span>참가권은 <span lang="ja">SUKISUKI</span> 마이페이지에 전자 티켓으로 나와요.</span></li>
      </ol>
      <p>남은 자리는 행사장에서 당일 판매하기도 해요. 오사카에서는 9시부터 선착순으로 팔았고, 현금·신용카드·QR 결제를 받았어요. 다 팔린 멤버와 회차는 다시 나오지 않았어요.</p>
      <p>사인회와 이름 스티커 전달회는 따로 추첨했어요. 이 추첨 상품은 해외로 보내 주지 않았어요.</p>
    </section>

    <section class="bring" aria-labelledby="tk-bring">
      <h2 id="tk-bring">당일에 꼭 챙기세요</h2>
      <ul>
        <li><b>사진이 있는 신분증 원본</b> 여권도 돼요. 복사본은 안 돼요.</li>
        <li><b>QR 코드를 띄울 휴대폰</b> 신분증과 QR 중 하나라도 없으면 참가할 수 없어요.</li>
        <li><b>마스크</b> 참가할 때 꼭 써야 하고, 직접 가져와야 해요.</li>
      </ul>
      <p>산 사람과 참가하는 사람이 같아야 해요. <span lang="ja">SUKISUKI</span>에 등록한 정보와 신분증을 맞춰 보고, 가족이나 친구에게도 넘길 수 없어요.</p>
    </section>

    <section aria-labelledby="tk-online">
      <h2 id="tk-online">온라인 특전회도 있어요</h2>
      <p>공식 유튜브 생방송으로 하는 빙고 추첨이에요. 방송 전에 <span lang="ja">SUKISUKI SHOP</span>에서 빙고권이 붙은 프린트 체키 등을 사면 참여해요. 이름을 불러 주는 영상이나 사인 체키가 상품이에요.</p>
      <p>12/17 크리스마스 특전회에서 빙고권 프린트 체키는 팬클럽이 아니어도 살 수 있었고, 사인 상품은 유료 회원만 살 수 있었어요.</p>
    </section>

    <section aria-labelledby="tk-korea">
      <h2 id="tk-korea">한국에서도 하나요?</h2>
      <p>{{ CHECKED }}까지 한국 특전회 공지는 찾지 못했어요. 공지가 나오면 이 페이지와 <a :href="withBase('/korea/')">내한 페이지</a>에 바로 올릴게요. 투샷 체키에 필요한 일본 팬클럽은 <a :href="withBase('/fanclub/')">팬클럽 안내</a>에서 가입 조건을 확인해 주세요.</p>
    </section>

    <p class="src">{{ CHECKED }} 확인 · 출처: 공식 공지 <a :href="O + '/news/detail/96353'" target="_blank" rel="noopener">참가권 판매</a> · <a :href="O + '/news/detail/98519'" target="_blank" rel="noopener">당일 판매·신분증</a> · <a :href="O + '/news/detail/96212'" target="_blank" rel="noopener">사인회 추첨</a> · <a :href="O + '/live_information/detail/48776'" target="_blank" rel="noopener">온라인 특전회</a></p>
  </div>
</template>

<style scoped>
.tk { color: #2f1a35; }
.tk p, .tk li { font-size: 15.5px; line-height: 1.7; word-break: keep-all; }
.tk section { max-width: 860px; }
.tk p { margin: 8px 0 !important; }
h2 { margin: 38px 0 8px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; line-height: 1.35; word-break: keep-all; }
.next { max-width: 860px; padding: 20px 26px; border-radius: 24px; background: #3a2340; color: #fff; }
.tk .next p { margin: 0 !important; }
.next .k { font-size: 14px; font-weight: 800; color: #ffd3e4; }
.next .d b { margin-right: 6px; font-family: 'Zen Maru Gothic', sans-serif; font-size: 26px; }
.next .go { display: flex; flex-wrap: wrap; gap: 0 22px; }
.next .go a { color: #ffd3e4 !important; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; }
.two > div { padding: 20px 24px; border-radius: 22px; }
.two h3 { margin: 0 !important; font-size: 19px !important; }
.shot { background: #fbe1ec; }
.print { background: #dff3ee; }
.tk .who { margin-bottom: 0 !important; font-weight: 800; }
.shot .who { color: #8f2457; }
.print .who { color: #0f5a48; }
.ses, .steps { list-style: none; margin: 14px 0 !important; padding: 0 !important; }
.ses { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.ses li { display: grid; margin: 0 !important; padding: 12px 18px; border-radius: 16px; }
.ses li { background: #fbe1ec; }
.ses li.print { background: #dff3ee; }
.ses .t { font-family: 'Zen Maru Gothic', sans-serif; font-size: 19px; font-weight: 700; font-variant-numeric: tabular-nums; }
.steps { counter-reset: s; border-top: 1.5px solid #f1dce7; }
.steps li { counter-increment: s; display: grid; grid-template-columns: 34px 220px minmax(0, 1fr); gap: 10px; align-items: baseline; margin: 0 !important; padding: 11px 4px; border-bottom: 1.5px solid #f1dce7; }
.steps li::before { content: counter(s); font-family: 'Zen Maru Gothic', sans-serif; font-size: 20px; font-weight: 900; color: #b5164f; }
.bring { margin-top: 34px; padding: 22px 26px; border-radius: 24px; background: #fff0c9; }
.bring h2 { margin-top: 0 !important; }
.bring ul { margin: 0 !important; padding-left: 20px !important; }
.bring b { margin-right: 4px; }
.go a, .src a { font-weight: 800; }
.go a { display: inline-flex; align-items: center; min-height: 40px; }
section p a, .src a { color: #a33366 !important; }
.tk .src { margin-top: 28px !important; font-size: 13px; color: #6a4f70; }
@media (max-width: 700px) {
  .two { grid-template-columns: 1fr; }
  .ses { grid-template-columns: 1fr 1fr; }
  .ses li { padding: 10px 14px; }
  .steps li { grid-template-columns: 28px minmax(0, 1fr); gap: 0 8px; }
  .steps li > span { grid-column: 2; }
}
</style>
