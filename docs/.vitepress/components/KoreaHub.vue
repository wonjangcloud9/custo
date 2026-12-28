<script setup lang="ts">
import KoreaDebut from './KoreaDebut.vue'
import KoreaConcertGuide from './KoreaConcertGuide.vue'
import KoreaGoods from './KoreaGoods.vue'
import KoreaSupporter from './KoreaSupporter.vue'
import KoreaSetlist from './KoreaSetlist.vue'
import CheerGuide from './CheerGuide.vue'
import KpopShorts from './KpopShorts.vue'
import { ref, computed } from 'vue'
import { useClock } from '../theme/today'
import { withBase } from 'vitepress'
import koreaVideos from '../data/korea-videos.json'
import { events } from '../data/events'

// Everything here is sourced from official uploads/pages (see loop/ROADMAP.md research notes, #101).

const korea = events.find((e) => e.ja.includes('Live in Korea'))!
const now = useClock()
const days = computed(() => (now.value === null ? null : Math.ceil((new Date(`${korea.date}T00:00:00+09:00`).getTime() - now.value) / 86400000)))

const SONGS = [
  { ko: '귀엽기만 하면 안 되나요?', ja: 'かわいいだけじゃだめですか？', date: '2026.04.10', mv: 'sB1Mr-eXR3c' },
  { ko: '프리큐큐', ja: 'ぷりきゅきゅ', date: '2026.06.06', mv: 'xF8hmrm6DaA' },
  { ko: '큐스토의 노래', ja: 'きゅーすとのうた', date: '2026.07.26', mv: '' },
  { ko: '동글동글 동글이', ja: 'キュートなキューたい', date: '2026.10.21', mv: 'J7osyzGsxZs', note: 'JEI 재능TV 『포켓몬스터』 엔딩 (11/3~)' },
]
const TIMELINE = [
  { d: '2025.11.15', t: '『WONDERLIVET 2025』 출연', p: 'KINTEX HALL 7·8·10', v: 'ooHpGc-pTSs' },
  { d: '2026.03.26', t: 'Mnet 「M COUNTDOWN」 출연', p: '한국어 버전 「귀엽기만 하면 안 되나요?」', v: 'aanKhmeCl-s' },
  { d: '2026.03.28–29', t: 'CUTIE STREET in KOREA', p: 'YES24 WANDERLOCH HALL', v: 'zlj9Ec3h6qI' },
  { d: '2026.06.05', t: 'KBS 「뮤직뱅크」 출연', p: '「프리큐큐」 한국어 버전', v: 'H7eA_BhHssM' },
  { d: '2026.07.23–26', t: '첫 한국 팝업 스토어', p: '성수동 · 한국 한정 굿즈', v: '', set: '/goods/#kuji', setWord: '굿즈·가격' },
  { d: '2026.07.25–26', t: '한국 단독 공연', p: '세종대학교 대양홀', v: 'Jyd_CyxbDeA', set: '#seoul-setlist' },
  { d: '2026.10.21', t: '「동글동글 동글이」 — 포켓몬 첫 한일 W 엔딩', p: 'JEI 재능TV 11/3~', v: 'J7osyzGsxZs' },
  { d: '2026.10.22–25', t: '엠카운트다운 · 뮤직뱅크 · 쇼! 음악중심 · 인기가요 출연', p: '「동글동글 동글이」 음악방송 무대', v: 'K8Ve15WbM_0', set: '/stages/#kr', setWord: '무대·직캠' },
  { d: '2026.12.21', t: '「한국여행 큐티 서포터」 임명', p: '한국관광공사 캠페인 · 2027년 3월까지', v: 'LoM6aR6s71s', set: '#supporter', setWord: '자세히' },
  { d: '2027.01.17', t: '영상통화 · 대면 팬사인회', p: '15:00 시작 · 추첨 응모 1/9까지', v: '', set: '#fansign', setWord: '응모 방법' },
  { d: '2027.01.18', t: '한국 데뷔', p: '1st 싱글 「두근뚜근?」 발매', v: 'qXtc5-e7X-w', set: '#debut', setWord: '자세히' },
  { d: '2027.01.23', t: 'CUTIE STREET Live in Korea 2027 WINTER', p: 'KINTEX Hall 9A · 18:00 시작', v: '' },
]
const krVideos = koreaVideos as { id: string; title: string }[] // pre-filtered by loop/build_videos.py
const shown = ref(8)
const clean = (t: string) => t.replace(/【CUTIE STREET】/g, '').trim()
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`
</script>

<template>
  <div class="kh">
    <a class="kh-hero" :href="korea.url" target="_blank" rel="noopener">
      <span class="kh-flag" aria-hidden="true"><b>KR</b></span>
      <span class="kh-txt"><small>NEXT IN KOREA</small><b lang="ja">{{ korea.ja }}</b><span>{{ korea.date.replace(/-/g, '.') }} (토) {{ korea.time }} 시작 · {{ korea.venue }}</span></span>
      <span class="kh-dd">{{ days === null ? '' : days > 0 ? 'D-' + days : days === 0 ? 'TODAY' : 'THANK YOU' }}</span>
    </a>
    <KoreaDebut />

    <!-- KAWAII LAB. Weverse notices 37857 (time, price, Melon Ticket Global) and 37858 (sale schedule), checked 2026-11-18 -->
    <div class="kh-tix">
      <b class="kh-tix-h"><Ico n="ticket" duo size="17" />티켓</b>
      <ul>
        <li>135,000원 (VAT 포함) · 예매처 <a href="https://tkglobal.melon.com/" target="_blank" rel="noopener">멜론티켓</a> (한국·글로벌 페이지 별도)</li>
        <li><a :href="withBase('/fanclub/')">팬클럽</a> 선예매 2026.08.21–23 · 일반 예매 <b>2026.08.24 20:00부터</b> — 잔여석은 예매처에서 확인해 주세요</li>
        <li>1인 최대 3매 (팬클럽 선예매는 1매) · 입장 17:00 · 공연 약 90분 · 8세 이상 · 당일 시간표와 수령 방법은 <a href="#guide">아래 원정 가이드</a></li>
      </ul>
      <small>출처: <a href="https://ticket.melon.com/performance/index.htm?prodId=213705" target="_blank" rel="noopener">멜론티켓 공연 안내</a> · KAWAII LAB. 위버스 공지 <a href="https://weverse.io/kawaii_lab/notice/37857" target="_blank" rel="noopener">선예매 안내</a> · <a href="https://weverse.io/kawaii_lab/notice/37858" target="_blank" rel="noopener">티켓 구매 방법</a></small>
    </div>

    <!-- 1st ASIA TOUR 2027 (official news 98036, 2026-11-29): no Korea date in the post; the 1/23 KINTEX show has its own title and is not on the tour list -->
    <aside class="kh-asia" aria-labelledby="kh-asia-h">
      <p class="kh-asia-eb">2026.11.29 발표</p>
      <h2 id="kh-asia-h">첫 아시아 투어, 한국은요? <Ico class="h-ico" n="globe" duo size="0.85em" /></h2>
      <ul>
        <li><b>「1st ASIA TOUR 2027」</b> 4/24 요코하마 · 5/9 타이베이 · 5/22 홍콩이 먼저 공개됐고, 추가 공연은 추후 발표예요.</li>
        <li><b>한국 일정은 이번 공지에 없어요.</b> 추가 공연이 어디인지, 티켓 예매일도 아직 나오지 않았어요.</li>
        <li v-if="days === null || days >= 0"><b>1/23 킨텍스 공연은 별개예요.</b> 「Live in Korea 2027 WINTER」는 투어 일정표에 없는 단독 공연이라 예매와 시간은 그대로예요.</li>
      </ul>
      <p class="kh-asia-l"><a :href="withBase('/asia-tour/')">아시아 투어 페이지 →</a><a href="https://cutiestreet.asobisystem.com/news/detail/98036" target="_blank" rel="noopener">공식 공지 <span lang="ja">(日本語)</span></a></p>
    </aside>

    <KoreaConcertGuide />

    <KoreaSupporter />

    <KoreaGoods />

    <h2 id="songs">한국어 버전 곡 <Ico class="h-ico" n="mic" duo size="0.85em" /></h2>
    <div class="songs">
      <article v-for="s in SONGS" :key="s.ko" class="song">
        <YtLite v-if="s.mv" :id="s.mv" :title="`${s.ko} MV`" />
        <div v-else class="nomv" aria-hidden="true"><Ico n="disc" duo size="40" /></div>
        <b>{{ s.ko }}</b><small lang="ja">{{ s.ja }} · {{ s.date }}</small>
        <em v-if="s.note">{{ s.note }}</em>
      </article>
    </div>

    <p class="kh-kara"><a :href="withBase('/karaoke/')"><Ico n="mic" duo size="17" /> 네 곡 모두 노래방에 있어요 · TJ·금영 번호 보기 →</a></p>

    <h2 id="history">한국 활동 기록 <Ico class="h-ico" n="globe" duo size="0.85em" /></h2>
    <ol class="tl">
      <li v-for="(x, i) in TIMELINE" :key="x.d" :style="{ '--i': i }" :class="{ next: !x.v && !x.set }">
        <span class="tl-d">{{ x.d }}</span>
        <span class="tl-b"><b>{{ x.t }}</b><small>{{ x.p }}<template v-if="x.set"> · <a :href="x.set">{{ x.setWord ?? '세트리스트' }}</a></template></small></span>
        <a v-if="x.v" class="tl-v" :href="watch(x.v)" target="_blank" rel="noopener" :aria-label="`${x.t} 영상`">▶</a>
      </li>
    </ol>

    <KoreaSetlist />

    <CheerGuide kintex />

    <KpopShorts />

    <h2 id="videos">한국 관련 영상 {{ krVideos.length }}편 <Ico class="h-ico" n="tv" duo size="0.85em" /></h2>
    <div class="vids">
      <a v-for="v in krVideos.slice(0, shown)" :key="v.id" class="vid" :href="watch(v.id)" target="_blank" rel="noopener">
        <img :src="`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`" alt="" loading="lazy" decoding="async" />
        <span><JaText :t="clean(v.title)" /></span>
      </a>
    </div>
    <div class="more-row">
      <button v-if="shown < krVideos.length" type="button" class="more" @click="shown += 8">더 보기 ({{ krVideos.length - shown }})</button>
      <a class="arch" :href="withBase('/videos/?q=韓国')">영상 아카이브에서 보기 →</a>
    </div>
  </div>
</template>

<style scoped>
.kh-kara { margin: 14px 0 0 !important; }
.kh-kara a { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 6px 18px; border-radius: 22px; background: #fff; border: 1.5px solid #e9bfd2; font-size: 14.5px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.kh { color: #3a2340; }
.kh-hero { display: flex; align-items: center; gap: 16px; margin: 8px 0 8px; padding: 22px 24px; border-radius: 28px; text-decoration: none !important; color: #3a2340 !important;
  background: radial-gradient(120% 140% at 0% 0%, #ffe3ee 0%, transparent 55%), radial-gradient(120% 140% at 100% 100%, #e3ecff 0%, transparent 55%), #fff; border: 1.5px solid #f1d4e1; transition: transform 0.5s cubic-bezier(.34, 1.56, .64, 1); }
.kh-hero:hover { transform: translateY(-3px) rotate(-0.4deg); }
.kh-flag { flex: none; width: 64px; height: 64px; border-radius: 20px; display: grid; place-items: center; background: linear-gradient(135deg, #fff 0%, #eaf2ff 100%); box-shadow: inset 0 0 0 2px #cfe0f7, 0 6px 16px -8px rgba(74, 144, 217, 0.6); animation: wave 2.6s ease-in-out infinite; transform-origin: 20% 90%; }
.kh-flag b { font: 900 22px/1 'Zen Maru Gothic', sans-serif; letter-spacing: 0.04em; background: linear-gradient(135deg, #e0475e 0 48%, #3d6fc4 52% 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.kh-tix-h { display: inline-flex; align-items: center; gap: 6px; }
.kh .h-ico { vertical-align: -0.1em; color: #c92f69; }
@keyframes wave { 0%, 60%, 100% { rotate: 0deg; } 20% { rotate: -10deg; } 40% { rotate: 8deg; } }
.kh-txt { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.kh-txt small { font-size: 11.5px; font-weight: 800; letter-spacing: 0.12em; color: #c92f69; }
.kh-txt b { font-size: clamp(17px, 2.4vw, 22px); font-family: 'Zen Maru Gothic', sans-serif; }
.kh-txt span { font-size: 13px; color: #5a4060; }
.kh-dd { margin-left: auto; flex: none; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(26px, 4vw, 38px); font-weight: 700; color: #2b5ea8; }
.songs { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.song { display: flex; flex-direction: column; gap: 2px; }
.song :deep(.yt) { margin: 0 0 8px; }
.nomv { aspect-ratio: 16 / 9; border-radius: 18px; display: grid; place-items: center; color: #c92f69; background: linear-gradient(135deg, #fff0f6, #eef3ff); margin-bottom: 8px; }
.song b { font-size: 16px; }
.song small { font-size: 12.5px; color: #735779; }
.song em { font-style: normal; font-size: 12px; font-weight: 700; color: #2b5ea8; }
.tl { list-style: none; margin: 12px 0 0 !important; padding: 0 0 0 18px !important; border-left: 2px dashed #f1c9db; display: grid; gap: 10px; }
.tl li { position: relative; margin: 0 !important; display: grid; grid-template-columns: 112px 1fr auto; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 18px; background: #fff; border: 1.5px solid #f6e0ea;
  animation: pop-in both linear; animation-timeline: view(); animation-range: entry 0% entry 60%; }
@keyframes pop-in { from { opacity: 0; translate: 16px 0; } to { opacity: 1; translate: 0 0; } }
.tl li::before { content: ''; position: absolute; left: -26px; top: 50%; width: 12px; height: 12px; margin-top: -6px; border-radius: 50%; background: #ff6b9d; box-shadow: 0 0 0 3px #fff; }
.tl li:nth-child(even)::before { background: #4a90d9; }
.tl li.next { background: linear-gradient(110deg, #fff4f8, #eef4ff); border-style: dashed; }
.tl-d { font-size: 12.5px; font-weight: 800; font-variant-numeric: tabular-nums; color: #735779; }
.tl-b { display: flex; flex-direction: column; min-width: 0; }
.tl-b b { font-size: 14.5px; }
.tl-b small { font-size: 12.5px; color: #735779; }
.tl-v { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: #3a2340; color: #fff !important; text-decoration: none !important; font-size: 12px; }
.vids { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.vid { display: flex; flex-direction: column; gap: 6px; text-decoration: none !important; color: #3a2340 !important; font-size: 12.5px; font-weight: 600; line-height: 1.35; }
.vid img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 14px; transition: transform 0.4s cubic-bezier(.34, 1.56, .64, 1); }
.vid:hover img { transform: translateY(-3px); }
.vid span { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.more-row { display: flex; align-items: center; gap: 12px; margin-top: 14px; flex-wrap: wrap; }
.more { padding: 10px 18px; border-radius: 999px; background: #3a2340; color: #fff; font-weight: 700; font-size: 13px; }
.arch { margin-left: auto; font-size: 13px; font-weight: 700; color: #a33366 !important; }
@media (max-width: 760px) {
  .songs { grid-template-columns: 1fr; }
  .vids { grid-template-columns: repeat(2, 1fr); }
  .tl li { grid-template-columns: 1fr auto; }
  .tl-d { grid-column: 1 / -1; }
  .kh-hero { padding: 18px; gap: 12px; }
  .kh-flag { width: 52px; height: 52px; border-radius: 16px; } .kh-flag b { font-size: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .kh-flag { animation: none; }
  .tl li { animation: none; }
  .kh-hero, .vid img { transition: none; }
}
.kh-asia { margin: 16px 0 6px; padding: 18px 20px; border-radius: 24px; background: linear-gradient(120deg, #fff6ec 0%, #fff 45%, #f3ecff 100%); box-shadow: inset 0 0 0 1.5px #f1d9c4; }
.kh-asia-eb { margin: 0 !important; display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; color: #8a4a12; }
.kh-asia-eb i { font-style: normal; padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 900; letter-spacing: 0.12em; color: #fff; background: #c2185b; }
.kh-asia h2 { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(19px, 2.4vw, 23px) !important; }
.kh-asia ul { margin: 8px 0 0 !important; padding-left: 18px !important; }
.kh-asia li { margin: 4px 0 !important; font-size: 14px; line-height: 1.65; }
.kh-asia-l { margin: 10px 0 0 !important; display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 13px; font-weight: 800; }
.kh-asia-l a { color: #a33366 !important; }
.kh-tix { margin: 14px 0 6px; padding: 14px 18px; border-radius: 20px; background: #fff; border: 1.5px dashed #f1c6d8; }
.kh-tix > b { font-size: 15px; }
.kh-tix ul { margin: 6px 0 8px !important; padding-left: 18px !important; }
.kh-tix li { margin: 2px 0 !important; font-size: 14px; line-height: 1.6; }
.kh-tix small { font-size: 12.5px; color: #6a4f70; }
</style>
