<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { songById } from '../data/songs'
import { songNicks, notOurs, nickWords } from '../data/songNicks'
import { karaokeFor } from '../data/karaoke'
import { lyrics, noLyrics, lyricName, melonSong, KIND, LYRICS_CHECKED, type Lyric } from '../data/lyrics'

// '큐티스트리트 가사 · 프리큐큐 가사 · 귀엽기만 하면 안되나요 발음 / 일본어' (Naver·Google suggestions, 2026-12-23) — links to Melon's
// licensed lyrics, which spell most Japanese songs out in Hangul. No lyric text on this page (copyright).
const q = ref('')
const norm = (s: string) => s.toLowerCase().replace(/[\s\-‐・·、。！？!?♡「」]/g, '')
const hay = (l: Lyric) => { const s = songById[l.song]; return norm([l.ko ?? '', s.title, s.read, s.meaning, nickWords(l.song)].join(' ')) }
const hit = (l: Lyric) => !q.value || hay(l).includes(norm(q.value))
const ko = computed(() => lyrics.filter((l) => l.ko && hit(l)))
const ja = computed(() => lyrics.filter((l) => !l.ko && hit(l)))
const tj = (l: Lyric) => karaokeFor(l.song).find((k) => !!k.ko === !!l.ko)?.tj
const GROUPS = computed(() => [{ id: 'ko', h: '한국어 버전', list: ko.value }, { id: 'ja', h: '일본어 원곡', list: ja.value }].filter((g) => g.list.length))
</script>

<template>
  <div class="ly">
    <label class="ly-q"><Ico n="search" size="20" /><span class="sr">곡 이름으로 찾기</span><input v-model="q" type="search" placeholder="곡 이름이나 별명 (예: 앞머리)" autocomplete="off" /></label>
    <p class="ly-note">누르면 멜론의 곡 페이지에서 가사를 볼 수 있어요. 가사는 저작권이 있어서 여기에 옮겨 적지 않아요.</p>

    <section v-for="g in GROUPS" :key="g.id" :aria-labelledby="`ly-${g.id}`">
      <h2 :id="`ly-${g.id}`">{{ g.h }} <small>{{ g.list.length }}곡</small></h2>
      <ul>
        <li v-for="l in g.list" :key="l.melon" :style="{ '--g': songById[l.song].grad[0] }">
          <a class="go" :href="melonSong(l.melon)" target="_blank" rel="noopener">
            <span class="nm"><b :lang="l.ko || /^[\x20-\x7e♡]+$/.test(lyricName(l)) ? undefined : 'ja'">{{ lyricName(l) }}</b><small v-if="l.ko" lang="ja">{{ songById[l.song].title }}</small><small v-else>{{ songById[l.song].read }}</small></span>
            <span class="k" :class="l.kind">{{ KIND[l.kind] }}</span>
          </a>
          <a class="st" :href="withBase(`/discography/${l.song}`)" :aria-label="`${lyricName(l)} 곡 정보`">곡 정보<template v-if="tj(l)"> · TJ {{ tj(l) }}</template></a>
        </li>
      </ul>
    </section>
    <p v-if="!GROUPS.length" class="none" role="status">찾는 곡이 없어요. 일본어 제목이나 한글 발음으로도 찾아보세요.</p>

    <section v-if="!q || !GROUPS.length" class="nk" aria-labelledby="ly-nick">
      <h2 id="ly-nick">제목이 기억 안 날 때</h2>
      <p class="ly-note">한국 팬들이 자주 검색하는 말로 곡을 찾아 드려요.</p>
      <ul>
        <li v-for="n in songNicks" :key="n.song" :style="{ '--g': songById[n.song].grad[0] }">
          <p class="say">{{ n.say.join(' · ') }}</p>
          <a class="to" :href="withBase(`/discography/${n.song}`)"><b :lang="n.ko ? undefined : 'ja'">{{ n.ko ?? songById[n.song].title }}</b></a>
          <p class="why">{{ n.why }}</p>
        </li>
        <li class="no">
          <p class="say">{{ notOurs.say }}</p>
          <a class="to" :href="withBase(notOurs.href)"><b>큐스토 노래가 아니에요</b></a>
          <p class="why">{{ notOurs.why }}</p>
        </li>
      </ul>
    </section>

    <p class="ly-src">{{ LYRICS_CHECKED.replace(/-/g, '.') }} 멜론 기준 · 아직 멜론에 가사가 없는 곡: <template v-for="(s, i) in noLyrics" :key="s.id"><template v-if="i"> · </template><a :href="withBase(`/discography/${s.id}`)" :lang="s.title === 'TREASURES' ? undefined : 'ja'">{{ s.title }}</a></template></p>
    <p class="ly-more"><a :href="withBase('/karaoke/')">노래방 번호 보기 →</a><a :href="withBase('/live-guide/#cheer')">공식 응원 영상 보기 →</a></p>
  </div>
</template>

<style scoped>
.ly { color: #2f1a35; }
.ly-q { display: flex; align-items: center; gap: 10px; min-height: 54px; padding: 0 18px; border-radius: 18px; background: #fff; border: 1.5px solid #e0a9c1; color: #a33366; }
.ly-q:focus-within { border-color: #c92f69; box-shadow: 0 0 0 3px #ffd9e7; }
.ly-q input { flex: 1; min-width: 0; min-height: 50px; border: 0; outline: 0; background: transparent; font-size: 16px; color: #2f1a35; }
.ly-q input::placeholder { color: #735779; opacity: 1; }
.ly-note { margin: 10px 2px 0 !important; font-size: 14px; line-height: 1.65; color: #5a4060; }
h2 { margin: 28px 0 8px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; }
h2 small { font-size: 14px; color: #6a4f70; }
.ly ul { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; grid-template-columns: 1fr 1fr; gap: 0 32px; }
.ly li { margin: 0 !important; padding: 10px 0 6px 14px; position: relative; border-bottom: 1.5px solid #f1dce7; }
.ly li::before { content: ''; position: absolute; left: 0; top: 16px; bottom: 14px; width: 4px; border-radius: 4px; background: var(--g); }
.go { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; color: #2f1a35 !important; text-decoration: none !important; }
.go:hover b { color: #b5164f; text-decoration: underline; }
.nm { min-width: 0; }
.nm b { display: block; font-size: 16.5px; line-height: 1.4; overflow-wrap: anywhere; }
.nm small { display: block; font-size: 13px; line-height: 1.4; color: #6a4f70; }
.k { flex: none; padding: 4px 11px; border-radius: 999px; background: #f3ecf8; color: #5b3585; font-size: 12.5px; font-weight: 800; }
.k.ko { background: #ffe1ec; color: #98164a; }
.k.all { background: #dff3ec; color: #0d5c48; }
.k.ja { background: #f2eef1; color: #5a4060; }
.st { display: inline-flex; align-items: center; min-height: 28px; font-size: 13px; font-weight: 700; color: #a33366 !important; text-decoration: none !important; }
.st:hover { text-decoration: underline !important; }
.none { font-size: 15px; }
.nk li { padding: 14px 0 14px 14px; }
.nk .say { margin: 0 !important; font-size: 14px; line-height: 1.5; font-weight: 700; color: #6a4f70; }
.nk .to { display: inline-flex; align-items: center; min-height: 34px; font-size: 17px; line-height: 1.4; color: #a33366 !important; text-decoration: none !important; }
.nk .to:hover { text-decoration: underline !important; }
.nk .why { margin: 0 !important; font-size: 14px; line-height: 1.6; color: #5a4060; }
.nk .no { --g: #b9a9bd; }
.ly-src { margin: 26px 0 0 !important; font-size: 13px; line-height: 1.8; color: #6a4f70; }
.ly-more { display: flex; flex-wrap: wrap; gap: 4px 22px; margin: 8px 0 0 !important; }
.ly-more a { display: inline-flex; align-items: center; min-height: 40px; font-size: 15px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 760px) { .ly ul { grid-template-columns: 1fr; } }
</style>
