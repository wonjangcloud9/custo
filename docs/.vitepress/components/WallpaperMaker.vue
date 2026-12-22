<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { withBase } from 'vitepress'
import { members, memberById, colorKo } from '../data/members'
import { oshi, loadOshi } from '../theme/oshi'
import { deliver } from '../theme/card'
import { LOOKS, paint, wallpaperFonts, type Look } from '../theme/wallpaper'

// '사노 아이카 · 하루카 · 에미루 · 미유 · 카나 · 아야노 배경화면' are Google suggestions (2026-12-23). Photos of the members are not ours
// to hand out, so this draws wallpapers from their colours and names. ?m=<id> opens a member (linked from the profile pages).
const pick = ref('')
const cvs = ref<HTMLCanvasElement[]>([])
const state = ref<{ look: Look | ''; s: '' | 'busy' | 'saved' | 'shared' | 'failed' }>({ look: '', s: '' })
const label = () => (pick.value ? memberById[pick.value].ko : '큐스토 8명')
const redraw = () => cvs.value.forEach((c, i) => paint(c, LOOKS[i].id, pick.value, 0.4))
function choose(id: string) { pick.value = id; redraw() }
onMounted(async () => {
  loadOshi()
  const q = new URLSearchParams(location.search).get('m') ?? ''
  pick.value = memberById[q] ? q : memberById[oshi.value] ? oshi.value : ''
  await nextTick(); redraw()
  await wallpaperFonts(); redraw()
})
async function save(look: Look) {
  if (state.value.s === 'busy') return
  state.value = { look, s: 'busy' }
  let s: typeof state.value.s = 'failed'
  try {
    await wallpaperFonts()
    const cv = document.createElement('canvas'); paint(cv, look, pick.value)
    const blob = await new Promise<Blob | null>((r) => cv.toBlob(r, 'image/png'))
    if (blob) { const r = await deliver(blob, `cutiestreet-${pick.value || 'all'}-${look}.png`, `${label()} 배경화면`); s = r === 'cancelled' ? '' : r }
  } catch { /* reported on the button */ }
  state.value = { look, s }
  setTimeout(() => { if (state.value.s === s) state.value = { look: '', s: '' } }, 2200)
}
const text = (l: Look) => (state.value.look !== l ? '배경화면 저장' : { '': '배경화면 저장', busy: '만드는 중…', saved: '저장했어요', shared: '보냈어요', failed: '만들지 못했어요' }[state.value.s])
</script>

<template>
  <div class="wp">
    <div class="who" role="group" aria-label="멤버 고르기">
      <button type="button" :aria-pressed="pick === ''" @click="choose('')"><i class="all" aria-hidden="true" />8명 모두</button>
      <button v-for="m in members" :key="m.id" type="button" :aria-pressed="pick === m.id" @click="choose(m.id)"><i :style="{ background: m.color }" aria-hidden="true" />{{ m.ko.split(' ')[1] }}</button>
    </div>
    <p class="now" aria-live="polite">{{ pick ? `${memberById[pick].ko} · 멤버 컬러 ${colorKo[memberById[pick].colorName]}` : '여덟 멤버의 컬러를 모두 담았어요' }}</p>

    <ul class="looks">
      <li v-for="(l, i) in LOOKS" :key="l.id">
        <div class="phone">
          <canvas :ref="(el) => { if (el) cvs[i] = el as HTMLCanvasElement }" width="576" height="1248" role="img" :aria-label="`${label()} 배경화면 미리보기 — ${l.t}`" />
          <span class="clock" :class="{ dark: l.id !== 'sea' }" aria-hidden="true">8:01</span>
        </div>
        <b>{{ l.t }}</b><small>{{ l.d }}</small>
        <button type="button" class="save" :disabled="state.s === 'busy'" :aria-label="`${l.t} ${text(l.id)}`" @click="save(l.id)"><Ico :n="state.look === l.id && (state.s === 'saved' || state.s === 'shared') ? 'check' : 'download'" size="17" />{{ text(l.id) }}</button>
      </li>
    </ul>

    <section class="tip" aria-labelledby="wp-tip">
      <h2 id="wp-tip">배경화면으로 쓰려면</h2>
      <ul>
        <li>휴대폰에서는 공유 창이 열려요. '이미지 저장'을 고른 뒤 사진첩에서 배경화면으로 지정해 주세요.</li>
        <li>크기는 1440×3120이라 요즘 휴대폰 화면을 꽉 채워요. 시계 자리는 비워 뒀어요.</li>
        <li>멤버 사진 대신 이름과 멤버 컬러로 직접 그린 팬 디자인이에요. 공식 이미지는 <a :href="withBase('/members/')">멤버 페이지</a>의 공식 SNS에서 만나보세요.</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.wp { color: #2f1a35; }
.who { display: flex; flex-wrap: wrap; gap: 8px; }
.who button { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 999px; background: #fff; border: 1.5px solid #e9cfdc; color: #2f1a35; font-size: 15px; font-weight: 700; }
.who button[aria-pressed='true'] { background: #3a2340; border-color: #3a2340; color: #fff; }
.who i { width: 14px; height: 14px; border-radius: 50%; box-shadow: 0 0 0 2px #fff; }
.who .all { background: conic-gradient(#FFC93C, #FF4757, #3CCFA8, #4A90D9, #FF9F43, #5DC8F5, #A06CD5, #FF6B9D, #FFC93C); }
.now { margin: 14px 2px 0 !important; font-size: 15px; color: #5a4060; }
.looks { list-style: none; margin: 18px 0 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; max-width: 940px; }
.looks li { margin: 0 !important; display: flex; flex-direction: column; }
.phone { position: relative; margin-bottom: 14px; padding: 7px; border-radius: 42px; background: #1d1424; box-shadow: 0 34px 50px -34px rgba(42, 16, 48, 0.7); }
.phone canvas { display: block; width: 100%; height: auto; aspect-ratio: 1440 / 3120; border-radius: 35px; background: #f3e4ec; }
.clock { position: absolute; left: 0; right: 0; top: 11%; text-align: center; font-size: 52px; line-height: 1; font-weight: 600; letter-spacing: -0.02em; color: #fff; opacity: 0.92; pointer-events: none; }
.clock.dark { color: #2a1030; opacity: 0.8; }
.looks b { font-size: 18px; line-height: 1.4; }
.looks small { font-size: 14px; color: #6a4f70; }
.save { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; margin-top: 10px; border-radius: 16px; background: #b5164f; color: #fff; font-size: 15px; font-weight: 800; }
.save:hover { background: #981040; }
.save:disabled { opacity: 0.75; }
.tip h2 { margin: 38px 0 6px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 22px !important; }
.tip li { font-size: 15px; line-height: 1.7; }
@media (max-width: 700px) {
  /* swipe through the three phones; the next one peeks in */
  .looks { display: flex; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory; margin: 16px 0 0 !important; padding: 0 0 24px !important; }
  .phone { box-shadow: 0 18px 22px -20px rgba(42, 16, 48, 0.7); }
  .looks li { flex: 0 0 66%; scroll-snap-align: start; }
}
</style>
