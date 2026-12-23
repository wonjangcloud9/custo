import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { members, colorKo } from './data/members'
import { lyricsFor } from './data/lyrics'
import { songs } from './data/songs'
import { events, toIcs, endMs, startMs } from './data/events'
import { cutieLand, officialUrl, releases } from './data/discography'
import { ASIA_TOUR, STOPS } from './data/asiaTour'
import { karaokeFor } from './data/karaoke'

// Hosting: Vercel, at the domain root (moved from GitHub Pages' /custo/ on 2026-11-22 — gh-pages-redirect/ forwards
// old links). The public address is set here (SITE_HOST in the Vercel project overrides it); the project's first
// address custo-xi.vercel.app redirects to it (vercel.json, which also holds clean URLs and caching).
// when each page's text last changed (loop/lastmod.mjs, run after a build) → <lastmod> in the sitemap, so a crawler can tell
// new pages from unchanged ones: on 2026-12-04 Google knew 33 of 56 pages only by address and had not fetched them (#319)
const LASTMOD: Record<string, { d: string }> = JSON.parse(readFileSync(new URL('../../loop/lastmod.json', import.meta.url), 'utf8'))
// what fans call a song when they don't know its title — data/songNicks.ts has the source of each (#354)
const SONG_TAG: Record<string, string> = { kyuutai: '포켓몬 엔딩곡 · ', purikyukyu: '앞머리 노래 · ', 'cutie-street-no-uta': '자기소개 노래 · ' }
// the Korean title of songs released in a Korean version — what fans here type
const KO_TITLE: Record<string, string> = { 'kawaii-dake': '귀엽기만 하면 안 되나요?', purikyukyu: '프리큐큐', 'cutie-street-no-uta': '큐스토의 노래', kyuutai: '동글동글 동글이' }
const ON_VERCEL = !!process.env.VERCEL // Web Analytics only exists there (theme/index.ts)
const SITE = `https://${process.env.SITE_HOST || 'custo-kr.vercel.app'}/`

// Structured data (schema.org JSON-LD) — only facts already verified in data/members.ts and the official links.
const OFFICIAL = 'https://cutiestreet.asobisystem.com/'
const SAME_AS = ['https://x.com/CUTIE_STREET_', 'https://www.instagram.com/cutie_street_/', 'https://www.youtube.com/@CUTIE_STREET']
const group = {
  '@type': 'MusicGroup', name: 'CUTIE STREET', alternateName: ['きゅーすと', 'キューティーストリート', '큐티스트리트', '큐스트', '큐스토'], url: OFFICIAL, sameAs: SAME_AS, genre: 'J-pop',
  member: members.map((m) => ({ '@type': 'Person', name: m.ja, alternateName: [m.ko, m.en] })),
}
const GROUP_REF = { '@type': 'MusicGroup', name: 'CUTIE STREET', url: OFFICIAL }
const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })),
})
const isoDate = (v: string) => v.match(/(\d{4})\.(\d{2})\.(\d{2})/)?.slice(1).join('-')
const BUILD_MS = Date.now()
/** Song spotlight pages: the recording (+ its official MV), its place on the album, and the page's breadcrumb. */
function songLd(path: string, title: string): object[] | null {
  const s = songs.find((x) => path === `discography/${x.id}`)
  if (!s) return null
  const out = s.facts.find((f) => f.k === '발매')?.v
  const pos = cutieLand.tracks.indexOf(s.title)
  const mv = s.videos.find((v) => v.label.includes('MV'))
  return [{
    '@context': 'https://schema.org', '@type': 'MusicRecording', name: s.title, alternateName: s.meaning, url: SITE + path, byArtist: GROUP_REF,
    ...(out && isoDate(out) ? { datePublished: isoDate(out) } : {}),
    ...(pos >= 0 ? { inAlbum: { '@type': 'MusicAlbum', name: 'CUTIE LAND', url: SITE + 'cutie-land/' } } : {}),
    ...(mv ? { subjectOf: { '@type': 'VideoObject', name: `${s.title} — ${mv.label}`, embedUrl: `https://www.youtube.com/embed/${mv.id}`, contentUrl: `https://www.youtube.com/watch?v=${mv.id}`, thumbnailUrl: `https://i.ytimg.com/vi/${mv.id}/hqdefault.jpg` } } : {}),
  }, crumbs([['홈', ''], ['디스코그래피', 'discography/'], [s.title, path]])]
}
/** One concert as schema.org MusicEvent (the caller adds the location). */
const liveLd = (e: (typeof events)[number]) => ({
  '@context': 'https://schema.org', '@type': 'MusicEvent', name: e.ja, url: e.url,
  startDate: e.time ? new Date(startMs(e) + 9 * 3600e3).toISOString().slice(0, 16) + ':00+09:00' : e.date,
  eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  performer: GROUP_REF,
})
function jsonLd(path: string, title: string): object | object[] | null {
  const song = songLd(path, title)
  if (song) return song
  if (path === 'cutie-land/') return {
    '@context': 'https://schema.org', '@type': 'MusicAlbum', name: 'CUTIE LAND', albumProductionType: 'https://schema.org/StudioAlbum', albumReleaseType: 'https://schema.org/AlbumRelease',
    byArtist: GROUP_REF, datePublished: cutieLand.date, numTracks: cutieLand.tracks.length, url: SITE + path, sameAs: [cutieLand.url, officialUrl(releases[0].id)],
    track: { '@type': 'ItemList', numberOfItems: cutieLand.tracks.length, itemListElement: cutieLand.tracks.map((t, i) => {
      const s = songs.find((x) => x.title === t)
      return { '@type': 'ListItem', position: i + 1, item: { '@type': 'MusicRecording', name: t, ...(s ? { url: `${SITE}discography/${s.id}` } : {}) } }
    }) },
  }
  if (path === 'korea/') {
    // the next concert in Korea, until it is over: price, seller and address from the Melon Ticket page (prodId 213705)
    return [...events.filter((e) => e.cat === 'live' && e.ja.includes('Live in Korea') && endMs(e) > BUILD_MS).map((e) => ({
      ...liveLd(e), alternateName: '큐티스트리트 내한 콘서트', location: { '@type': 'Place', name: '킨텍스 제2전시장 9홀 A (KINTEX Hall 9A)', address: { '@type': 'PostalAddress', streetAddress: '일산서구 킨텍스로 217-59', addressLocality: '고양시', addressRegion: '경기도', addressCountry: 'KR' } },
      offers: { '@type': 'Offer', price: 135000, priceCurrency: 'KRW', url: 'https://ticket.melon.com/performance/index.htm?prodId=213705' },
    })), crumbs([['홈', ''], ['큐스트 in KOREA', path]])]
  }
  if (path === 'wallpaper/') return crumbs([['홈', ''], ['멤버', 'members/'], ['배경화면', path]])
  if (path === 'lyrics/') return crumbs([['홈', ''], ['디스코그래피', 'discography/'], ['가사 찾기', path]])
  if (path === 'kawaii-lab/') return crumbs([['홈', ''], ['소개', 'about'], ['카와이랩', path]])
  if (path === 'tokutenkai/') return crumbs([['홈', ''], ['스케줄', 'schedule/'], ['대특전회 안내', path]])
  if (path === 'fanclub/') return crumbs([['홈', ''], ['팬클럽 가입', path]])
  if (path === 'stages/') return crumbs([['홈', ''], ['음악방송 무대·직캠', path]])
  if (path === 'goods/') return crumbs([['홈', ''], ['굿즈 파는 곳', path]])
  if (path === 'schedule/') {
    // upcoming concerts at a real venue (as of the build; the site is rebuilt at least every 6 h)
    const lives = events.filter((e) => e.cat === 'live' && e.venue && !/YouTube/.test(e.venue) && endMs(e) > BUILD_MS).slice(0, 20)
    return lives.map((e) => ({
      ...liveLd(e), location: { '@type': 'Place', name: e.venue, address: e.venue },
      // only the group's own and KAWAII LAB. shows — festivals and other acts' shows (e.g. the GENERATIONS two-man) have other hosts
      ...(/CUTIE STREET|KAWAII LAB\.|生誕祭/.test(e.ja) ? { organizer: { '@type': 'Organization', name: 'ASOBISYSTEM', url: OFFICIAL } } : {}),
    }))
  }
  if (path === 'asia-tour/') {
    // the announced stops only; a stop with no venue yet (Hong Kong, 2026-11-29) is located by its region
    const stops = STOPS.flatMap((st) => {
      const e = events.find((x) => x.date === st.date && x.ja.includes('ASIA TOUR'))
      return e ? [{
        ...liveLd(e), superEvent: { '@type': 'EventSeries', name: ASIA_TOUR.name, url: ASIA_TOUR.news },
        location: { '@type': 'Place', name: e.venue ?? st.regionKo, address: { '@type': 'PostalAddress', addressCountry: st.region } },
      }] : []
    })
    return [...stops, crumbs([['홈', ''], ['스케줄', 'schedule/'], ['첫 아시아 투어 2027', path]])]
  }
  if (path === '') return { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Custo · 큐티스트리트(CUTIE STREET) 팬허브', alternateName: ['Custo', '큐티스트리트 팬사이트', 'CUTIE STREET Fan Hub'], url: SITE, inLanguage: ['ko', 'ja'], about: group }
  if (path === 'about') return { '@context': 'https://schema.org', ...group }
  const m = members.find((x) => path === `members/${x.id}`)
  if (m) return [{
    '@context': 'https://schema.org', '@type': 'ProfilePage', name: title, url: SITE + path,
    mainEntity: { '@type': 'Person', name: m.ja, alternateName: [m.ko, m.en, m.nickname], birthDate: m.birthday, birthPlace: { '@type': 'Place', name: m.birthplace }, height: { '@type': 'QuantitativeValue', value: m.height, unitCode: 'CMT' }, memberOf: { '@type': 'MusicGroup', name: 'CUTIE STREET', url: OFFICIAL } },
  }, crumbs([['홈', ''], ['멤버', 'members/'], [m.ja, path]])]
  return null
}

export default defineConfig({
  title: 'Custo',
  titleTemplate: ':title | 큐티스트리트 팬허브 Custo',
  description: 'CUTIE STREET(큐티스트리트) 비공식 팬허브 — 멤버 프로필, 레전드 컷, 공식 영상 아카이브, 스케줄, 정상까지의 여정, 한국 팬 소식.',
  cleanUrls: true,
  lang: 'ko',
  appearance: false,
  srcExclude: ['superpowers/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Custo' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    // body text uses the system's own Korean/Japanese fonts; only the rounded display face is a web font (#212: Noto KR+JP
    // were ~1.4 MB of woff2 subsets on the home page)
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700&display=swap', rel: 'stylesheet' }],
    ['meta', { name: 'keywords', content: '큐티스트리트, 큐티 스트리트, 큐스트, 큐스토, CUTIE STREET, キューティーストリート, きゅーすと, KAWAII LAB, 팬사이트, 팬페이지, 멤버 프로필, 스케줄, MV, 직캠, 紅白, 홍백, 큐티스트리트 한국' }],
    ['meta', { name: 'theme-color', content: '#FF6B9D' }],
    // search engines: site ownership tags (Google Search Console; Naver Search Advisor's goes next to it once registered)
    ['meta', { name: 'google-site-verification', content: 'C-BVTPlIwRAVfQdFT5BQFeUFihC8cizvY2RsTXPHdYU' }],
    // light-only design (appearance: false): ask browsers not to auto-darken it (Chrome/Samsung forced dark) — 'only' opts out
    ['meta', { name: 'color-scheme', content: 'only light' }],
    ['meta', { name: 'author', content: 'Custo' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Custo · CUTIE STREET Fan Hub' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:locale', content: 'ko_KR' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  sitemap: { hostname: SITE, transformItems: (items) => items.map((x) => { const d = LASTMOD[x.url.replace(SITE, '').replace(/^\//, '')]?.d; return d ? { ...x, lastmod: d } : x }) },
  // heading anchors: VitePress labels them 'Permalink to "…"' for screen readers; same markup, Korean label (#200)
  markdown: {
    anchor: {
      permalink: (slug: string, _opts: unknown, state: any, idx: number) => {
        const title = state.tokens[idx + 1].content
        const space = Object.assign(new state.Token('text', '', 0), { content: ' ' })
        const open = Object.assign(new state.Token('link_open', 'a', 1), { attrs: [['class', 'header-anchor'], ['href', `#${slug}`], ['aria-label', `‘${title}’ 제목으로 바로 가는 링크`]] })
        const zw = Object.assign(new state.Token('html_inline', '', 0), { content: '&ZeroWidthSpace;' })
        state.tokens[idx + 1].children.push(space, open, zw, new state.Token('link_close', 'a', -1))
      },
    },
  },
  // the build's own clock, identical on the server render and before the page mounts — lets 'what's next' lists
  // render into the HTML instead of popping in after hydration (#196, layout shift)
  vite: { define: { __BUILD_TIME__: JSON.stringify(Date.now()), __VERCEL_ANALYTICS__: JSON.stringify(ON_VERCEL) } },
  // offline support (#234): list the lazy component chunks the always-saved pages need (and what they import),
  // so the service worker can save them on install; and stamp sw.js so each deploy refreshes the saved copies
  buildEnd(site) {
    const chunkDir = join(site.outDir, 'assets/chunks')
    const files = readdirSync(chunkDir)
    const skip = /^(three\.module|countries-110m|WorldMap|JourneyToTop)\./
    const want = new Set<string>()
    const add = (f: string) => {
      if (want.has(f) || skip.test(f) || !files.includes(f)) return
      want.add(f)
      // static imports only — following import() from the theme chunk would pull in every page's components
      for (const m of readFileSync(join(chunkDir, f), 'utf8').matchAll(/(?:from|import)\s*["'`]\.\/([\w.-]+\.js)["'`]/g)) add(m[1])
    }
    for (const md of ['index.md', 'live-guide/index.md', 'schedule/index.md', 'cutie-land/index.md', 'members/index.md']) {
      for (const m of readFileSync(join(site.srcDir, md), 'utf8').matchAll(/<([A-Z][A-Za-z0-9]+)/g)) {
        const f = files.find((x) => x.startsWith(`${m[1]}.`))
        if (f) add(f)
      }
    }
    writeFileSync(join(site.outDir, 'sw-precache.json'), JSON.stringify([...want].map((f) => `assets/chunks/${f}`)))
    const sw = join(site.outDir, 'sw.js')
    writeFileSync(sw, `// build ${Date.now().toString(36)}\n` + readFileSync(sw, 'utf8'))
    // search engines: everything may be crawled; point them at the sitemap of whichever address this build is for
    writeFileSync(join(site.outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`)
    // calendar subscription feed (#274): every event from 60 days ago on, rebuilt with each deploy (today update every 6 h)
    const since = Date.now() - 60 * 86400e3
    writeFileSync(join(site.outDir, 'cutiestreet.ics'), toIcs(events.filter((e) => endMs(e) >= since), true) + '\r\n')
  },
  // search engines: each page's <title>/<meta description> names the group the way Korean and Japanese fans search for it
  // (큐티스트리트 · CUTIE STREET · キューティーストリート), and member pages get their own profile title + description
  transformPageData(pageData) {
    const PREF_KO: Record<string, string> = { 北海道: '홋카이도', 千葉県: '지바현', 愛知県: '아이치현', 東京都: '도쿄', 熊本県: '구마모토현', 神奈川県: '가나가와현' }
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const m = members.find((x) => path === `members/${x.id}`)
    if (m) {
      const [y, mo, d] = m.birthday.split('-')
      // titles and snippets answer what people search (Search Console 11/21–12/5: '사노 아이카' 210 views and '에미루 키' without a click)
      const nick = ({ risa: '후리', haruka: '파루땅', nagisa: '나베짱' } as Record<string, string>)[m.id]
      pageData.title = `${m.ko}${nick ? `(${nick})` : ''} 프로필 — 나이·키·생일·인스타 (${m.ja})`
      pageData.description = `${m.ko}(${m.ja}) — 일본 아이돌 큐티스트리트(CUTIE STREET, 큐스토) 멤버${nick ? `, 별명 ${m.nicknameKo}` : ''}. ${y}년 ${+mo}월 ${+d}일생, 키 ${m.height}cm, ${PREF_KO[m.birthplace] ?? m.birthplace} 출신, 멤버 컬러 ${colorKo[m.colorName]}(${m.colorName}), 인스타 @${m.instagram}. 직캠·공식 영상·출연·일정까지 한국어로 정리했어요. (${m.kana.replace(' ', '')} · ${m.en})`
      return
    }
    const song = songs.find((x) => path === `discography/${x.id}`)
    if (song) {
      // the Korean title first where there is one, and '노래방 번호' where a machine has it: both are what Naver and Google suggest (2026-12-23)
      const kara = karaokeFor(song.id)
      const ko = KO_TITLE[song.id]
      // what the title means, because fans also search the translation ('큐스토 신데렐라', '보상해주자'); not where it adds nothing (#351)
      const mean = ko || ['error404', 'haru-flake'].includes(song.id) ? '' : song.meaning.replace(/\s*\([^)]*\)?/g, '').trim()
      pageData.title = `${ko ? `${ko} (${song.title})` : `${song.title} (${song.read})${mean ? ` 뜻 '${mean}'` : ''}`} ${mean ? '— ' : ''}${SONG_TAG[song.id] ?? ''}${lyricsFor(song.id).length ? '가사 링크' : '곡 정보'}${kara.length ? '·노래방 번호' : ''}·MV`
      if (kara.length && pageData.frontmatter.description) pageData.frontmatter.description += ` · 노래방 ${kara.map((k) => `${k.ko ? '한국어' : '일본어'} TJ ${k.tj}${k.ky ? `·금영 ${k.ky}` : ''}`).join(', ')}`
    }
    const desc = pageData.frontmatter.description as string | undefined
    if (desc && !desc.includes('큐티스트리트')) pageData.description = desc.replace(/^CUTIE STREET/, '큐티스트리트(CUTIE STREET)').replace(/^(?!큐티스트리트)/, '큐티스트리트 · ')
  },
  transformHead({ pageData, siteData }) {
    const title = pageData.frontmatter.titleTemplate
      ? `${pageData.title} | ${pageData.frontmatter.titleTemplate}`
      : pageData.title ? `${pageData.title} | 큐티스트리트 팬허브 Custo` : siteData.title
    const desc = pageData.description || pageData.frontmatter.description || siteData.description
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = `${SITE}${path}`
    // member pages share a card in that member's colour (rendered from loop/og-member.html)
    const mem = path.match(/^members\/(risa|aika|kana|ayano|emiru|miyu|nagisa|haruka)$/)?.[1]
    // section hubs share their own card too (loop/og-section.html)
    const sec = path.match(/^(appearances|asia-tour|cutie-land|kohaku|world|korea|schedule|videos|discography|stages|mv-quiz|karaoke|goods|lyrics|wallpaper|fanclub|kawaii-lab|tokutenkai)\/$/)?.[1] ?? (path.startsWith('discography/') ? 'discography' : undefined)
    const img = `${SITE}${mem ? `og/${mem}.png` : sec ? `og/sec-${sec}.png` : 'og.png'}`
    const alt = mem ? `${pageData.title} — CUTIE STREET 멤버 카드` : sec ? `${pageData.title} — CUTIE STREET 팬허브` : 'CUTIE STREET 팬허브 — 귀여움으로 세계까지'
    const ld = jsonLd(path, title)
    return [
      ...(ld ? (Array.isArray(ld) ? ld : [ld]).map((x) => ['script', { type: 'application/ld+json' }, JSON.stringify(x)] as [string, Record<string, string>, string]) : []),
      ['meta', { property: 'og:image', content: img }],
      ['meta', { property: 'og:image:alt', content: alt }],
      ['meta', { name: 'twitter:image', content: img }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
      ['link', { rel: 'canonical', href: url }],
    ]
  },
  themeConfig: {
    nav: [
      { text: '홈', link: '/' },
      { text: '소개', items: [{ text: 'CUTIE STREET 소개', link: '/about' }, { text: '카와이랩 그룹 · 서울 오디션', link: '/kawaii-lab/' }] },
      { text: '여정', items: [{ text: '정상까지의 여정 (3D)', link: '/journey/' }, { text: '큐스트 월드맵', link: '/world/' }] },
      { text: '연말', items: [{ text: '홍백가합전 특집', link: '/kohaku/' }, { text: '연말 무대 가이드', link: '/year-end/' }, { text: '2026 큐스트 연말결산', link: '/wrapped/' }] },
      { text: '멤버', link: '/members/' },
      { text: '음악', items: [{ text: '디스코그래피', link: '/discography/' }, { text: '노래방 번호 (TJ·금영)', link: '/karaoke/' }, { text: '가사 찾기', link: '/lyrics/' }] },
      { text: '영상', items: [ { text: '영상 아카이브 (공식 채널)', link: '/videos/' }, { text: '출연 아카이브 (다른 채널)', link: '/appearances/' }, { text: 'MV 장면 퀴즈', link: '/mv-quiz/' } ] },
      { text: '레전드 무대', link: '/stages/' },
      {
        text: '스케줄',
        items: [
          { text: '스케줄 · 카운트다운', link: '/schedule/' },
          { text: '첫 아시아 투어 2027', link: '/asia-tour/' },
          { text: '공식 소식 (한국어 요약)', link: '/news/' },
          { text: '라이브 가이드 · 펜라이트', link: '/live-guide/' },
          { text: '큐스트 in KOREA', link: '/korea/' },
          { text: '팬클럽 가입 · 팬덤명', link: '/fanclub/' },
          { text: '대특전회 · 체키 안내', link: '/tokutenkai/' },
          { text: '굿즈 파는 곳 · 응원봉', link: '/goods/' },
        ],
      },
    ],
    sidebar: {
      '/members/': [
        {
          text: '멤버',
          items: [
            { text: '전체 멤버', link: '/members/' },
            // Korean fans call them by given name (리사, 아이카 …), so that comes first (#329)
            ...members.map((m) => ({ text: `${m.ko.split(' ')[1]} (${m.ja})`, link: `/members/${m.id}` })),
            { text: '유닛 & 케미', link: '/units/' },
            { text: '나와 닮은 멤버', link: '/which-member/' },
            { text: '배경화면 만들기', link: '/wallpaper/' },
            { text: '나의 앨범', link: '/likes/' },
          ],
        },
      ],
      '/discography/': [
        {
          text: '디스코그래피',
          items: [
            { text: '전체 목록', link: '/discography/' },
            { text: 'CUTIE LAND 특집', link: '/cutie-land/' },
            { text: '노래방 번호', link: '/karaoke/' },
            { text: '가사 찾기', link: '/lyrics/' },
          ],
        },
        {
          // song spotlight pages grouped by release year (newest year open; the year holding the
          // current page opens itself), oldest release first inside a year — generated from data/songs.ts
          text: '곡 이야기',
          items: [...new Set(songs.map((x) => x.facts[0].v.slice(0, 4)))].sort().reverse().map((y, i) => ({
            text: `${y}년`,
            collapsed: i > 0,
            items: songs.filter((x) => x.facts[0].v.startsWith(y)).sort((a, b) => a.facts[0].v.localeCompare(b.facts[0].v)).map((x) => ({ text: x.title, link: `/discography/${x.id}` })),
          })),
        },
      ],
    },
    socialLinks: [
      { icon: 'x', link: 'https://x.com/CUTIE_STREET_', ariaLabel: 'CUTIE STREET 공식 X' },
      { icon: 'instagram', link: 'https://www.instagram.com/cutie_street_/', ariaLabel: 'CUTIE STREET 공식 인스타그램' },
      { icon: 'youtube', link: 'https://www.youtube.com/@CUTIE_STREET', ariaLabel: 'CUTIE STREET 공식 유튜브' },
    ],
    footer: {
      message: '귀여움으로 세계까지 — CUTIE STREET 비공식 팬허브 · 영상·이미지 저작권은 각 권리자(ASOBISYSTEM / KAWAII LAB.)에 있습니다',
      copyright: 'Fan-made project. CUTIE STREET is managed by ASOBISYSTEM / KAWAII LAB.',
    },
    docFooter: {
      prev: '이전 페이지',
      next: '다음 페이지',
    },
    // VitePress' own UI strings were still English on phones ('Menu', 'On this page', 'Return to top') — #199
    outline: { label: '이 페이지 목차' },
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    skipToContentLabel: '본문으로 건너뛰기',
  },
})
