<script setup lang="ts">
import { withBase } from 'vitepress'
import { jaLang } from '../theme/lang'
import { TOYOSU_SET, FINAL_SET, finalSongs, finalSlots, type SetSong } from '../data/setlist'
import { songs } from '../data/songs'

// The first one-man (2025-02-02, 豊洲PIT — data/setlist.ts TOYOSU_SET) next to the arena tour final above it on /cutie-land/:
// twelve songs then, twenty-seven on 11/29. Each row says whether it premiered that day and where it came in the final.
const byTitle = Object.fromEntries(songs.map((x) => [x.title, x]))
const pad = (n: number) => String(n).padStart(2, '0')
const parts = (t: string) => t.split(/(「[^」]+」)/).filter(Boolean)
const row = (x: SetSong) => ({
  ...x,
  page: byTitle[x.title]?.id,
  premiere: !x.again && TOYOSU_SET.premiere.includes(x.title),
  slots: finalSlots(x.title),
})
const main = TOYOSU_SET.songs.map(row)
const encore = TOYOSU_SET.encore.map(row)
const titles = new Set([...main, ...encore].map((x) => x.title))
const kept = [...titles].filter((t) => finalSlots(t).length > 0).length
const groups = [
  { id: 'main', name: '본편', rows: main },
  { id: 'encore', name: '앙코르', rows: encore },
]
const d = (iso: string) => iso.replaceAll('-', '.')
</script>

<template>
  <section class="fo" aria-labelledby="first-oneman">
    <h2 id="first-oneman">시작은 여기서: 첫 단독 세트리스트 <Ico class="h-ico" n="music" duo size="0.85em" /></h2>
    <p class="fo-lead">{{ d(TOYOSU_SET.date) }} <span lang="ja">{{ TOYOSU_SET.venue }}</span> — 데뷔 반년 만의 첫 원맨 라이브예요. 그때 {{ main.length + encore.length }}곡이었던 무대가 {{ d(FINAL_SET.date) }} 아레나 투어 파이널에선 {{ finalSongs.length }}곡이 됐어요.</p>
    <ul class="fo-stats">
      <li>본편 <b>{{ main.length }}</b>곡 + 앙코르 <b>{{ encore.length }}</b>곡</li>
      <li>이날 처음 공개한 신곡 <b>{{ TOYOSU_SET.premiere.length }}</b>곡</li>
      <li>파이널에서도 부른 곡 <b>{{ kept }}</b> / {{ titles.size }}곡</li>
    </ul>

    <div class="fo-body">
      <div class="fo-groups">
        <section v-for="g in groups" :key="g.id" class="fo-g" :aria-labelledby="'fo-' + g.id">
          <h3 :id="'fo-' + g.id">{{ g.name }}</h3>
          <ol :start="g.rows[0].n">
            <li v-for="r in g.rows" :key="r.n">
              <component :is="r.page ? 'a' : 'div'" class="row" :href="r.page ? withBase('/discography/' + r.page) : undefined">
                <span class="no" aria-hidden="true">{{ pad(r.n) }}</span>
                <span class="tt">
                  <b :lang="jaLang(r.title)">{{ r.title }}</b>
                  <span v-if="r.premiere || r.again || r.slots.length" class="chips">
                    <span v-if="r.premiere" class="chip new">신곡 첫 공개</span>
                    <span v-if="r.again" class="chip">이날 두 번째</span>
                    <span v-if="r.slots.length && !r.again" class="chip fin">파이널 {{ r.slots.map(pad).join(' · ') }}번</span>
                  </span>
                </span>
                <span v-if="r.page" class="go" aria-hidden="true">→</span>
              </component>
            </li>
          </ol>
        </section>
      </div>
      <div class="fo-side">
        <YtLite :id="TOYOSU_SET.video" title="【全曲LIVE映像】CUTIE STREET 1stワンマンライブ -CROSS STREET- Live at 豊洲PIT(2025/2/2)" />
        <ul class="fo-notes">
          <li v-for="(n, i) in TOYOSU_SET.notes" :key="i"><template v-for="(x, j) in parts(n)" :key="j"><span v-if="x[0] === '「'" :lang="jaLang(x)">{{ x }}</span><template v-else>{{ x }}</template></template></li>
        </ul>
      </div>
    </div>

    <p class="fo-src">
      출처: <a :href="TOYOSU_SET.src" target="_blank" rel="noopener">소속사 ASOBISYSTEM 보도자료 (2025.02.03)</a> · 영상은 공식 유튜브의 전곡 라이브 영상이에요.
    </p>
  </section>
</template>

<style scoped>
.fo { margin-top: 2.5rem; }
.fo .h-ico { vertical-align: -0.1em; color: #c92f69; }
.fo-lead { margin: 0.4rem 0 0.8rem; color: #5a3f5f; }
.fo-stats { display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none; padding: 0; margin: 0 0 1rem; }
.fo-stats li { margin: 0; padding: 0.3rem 0.7rem; border-radius: 999px; background: #fdeef4; color: #6b2547; font-size: 0.84rem; }
.fo-stats b { color: #a3245a; }
.fo-body { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 900px) { .fo-body { grid-template-columns: 1fr 1fr; align-items: start; } }
.fo-groups { display: grid; gap: 1rem; }
.fo-g { border: 1px solid #f1d3e0; border-radius: 16px; padding: 0.8rem; background: #fff; }
.fo-g h3 { margin: 0 0 0.5rem !important; font-size: 0.95rem; color: #6b2547; }
.fo-g ol { list-style: none; padding: 0; margin: 0; }
.fo-g li { margin: 0 0 0.35rem; }
.row { display: flex; align-items: flex-start; gap: 0.6rem; padding: 0.45rem 0.55rem; border-radius: 10px; color: inherit; text-decoration: none; min-height: 44px; }
a.row:hover, a.row:focus-visible { background: #fdeef4; }
.no { flex: none; font: 800 0.8rem/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; color: #a3245a; padding-top: 0.1rem; }
.tt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.1rem; }
.tt b { font-size: 0.95rem; color: #3a2340; overflow-wrap: anywhere; }
.chips { display: flex; flex-wrap: wrap; gap: 0.25rem; margin-top: 0.15rem; }
.chip { display: inline-flex; align-items: center; font-size: 0.7rem; padding: 0.08rem 0.45rem; border-radius: 999px; background: #f6eef8; color: #57406a; }
.chip.new { background: #fde3ee; color: #a3245a; font-weight: 700; }
.chip.fin { background: #efe8fb; color: #4c2f8f; }
.go { flex: none; color: #a3245a; padding-top: 0.1rem; }
.fo-side :deep(.yt) { margin-top: 0; }
.fo-notes { margin: 0 0 0.4rem; padding-left: 1.1rem; color: #4a3350; }
.fo-notes li { margin: 0.25rem 0; }
.fo-src { margin: 0.8rem 0 0; font-size: 0.8rem; color: #6d5570; }
.fo-src a { color: #a3245a; }
</style>
