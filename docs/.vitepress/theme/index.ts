import { h, defineAsyncComponent } from 'vue'
import DefaultTheme from 'vitepress/theme'
import Quiz from '../components/Quiz.vue'
import GlobalFx from '../components/GlobalFx.vue'
import SearchPalette from '../components/SearchPalette.vue'
import YtLite from '../components/YtLite.vue'
import JaText from '../components/JaText.vue'
import Ico from '../components/Ico.vue'
import NotFound404 from '../components/NotFound404.vue'
import './style.css'

declare const __VERCEL_ANALYTICS__: boolean // set by config.ts (vite.define)

// Page-specific (and data-heavy) components are split into their own chunks so each page only
// downloads what it renders — the shared theme bundle stays small.
const lazy = {
  VideoArchive: () => import('../components/VideoArchive.vue'),
  MemberProfile: () => import('../components/MemberProfile.vue'),
  MemberGrid: () => import('../components/MemberGrid.vue'),
  HomeHub: () => import('../components/HomeHub.vue'),
  JourneyToTop: () => import('../components/JourneyToTop.vue'),
  JourneyProfile: () => import('../components/JourneyProfile.vue'),
  JourneySummit: () => import('../components/JourneySummit.vue'),
  ScheduleBoard: () => import('../components/ScheduleBoard.vue'),
  DiscoShelf: () => import('../components/DiscoShelf.vue'),
  BirthdayRing: () => import('../components/BirthdayRing.vue'),
  LikesAlbum: () => import('../components/LikesAlbum.vue'),
  UnitLab: () => import('../components/UnitLab.vue'),
  PenlightOcean: () => import('../components/PenlightOcean.vue'),
  MemberMatch: () => import('../components/MemberMatch.vue'),
  NewsFeed: () => import('../components/NewsFeed.vue'),
  CutieLand: () => import('../components/CutieLand.vue'),
  CountdownCard: () => import('../components/CountdownCard.vue'),
  StarterQuest: () => import('../components/StarterQuest.vue'),
  KohakuSpecial: () => import('../components/KohakuSpecial.vue'),
  VideoStats: () => import('../components/VideoStats.vue'),
  MemberTable: () => import('../components/MemberTable.vue'),
  MemberFacts: () => import('../components/MemberFacts.vue'),
  WallpaperMaker: () => import('../components/WallpaperMaker.vue'),
  LyricsFinder: () => import('../components/LyricsFinder.vue'),
  KawaiiLab: () => import('../components/KawaiiLab.vue'),
  FanclubGuide: () => import('../components/FanclubGuide.vue'),
  TokutenGuide: () => import('../components/TokutenGuide.vue'),
  GoodsGuide: () => import('../components/GoodsGuide.vue'),
  KaraokeNumbers: () => import('../components/KaraokeNumbers.vue'),
  KoreaHub: () => import('../components/KoreaHub.vue'),
  TourStamps: () => import('../components/TourStamps.vue'),
  TourSetlist: () => import('../components/TourSetlist.vue'),
  SetlistArchive: () => import('../components/SetlistArchive.vue'),
  TourFinalGuide: () => import('../components/TourFinalGuide.vue'),
  AboutHub: () => import('../components/AboutHub.vue'),
  StagesHub: () => import('../components/StagesHub.vue'),
  WorldMap: () => import('../components/WorldMap.vue'),
  WorldFlights: () => import('../components/WorldFlights.vue'),
  WorldStamps: () => import('../components/WorldStamps.vue'),
  SongStory: () => import('../components/SongStory.vue'),
  SongList: () => import('../components/SongList.vue'),
  MemberStory: () => import('../components/MemberStory.vue'),
  NextCards: () => import('../components/NextCards.vue'),
  PageHero: () => import('../components/PageHero.vue'),
  AppearanceArchive: () => import('../components/AppearanceArchive.vue'),
  AlbumGuide: () => import('../components/AlbumGuide.vue'),
  MvSceneQuiz: () => import('../components/MvSceneQuiz.vue'),
  OfflineReady: () => import('../components/OfflineReady.vue'),
  YearEndStages: () => import('../components/YearEndStages.vue'),
  Wrapped2026: () => import('../components/Wrapped2026.vue'),
  AlbumCharts: () => import('../components/AlbumCharts.vue'),
  AlbumStores: () => import('../components/AlbumStores.vue'),
  CheerGuide: () => import('../components/CheerGuide.vue'),
  AsiaTour: () => import('../components/AsiaTour.vue'),
}

// In-site links to a section that lives inside a lazily loaded component (/cutie-land/#setlist, #stamps): VitePress
// scrolls once, right after the page chunk loads — before that section exists, or while the blocks above it are still
// growing — so the jump ended at the top of the page (found 11/30 from the home card's set-list link). Keep aiming at
// the target until it is there and has held still for half a second; any scroll input from the visitor ends it.
let settleRun = 0
function settleHash() {
  let id = ''
  try { id = decodeURIComponent(location.hash.slice(1)) } catch { /* malformed hash */ }
  const run = ++settleRun
  if (!id || id.startsWith('d-')) return // /schedule/#d-YYYY-MM-DD is handled by the schedule board itself
  let stop = false, last = NaN, calm = 0
  const cancel = () => { stop = true }
  const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  for (const e of inputs) window.addEventListener(e, cancel, { once: true, passive: true })
  const t0 = performance.now()
  const step = () => {
    if (stop || run !== settleRun || performance.now() - t0 > 3000) { for (const e of inputs) window.removeEventListener(e, cancel); return }
    const el = document.getElementById(id)
    if (el) {
      const nav = document.querySelector<HTMLElement>('.VPNav')
      const offset = nav && getComputedStyle(nav).position === 'fixed' ? nav.offsetHeight + 16 : 12
      const max = document.documentElement.scrollHeight - window.innerHeight
      const want = Math.max(0, Math.min(max, Math.round(window.scrollY + el.getBoundingClientRect().top - offset)))
      if (Math.abs(window.scrollY - want) > 1) window.scrollTo(0, want)
      calm = Math.abs(want - last) <= 1 ? calm + 1 : 0
      last = want
      if (calm >= 30) { stop = true }
    }
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'layout-top': () => h(GlobalFx),
    'nav-bar-content-before': () => h(SearchPalette),
    'not-found': () => h(NotFound404),
  }),
  enhanceApp({ app, router }) {
    app.component('Quiz', Quiz)
    app.component('YtLite', YtLite)
    app.component('JaText', JaText)
    app.component('Ico', Ico)
    for (const [name, loader] of Object.entries(lazy)) app.component(name, defineAsyncComponent(loader))
    if (typeof window !== 'undefined') {
      // going back to a page restores its saved scroll position instead (the router stores it in history.state when
      // a page is left through a link; a fresh visit has an empty state)
      router.onAfterRouteChange = () => { if (typeof history.state?.scrollPosition !== 'number') settleHash() }
      // first load: the server render already has the section, but late blocks above it can still push it down
      if (location.hash) window.addEventListener('load', () => settleHash(), { once: true })
    }
    // visitor counts: Vercel Web Analytics, loaded only in the build Vercel makes (GitHub Pages has no such endpoint);
    // it counts first loads and in-site page changes on its own
    if (__VERCEL_ANALYTICS__ && typeof window !== 'undefined') import('@vercel/analytics').then(({ inject }) => inject())
  },
}
