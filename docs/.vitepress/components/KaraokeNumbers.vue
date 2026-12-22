<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { songById } from '../data/songs'
import { karaoke, KARAOKE_CHECKED, TJ_SEARCH, KY_SEARCH, type KaraokeSong } from '../data/karaoke'

// 노래방 번호 (#322): 'what do I press' first — big numbers per machine, tap to copy; numbers are in the HTML for search engines.
const GROUPS = [
  { id: 'ko', h: '한국어 버전', list: karaoke.filter((k) => k.ko) },
  { id: 'ja', h: '일본어 원곡', list: karaoke.filter((k) => !k.ko) },
]
const tjN = karaoke.filter((k) => k.tj).length
const kyN = karaoke.filter((k) => k.ky).length
const checked = KARAOKE_CHECKED.replace(/-/g, '.')
const name = (k: KaraokeSong) => k.ko ?? songById[k.song].title

const copied = ref('')
const said = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
async function copy(key: string, text: string, msg: string) {
  try { await navigator.clipboard.writeText(text) } catch { said.value = '복사하지 못했어요'; return }
  copied.value = key
  said.value = msg
  clearTimeout(timer)
  timer = setTimeout(() => { copied.value = ''; said.value = '' }, 1800)
}
const all = computed(() => ['큐티스트리트 노래방 번호', ...GROUPS.flatMap((g) => ['', `[${g.h}]`, ...g.list.map((k) => `${name(k)} — ${[k.tj && `TJ ${k.tj}`, k.ky && `금영 ${k.ky}`].filter(Boolean).join(' / ')}`)]), '', 'https://custo-kr.vercel.app/karaoke/'].join('\n'))
</script>

<template>
  <div class="kr">
    <div class="kr-top">
      <p><b>TJ {{ tjN }}곡</b> · <b>금영 {{ kyN }}곡</b><small>{{ checked }} 두 회사 공식 검색 기준</small></p>
      <button type="button" class="kr-all" @click="copy('all', all, '전체 번호를 복사했어요')"><Ico :n="copied === 'all' ? 'check' : 'link'" size="16" />{{ copied === 'all' ? '복사했어요' : '전체 번호 복사' }}</button>
    </div>
    <p class="sr" role="status">{{ said }}</p>

    <section v-for="g in GROUPS" :key="g.id" :aria-labelledby="`kr-${g.id}`">
      <h2 :id="`kr-${g.id}`">{{ g.h }} <small>{{ g.list.length }}곡</small></h2>
      <ul class="kr-list">
        <li v-for="k in g.list" :key="g.id + k.song" :style="{ '--g': songById[k.song].grad[0] }">
          <div class="kr-t">
            <b :lang="k.ko ? undefined : 'ja'">{{ name(k) }}</b>
            <small v-if="k.ko" lang="ja">{{ songById[k.song].title }}</small>
            <small v-else>{{ songById[k.song].read }}</small>
            <a :href="withBase(`/discography/${k.song}`)" :aria-label="`${name(k)} 곡 이야기`">곡 이야기 →</a>
          </div>
          <template v-for="m in ([['TJ', k.tj], ['금영', k.ky]] as const)" :key="m[0]">
            <button v-if="m[1]" type="button" class="kr-n" :class="{ ok: copied === m[1] }" :aria-label="`${name(k)} ${m[0]} ${m[1]} 복사`" @click="copy(m[1], m[1], `${m[0]} ${m[1]} 복사했어요`)">
              <span>{{ copied === m[1] ? '복사했어요' : m[0] }}</span><b>{{ m[1] }}</b>
            </button>
            <span v-else class="kr-n none"><span>{{ m[0] }}</span><b>아직 없음</b></span>
          </template>
        </li>
      </ul>
    </section>

    <section class="kr-tip" aria-labelledby="kr-tip">
      <h2 id="kr-tip">부르기 전에</h2>
      <ul>
        <li>TJ와 금영은 번호가 서로 달라요. 노래방 기계나 리모컨의 회사 이름을 먼저 확인해 주세요.</li>
        <li>번호를 눌러도 안 나오면 아직 신곡이 업데이트되지 않은 기계일 수 있어요.</li>
        <li>여기 없는 곡은 {{ checked }}에 두 회사 검색에서 나오지 않은 곡이에요. 새로 들어오면 추가할게요.</li>
      </ul>
      <p>직접 확인하기 · <a :href="TJ_SEARCH" target="_blank" rel="noopener">TJ미디어 검색 ↗</a> · <a :href="KY_SEARCH" target="_blank" rel="noopener">금영 검색 ↗</a></p>
      <p><a :href="withBase('/lyrics/')">한국어 가사·한글 발음 찾기 →</a></p>
      <p><a :href="withBase('/live-guide/#cheer')">공식 응원 영상으로 콜 예습하기 →</a></p>
    </section>
  </div>
</template>

<style scoped>
.kr { color: #2f1a35; }
.kr-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.kr-top p { margin: 0 !important; font-size: 17px; }
.kr-top small { display: block; font-size: 13px; color: #6a4f70; }
.kr-all { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 18px; border-radius: 999px; background: #3a2340; color: #fff; font-size: 14px; font-weight: 800; }
h2 { margin: 28px 0 12px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; }
h2 small { font-size: 14px; color: #6a4f70; }
.kr-list { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; gap: 10px; }
.kr-list li { margin: 0 !important; display: grid; grid-template-columns: minmax(0, 1fr) 148px 148px; gap: 10px; align-items: center; padding: 14px 16px; border-radius: 20px; background: linear-gradient(90deg, color-mix(in srgb, var(--g) 16%, #fff), #fff 60%); border: 1.5px solid #f1dce7; }
.kr-t b { display: block; font-size: 18px; line-height: 1.35; overflow-wrap: anywhere; }
.kr-t small { display: block; font-size: 13px; color: #6a4f70; }
.kr-t a { display: inline-block; padding: 5px 0; font-size: 13px; font-weight: 700; color: #a33366 !important; text-decoration: none !important; }
.kr-n { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 64px; border-radius: 14px; background: #fff; border: 1.5px solid #e9bfd2; color: #2f1a35; }
.kr-n span { font-size: 12px; font-weight: 800; color: #a33366; }
.kr-n b { font-size: 25px; line-height: 1.2; font-variant-numeric: tabular-nums; letter-spacing: 0.03em; }
button.kr-n:hover { background: #fff0f6; border-color: #c92f69; }
.kr-n.ok { background: #e4f6ef; border-color: #13866a; }
.kr-n.ok span { color: #0d6650; }
.kr-n.none { background: transparent; border: 1.5px dashed #dcc6d3; }
.kr-n.none span, .kr-n.none b { color: #6d5570; }
.kr-n.none b { font-size: 14px; font-weight: 600; letter-spacing: 0; }
.kr-tip li { margin: 6px 0 !important; }
.kr-tip p { margin: 8px 0 0 !important; font-size: 14px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 640px) {
  .kr-list li { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); padding: 14px; }
  .kr-t { grid-column: 1 / -1; }
}
</style>
