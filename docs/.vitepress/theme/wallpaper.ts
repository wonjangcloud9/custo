import { members, memberById, onColor } from '../data/members'
import { loadFonts } from './card'

// Phone wallpapers drawn on a canvas: member colours, names and shapes only — no photos, no likenesses (rule 2).
// 1440×3120 (9:19.5) covers current phones. The top ~28% stays quiet for the lock-screen clock.
export const W = 1440, H = 3120
export type Look = 'name' | 'sea' | 'hearts'
export const LOOKS: { id: Look; t: string; d: string }[] = [
  { id: 'name', t: '이름', d: '이름을 화면 가득 크게' },
  { id: 'sea', t: '펜라이트 바다', d: '어두운 객석을 채운 응원봉' },
  { id: 'hearts', t: '하트', d: '아래로 갈수록 커지는 하트' },
]
const GROUP = 'きゅーすと'
const ALL = members.map((m) => m.color)
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const blend = (a: string, b: string, w: number) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * w).toString(16).padStart(2, '0')).join('') }
const alpha = (h: string, a: number) => `rgba(${rgb(h).join(',')},${a})`
const rand = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const FACE = '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif'

export const wallpaperFonts = () => loadFonts(members.map((m) => m.ja + m.kana).join('') + GROUP + 'CUTIESTREET', ['700 400px "Zen Maru Gothic"'])

function heart(g: CanvasRenderingContext2D, x: number, y: number, s: number) {
  g.beginPath(); g.moveTo(x, y + s * 0.46)
  g.bezierCurveTo(x - s * 0.72, y - s * 0.02, x - s * 0.42, y - s * 0.56, x, y - s * 0.2)
  g.bezierCurveTo(x + s * 0.42, y - s * 0.56, x + s * 0.72, y - s * 0.02, x, y + s * 0.46)
  g.fill()
}
/** Letters one under another; the long-vowel mark ー turns upright, as in vertical Japanese. */
function vertical(g: CanvasRenderingContext2D, text: string, x: number, top: number, size: number, step: number) {
  g.font = `700 ${size}px ${FACE}`; g.textAlign = 'center'; g.textBaseline = 'middle'
  ;[...text].forEach((c, i) => {
    const y = top + step * (i + 0.5)
    if (c === 'ー') { g.save(); g.translate(x, y); g.rotate(Math.PI / 2); g.scale(1, -1); g.fillText(c, 0, 0); g.restore() }
    else g.fillText(c, /[ゃゅょっ]/.test(c) ? x + size * 0.1 : x, y)
  })
}

export function paint(cv: HTMLCanvasElement, look: Look, id: string, scale = 1): void {
  cv.width = Math.round(W * scale); cv.height = Math.round(H * scale)
  const g = cv.getContext('2d')
  if (!g) return
  g.scale(scale, scale)
  const m = memberById[id]
  const c = m?.color ?? '#FF6B9D'
  const name = m?.ja ?? GROUP
  const colors = m ? [c] : ALL
  const r = rand(m ? members.indexOf(m) + 7 : 99)
  if (look === 'name') {
    const bg = g.createLinearGradient(0, 0, m ? 0 : W, H)
    if (m) { bg.addColorStop(0, blend(c, '#ffffff', 0.28)); bg.addColorStop(1, c) }
    else ALL.forEach((x, i) => bg.addColorStop(i / 7, blend(x, '#ffffff', 0.18)))
    g.fillStyle = bg; g.fillRect(0, 0, W, H)
    // the name fills the space under the clock
    const top = 900, n = [...name].length, step = (H - top - 130) / n
    g.fillStyle = m ? (onColor(c) === '#fff' ? '#ffffff' : blend(c, '#2a1030', 0.72)) : '#ffffff'
    vertical(g, name, m ? W * 0.56 : W / 2, top, Math.min(step * 0.98, 520), step)
    if (m) { g.globalAlpha = 0.72; const kana = m.kana.replace(/\s/g, ''); vertical(g, kana, W * 0.17, top + 60, 84, 118); g.globalAlpha = 1 }
  } else if (look === 'sea') {
    const base = m ? blend(c, '#0b0613', 0.86) : '#160b22'
    const bg = g.createLinearGradient(0, 0, 0, H)
    bg.addColorStop(0, '#07040d'); bg.addColorStop(0.45, base); bg.addColorStop(1, '#07040d')
    g.fillStyle = bg; g.fillRect(0, 0, W, H)
    // rows of the hall, far to near: each row's lights, then the dark heads of the people holding them
    const ROWS = 9
    for (let row = 0; row < ROWS; row++) {
      const k = row / (ROWS - 1), y = 1560 + k * k * 1180 + k * 420, h = 54 + k * 300, w = 9 + k * 40, gap = 74 + k * 250
      const sticks: [number, number, number, string][] = []
      for (let x = gap * (row % 2 ? 0.1 : 0.55) - gap; x < W + gap; x += gap) sticks.push([x + (r() - 0.5) * gap * 0.35, y + (r() - 0.5) * h * 0.35, (r() - 0.5) * 0.5, colors[Math.floor(r() * colors.length)]])
      g.globalCompositeOperation = 'lighter'
      for (const [x, sy, a, col] of sticks) {
        g.save(); g.translate(x, sy); g.rotate(a)
        const R = h * 0.85, glow = g.createRadialGradient(0, -h * 0.55, 0, 0, -h * 0.55, R)
        glow.addColorStop(0, alpha(col, 0.34)); glow.addColorStop(0.5, alpha(col, 0.09)); glow.addColorStop(1, alpha(col, 0))
        g.fillStyle = glow; g.fillRect(-R, -h * 0.55 - R, R * 2, R * 2); g.restore()
      }
      g.globalCompositeOperation = 'source-over'
      for (const [x, sy, a, col] of sticks) {
        g.save(); g.translate(x, sy); g.rotate(a); g.lineCap = 'round'
        const line = (from: number, to: number, width: number, style: string) => { g.strokeStyle = style; g.lineWidth = width; g.beginPath(); g.moveTo(0, from); g.lineTo(0, to); g.stroke() }
        line(h * 0.3, 0, w * 0.8, '#1b1222')
        line(-h * 0.06, -h, w, col)
        line(-h * 0.12, -h * 0.96, w * 0.42, blend(col, '#ffffff', 0.72))
        g.restore()
      }
      // heads and shoulders, darker towards the front
      g.fillStyle = blend(base, '#050308', 0.35 + k * 0.6)
      const s = gap * 0.3
      for (let x = gap * (row % 2 ? 0.45 : 0.9) - gap; x < W + gap; x += gap) {
        const hy = y + h * 0.42 + (r() - 0.5) * s * 0.4
        g.beginPath(); g.arc(x, hy, s, 0, Math.PI * 2); g.fill()
        g.beginPath(); g.ellipse(x, hy + s * 2.1, s * 1.75, s * 1.25, 0, 0, Math.PI * 2); g.fill()
      }
      g.fillRect(0, y + h * 0.42 + s * 2.1, W, H)
    }
    g.globalCompositeOperation = 'source-over'
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 150px ${FACE}`
    g.shadowColor = m ? c : '#FF6B9D'; g.shadowBlur = 60 * scale
    g.fillStyle = '#ffffff'; g.fillText(name, W / 2, 1180); g.shadowBlur = 0
  } else {
    g.fillStyle = m ? blend(c, '#ffffff', 0.86) : '#fff4f8'; g.fillRect(0, 0, W, H)
    const cols = 9, cell = W / cols
    for (let row = 0; row * cell * 0.9 < H + cell; row++) for (let i = -1; i <= cols; i++) {
      const y = row * cell * 0.9, k = Math.max(0, (y - 620) / (H - 620))
      if (!k) continue
      const col = m ? c : ALL[(i + row + 8) % 8]
      g.fillStyle = m ? blend(c, '#ffffff', 0.5 - k * 0.5) : col
      heart(g, (i + (row % 2 ? 1 : 0.5)) * cell, y, cell * (0.12 + k * 1.12))
    }
  }
}
