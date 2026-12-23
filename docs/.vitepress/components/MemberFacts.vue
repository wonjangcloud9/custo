<script setup lang="ts">
import { withBase } from 'vitepress'
import { members } from '../data/members'

// Quick answers to what Korean fans type (큐스토 맏언니 · 막내 · 나이순 · 멤버 키, autocomplete 2026-12-23) — all from members.ts.
const first = (m: (typeof members)[number]) => m.ko.split(' ')[1]
const byAge = [...members].sort((a, b) => a.birthday.localeCompare(b.birthday))
const byHeight = [...members].sort((a, b) => b.height - a.height)
const born = (m: (typeof members)[number]) => `${m.birthday.replaceAll('-', '.')}생`
const FACTS = [
  { q: '맏언니', m: byAge[0], a: born(byAge[0]) },
  { q: '막내', m: byAge[byAge.length - 1], a: born(byAge[byAge.length - 1]) },
  { q: '키가 가장 큰 멤버', m: byHeight[0], a: `${byHeight[0].height}cm` },
  { q: '키가 가장 작은 멤버', m: byHeight[byHeight.length - 1], a: `${byHeight[byHeight.length - 1].height}cm` },
]
</script>

<template>
  <div class="mf">
    <dl>
      <div v-for="f in FACTS" :key="f.q" :style="{ '--mc': f.m.color }"><dt>{{ f.q }}</dt><dd><a :href="withBase(`/members/${f.m.id}`)">{{ first(f.m) }}</a><small>{{ f.a }}</small></dd></div>
    </dl>
    <p class="ord"><b>나이순</b><template v-for="(m, i) in byAge" :key="m.id"><span class="o" :style="{ '--mc': m.color }"><i aria-hidden="true" />{{ first(m) }} <small>{{ m.birthday.slice(2, 4) }}년생</small></span><span v-if="i < byAge.length - 1" class="gt" aria-hidden="true">›</span></template></p>
  </div>
</template>

<style scoped>
.mf { margin: 14px 0 18px; }
.mf dl { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 0 !important; }
.mf dl > div { padding: 14px 16px; border-radius: 18px; background: color-mix(in srgb, var(--mc) 12%, white); border: 1.5px solid color-mix(in srgb, var(--mc) 45%, white); }
.mf dt { margin: 0; font-size: 12.5px; font-weight: 700; color: #5a4060; }
.mf dd { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; margin: 4px 0 0; }
.mf dd a { display: inline-block; min-height: 24px; font-size: 19px; font-weight: 900; color: #2f1a35; text-decoration: none; }
.mf dd a:hover { text-decoration: underline; }
.mf dd small { font-size: 13px; color: #5a4060; font-variant-numeric: tabular-nums; }
.ord { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 12px 2px 0 !important; font-size: 14px; color: #2f1a35; }
.ord > b { margin-right: 4px; }
.o { display: inline-flex; align-items: center; gap: 5px; font-weight: 700; white-space: nowrap; }
.o i { width: 10px; height: 10px; border-radius: 50%; background: var(--mc); }
.o small { font-size: 12px; font-weight: 500; color: #735779; }
.gt { color: #a98bb0; }
@media (max-width: 700px) { .mf dl { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
