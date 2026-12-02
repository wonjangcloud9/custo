<script setup lang="ts">
import { withBase } from 'vitepress'
import { jaLang } from '../theme/lang'
import { SEOUL_SET, finalSlots, type SeoulSong } from '../data/setlist'
import { songs } from '../data/songs'
import { memberById } from '../data/members'

// The last Seoul one-man's set list (2026-07-26, from the agency's press release — data/setlist.ts SEOUL_SET), so fans
// going to KINTEX on 1/23 can see what was sung last time. Songs with a page here link to it; Korean versions keep the
// Korean title first; how many were also sung at the arena tour final is one stat line (a hint, not a prediction).
const byTitle = Object.fromEntries(songs.map((x) => [x.title, x]))
const short = (id: string) => memberById[id].ko.split(' ').pop()
const pad = (n: number) => String(n).padStart(2, '0')
const parts = (t: string) => t.split(/(「[^」]+」)/).filter(Boolean)
const row = (x: SeoulSong) => ({ ...x, page: byTitle[x.title]?.id, inFinal: finalSlots(x.title).length > 0 })
const main = SEOUL_SET.songs.map(row)
const encore = SEOUL_SET.encore.map(row)
const all = [...main, ...encore]
const koCount = all.filter((x) => x.ko).length
const unitCount = all.filter((x) => x.unit).length
const finalCount = new Set(all.filter((x) => x.inFinal).map((x) => x.title)).size
const groups = [
  { id: 'main', name: '본편', rows: main },
  { id: 'encore', name: '앙코르', rows: encore },
]
</script>

<template>
  <section class="ks" aria-labelledby="seoul-setlist">
    <h2 id="seoul-setlist">지난 서울 공연 세트리스트 <Ico class="h-ico" n="music" duo size="0.85em" /></h2>
    <p class="ks-lead">킨텍스 가기 전에 예습해요. 2026.07.26 {{ SEOUL_SET.venue }} — 7월 서울 단독 공연 둘째 날에 부른 {{ all.length }}곡이에요. 이틀 동안 약 4,000명이 함께했어요.</p>
    <ul class="ks-stats">
      <li>본편 <b>{{ main.length }}</b>곡 + 앙코르 <b>{{ encore.length }}</b>곡</li>
      <li>한국어 버전 <b>{{ koCount }}</b>곡</li>
      <li>유닛 무대 <b>{{ unitCount }}</b>곡</li>
      <li>11/29 아레나 투어 파이널에서도 부른 곡 <b>{{ finalCount }}</b>곡</li>
    </ul>

    <div class="ks-groups">
      <section v-for="g in groups" :key="g.id" class="ks-g" :aria-labelledby="'ks-' + g.id">
        <h3 :id="'ks-' + g.id">{{ g.name }}</h3>
        <ol :start="g.rows[0].n">
          <li v-for="r in g.rows" :key="r.n">
            <component :is="r.page ? 'a' : 'div'" class="row" :href="r.page ? withBase('/discography/' + r.page) : undefined">
              <span class="no" aria-hidden="true">{{ pad(r.n) }}</span>
              <span class="tt">
                <b v-if="r.ko" lang="ko">{{ r.ko }}</b>
                <b v-else :lang="jaLang(r.title)">{{ r.title }}</b>
                <small v-if="r.ko" lang="ja">{{ r.title }} 한국어 ver.</small>
                <span v-if="r.ko || r.unit || r.again" class="chips">
                  <span v-if="r.ko" class="chip kr">KR 한국어</span>
                  <span v-if="r.unit" class="chip"><i v-for="id in r.unit" :key="id" class="dot" :style="{ background: memberById[id].color }" aria-hidden="true" />{{ r.unit.map(short).join(' · ') }}</span>
                  <span v-if="r.again" class="chip">이날 두 번째</span>
                </span>
              </span>
              <span v-if="r.page" class="go" aria-hidden="true">→</span>
            </component>
          </li>
        </ol>
      </section>
    </div>

    <ul class="ks-notes">
      <li v-for="(n, i) in SEOUL_SET.notes" :key="i"><template v-for="(x, j) in parts(n)" :key="j"><span v-if="x[0] === '「'" :lang="jaLang(x)">{{ x }}</span><template v-else>{{ x }}</template></template></li>
    </ul>
    <p class="ks-src">
      출처: <a :href="SEOUL_SET.src" target="_blank" rel="noopener">소속사 ASOBISYSTEM 보도자료 (2026.07.26)</a> · 7/25 첫날 세트리스트는 공개되지 않았어요. 1/23 킨텍스 세트리스트는 공연 전엔 알 수 없어요.
    </p>
  </section>
</template>

<style scoped>
.ks :deep(.h-ico), .ks .h-ico { vertical-align: -0.1em; color: #c92f69; }
.ks-lead { margin: 0.4rem 0 0.8rem; color: #5a3f5f; }
.ks-stats { display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none; padding: 0; margin: 0 0 1rem; }
.ks-stats li { margin: 0; padding: 0.3rem 0.7rem; border-radius: 999px; background: #fdeef4; color: #6b2547; font-size: 0.84rem; }
.ks-stats b { color: #a3245a; }
.ks-groups { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 900px) { .ks-groups { grid-template-columns: 2fr 1fr; align-items: start; } .ks-g:first-child ol { columns: 2; column-gap: 0.8rem; } }
.ks-g { border: 1px solid #f1d3e0; border-radius: 16px; padding: 0.8rem; background: #fff; }
.ks-g h3 { margin: 0 0 0.5rem !important; font-size: 0.95rem; color: #6b2547; }
.ks-g ol { list-style: none; padding: 0; margin: 0; }
.ks-g li { margin: 0 0 0.35rem; break-inside: avoid; }
.row { display: flex; align-items: flex-start; gap: 0.6rem; padding: 0.45rem 0.55rem; border-radius: 10px; color: inherit; text-decoration: none; min-height: 44px; }
a.row:hover, a.row:focus-visible { background: #fdeef4; }
.no { flex: none; font: 800 0.8rem/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; color: #a3245a; padding-top: 0.1rem; }
.tt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.1rem; }
.tt b { font-size: 0.95rem; color: #3a2340; overflow-wrap: anywhere; }
.tt small { font-size: 0.76rem; color: #6d5570; }
.chips { display: flex; flex-wrap: wrap; gap: 0.25rem; margin-top: 0.15rem; }
.chip { display: inline-flex; align-items: center; gap: 0.2rem; font-size: 0.7rem; padding: 0.08rem 0.45rem; border-radius: 999px; background: #f6eef8; color: #57406a; }
.chip.kr { background: #e8eefb; color: #1f4fa8; font-weight: 700; }
.dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.dot + .dot { margin-left: -3px; }
.go { flex: none; color: #a3245a; padding-top: 0.1rem; }
.ks-notes { margin: 1rem 0 0.4rem; padding-left: 1.1rem; color: #4a3350; }
.ks-notes li { margin: 0.25rem 0; }
.ks-src { margin: 0.4rem 0 0; font-size: 0.8rem; color: #6d5570; }
.ks-src a { color: #a3245a; }
</style>
