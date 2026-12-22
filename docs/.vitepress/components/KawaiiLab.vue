<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'

// '카와이랩 오디션 · 서울 오디션 · 메이츠 · 사우스 · 그룹' and the sister groups' names (Naver·Google suggestions, 2026-12-23).
// Sources, all read 2026-12-23:
//   debut dates   kawaii-lab-audition.com (official); project start 2022-02-14 and today's line-ups: Wikipedia JA
//                 (SWEET STEADY 7 since 2024-07-13, MORE STAR 7 since 2026-09-22 — oricon.co.jp/news/2481953/)
//   Korean names  kawaii-lab.livet.one (the Korean organiser's site); short names: hashtags on the official X account
//   audition      kawaii-lab.livet.one (KAWAII LAB. SEOUL: rolling, email) and asobisystem.com/en/news/74050/
// Videos: '【MV】' uploads on the KAWAII LAB. YouTube channel, checked with oembed.
const CHECKED = '2026.12.23'
const SEOUL = 'https://kawaii-lab.livet.one/'
const NEWS = 'https://asobisystem.com/en/news/74050/'
const JP = 'https://kawaii-lab-audition.com/'

const GROUPS = [
  { en: 'FRUITS ZIPPER', ko: '후르츠 지퍼', nick: 'ふるっぱー', d: '2022.4.10', n: 7, song: 'わたしの一番かわいいところ', v: 'NQUo3vITjgY', site: 'https://fruitszipper.asobisystem.com/' },
  { en: 'CANDY TUNE', ko: '캔디 튠', nick: 'きゃんちゅー', d: '2023.3.14', n: 7, song: '倍倍FIGHT!', v: '9HKbo1FstOE', site: 'https://candytune.asobisystem.com/' },
  { en: 'SWEET STEADY', ko: '스위트 스테디', nick: 'すいすて', d: '2024.3.4', n: 7, song: 'SWEET STEP', v: '1546cwoU6Wg', site: 'https://sweetsteady.asobisystem.com/' },
  { en: 'CUTIE STREET', ko: '큐티스트리트', nick: 'きゅーすと', d: '2024.8.4', n: 8, song: 'かわいいだけじゃだめですか？', v: 'jZqTz1G8G04', site: '', us: true },
  { en: 'MORE STAR', ko: '모어 스타', nick: 'もあすた', d: '2025.12.12', n: 7, song: 'もっと、キラッと', v: 'XwVtZ4xywkc', site: 'https://morestar.asobisystem.com/' },
]
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
// joint dates drop out once they are over; the whole block goes when none is left
const NEXT = [
  { d: '12/25', t: '뮤직스테이션 SUPER LIVE에서 다섯 팀이 SP 메들리를 불러요.', until: '2026-12-25T23:10:00+09:00' },
  { d: '1/9~1/24', t: '도쿄 오모테산도 힐즈에서 5주년 전시 「DECODING KAWAII」가 열려요. 다섯 팀 멤버의 새 사진을 볼 수 있어요.', until: '2027-01-24T20:00:00+09:00' },
]
const next = computed(() => NEXT.filter((x) => now.value < Date.parse(x.until)))
</script>

<template>
  <div class="kl">
    <p class="in">KAWAII LAB.은 일본 기획사 아소비시스템이 2022년 2월에 시작했어요. 총괄 프로듀서는 기무라 미사(<span lang="ja">木村ミサ</span>)예요. 일본에서는 <span lang="ja">カワラボ</span>(카와라보)로 줄여 불러요.</p>
    <p class="go"><a href="#audition">서울 오디션 바로 보기 ↓</a></p>

    <ul class="gs">
      <li v-for="g in GROUPS" :key="g.en" :class="{ us: g.us }">
        <YtLite :id="g.v" :title="`【MV】${g.en}「${g.song}」`" />
        <div class="t">
          <h2>{{ g.ko }}</h2>
          <p class="en"><span lang="en">{{ g.en }}</span> · <span lang="ja">{{ g.nick }}</span></p>
          <dl>
            <div><dt>데뷔</dt><dd>{{ g.d }}</dd></div>
            <div><dt>인원</dt><dd>{{ g.n }}명</dd></div>
            <div><dt>대표곡</dt><dd lang="ja">{{ g.song }}</dd></div>
          </dl>
          <p class="go"><a v-if="g.us" :href="withBase('/members/')">멤버 8명 만나기 →</a><a v-else :href="g.site" target="_blank" rel="noopener">공식 사이트 ↗</a></p>
        </div>
      </li>
    </ul>

    <section id="audition" class="au" aria-labelledby="kl-au">
      <h2 id="kl-au">카와이랩 서울 오디션</h2>
      <p>한국에서 새 아이돌 멤버를 찾는 공식 오디션이에요. {{ CHECKED }} 기준 <b>상시 모집</b>으로 안내돼 있어요.</p>
      <dl class="who">
        <div><dt>지원 자격</dt><dd>한국에 사는 만 12~22세 여성. 경험이 없어도 돼요.</dd></div>
        <div><dt>미성년자</dt><dd>만 18세 미만은 부모님 같은 법정 보호자의 동의가 필요해요.</dd></div>
        <div><dt>심사 순서</dt><dd>이메일 지원 → 서류 → 온라인 → 대면 → 개별 발표</dd></div>
        <div><dt>활동 지역</dt><dd>한국과 일본 (예정)</dd></div>
        <div><dt>주최</dt><dd>LIVET · ASOBISYSTEM</dd></div>
      </dl>
      <p class="note">지원서에는 주소와 사진 같은 개인정보가 들어가요. 메일을 보내면 일본으로 이전하는 데 동의한 것으로 처리돼요. 꼭 아래 공식 페이지에서 안내를 읽고 지원하세요.</p>
      <p class="go"><a :href="SEOUL" target="_blank" rel="noopener">서울 오디션 공식 페이지 ↗</a><a :href="NEWS" target="_blank" rel="noopener">아시아 5개국 오디션 발표 (영어) ↗</a></p>
    </section>

    <section aria-labelledby="kl-mates">
      <h2 id="kl-mates">메이츠와 사우스는 뭔가요?</h2>
      <p>KAWAII LAB. MATES와 KAWAII LAB. SOUTH는 데뷔를 준비하는 팀이에요. MATES는 2023년 11월에 15명으로 시작했고, SOUTH는 2025년 7월에 처음 무대에 섰어요. 일본 오디션 합격자는 이 두 팀을 목표로 레슨을 받아요.</p>
      <p class="go"><a :href="JP" target="_blank" rel="noopener">일본 오디션 안내 ↗</a></p>
    </section>

    <section v-if="next.length" aria-labelledby="kl-together">
      <h2 id="kl-together">다섯 팀을 한자리에서 보려면</h2>
      <ul class="next">
        <li v-for="x in next" :key="x.d"><b>{{ x.d }}</b>{{ x.t }}</li>
      </ul>
      <p class="go"><a :href="withBase('/schedule/')">큐스토 전체 일정 →</a><a :href="withBase('/fanclub/')">글로벌 멤버십 알아보기 →</a></p>
    </section>

    <p class="src">{{ CHECKED }} 확인 · 출처: <a :href="JP" target="_blank" rel="noopener">공식 오디션 사이트</a> · <a :href="SEOUL" target="_blank" rel="noopener">KAWAII LAB. SEOUL</a> · <a href="https://ja.wikipedia.org/wiki/KAWAII_LAB." target="_blank" rel="noopener">위키백과(일본어)</a></p>
  </div>
</template>

<style scoped>
.kl { color: #2f1a35; }
.kl p, .kl li, .kl dd { font-size: 15.5px; line-height: 1.7; word-break: keep-all; }
.kl section { scroll-margin-top: 90px; }
h2 { margin: 38px 0 8px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; line-height: 1.35; }
.in { max-width: 760px; }
.gs { list-style: none; margin: 22px 0 0 !important; padding: 0 !important; }
.gs > li { display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 28px; align-items: center; margin: 0 !important; padding: 20px 0; border-top: 1.5px solid #f1dce7; }
.gs > li.us { padding: 20px; border: 0; border-radius: 26px; background: #3a2340; color: #fff; }
.gs > li.us + li { border-top: 0; }
.t h2 { margin: 0 !important; }
.us h2 { color: #fff; }
.t .en { margin: 0 !important; font-size: 13.5px; color: #6a4f70; }
.us .en { color: #ffd3e4; }
.t dl { display: flex; flex-wrap: wrap; gap: 4px 28px; margin: 10px 0 0 !important; }
.t dt { font-size: 12.5px; font-weight: 700; color: #6a4f70; }
.us dt { color: #ffd3e4; }
.t dd { margin: 0; font-weight: 800; }
.go { display: flex; flex-wrap: wrap; gap: 2px 22px; margin: 6px 0 0 !important; }
.go a { display: inline-flex; align-items: center; min-height: 40px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.us .go a { color: #ffd3e4 !important; }
.go a:hover { text-decoration: underline !important; }
.who { margin: 14px 0 0 !important; border-top: 1.5px solid #f1dce7; }
.who div { display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: 12px; padding: 11px 4px; border-bottom: 1.5px solid #f1dce7; }
.who dt { font-size: 15px; font-weight: 800; color: #a33366; line-height: 1.7; }
.who dd { margin: 0; }
.note { margin-top: 16px !important; padding: 14px 18px; border-radius: 16px; background: #fff0c9; color: #4a3000; }
.next b { margin-right: 6px; color: #a33366; }
.kl .src { margin-top: 28px !important; font-size: 13px; color: #6a4f70; }
@media (max-width: 700px) {
  .gs > li { grid-template-columns: 1fr; gap: 12px; }
  .gs > li.us { padding: 14px 14px 16px; }
  .who div { grid-template-columns: 84px minmax(0, 1fr); }
}
</style>
