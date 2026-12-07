#!/usr/bin/env node
// When did each page's text last change? (#319) Run after a build: hashes the title and the visible text of every page in
// docs/.vitepress/dist and, where the hash differs from loop/lastmod.json, sets that page's date to today (JST). The sitemap
// (config.ts) reads the file, so commit it with the change it describes. Countdowns (D-12, 12:34:56) don't count as a change.
//   node loop/lastmod.mjs            # update
//   node loop/lastmod.mjs --check    # only print what would change
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const root = new URL('..', import.meta.url)
const dist = new URL('docs/.vitepress/dist/', root)
const file = new URL('loop/lastmod.json', root)
const old = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10)
const urls = [...readFileSync(new URL('sitemap.xml', dist), 'utf8').matchAll(/<loc>https?:\/\/[^/]+\/([^<]*)<\/loc>/g)].map((m) => m[1])
const out = {}, changed = []
for (const p of urls.sort()) {
  const html = readFileSync(new URL(p === '' || p.endsWith('/') ? `${p}index.html` : `${p}.html`, dist), 'utf8')
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html
  const text = ((html.match(/<title>([^<]*)/)?.[1] ?? '') + ' ' + main.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' '))
    .replace(/D-\d+/g, 'D').replace(/\d+:\d\d:\d\d/g, '').replace(/\s+/g, ' ')
  const h = createHash('sha1').update(text).digest('hex').slice(0, 12)
  if (old[p]?.h === h) { out[p] = old[p]; continue }
  let d = today
  if (!old[p] && process.argv.includes('--seed')) { // first run only: the page file's last commit
    const md = `docs/${p === '' || p.endsWith('/') ? `${p}index` : p}.md`
    d = execFileSync('git', ['log', '-1', '--format=%cs', '--', md], { cwd: root, encoding: 'utf8' }).trim() || today
  }
  out[p] = { d, h }; changed.push(`${p || '(home)'} ${d}`)
}
console.log(`${urls.length} pages, ${changed.length} changed`)
if (changed.length && changed.length < 30) console.log('  ' + changed.join('\n  '))
if (!process.argv.includes('--check')) writeFileSync(file, JSON.stringify(out, null, 1) + '\n')
