<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { kpopShorts, type KpopShort } from '../data/kpopShorts'
import { memberById } from '../data/members'
import { songById } from '../data/songs'
import { BUILD_TIME } from '../theme/today'

// K-pop challenge Shorts from the official channel: covers of K-pop challenges + K-pop idols dancing
// CUTIE STREET songs. Vertical cards; the player loads only on tap (same facade idea as YtLite).
const tab = ref<'all' | 'cover' | 'collab'>('all')
const who = ref('')
const playing = ref('')
const shown = ref(12)

const list = computed(() => kpopShorts.filter((s) =>
  (tab.value === 'all' || s.kind === tab.value) && (!who.value || s.members.includes(who.value))))
const count = (k: 'cover' | 'collab') => kpopShorts.filter((s) => s.kind === k).length
const artists = new Set(kpopShorts.map((s) => s.artist.replace(/ \(.+\)$/, ''))).size
const latest = kpopShorts[0]

function songLabel(s: KpopShort) {
  const song = songById[s.song]
  return song ? song.title : s.song
}
function songHref(s: KpopShort) {
  return songById[s.song] ? withBase(`/discography/${s.song}`) : ''
}
function md(d: string) {
  const [, m, day] = d.split('-').map(Number)
  return `${m}.${day}`
}
const now = ref(BUILD_TIME) // same value in the server render, the real time after mount (#349: hydration mismatch once a week had passed)
onMounted(() => { now.value = Date.now() })
function isNew(d: string) {
  return now.value - new Date(`${d}T00:00:00+09:00`).getTime() < 7 * 864e5
}
function pick(t: typeof tab.value) { tab.value = t; shown.value = 12 }
function pickMember(id: string) { who.value = who.value === id ? '' : id; shown.value = 12 }
const memberIds = ['risa', 'aika', 'kana', 'ayano', 'emiru', 'miyu', 'nagisa', 'haruka']
</script>

<template>
  <section class="ks" aria-labelledby="kpop">
    <h2 id="kpop">K-pop 챌린지 쇼츠 {{ kpopShorts.length }}편 <Ico class="h-ico" n="film" duo size="0.85em" /></h2>
    <p class="ks-lead">
      큐스트 공식 채널 쇼츠 중 K-pop과 함께한 것만 모았어요.
      큐스트가 춘 K-pop 챌린지 <b>{{ count('cover') }}편</b>, K-pop 아이돌이 큐스트 곡을 함께 춘 쇼츠 <b>{{ count('collab') }}편</b>이에요.
      함께한 팀은 {{ artists }}팀이에요.
    </p>
    <p v-if="isNew(latest.date)" class="ks-new">
      <i>NEW</i> {{ md(latest.date) }} — {{ latest.artist }} 「{{ songLabel(latest) }}」 챌린지가 올라왔어요
    </p>

    <div class="ks-bar" role="group" aria-label="쇼츠 종류">
      <button type="button" :aria-pressed="tab === 'all'" @click="pick('all')">전체 {{ kpopShorts.length }}</button>
      <button type="button" :aria-pressed="tab === 'cover'" @click="pick('cover')">큐스트가 춘 K-pop {{ count('cover') }}</button>
      <button type="button" :aria-pressed="tab === 'collab'" @click="pick('collab')">K-pop 아이돌과 함께 {{ count('collab') }}</button>
    </div>
    <div class="ks-mem" role="group" aria-label="멤버로 고르기">
      <button v-for="id in memberIds" :key="id" type="button" :aria-pressed="who === id"
        :style="{ '--c': memberById[id].color }" @click="pickMember(id)">{{ memberById[id].ko.split(' ')[1] }}</button>
    </div>

    <ul class="ks-grid">
      <li v-for="s in list.slice(0, shown)" :key="s.id" class="ks-card">
        <div class="ks-v">
          <iframe v-if="playing === s.id" :src="`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&loop=1&playlist=${s.id}`"
            :title="`${s.artist} 쇼츠`" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen />
          <button v-else type="button" class="ks-poster" :aria-label="`${s.artist} ${songLabel(s)} 쇼츠 재생`" @click="playing = s.id">
            <img :src="`https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`" alt="" loading="lazy" decoding="async" />
            <span class="ks-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
            <span class="ks-kind" :class="s.kind">{{ s.kind === 'cover' ? 'K-pop 챌린지' : '함께 춤' }}</span>
            <span v-if="isNew(s.date)" class="ks-n">NEW</span>
          </button>
        </div>
        <div class="ks-meta">
          <b>{{ s.artist }}<template v-if="s.who && s.who !== s.artist"> · {{ s.who }}</template></b>
          <span class="ks-song">
            <a v-if="songHref(s)" :href="songHref(s)" lang="ja">{{ songLabel(s) }}</a>
            <template v-else>{{ songLabel(s) }}</template>
            <small>{{ md(s.date) }}</small>
          </span>
          <span v-if="s.members.length" class="ks-dots">
            <i v-for="m in s.members" :key="m" :style="{ background: memberById[m].color }" :title="memberById[m].ko" />
            <small>{{ s.members.length === 8 ? '8명 전원' : s.members.map((m) => memberById[m].ko.split(' ')[1]).join(' · ') }}</small>
          </span>
          <small v-if="s.note" class="ks-note"><JaText :t="s.note" /></small>
          <a class="ks-yt" :href="`https://www.youtube.com/shorts/${s.id}`" target="_blank" rel="noopener">YouTube에서 보기</a>
        </div>
      </li>
    </ul>
    <p v-if="!list.length" class="ks-empty">이 멤버가 나온 쇼츠가 이 종류에는 아직 없어요.</p>
    <div class="ks-more">
      <button v-if="shown < list.length" type="button" @click="shown += 12">더 보기 ({{ list.length - shown }})</button>
      <a href="https://www.youtube.com/@CUTIE_STREET/shorts" target="_blank" rel="noopener">공식 채널 쇼츠 전체 →</a>
    </div>
  </section>
</template>

<style scoped>
.ks { color: #3a2340; }
.ks .h-ico { vertical-align: -0.1em; color: #c92f69; }
.ks-lead { font-size: 14.5px; line-height: 1.7; }
.ks-new { display: inline-flex; align-items: center; gap: 8px; margin: 4px 0 10px !important; padding: 8px 14px; border-radius: 999px; font-size: 13.5px; font-weight: 700;
  background: linear-gradient(100deg, #1a0b2e, #3b1460); color: #fff; box-shadow: 0 0 0 1.5px #ff4fd8, 0 0 18px -4px #ff4fd8; }
.ks-new i { font-style: normal; font-size: 10.5px; font-weight: 900; letter-spacing: 0.12em; padding: 2px 7px; border-radius: 999px; background: #ff4fd8; color: #1a0b2e; }
.ks-bar, .ks-mem { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
.ks-bar button { padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; background: #fff; border: 1.5px solid #f1d4e1; color: #3a2340; }
.ks-bar button[aria-pressed='true'] { background: #3a2340; border-color: #3a2340; color: #fff; }
.ks-mem button { padding: 5px 11px; border-radius: 999px; font-size: 12.5px; font-weight: 700; background: #fff; color: #3a2340; box-shadow: inset 0 0 0 1.5px var(--c); }
.ks-mem button[aria-pressed='true'] { background: var(--c); color: #2a1530; }
.ks-grid { list-style: none; margin: 14px 0 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.ks-card { margin: 0 !important; display: flex; flex-direction: column; gap: 8px; }
.ks-v { position: relative; aspect-ratio: 9 / 16; border-radius: 18px; overflow: hidden; background: #12060f; box-shadow: 0 16px 32px -22px rgba(90, 30, 70, 0.7); }
.ks-v iframe { width: 100%; height: 100%; border: 0; display: block; }
.ks-poster { position: relative; width: 100%; height: 100%; padding: 0; display: block; cursor: pointer; }
.ks-poster img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(.2, .8, .2, 1); }
.ks-poster:hover img { transform: scale(1.05); }
.ks-play { position: absolute; left: 50%; top: 50%; width: 54px; height: 54px; translate: -50% -50%; display: grid; place-items: center; color: #fff; border-radius: 50%; background: rgba(255, 107, 157, 0.92); box-shadow: 0 8px 24px rgba(255, 107, 157, 0.5); }
.ks-play svg { width: 26px; height: 26px; fill: currentColor; margin-left: 3px; }
.ks-kind { position: absolute; left: 8px; top: 8px; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 800; color: #fff; background: rgba(43, 94, 168, 0.92); }
.ks-kind.cover { background: rgba(194, 24, 91, 0.92); }
.ks-n { position: absolute; right: 8px; top: 8px; padding: 3px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 900; letter-spacing: 0.1em; color: #1a0b2e; background: #ff4fd8; box-shadow: 0 0 12px #ff4fd8; }
.ks-meta { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.ks-meta b { font-size: 14px; line-height: 1.35; }
.ks-song { display: flex; align-items: baseline; gap: 8px; font-size: 13px; font-weight: 700; }
.ks-song a { color: #a33366 !important; }
.ks-song small, .ks-dots small, .ks-note { font-size: 12px; color: #6a4f70; font-weight: 600; }
.ks-dots { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; }
.ks-dots i { width: 10px; height: 10px; border-radius: 50%; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12); }
.ks-dots small { margin-left: 4px; }
.ks-yt { font-size: 12px; font-weight: 700; color: #a33366 !important; }
.ks-empty { font-size: 14px; color: #6a4f70; }
.ks-more { display: flex; align-items: center; gap: 12px; margin-top: 14px; flex-wrap: wrap; }
.ks-more button { padding: 10px 18px; border-radius: 999px; background: #3a2340; color: #fff; font-weight: 700; font-size: 13px; }
.ks-more a { margin-left: auto; font-size: 13px; font-weight: 700; color: #a33366 !important; }
@media (max-width: 760px) { .ks-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
@media (prefers-reduced-motion: reduce) { .ks-poster img { transition: none; } }
</style>
