<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { jaLang } from '../theme/lang'
import { FINAL_SET, finalSongs, SONG_NOTES } from '../data/setlist'
import { songs } from '../data/songs'
import { cutieLand } from '../data/discography'
import { memberById } from '../data/members'

// The arena tour final's set list as a walk through the park: six blocks in show order, each with what happened on
// stage (data/setlist.ts — the agency's press release). Songs with a page on this site link to it.
const COLORS: Record<string, string> = { gate: '#c2185b', unit: '#b45309', ride: '#0e7c86', mystery: '#4b2a8f', last: '#1d6fb8', encore: '#8a5a00' }
const album = new Set(cutieLand.tracks)
const byTitle = Object.fromEntries(songs.map((s) => [s.title, s]))
const short = (id: string) => memberById[id].ko.split(' ').pop()
const pad = (n: number) => String(n).padStart(2, '0')
// song titles quoted inside the Korean notes get their own lang=ja span (screen-reader voice + Japanese line breaking)
const parts = (t: string) => t.split(/(「[^」]+」)/).filter(Boolean)
const blocks = FINAL_SET.blocks.map((b) => ({
  ...b,
  color: COLORS[b.id],
  range: `${pad(b.songs[0].n)}–${pad(b.songs[b.songs.length - 1].n)}`,
  rows: b.songs.map((x) => ({ ...x, page: byTitle[x.title]?.id, read: byTitle[x.title]?.read, note: SONG_NOTES[x.title], album: album.has(x.title) })),
}))
const total = finalSongs.length
const encore = FINAL_SET.blocks.find((b) => b.id === 'encore')!.songs.length
const units = finalSongs.filter((x) => x.unit).length
const albumCount = new Set(finalSongs.filter((x) => album.has(x.title)).map((x) => x.title)).size
const onlyAlbum = ref(false)
const letter = { ...FINAL_SET.letter, m: memberById[FINAL_SET.letter.member] }
const announce = { ...FINAL_SET.announce, m: memberById[FINAL_SET.announce.member] }
</script>

<template>
  <section id="setlist" class="sl" aria-labelledby="sl-h">
    <header class="sl-head">
      <div>
        <p class="sl-kicker">TOUR FINAL · 2026.11.29 <span lang="ja" class="nb">IGアリーナ</span></p>
        <h3 id="sl-h">파이널 세트리스트 <Ico n="music" duo /></h3>
      </div>
      <div class="sl-count"><b>{{ total }}</b><span>곡</span></div>
    </header>
    <p class="sl-lead">아이치 파이널에서 부른 {{ total }}곡을 공연 순서 그대로 따라가 보세요. 소속사 보도자료에 실린 공식 세트리스트예요.</p>
    <ul class="sl-stats">
      <li>본편 <b>{{ total - encore }}</b>곡 + 앙코르 <b>{{ encore }}</b>곡</li>
      <li>유닛 무대 <b>{{ units }}</b>곡</li>
      <li>
        <button type="button" class="sl-toggle" :aria-pressed="onlyAlbum" @click="onlyAlbum = !onlyAlbum">
          <Ico n="disc" duo size="15" /><span>앨범 수록곡 <b>{{ albumCount }}</b>곡 {{ onlyAlbum ? '표시 중' : '찾아보기' }}</span>
        </button>
      </li>
    </ul>

    <div class="sl-blocks" :class="{ only: onlyAlbum }">
      <section v-for="b in blocks" :key="b.id" class="blk" :style="{ '--bc': b.color }" :aria-labelledby="'sl-' + b.id">
        <h4 :id="'sl-' + b.id"><span class="sign">{{ b.name }}</span><small>{{ b.range }}</small></h4>
        <p class="note"><template v-for="(x, i) in parts(b.note)" :key="i"><span v-if="x[0] === '「'" :lang="jaLang(x)">{{ x }}</span><template v-else>{{ x }}</template></template></p>
        <ol :start="b.rows[0].n">
          <li v-for="r in b.rows" :key="r.n" :class="{ album: r.album }">
            <component :is="r.page ? 'a' : 'div'" class="row" :href="r.page ? withBase('/discography/' + r.page) : undefined">
              <span class="no" aria-hidden="true">{{ pad(r.n) }}</span>
              <span class="tt">
                <b :lang="jaLang(r.title)">{{ r.title }}</b>
                <small v-if="r.read">{{ r.read }}</small>
                <small v-else-if="r.note" class="memo">{{ r.note }}</small>
                <span v-if="r.unit || r.album || r.again" class="chips">
                  <span v-if="r.unit" class="chip"><i v-for="id in r.unit" :key="id" class="dot" :style="{ background: memberById[id].color }" aria-hidden="true" />{{ r.unit.map(short).join(' · ') }}</span>
                  <span v-if="r.again" class="chip">한 번 더</span>
                  <span v-if="r.album" class="chip alb"><Ico n="disc" size="12" /> 앨범 수록</span>
                </span>
              </span>
              <span v-if="r.page" class="go" aria-hidden="true">→</span>
            </component>
          </li>
        </ol>
      </section>
    </div>

    <div class="sl-after">
      <figure class="q" :style="{ '--mc': letter.m.color }">
        <figcaption><Ico n="heart" duo size="15" /> 앙코르 · {{ short(letter.member) }}가 읽은 편지에서</figcaption>
        <blockquote>
          <p lang="ja">{{ letter.ja }}</p>
          <p class="ko">{{ letter.ko }}</p>
        </blockquote>
      </figure>
      <figure class="q" :style="{ '--mc': announce.m.color }">
        <figcaption><Ico n="megaphone" duo size="15" /> 모든 곡이 끝난 뒤 · {{ short(announce.member) }}의 발표</figcaption>
        <blockquote>
          <p lang="ja">{{ announce.ja }}</p>
          <p class="ko">{{ announce.ko }}</p>
        </blockquote>
        <a class="q-link" :href="withBase('/asia-tour/')">첫 아시아 투어 2027 보러 가기 →</a>
      </figure>
    </div>

    <p class="sl-src">
      출처: <a :href="FINAL_SET.src" target="_blank" rel="noopener">ASOBISYSTEM 보도자료 (PR TIMES · 2026.11.29) ↗</a>
      · 11/29 아이치 공연의 세트리스트예요. 다른 날 공연은 곡 구성이 다를 수 있어요.
    </p>
  </section>
</template>

<style scoped>
.sl { margin: 18px 0 8px; padding: 22px 22px 18px; border-radius: 28px; color: #3a2340;
  background: radial-gradient(90% 60% at 100% 0, #fff1d6 0, transparent 60%), linear-gradient(180deg, #fffaf4, #fff4f9); border: 1.5px solid #f1d4e1; }
.sl-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.sl-kicker { margin: 0 !important; font-size: 11px; font-weight: 800; letter-spacing: 0.12em; color: #a33366; }
.sl-kicker .nb { white-space: nowrap; }
.sl-head h3 { margin: 2px 0 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 22px !important; color: #3a2340; }
.sl-head h3 .ico { color: #c2306a; }
.sl-count { display: flex; align-items: baseline; gap: 3px; white-space: nowrap; }
.sl-count b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 38px; line-height: 1; color: #c2185b; font-variant-numeric: tabular-nums; }
.sl-count span { font-size: 13px; font-weight: 800; color: #735779; }
.sl-lead { margin: 8px 0 12px !important; font-size: 14.5px; line-height: 1.65; color: #5a4060; }
.sl-stats { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 16px !important; padding: 0 !important; }
.sl-stats li { margin: 0 !important; display: inline-flex; align-items: center; min-height: 36px; padding: 0 14px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3d6e4; font-size: 13px; font-weight: 700; color: #5a4060; }
.sl-stats li b { margin: 0 2px; color: #c2185b; font-variant-numeric: tabular-nums; }
.sl-stats li:has(.sl-toggle) { padding: 0; background: none; box-shadow: none; }
.sl-toggle { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1.5px solid #c2185b; background: #fff; color: #a3154d; font: inherit; font-weight: 800; cursor: pointer; transition: background 0.2s, color 0.2s; }
.sl-toggle b { color: inherit !important; }
.sl-toggle[aria-pressed='true'] { background: #c2185b; color: #fff; --ico-fill: rgba(255, 255, 255, 0.3); }
.sl-toggle:active { scale: 0.97; }

.sl-blocks { display: grid; gap: 14px; }
.blk { padding: 14px 14px 8px; border-radius: 20px; background: #fff; box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--bc) 22%, white); }
.blk h4 { display: flex; align-items: center; gap: 8px; margin: 0 !important; padding: 0 !important; font-size: 13px !important; line-height: 1.4; }
.blk .sign { display: inline-block; padding: 3px 12px; border-radius: 999px; background: var(--bc); color: #fff; font-weight: 800; letter-spacing: 0.02em; }
.blk h4 small { font-size: 12px; font-weight: 800; color: var(--bc); font-variant-numeric: tabular-nums; letter-spacing: 0.04em; }
.blk .note { margin: 8px 2px 6px !important; font-size: 13px; line-height: 1.65; color: #5a4060; }
.blk .note span { white-space: nowrap; } /* a quoted title stays in one piece (lang=ja would let it break between any two kana) */
.blk ol { position: relative; list-style: none; margin: 0 !important; padding: 0 !important; }
/* the route: a dotted line through the number tokens */
.blk ol::before { content: ''; position: absolute; left: 22px; top: 24px; bottom: 24px; border-left: 2px dotted color-mix(in srgb, var(--bc) 45%, white); transform-origin: top; }
.blk li { margin: 0 !important; }
.row { position: relative; display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; align-items: center; gap: 10px; min-height: 48px; padding: 6px; border-radius: 14px; color: inherit !important; text-decoration: none !important; transition: background 0.18s; }
a.row:hover, a.row:focus-visible { background: color-mix(in srgb, var(--bc) 8%, white); }
.no { position: relative; z-index: 1; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #fff; border: 2px solid var(--bc); color: var(--bc); font-size: 12.5px; font-weight: 800; font-variant-numeric: tabular-nums; transition: background 0.2s, color 0.2s; }
.tt { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; min-width: 0; }
.tt b { font-size: 15px; font-weight: 800; line-height: 1.4; color: #2f1c36; overflow-wrap: anywhere; }
.tt small { font-size: 12px; font-weight: 600; color: #735779; }
.tt small.memo { flex-basis: 100%; line-height: 1.55; }
.chips { display: flex; flex-wrap: wrap; gap: 4px; flex-basis: 100%; }
.chip { display: inline-flex; align-items: center; gap: 4px; padding: 1px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 700; line-height: 1.6; background: color-mix(in srgb, var(--bc) 9%, white); color: color-mix(in srgb, var(--bc) 78%, #201028); }
.chip .dot { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 0 1px rgba(40, 16, 48, 0.2); }
.chip .dot + .dot { margin-left: -2px; }
.go { font-weight: 800; color: var(--bc); opacity: 0.55; transition: translate 0.18s, opacity 0.18s; }
a.row:hover .go, a.row:focus-visible .go { translate: 3px 0; opacity: 1; }
/* 'album tracks' view: their tokens fill in, the other rows go quiet */
.only li.album .no { background: var(--bc); color: #fff; }
.only li.album .row { background: color-mix(in srgb, var(--bc) 7%, white); }
.only li:not(.album) .tt b { font-weight: 500; color: #5a4060; }

.sl-after { display: grid; gap: 12px; margin-top: 16px; }
.q { margin: 0; padding: 14px 16px; border-radius: 18px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3d6e4, inset 5px 0 0 var(--mc); }
.q figcaption { display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 800; color: #a33366; }
.q blockquote { margin: 6px 0 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; background: none !important; box-shadow: none !important; color: inherit; }
.q blockquote p { margin: 0 !important; font-size: 14.5px; line-height: 1.7; color: #2f1c36; }
.q blockquote p[lang='ja'] { font-weight: 700; }
.q blockquote .ko { margin-top: 4px !important; font-size: 13.5px; color: #5a4060; }
.q-link { display: inline-flex; align-items: center; min-height: 36px; margin-top: 4px; font-size: 13.5px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.q-link:hover { text-decoration: underline !important; }
.sl-src { margin: 14px 2px 0 !important; font-size: 12.5px; line-height: 1.7; color: #735779; }
.sl-src a { color: #a33366 !important; font-weight: 700; }

@media (min-width: 860px) {
  .sl-blocks { display: block; columns: 2; column-gap: 14px; }
  .blk { break-inside: avoid; margin-bottom: 14px; }
  .sl-after { grid-template-columns: 1fr 1fr; align-items: start; }
}
@media (max-width: 520px) {
  .sl { padding: 16px 12px 14px; border-radius: 22px; }
  .sl-head h3 { font-size: 19px !important; }
  .sl-count b { font-size: 32px; }
  .blk { padding: 12px 8px 6px; }
  .blk h4, .blk .note { margin-left: 6px !important; margin-right: 6px !important; }
}
/* each number token grows in as its row scrolls into view; the dotted route draws with the block */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .no { animation: sl-pop linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }
    .blk ol::before { animation: sl-draw linear both; animation-timeline: view(); animation-range: entry 10% cover 45%; }
  }
}
@keyframes sl-pop { from { scale: 0.55; } to { scale: 1; } }
@keyframes sl-draw { from { scale: 1 0; } to { scale: 1 1; } }
</style>
