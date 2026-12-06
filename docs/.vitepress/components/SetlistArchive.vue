<script setup lang="ts">
import { computed, ref, nextTick, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { jaLang } from '../theme/lang'
import { SET_ARCHIVE, type ArchiveShow, type SetSong } from '../data/setlist'
import { songs } from '../data/songs'
import { memberById } from '../data/members'

// Every show with a verified set list (data/setlist.ts SET_ARCHIVE): pick one to read it song by song, and the table below
// shows which songs came back show after show. Sources are the agency's press releases, and one OTOTOY report.
const byTitle = Object.fromEntries(songs.map((x) => [x.title, x]))
const pad = (n: number) => String(n).padStart(2, '0')
// 「quoted titles」 and bare Japanese names (ぴあアリーナMM, 日本武道館) become their own spans so they get lang=ja
const parts = (t: string) => t.split(/(「[^」]+」|[ぁ-ゖァ-ヺー一-龯々]+[A-Za-z]*)/).filter(Boolean)
const short = (id: string) => memberById[id].ko.split(' ').pop()
type Row = SetSong & { ko?: string }

const cur = ref(SET_ARCHIVE[0].id)
const show = computed(() => SET_ARCHIVE.find((x) => x.id === cur.value)!)
const row = (s: ArchiveShow, x: Row) => ({
  ...x,
  page: byTitle[x.title]?.id,
  premiere: !x.again && s.premiere.includes(x.title),
  mash: s.mashup?.[x.title],
})
const groups = computed(() => [
  { id: 'main', name: '본편', rows: show.value.main.map((x) => row(show.value, x)) },
  { id: 'encore', name: '앙코르', rows: show.value.encore.map((x) => row(show.value, x)) },
])
const total = (s: ArchiveShow) => s.main.length + s.encore.length

const tabs = ref<HTMLButtonElement[]>([])
const root = ref<HTMLElement>()
// deep link from the journey page and elsewhere: /cutie-land/#set-pia opens that show's tab and scrolls here
onMounted(async () => {
  const id = location.hash.match(/^#set-([\w-]+)/)?.[1]
  if (!id || !SET_ARCHIVE.some((x) => x.id === id)) return
  cur.value = id
  await nextTick()
  root.value?.scrollIntoView({ block: 'start' })
})
const move = async (d: number) => {
  const i = SET_ARCHIVE.findIndex((x) => x.id === cur.value)
  const n = (i + d + SET_ARCHIVE.length) % SET_ARCHIVE.length
  cur.value = SET_ARCHIVE[n].id
  await nextTick(); tabs.value[n]?.focus()
}

// song × show table: positions per show; most-sung first, then by first appearance
const table = (() => {
  const m = new Map<string, { title: string; at: number[][]; first: number }>()
  SET_ARCHIVE.forEach((s, si) => {
    for (const x of [...s.main, ...s.encore]) {
      if (!m.has(x.title)) m.set(x.title, { title: x.title, at: SET_ARCHIVE.map(() => []), first: si * 100 + x.n })
      m.get(x.title)!.at[si].push(x.n)
    }
  })
  return [...m.values()]
    .map((r) => ({ ...r, count: r.at.filter((a) => a.length).length, page: byTitle[r.title]?.id }))
    .sort((a, b) => b.count - a.count || a.first - b.first)
})()
const allShows = table.filter((r) => r.count === SET_ARCHIVE.length).length
const showAll = ref(false)
const visible = computed(() => (showAll.value ? table : table.slice(0, 12)))
</script>

<template>
  <section ref="root" class="sa" aria-labelledby="setlist-archive">
    <h2 id="setlist-archive">세트리스트 아카이브 <Ico class="h-ico" n="music" duo size="0.85em" /></h2>
    <p class="sa-lead">첫 단독부터 아레나 파이널까지, 공식 출처로 확인된 {{ SET_ARCHIVE.length }}개 공연이에요. 공연을 골라 곡순을 보고, 아래 출석부에서 어떤 곡이 매번 돌아왔는지 확인해요.</p>

    <div class="sa-tabs" role="tablist" aria-label="공연 선택">
      <button v-for="(s, i) in SET_ARCHIVE" :key="s.id" ref="tabs" type="button" role="tab" class="sa-tab" :id="'sat-' + s.id"
        :aria-selected="cur === s.id" :aria-controls="'sap-' + s.id" :tabindex="cur === s.id ? 0 : -1"
        @click="cur = s.id" @keydown.right.prevent="move(1)" @keydown.left.prevent="move(-1)">
        <small>{{ s.dateLabel }}</small>
        <b>{{ s.name }}</b>
        <span :lang="jaLang(s.venue)">{{ s.venue }} · {{ total(s) }}곡</span>
        <i class="sa-step" aria-hidden="true">{{ i + 1 }}</i>
      </button>
    </div>

    <div class="sa-panel" role="tabpanel" :id="'sap-' + show.id" :aria-labelledby="'sat-' + show.id">
      <ul class="sa-stats">
        <li>본편 <b>{{ show.main.length }}</b>곡 + 앙코르 <b>{{ show.encore.length }}</b>곡</li>
        <li v-if="show.premiere.length">이날 처음 부른 신곡 <b>{{ show.premiere.length }}</b>곡</li>
        <li v-if="show.mashup">이날 한정 매시업 <b>{{ Object.keys(show.mashup).length }}</b>곡</li>
      </ul>
      <div class="sa-body" :class="{ solo: !show.video && !show.notes.length }">
        <div class="sa-groups">
          <section v-for="g in groups" :key="g.id" class="sa-g" :aria-labelledby="'sag-' + show.id + g.id">
            <h3 :id="'sag-' + show.id + g.id">{{ g.name }}</h3>
            <ol :start="g.rows[0]?.n">
              <li v-for="r in g.rows" :key="r.n">
                <component :is="r.page ? 'a' : 'div'" class="row" :href="r.page ? withBase('/discography/' + r.page) : undefined">
                  <span class="no" aria-hidden="true">{{ pad(r.n) }}</span>
                  <span class="tt">
                    <b v-if="r.ko" lang="ko">{{ r.ko }}</b>
                    <b v-else :lang="jaLang(r.title)">{{ r.title }}</b>
                    <small v-if="r.ko" lang="ja">{{ r.title }} 한국어 ver.</small>
                    <small v-if="r.mash">매시업: <span lang="ja">{{ r.mash.join(' × ') }}</span></small>
                    <span v-if="r.premiere || r.again || r.ko || r.unit || r.mash" class="chips">
                      <span v-if="r.premiere" class="chip new">신곡 첫 무대</span>
                      <span v-if="r.mash" class="chip new">이날 한정</span>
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
        <div v-if="show.video || show.notes.length" class="sa-side">
          <YtLite v-if="show.video" :key="show.video" :id="show.video" :title="show.videoTitle" />
          <ul class="sa-notes">
            <li v-for="(n, i) in show.notes" :key="show.id + i"><template v-for="(x, j) in parts(n)" :key="j"><span v-if="jaLang(x)" lang="ja">{{ x }}</span><template v-else>{{ x }}</template></template></li>
          </ul>
        </div>
      </div>
      <p class="sa-src">
        출처: <a :href="show.src" target="_blank" rel="noopener">{{ show.srcLabel }}</a>
        <template v-if="show.more"> · <a :href="show.more.href.startsWith('#') ? show.more.href : withBase(show.more.href)">{{ show.more.label }} →</a></template>
      </p>
    </div>

    <h3 id="setlist-attendance" class="sa-h3">곡별 출석부</h3>
    <p class="sa-lead2">{{ SET_ARCHIVE.length }}개 공연에서 부른 곡은 모두 {{ table.length }}곡이에요. {{ SET_ARCHIVE.length }}개 공연 모두 무대에 오른 곡은 <b>{{ allShows }}</b>곡이에요. 숫자는 그 공연의 곡 순서예요.</p>
    <div class="sa-scroll" tabindex="0" role="region" aria-labelledby="setlist-attendance">
      <table class="sa-table">
        <thead>
          <tr>
            <th scope="col">곡</th>
            <th v-for="s in SET_ARCHIVE" :key="s.id" scope="col"><abbr :title="s.dateLabel + ' ' + s.venue">{{ s.short }}</abbr></th>
            <th scope="col">횟수</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in visible" :key="r.title" :class="{ all: r.count === SET_ARCHIVE.length }">
            <th scope="row">
              <a v-if="r.page" :href="withBase('/discography/' + r.page)" :lang="jaLang(r.title)">{{ r.title }}</a>
              <span v-else :lang="jaLang(r.title)">{{ r.title }}</span>
            </th>
            <td v-for="(a, si) in r.at" :key="si" :class="{ on: a.length }">
              <span v-if="a.length">{{ a.map(pad).join('·') }}</span>
              <span v-else class="sr">안 부름</span>
            </td>
            <td class="cnt">{{ r.count }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <button v-if="table.length > 12" type="button" class="sa-more" :aria-expanded="showAll" @click="showAll = !showAll">
      {{ showAll ? '접기' : `나머지 ${table.length - 12}곡 더 보기` }}
    </button>
    <p class="sa-src">세트리스트가 공식으로 공개된 공연만 모았어요. 2026년 3월 서울 첫 단독과 5월 고베 GLION ARENA 공연은 공식 출처에서 전체 곡순을 찾지 못했어요.</p>
  </section>
</template>

<style scoped>
.sa { margin-top: 2.5rem; scroll-margin-top: calc(var(--vp-nav-height, 64px) + 12px); }
.sa .h-ico { vertical-align: -0.1em; color: #c92f69; }
.sa-lead, .sa-lead2 { margin: 0.4rem 0 0.8rem; color: #5a3f5f; }
.sa-lead2 b { color: #a3245a; }
.sa-tabs { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(170px, 1fr); gap: 0.5rem; overflow-x: auto; padding: 0.2rem 0.1rem 0.6rem; scroll-snap-type: x proximity; }
.sa-tab { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 0.15rem; text-align: left; padding: 0.7rem 0.8rem 0.7rem 2.4rem; border: 1px solid #f1d3e0; border-radius: 14px; background: #fff; color: #3a2340; cursor: pointer; scroll-snap-align: start; min-height: 44px; }
.sa-tab small { font: 700 0.72rem/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; color: #a3245a; }
.sa-tab b { font-size: 0.88rem; line-height: 1.35; }
.sa-tab span { font-size: 0.74rem; color: #6d5570; }
.sa-step { position: absolute; left: 0.7rem; top: 0.75rem; width: 1.3rem; height: 1.3rem; border-radius: 50%; display: grid; place-items: center; font: 800 0.7rem/1 system-ui; font-style: normal; background: #fdeef4; color: #a3245a; }
.sa-tab:hover { border-color: #e7a9c3; }
.sa-tab[aria-selected='true'] { background: linear-gradient(135deg, #b01f5c, #6d3fb0); border-color: transparent; color: #fff; box-shadow: 0 10px 24px -14px rgba(120, 30, 90, 0.8); }
.sa-tab[aria-selected='true'] small, .sa-tab[aria-selected='true'] span { color: #fff; }
.sa-tab[aria-selected='true'] .sa-step { background: #fff; color: #a3245a; }
.sa-tab:focus-visible { outline: 3px solid #c92f69; outline-offset: 2px; }
.sa-panel { margin-top: 0.4rem; }
.sa-stats { display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none; padding: 0; margin: 0 0 1rem; }
.sa-stats li { margin: 0; padding: 0.3rem 0.7rem; border-radius: 999px; background: #fdeef4; color: #6b2547; font-size: 0.84rem; }
.sa-stats b { color: #a3245a; }
.sa-body { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 900px) {
  .sa-body { grid-template-columns: 1fr 1fr; align-items: start; }
  .sa-body.solo { grid-template-columns: 1fr; }
  .sa-body.solo .sa-g:first-child ol { columns: 2; column-gap: 0.8rem; }
  .sa-side { position: sticky; top: calc(var(--vp-nav-height, 64px) + 12px); }
}
.sa-groups { display: grid; gap: 1rem; }
.sa-g { border: 1px solid #f1d3e0; border-radius: 16px; padding: 0.8rem; background: #fff; }
.sa-g h3 { margin: 0 0 0.5rem !important; font-size: 0.95rem; color: #6b2547; }
.sa-g ol { list-style: none; padding: 0; margin: 0; }
.sa-g li { margin: 0 0 0.35rem; break-inside: avoid; }
.row { display: flex; align-items: flex-start; gap: 0.6rem; padding: 0.45rem 0.55rem; border-radius: 10px; color: inherit; text-decoration: none; min-height: 44px; }
a.row:hover, a.row:focus-visible { background: #fdeef4; }
.no { flex: none; font: 800 0.8rem/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; color: #a3245a; padding-top: 0.1rem; }
.tt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.1rem; }
.tt b { font-size: 0.95rem; color: #3a2340; overflow-wrap: anywhere; }
.tt small { font-size: 0.76rem; color: #6d5570; }
.chips { display: flex; flex-wrap: wrap; gap: 0.25rem; margin-top: 0.15rem; }
.chip { display: inline-flex; align-items: center; gap: 0.2rem; font-size: 0.7rem; padding: 0.08rem 0.45rem; border-radius: 999px; background: #f6eef8; color: #57406a; }
.chip.new { background: #fde3ee; color: #a3245a; font-weight: 700; }
.chip.kr { background: #e8eefb; color: #1f4fa8; font-weight: 700; }
.dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.dot + .dot { margin-left: -3px; }
.go { flex: none; color: #a3245a; padding-top: 0.1rem; }
.sa-side :deep(.yt) { margin-top: 0; }
.sa-notes { margin: 0 0 0.4rem; padding-left: 1.1rem; color: #4a3350; }
.sa-notes li { margin: 0.25rem 0; }
.sa-src { margin: 0.8rem 0 0; font-size: 0.8rem; color: #6d5570; }
.sa-src a { color: #a3245a; }
.sa-h3 { margin: 2rem 0 0.2rem !important; font-size: 1.1rem; color: #3a2340; }
.sa-scroll { overflow-x: auto; border: 1px solid #f1d3e0; border-radius: 16px; background: #fff; }
.sa-scroll:focus-visible { outline: 3px solid #c92f69; outline-offset: 2px; }
.sa-table { width: 100%; border-collapse: collapse; margin: 0; display: table; font-size: 0.84rem; }
.sa-table th, .sa-table td { border: 0; border-bottom: 1px solid #f6e3ec; padding: 0.45rem 0.5rem; text-align: center; white-space: nowrap; background: transparent; }
.sa-table thead th { font-size: 0.72rem; color: #6b2547; background: #fdf4f8; position: sticky; top: 0; }
.sa-table abbr { text-decoration: none; cursor: help; }
.sa-table tbody th { text-align: left; white-space: normal; min-width: 9.5rem; font-weight: 600; }
.sa-table tbody th a { color: #3a2340; text-decoration: none; }
.sa-table tbody th a:hover { color: #a3245a; text-decoration: underline; }
.sa-table td.on span { display: inline-block; min-width: 1.9rem; padding: 0.1rem 0.35rem; border-radius: 999px; background: #fde3ee; color: #8f1f4f; font: 700 0.74rem/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; }
.sa-table tr.all td.on span { background: linear-gradient(135deg, #b01f5c, #6d3fb0); color: #fff; }
.sa-table td.cnt { font-weight: 800; color: #a3245a; }
.sa-table tr:last-child th, .sa-table tr:last-child td { border-bottom: 0; }
/* phones: the song column stays put while the shows scroll sideways */
.sa-table tbody th, .sa-table thead th:first-child { position: sticky; left: 0; z-index: 1; background: #fff; box-shadow: 1px 0 0 #f6e3ec; }
.sa-table thead th:first-child { background: #fdf4f8; z-index: 2; }
@media (max-width: 640px) { .sa-table tbody th { min-width: 7.5rem; max-width: 8.5rem; font-size: 0.8rem; } }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sa-more { margin-top: 0.6rem; padding: 0.5rem 1rem; min-height: 44px; border-radius: 999px; border: 1px solid #e7a9c3; background: #fff; color: #a3245a; font-weight: 700; cursor: pointer; }
.sa-more:hover { background: #fdeef4; }
@media (prefers-reduced-motion: reduce) { .sa-tabs { scroll-behavior: auto; } }
</style>
