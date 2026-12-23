<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'

// '큐스토 팬클럽 가입 · 팬덤명 · 큐스토 뜻 · 내한 티켓팅' (Naver·Google suggestions, 2026-12-23). Sources, all read 2026-12-23:
//   membership  Weverse Shop (KRW 25,000), renewal notice 13764 (2026-07-20), presale steps from Weverse notices 34534 and 37857
//   JP fan club cutiestreet.asobisystem.com/feature/entry (fees, payment, contents) and /faq/detail/33 (living overseas)
//   FC presales news 96701 (birthday show), 95754, 96506 — '유료 FC 선행' in data/news.ts
//   fan name    the group's own YouTube video M9bh9TgNqJU (2024-09-05), description text
// The shop's detail page needs a login, so the membership's length is not stated here.
const CHECKED = '2026.12.23'
const SHOP = 'https://shop.weverse.io/ko/shop/KRW/artists/250/categories/5884'
const RENEW = 'https://shop.weverse.io/ko/shop/KRW/artists/250/notices/13764'
const PRESALE = 'https://weverse.io/kawaii_lab/notice/37857?hl=ko'
const ENTRY = 'https://cutiestreet.asobisystem.com/feature/entry'
const FAQ = 'https://cutiestreet.asobisystem.com/faq/detail/33'
const NAME = 'https://www.youtube.com/watch?v=M9bh9TgNqJU'

const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
const beforeKintex = computed(() => now.value < Date.parse('2027-01-23T20:00:00+09:00'))
</script>

<template>
  <div class="fc">
    <div class="two">
      <section class="kr" aria-labelledby="fc-kr">
        <p class="for">내한 공연에 가고 싶다면</p>
        <h2 id="fc-kr">위버스 글로벌 멤버십</h2>
        <p class="nm">KAWAII LAB. GLOBAL MEMBERSHIP</p>
        <p class="big"><b>25,000</b>원</p>
        <ul>
          <li>한국 공연 팬클럽 선예매 추첨에 신청할 수 있어요.</li>
          <li>위버스의 멤버십 전용 콘텐츠를 볼 수 있어요.</li>
          <li>KAWAII LAB. 전체 멤버십이라 큐스토 전용은 아니에요.</li>
        </ul>
        <a class="btn" :href="SHOP" target="_blank" rel="noopener">위버스샵에서 보기 ↗</a>
      </section>
      <section class="jp" aria-labelledby="fc-jp">
        <p class="for">일본 투어까지 따라간다면</p>
        <h2 id="fc-jp">일본 공식 팬클럽</h2>
        <p class="nm">CUTIE STREET OFFICIAL FANCLUB</p>
        <p class="big"><b>880</b>엔 <small>월 · 1년 코스는 10,560엔</small></p>
        <ul>
          <li>일본 공연과 생탄제 티켓을 유료 회원 선행으로 신청해요.</li>
          <li>블로그, 영상, 라디오, 사진, Q&amp;A가 있어요. 0엔 무료 회원도 있어요.</li>
          <li><a :href="withBase('/tokutenkai/')">대특전회</a>의 투샷 체키 추첨은 유료 회원만 신청해요.</li>
          <li>신용카드로 낼 수 있고, 체크카드(데빗)는 안 돼요.</li>
        </ul>
        <a class="btn" :href="ENTRY" target="_blank" rel="noopener">공식 입회 안내 ↗</a>
      </section>
    </div>

    <section aria-labelledby="fc-abroad">
      <h2 id="fc-abroad">한국에 살아도 일본 팬클럽에 가입할 수 있나요?</h2>
      <p>공식 답변은 <b>일본 국내용 서비스</b>라는 거예요. 가입 전에 아래 세 가지를 알아 두세요.</p>
      <ul>
        <li>국가를 일본이 아닌 곳으로 등록한 Plus member ID로는 가입할 수 없어요.</li>
        <li>해외에서는 정상 작동을 보장하지 않고, 일부 서비스를 못 받을 수 있어요.</li>
        <li>문의는 일본어로만 받아요.</li>
      </ul>
      <p class="go"><a :href="FAQ" target="_blank" rel="noopener">공식 FAQ 원문 ↗</a></p>
    </section>

    <section aria-labelledby="fc-steps">
      <h2 id="fc-steps">내한 선예매는 이렇게 진행됐어요</h2>
      <p>2026년 7월 서울과 2027년 1월 킨텍스 공연이 같은 순서였어요. 다음 공연은 새 공지를 확인해 주세요.</p>
      <ol>
        <li><b>멤버십 가입</b><span>신청 기간 안에 가입해도 추첨에 참여할 수 있었어요.</span></li>
        <li><b>위버스에서 추첨 신청</b><span>선착순이 아니에요. 신청한 뒤에는 내용을 고칠 수 없어요.</span></li>
        <li><b>당첨 확인</b><span>위버스 앱의 더보기 → 이벤트 신청 내역에 나와요.</span></li>
        <li><b>예매처에서 사전 인증</b><span>당첨된 위버스 계정과 본인 명의 예매처 계정이 필요해요.</span></li>
        <li><b>좌석 선택과 결제</b><span>인증을 마친 당첨자가 1인 1매를 선착순으로 골라요.</span></li>
      </ol>
      <p v-if="beforeKintex" class="note"><b>1/23 킨텍스를 선예매로 샀다면</b> 공연 당일까지 멤버십이 살아 있어야 해요. 만료일을 미리 확인해 주세요. <a :href="withBase('/korea/#guide')">킨텍스 원정 가이드 →</a></p>
    </section>

    <section aria-labelledby="fc-renew">
      <h2 id="fc-renew">멤버십 갱신은 언제 하나요?</h2>
      <p><b>만료 60일 전부터 만료 후 30일까지</b>예요. 그 밖의 기간에 다시 사면 남은 기간이 사라지고 갱신으로 인정되지 않아요. 만료일은 위버스 앱의 더보기 → 나의 멤버십에서 볼 수 있어요.</p>
      <p class="go"><a :href="RENEW" target="_blank" rel="noopener">위버스샵 갱신 공지 ↗</a></p>
    </section>

    <section id="name" class="name" aria-labelledby="fc-name">
      <div>
        <h2 id="fc-name">팬덤명은 <span lang="ja">きゅーてすと</span></h2>
        <p>한글로는 ‘큐테스트’예요. CUTIE의 최상급 <b>CUTEST</b>에서 따왔고, 응원하는 팬들도 ‘최고로 귀엽다’는 뜻을 담았어요.</p>
        <p>‘큐스토’는 그룹의 줄임말 <span lang="ja">きゅーすと</span>를 읽은 말이에요. 멤버들이 데뷔 때 이렇게 불러 달라고 소개했어요.</p>
        <p class="go"><a :href="NAME" target="_blank" rel="noopener">영상 설명 원문 ↗</a></p>
      </div>
      <YtLite id="M9bh9TgNqJU" title="【CUTIE STREET】ファンネーム決定！！" />
    </section>

    <p class="src">{{ CHECKED }} 확인 · 출처: <a :href="SHOP" target="_blank" rel="noopener">위버스샵</a> · <a :href="PRESALE" target="_blank" rel="noopener">위버스 선예매 공지</a> · <a :href="ENTRY" target="_blank" rel="noopener">공식 팬클럽 입회 안내</a></p>
  </div>
</template>

<style scoped>
.fc { color: #2f1a35; }
.fc p, .fc li { font-size: 15.5px; line-height: 1.7; word-break: keep-all; }
.fc section { scroll-margin-top: 90px; }
h2 { margin: 36px 0 8px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; line-height: 1.35; word-break: keep-all; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.two section { display: flex; flex-direction: column; padding: 24px 28px 26px; border-radius: 26px; }
.two h2 { margin: 2px 0 0 !important; font-size: 23px !important; }
.two p { margin: 0 !important; }
.two ul { flex: 1; margin: 12px 0 18px !important; padding-left: 18px !important; }
.two li { margin: 4px 0 !important; font-size: 15px; }
.two .for { font-size: 14.5px; font-weight: 800; }
.two .nm { font-size: 12.5px; letter-spacing: .02em; }
.big { font-size: 19px !important; font-weight: 700; }
.big b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 44px; line-height: 1.3; font-variant-numeric: tabular-nums; }
.big small { margin-left: 4px; font-size: 14px; font-weight: 500; }
.kr { background: #3a2340; color: #fff; }
.kr h2 { color: #fff; }
.kr .for { color: #ffd3e4; }
.kr .nm { color: #f3e4ef; }
.jp { background: #fff; border: 1.5px solid #e9bfd2; }
.jp .for { color: #a33366; }
.jp .nm { color: #6a4f70; }
.btn { display: flex; align-items: center; justify-content: center; min-height: 48px; border-radius: 14px; font-size: 15px; font-weight: 800; text-decoration: none !important; }
.kr .btn { background: #fff; color: #8f2457 !important; }
.jp .btn { background: #b5164f; color: #fff !important; }
.btn:hover { filter: brightness(.95); }
ol { list-style: none; counter-reset: s; margin: 14px 0 0 !important; padding: 0 !important; border-top: 1.5px solid #f1dce7; }
ol li { counter-increment: s; display: grid; grid-template-columns: 34px 210px minmax(0, 1fr); gap: 10px; align-items: baseline; margin: 0 !important; padding: 11px 4px; border-bottom: 1.5px solid #f1dce7; }
ol li::before { content: counter(s); font-family: 'Zen Maru Gothic', sans-serif; font-size: 20px; font-weight: 900; color: #b5164f; }
.note { margin-top: 16px !important; padding: 14px 18px; border-radius: 16px; background: #fff0c9; color: #4a3000; }
.note a { font-weight: 800; color: #8f2457 !important; }
.go { margin: 6px 0 0 !important; }
.go a { display: inline-flex; align-items: center; min-height: 40px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.go a:hover { text-decoration: underline !important; }
.name { display: grid; grid-template-columns: 1.1fr 1fr; gap: 16px 32px; align-items: center; margin-top: 36px; }
.name h2 { margin-top: 0 !important; }
.fc .src { margin-top: 28px !important; font-size: 13px; color: #6a4f70; }
@media (max-width: 700px) {
  .two, .name { grid-template-columns: 1fr; }
  .two section { padding: 20px 20px 22px; }
  ol li { grid-template-columns: 28px minmax(0, 1fr); gap: 0 8px; }
  ol li span { grid-column: 2; }
}
</style>
