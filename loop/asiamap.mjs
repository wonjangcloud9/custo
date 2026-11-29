// Renders the static East Asia map behind the /asia-tour/ route → docs/public/art/asia-tour-map.svg
// (land only; stops, route and labels are drawn live on top by AsiaTour.vue with the same projection).
// Projection must match AsiaTour.vue: Mercator, 106°E–148°E across an 800-wide box, top edge 42°N → 800×574.
//   x = K·λ + TX,  y = TY − K·ln(tan(π/4 + φ/2))   (λ, φ in radians)
import { geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import { createRequire } from 'module'
import { writeFileSync } from 'fs'
const require = createRequire(import.meta.url)
const land = require('world-atlas/land-50m.json')
const rad = Math.PI / 180
const W = 800, LON0 = 106, LON1 = 148, LAT1 = 42, LAT0 = 16
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * rad) / 2))
const K = W / ((LON1 - LON0) * rad)
const TX = -K * LON0 * rad, TY = K * merc(LAT1)
const H = Math.round(TY - K * merc(LAT0))
const p = geoMercator().scale(K).translate([TX, TY]).rotate([0, 0]).center([0, 0]).clipExtent([[-2, -2], [W + 2, H + 2]])
const d = geoPath(p).digits(1)(feature(land, land.objects.land))
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="#f6e2ee" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`
writeFileSync(new URL('../docs/public/art/asia-tour-map.svg', import.meta.url), svg)
console.log('asia-tour-map.svg', svg.length, 'bytes', { W, H, K: +K.toFixed(3), TX: +TX.toFixed(3), TY: +TY.toFixed(3) })
for (const [n, ll] of Object.entries({ yokohama: [139.63, 35.46], taipei: [121.45, 25.06], hongkong: [114.17, 22.3], seoul: [126.98, 37.57] })) console.log(n, p(ll).map((v) => +v.toFixed(1)))
