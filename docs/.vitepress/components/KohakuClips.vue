<script setup lang="ts">
import { kohakuClips, clipUrl } from '../data/kohakuClips'
</script>

<template>
  <ul class="kc">
    <li v-for="c in kohakuClips" :key="c.id">
      <a :href="clipUrl(c)" target="_blank" rel="noopener">
        <span class="th"><img :src="`https://i.ytimg.com/vi/${c.id}/mqdefault.jpg`" alt="" width="320" height="180" loading="lazy" /><i>{{ c.len }}</i></span>
        <small>{{ c.when }}</small>
        <b>{{ c.name }}</b>
        <span class="sg" lang="ja">「{{ c.song }}」</span>
        <span class="ds">{{ c.ko }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.kc { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 16px 0 0 !important; padding: 0 !important; }
.kc li { margin: 0 !important; min-width: 0; }
.kc a { display: flex; flex-direction: column; gap: 1px; color: #3a2340 !important; text-decoration: none !important; font-size: 13px; line-height: 1.5; }
.th { position: relative; display: block; margin-bottom: 7px; border-radius: 14px; overflow: hidden; background: #f6e9ee; aspect-ratio: 16 / 9; }
.th img { width: 100%; height: 100%; object-fit: cover; display: block; }
.th i { position: absolute; right: 7px; bottom: 7px; padding: 1px 7px; border-radius: 7px; font-style: normal; font-size: 11.5px; font-weight: 700; color: #fff; background: rgba(30, 12, 28, 0.85); }
.kc small { font-size: 12px; font-weight: 700; color: #a3122c; }
.kc b { font-size: 15px; font-weight: 900; }
.kc a:hover b { text-decoration: underline; }
.kc a:focus-visible { outline: 3px solid #b3122f; outline-offset: 3px; border-radius: 14px; }
.sg { color: #5a4060; }
.ds { color: #735779; }
@media (max-width: 760px) {
  .kc { grid-template-columns: 1fr; gap: 14px; }
  .kc a { display: grid; grid-template-columns: 132px 1fr; column-gap: 12px; align-content: start; }
  .th { grid-row: 1 / span 4; margin: 0; align-self: start; }
}
</style>
