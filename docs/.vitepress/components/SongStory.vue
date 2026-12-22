<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { songById } from '../data/songs'
import { archiveSlots, SET_ARCHIVE } from '../data/setlist'
import { cheerFor } from '../data/cheer'
import { melonTitle, cutieLand } from '../data/discography'
import { karaokeFor } from '../data/karaoke'
import { lyricsFor, melonSong, KIND } from '../data/lyrics'
import SongList from './SongList.vue'

const props = defineProps<{ id: string }>()
const s = computed(() => songById[props.id])
const vi = ref(0)
// the song's own videos, then the official cheer / introduction video that covers it (#317)
const cheer = computed(() => (s.value ? cheerFor(s.value.title) : []))
const vids = computed<{ id: string; label: string; start?: number }[]>(() => [...s.value.videos, ...cheer.value])
const vid = computed(() => vids.value[vi.value])
// where the song came in each show of the set-list archive (#309: 豊洲PIT 2025.2 → Aichi final 2026.11) — two numbers for a repeat
const slots = computed(() => (s.value ? archiveSlots(s.value.title) : []))
const sung = computed(() => slots.value.filter((x) => x.at.length).length)
// numbers on Korea's karaoke machines (#322)
const kara = computed(() => (s.value ? karaokeFor(s.value.id) : []))
const lyr = computed(() => (s.value ? lyricsFor(s.value.id) : []))
const pad = (n: number) => String(n).padStart(2, '0')
// the album track's English title on Melon (#304), shown as one more fact row
const melon = computed(() => (s.value ? melonTitle(s.value.title) : undefined))
</script>

<template>
  <article v-if="s" class="ss" :style="{ '--g1': s.grad[0], '--g2': s.grad[1], '--g3': s.grad[2] }">
    <!-- HERO: typographic cover + meta -->
    <header class="hero">
      <div class="cover" aria-hidden="true">
        <span class="cv-brand">CUTIE STREET</span>
        <span class="cv-title" lang="ja">{{ s.title }}</span>
        <span class="cv-disc" />
      </div>
      <div class="meta">
        <p class="eyebrow">SONG SPOTLIGHT</p>
        <h1 lang="ja">{{ s.title }}</h1>
        <p class="read">{{ s.read }} · <b>{{ s.meaning }}</b></p>
        <p class="tagline">{{ s.tagline }}</p>
        <ul class="badges"><li v-for="b in s.badges" :key="b">{{ b }}</li></ul>
        <div v-if="sung" class="setlink">
          <a :href="withBase('/cutie-land/#setlist-archive')"><Ico n="music" duo size="15" /> 공식 세트리스트 {{ SET_ARCHIVE.length }}개 공연 중 {{ sung }}번 →</a>
          <ul class="att" aria-label="공연별 곡 순서">
            <li v-for="x in slots" :key="x.id" :class="{ on: x.at.length }" :title="x.label">
              <small>{{ x.short }}</small><b>{{ x.at.length ? x.at.map(pad).join('·') : '—' }}</b><span v-if="!x.at.length" class="sr">안 부름</span>
            </li>
          </ul>
        </div>
        <dl class="facts">
          <div v-for="f in s.facts" :key="f.k"><dt>{{ f.k }}</dt><dd :lang="/[ぁ-んァ-ン一-龯]/.test(f.v) ? 'ja' : undefined">{{ f.v }}</dd></div>
          <div v-if="melon"><dt>멜론 표기</dt><dd><span lang="en">{{ melon }}</span> · <a :href="cutieLand.melon.url" target="_blank" rel="noopener">앨범 「CUTIE LAND」 ↗</a></dd></div>
          <div v-if="lyr.length"><dt>가사</dt><dd><a v-for="l in lyr" :key="l.melon" class="lk" :href="melonSong(l.melon)" target="_blank" rel="noopener">{{ l.ko ? KIND.ko : l.kind === 'pron' ? '일본어 원곡 (한글 발음)' : l.kind === 'all' ? '일본어 원곡 (발음·번역)' : '일본어 원곡' }} ↗</a><a :href="withBase('/lyrics/')">다른 곡 가사 →</a></dd></div>
          <div v-if="kara.length"><dt>노래방</dt><dd><span v-for="k in kara" :key="k.ko ?? 'ja'" class="kn">{{ k.ko ? '한국어' : '일본어' }} · <template v-if="k.tj">TJ <b>{{ k.tj }}</b></template><template v-if="k.ky"> · 금영 <b>{{ k.ky }}</b></template></span><a :href="withBase('/karaoke/')">노래방 번호 전체 →</a></dd></div>
        </dl>
      </div>
    </header>

    <!-- WATCH -->
    <section class="watch" aria-labelledby="w-h">
      <h2 id="w-h">영상으로 보기</h2>
      <div class="tabs" role="tablist" aria-label="영상 선택">
        <button v-for="(v, i) in vids" :key="v.id" type="button" role="tab" :aria-selected="i === vi" @click="vi = i">{{ v.label }}</button>
      </div>
      <div class="player"><YtLite :key="vid.id" :id="vid.id" :start="vid.start" :title="`${s.title} — ${vid.label}`" /></div>
      <p v-if="cheer.length" class="cheer"><Ico n="megaphone" duo size="15" /> 라이브에 가나요? <button type="button" @click="vi = s.videos.length">{{ cheer[0].label }} 보기</button> <a :href="withBase('/live-guide/#cheer')">응원 영상 모두 보기 →</a></p>
    </section>

    <!-- STORY + QUIZ -->
    <div class="two">
      <section class="story" aria-labelledby="st-h">
        <h2 id="st-h">곡 이야기</h2>
        <p v-for="(p, i) in s.story" :key="i"><JaText :t="p" /></p>
        <p class="src"><Ico n="book" /> {{ s.id === 'kyu-ni-stop' ? '발매일: 공식 디스코그래피 · 작사·작곡: j-lyric (공식 상세 페이지엔 크레딧 미기재) · 차트: Wikipedia(일본어)' : s.id === 'kyuutai' ? '발매일: 공식 디스코그래피 · 크레딧: pocketmonsters.net 곡 DB / j-lyric (공식 상세 페이지엔 크레딧 미기재) · 차트: 오리콘 / Billboard JAPAN' : '크레딧·발매일: 공식 디스코그래피 · 차트: Wikipedia(일본어)' }}</p>
      </section>
      <section class="quiz" aria-labelledby="q-h">
        <h2 id="q-h">팬 퀴즈</h2>
        <Quiz :quiz-id="`disco-${s.id}`" :questions="s.quiz" />
      </section>
    </div>

    <!-- MORE -->
    <section class="more" aria-labelledby="m-h">
      <h2 id="m-h">다른 곡 이야기</h2>
      <SongList :exclude="s.id" />
      <p class="back"><a :href="withBase('/discography/')"><Ico n="disc" /> 디스코그래피 전체 →</a><a :href="withBase('/cutie-land/')">1st ALBUM CUTIE LAND →</a></p>
    </section>
  </article>
</template>

<style scoped>
.ss { --ink: #2f1a35; --spring: cubic-bezier(.34, 1.56, .64, 1); color: var(--ink); }
.hero { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 36px; align-items: center; padding: 26px 0 34px; }
.cover { position: relative; aspect-ratio: 1; border-radius: 30px; overflow: hidden; padding: 26px; display: flex; flex-direction: column; justify-content: space-between;
  background: linear-gradient(to top, rgba(42, 16, 48, 0.5), rgba(42, 16, 48, 0) 55%), radial-gradient(120% 120% at 0% 0%, var(--g1), transparent 60%), radial-gradient(120% 120% at 100% 100%, var(--g3), transparent 60%), var(--g2);
  box-shadow: 0 40px 70px -40px color-mix(in srgb, var(--g1) 70%, #2a1030); animation: pop 0.9s var(--spring) both; }
@keyframes pop { from { opacity: 0; transform: scale(0.92) rotate(-2deg); } }
.cv-brand { position: relative; z-index: 1; font-size: 13px; font-weight: 900; letter-spacing: 0.24em; color: rgba(255, 255, 255, 0.92); }
.cv-title { position: relative; z-index: 1; font-family: 'Zen Maru Gothic', var(--cs-sans); font-weight: 900; font-size: clamp(30px, 4.4vw, 50px); line-height: 1.12; color: #fff; text-shadow: 0 4px 24px rgba(42, 16, 48, 0.25); word-break: normal; overflow-wrap: anywhere; max-width: 92%; }
.cv-disc { position: absolute; right: -18%; bottom: -18%; width: 70%; aspect-ratio: 1; border-radius: 50%;
  background: repeating-radial-gradient(circle, rgba(255, 255, 255, 0.18) 0 2px, transparent 2px 7px), radial-gradient(circle, #fff 0 9%, rgba(42, 16, 48, 0.55) 9.5% 30%, rgba(42, 16, 48, 0.35) 30% 100%);
  animation: spin 14s linear infinite; }
@keyframes spin { to { rotate: 360deg; } }
.eyebrow { margin: 0 !important; font-size: 12px; font-weight: 900; letter-spacing: 0.22em; color: #c92f69; }
.meta h1 { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', var(--cs-sans); font-size: clamp(26px, 3.4vw, 42px) !important; line-height: 1.2; word-break: normal; overflow-wrap: anywhere; }
.read { margin: 8px 0 0 !important; font-size: 15px; color: #5a4060; }
.read b { color: var(--ink); }
.tagline { margin: 4px 0 0 !important; font-size: 15px; color: #6a4f70; }
.badges { list-style: none; margin: 14px 0 0 !important; padding: 0 !important; display: flex; flex-wrap: wrap; gap: 6px; }
.badges li { margin: 0 !important; padding: 5px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800; background: #fff; border: 1.5px solid color-mix(in srgb, var(--g1) 45%, white); color: color-mix(in srgb, var(--g1) min(45%, var(--ink-mix, 100%)), #2a1030); }
.setlink { margin: 10px 0 0 !important; }
.setlink a { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; font-size: 13px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.setlink a:hover { text-decoration: underline !important; }
.att { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); max-width: 380px; gap: 4px; list-style: none; padding: 0 !important; margin: 4px 0 0 !important; }
.att li { margin: 0 !important; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; padding: 3px 4px; border-radius: 10px; background: rgba(255, 255, 255, 0.6); border: 1px dashed #e3bfd0; }
.att li.on { background: #fde3ee; border: 1px solid #f0b5cd; }
.att small { font-size: 10px; line-height: 1.25; color: #6d5570; word-break: keep-all; }
.att b { font: 800 12px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; color: #8f1f4f; }
.att li:not(.on) b { color: #8a7590; font-weight: 600; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.facts { margin: 16px 0 0 !important; display: grid; gap: 0; border-top: 1.5px solid #f1dce7; }
.facts div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 12px; padding: 10px 0; border-bottom: 1.5px solid #f6e8ef; }
.facts dt { font-size: 12.5px; font-weight: 800; color: #a33366; }
.facts dd { margin: 0; font-size: 14.5px; }
.kn, .lk { display: block; }
.facts dd > a { display: inline-block; min-height: 26px; line-height: 26px; }
.facts dd > a.lk { display: block; width: fit-content; }
.watch, .story, .quiz, .more { margin-top: 10px; }
h2 { margin: 26px 0 12px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; }
.tabs { display: flex; gap: 8px; flex-wrap: wrap; }
.tabs button { padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; color: var(--ink); background: #fff; border: 1.5px solid #f1d4e1; transition: transform 0.4s var(--spring); }
.tabs button:hover { transform: translateY(-2px); }
.tabs button[aria-selected='true'] { background: var(--ink); border-color: var(--ink); color: #fff; }
.player { margin-top: 12px; max-width: 860px; }
.player :deep(.yt) { margin: 0; border-radius: 22px; }
.two { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; }
.story p { margin: 0 0 10px !important; font-size: 15.5px; line-height: 1.8; }
.story .src { font-size: 12px; color: #735779; }
.quiz :deep(.quiz-container) { margin: 0 !important; --mc: var(--g1); --ink-mix: 44%; }
.back { display: flex; gap: 16px; flex-wrap: wrap; justify-content: flex-end; margin: 14px 0 0 !important; font-size: 13px; font-weight: 700; }
.back a { color: #a33366 !important; }
@media (max-width: 860px) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 22px; }
  .cover { max-width: 420px; }
  .two { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) { .cover, .cv-disc { animation: none; } .tabs button { transition: none; } }
.cheer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin: 10px 0 0 !important; font-size: 14px; color: #4d3a55; }
.cheer button { min-height: 32px; padding: 4px 13px; border-radius: 999px; font-size: 13px; font-weight: 800; color: #fff; background: #6d3fb0; }
.cheer a { font-weight: 700; color: #5b2a86 !important; }
</style>
