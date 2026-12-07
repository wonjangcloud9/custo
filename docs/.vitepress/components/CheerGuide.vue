<script setup lang="ts">
import { ref, computed, reactive, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { jaLang } from '../theme/lang'
import { cheerVideos, minutes, clockOf, sungAt, isStaple, type CheerVideo } from '../data/cheer'
import { songs } from '../data/songs'

// 'Learn the live from the members' (#317). Full list on /live-guide/#cheer; with `kintex`, the short course on /korea/:
// the two song introductions plus the demonstrations of songs sung at the last Seoul show (a record, not a prediction).
const props = defineProps<{ kintex?: boolean }>()
const byTitle = Object.fromEntries(songs.map((s) => [s.title, s]))
const guides = cheerVideos.filter((v) => v.kind === 'guide')
const allDemos = cheerVideos.filter((v) => v.kind === 'demo')
const demos = props.kintex ? allDemos.filter((v) => sungAt(v.song!).seoul) : allDemos
const list = [...guides, ...demos]
const staples = guides.flatMap((v) => v.chapters!).filter((c) => isStaple(c.title)).length

// a chapter button re-mounts that video's player at the chapter's start
const jump = reactive<Record<string, { at: number; n: number }>>({})
const play = (v: CheerVideo, at: number) => { jump[v.id] = { at, n: (jump[v.id]?.n ?? 0) + 1 } }

// '봤어요' marks, kept in this browser and shared by both pages
const KEY = 'custo-cheer-seen'
const seen = ref<Set<string>>(new Set())
onMounted(() => { try { seen.value = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) } catch { /* ignore */ } })
function mark(id: string) {
  const s = new Set(seen.value)
  if (s.has(id)) s.delete(id); else s.add(id)
  seen.value = s
  try { localStorage.setItem(KEY, JSON.stringify([...s])) } catch { /* ignore */ }
}
const doneN = computed(() => list.filter((v) => seen.value.has(v.id)).length)
const page = (t?: string) => (t && byTitle[t] ? withBase(`/discography/${byTitle[t].id}`) : undefined)
const read = (t?: string) => (t ? byTitle[t]?.read : undefined)
</script>

<template>
  <section class="cg" aria-labelledby="cheer">
    <header class="cg-head">
      <p class="eb">LEARN FROM THE MEMBERS</p>
      <h2 id="cheer">{{ kintex ? '킨텍스 예습: 공식 응원 영상' : '공식 응원 영상으로 예습하기' }} <Ico class="h-ico" n="megaphone" duo size="0.85em" /></h2>
      <p class="lead">
        <template v-if="kintex">곡 소개 2편, 약 {{ minutes(guides) }}분이면 위의 ‘거의 매번 부른 곡’ {{ staples }}곡을 모두 만나요. 지난 서울 공연에서 부른 곡의 응원 시범도 함께 모았어요.</template>
        <template v-else>어디서 소리를 내고 펜라이트를 흔드는지 멤버들이 직접 보여줘요. 공식 유튜브 영상 {{ list.length }}편, 모두 보면 약 {{ minutes(list) }}분이에요.</template>
      </p>
      <p class="prog" role="status"><span class="bar" aria-hidden="true"><i :style="{ width: `${(doneN / list.length) * 100}%` }" /></span><span>{{ list.length }}편 중 <b>{{ doneN }}편</b> 봤어요{{ doneN === list.length ? ' · 예습 완료!' : '' }}</span></p>
    </header>

    <h3 class="sub"><i aria-hidden="true">1</i> 먼저 곡 소개 {{ guides.length }}편</h3>
    <div class="guides">
      <article v-for="v in guides" :key="v.id" class="card" :class="{ done: seen.has(v.id) }">
        <YtLite :key="`${v.id}-${jump[v.id]?.n ?? 0}`" :id="v.id" :title="v.ko" :start="jump[v.id]?.at" :autoplay="!!jump[v.id]" />
        <div class="ct"><h4>{{ v.ko }}</h4><button type="button" class="mk" :aria-pressed="seen.has(v.id)" :aria-label="`${v.ko} 봤어요`" @click="mark(v.id)"><Ico n="check" size="14" /> 봤어요</button></div>
        <p class="mt">{{ v.date }} · {{ v.len }}</p>
        <p class="nt">{{ v.note }}</p>
        <ul class="chs" :aria-label="`${v.ko} 곡별 바로 재생`">
          <li v-for="c in v.chapters" :key="c.title">
            <button type="button" :class="{ st: isStaple(c.title) }" :aria-label="`${c.title} 소개부터 재생, ${clockOf(c.at)}`" @click="play(v, c.at)">
              <time>{{ clockOf(c.at) }}</time><b :lang="jaLang(c.title)">{{ c.title }}</b><small v-if="isStaple(c.title)">{{ sungAt(c.title).n }}/{{ sungAt(c.title).of }}</small>
            </button>
          </li>
        </ul>
      </article>
    </div>
    <p class="key"><span class="kdot" aria-hidden="true" /> 보라색 숫자는 세트리스트가 공개된 {{ sungAt('ラブトレ').of }}개 공연 중 부른 횟수예요. 곡을 누르면 그 부분부터 재생돼요.</p>

    <h3 class="sub"><i aria-hidden="true">2</i> {{ kintex ? '서울에서 부른 곡의 응원 시범' : '한 곡씩 응원 시범' }} {{ demos.length }}편</h3>
    <div class="demos">
      <article v-for="v in demos" :key="v.id" class="card" :class="{ done: seen.has(v.id) }">
        <YtLite :id="v.id" :title="`${v.song} — ${v.ko}`" />
        <div class="ct">
          <h4><component :is="page(v.song) ? 'a' : 'span'" :href="page(v.song)" :lang="jaLang(v.song!)">{{ v.song }}</component></h4>
          <button type="button" class="mk" :aria-pressed="seen.has(v.id)" :aria-label="`${v.song} 응원 영상 봤어요`" @click="mark(v.id)"><Ico n="check" size="14" /> 봤어요</button>
        </div>
        <p class="mt">{{ read(v.song) }} · {{ v.len }}</p>
        <p v-if="sungAt(v.song!).seoul && !kintex" class="tag"><Ico n="pin" duo size="13" /> 7/26 서울에서 부른 곡</p>
        <p v-if="v.note" class="nt">{{ v.note }}</p>
      </article>
    </div>

    <p class="foot">
      <template v-if="kintex">킨텍스에서 어떤 곡을 부를지는 아직 몰라요. <a :href="withBase('/live-guide/#cheer')">응원 영상 {{ cheerVideos.length }}편 모두 보기 →</a></template>
      <template v-else>공연장마다 응원 규칙이 다를 수 있어요. 가는 공연의 공지를 먼저 확인해 주세요. <a :href="withBase('/korea/#guide')">1/23 킨텍스 가이드 →</a></template>
    </p>
    <p class="src">출처: CUTIE STREET 공식 YouTube · 곡별 시간은 공식 채널의 고정 댓글 기준</p>
  </section>
</template>

<style scoped>
.cg { margin: 34px 0 26px; color: #2f1a35; }
.eb { margin: 0 !important; font-size: 12px; font-weight: 900; letter-spacing: 0.2em; color: #6d3fb0; }
.cg h2 { margin: 4px 0 0 !important; padding: 0 !important; border: 0 !important; }
.h-ico { vertical-align: -0.1em; color: #6d3fb0; }
.lead { margin: 8px 0 0 !important; font-size: 15px; line-height: 1.65; color: #4d3a55; max-width: 62ch; }
.prog { display: flex; align-items: center; gap: 8px; margin: 12px 0 0 !important; font-size: 13.5px; color: #5a4060; }
.prog b { color: #5b2a86; font-variant-numeric: tabular-nums; }
.bar { width: 140px; height: 8px; border-radius: 999px; background: #ece2f7; overflow: hidden; }
.bar i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #ff6b9d, #8a5bd0); transition: width 0.5s cubic-bezier(.34, 1.56, .64, 1); }
.sub { display: flex; align-items: center; gap: 8px; margin: 22px 0 10px !important; font-size: 17px !important; }
.sub i { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 50%; font: 800 13px/1 'Zen Maru Gothic', sans-serif; color: #fff; background: #6d3fb0; }
.guides, .demos { display: grid; gap: 14px; }
.guides { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
.demos { grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); }
.card { min-width: 0; padding: 12px 12px 14px; border-radius: 22px; background: #fff; box-shadow: inset 0 0 0 1.5px #e9dcf5; transition: background 0.3s, box-shadow 0.3s; }
.card.done { background: #f3fbf7; box-shadow: inset 0 0 0 1.5px #a9dfc8; }
.card :deep(.yt) { margin: 0 0 10px; border-radius: 14px; box-shadow: none; }
.ct { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.ct h4 { margin: 4px 0 0 !important; font-size: 15.5px; line-height: 1.4; min-width: 0; overflow-wrap: anywhere; }
.ct h4 a { color: #2f1a35 !important; text-decoration: underline; text-decoration-color: #d5bdf0; text-underline-offset: 3px; }
.ct h4 a:hover { color: #5b2a86 !important; }
.mk { flex: none; display: inline-flex; align-items: center; gap: 4px; min-height: 32px; padding: 4px 11px; border-radius: 999px; font-size: 12.5px; font-weight: 800; color: #5a4060; background: #f5eff9; border: 1.5px solid #dccbed; }
.mk[aria-pressed='true'] { color: #fff; background: #17714f; border-color: #17714f; }
.mt, .nt, .tag { margin: 2px 0 0 !important; font-size: 12.5px; line-height: 1.5; color: #6a4f70; }
.nt { margin-top: 6px !important; font-size: 13.5px; color: #4d3a55; }
.tag { display: flex; align-items: center; gap: 4px; margin-top: 6px !important; font-weight: 700; color: #1f4fa8; }
.chs { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 12px 0 0 !important; padding: 0 !important; }
.chs li { margin: 0 !important; min-width: 0; }
.chs button { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 5px 11px; border-radius: 12px; text-align: left; font-size: 13px; color: #2f1a35; background: #fbf8fd; border: 1.5px solid #e6d9f2; transition: border-color 0.2s, background 0.2s; }
.chs button:hover { border-color: #8a5bd0; background: #f5eefc; }
.chs time { font: 700 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace; color: #8a2a55; }
.chs b { overflow-wrap: anywhere; }
.chs small { padding: 2px 6px; border-radius: 999px; font: 800 11px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; color: #fff; background: #6d3fb0; }
.key, .foot, .src { margin: 10px 0 0 !important; font-size: 13px; line-height: 1.6; color: #5a4060; }
.kdot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #6d3fb0; }
.foot { margin-top: 16px !important; }
.foot a { font-weight: 800; color: #5b2a86 !important; }
.src { margin-top: 4px !important; font-size: 12px; color: #6a4f70; }
@media (max-width: 760px) { .guides { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { .bar i, .card, .chs button { transition: none; } }
</style>
