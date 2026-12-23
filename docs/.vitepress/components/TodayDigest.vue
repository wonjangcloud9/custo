<script setup lang="ts">
import { jaLang } from '../theme/lang'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { BUILD_TIME } from '../theme/today'
import { withBase } from 'vitepress'
import { news, tagMeta } from '../data/news'
import { KINTEX_DATES } from '../data/kintexTicket'
import { events, catMeta, startMs, endMs, isOnNow, nowWord } from '../data/events'
import { goingKey, loadGoing } from '../data/going'
import { members, ageOn, daysToBirthday } from '../data/members'
import BirthdayCard from './BirthdayCard.vue'
import MemberCoins from './MemberCoins.vue'
import { highlights, kindMeta } from '../data/highlights'
import homeVideos from '../data/home-videos.json'
import apRaw from '../data/appearances.json'
import status from '../data/status.json'

// "오늘의 큐스트" — everything that happened on one JST day, gathered from the official data
// (news.ts, events.ts, YouTube publish dates) plus verified highlights.ts. Client-only (needs today's date).
interface V { id: string; title: string; published?: string; duration?: string }
const latest = (homeVideos as { latest: V[] }).latest
interface Ap { id: string; title: string; ch: string; date: string; secs: number }
const aps = apRaw as Ap[]
const fmtLen = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const WD = ['日', '月', '火', '水', '木', '金', '土']
const jstDay = (ms: number) => new Date(ms + 9 * 3600e3).toISOString().slice(0, 10)

// closing dates of the Korea show's tickets sit next to the official posts' ones (`kr`: Korean sub-line, link to our guide)
type Closing = (typeof news)[number] & { kr?: string }
const closings: Closing[] = [...news, ...KINTEX_DATES.filter((x) => x.deadline).map((x) => ({ date: '', tag: 'ticket' as const, ja: '', ko: x.what, url: withBase('/korea/#guide'), deadline: x.deadline, dl: x.dl, kr: x.sub }))]
const day = ref('') // the day being shown
const isToday = ref(true)
const clean = (t: string) => t.replace(/【CUTIE STREET[^】]*】/g, '').replace(/\s*CUTIE STREET\s*/g, ' ').replace(/\s+/g, ' ').trim()

function itemsFor(d: string) {
  const md = d.slice(5)
  return {
    feats: highlights.filter((h) => h.date === d),
    videos: latest.filter((v) => v.published === d),
    // other official channels' uploads that day (minus ones already shown as a highlight)
    aps: aps.filter((x) => x.date === d && !highlights.some((h) => h.date === d && h.video === x.id)),
    news: news.filter((n) => n.date === d && n.opens?.slice(0, 10) !== d && // a sale that opens the day it is posted is one row, not two
      !highlights.some((h) => h.date === d && h.url === n.url)), // same announcement as the big card → once
    events: events.filter((e) => e.date === d),
    bdays: members.filter((m) => m.birthday.slice(5) === md),
    // fan actions whose official deadline falls on this day, and members whose birthday is the next day —
    // so a day with no new post still reads as *today* (user 11/25: '오늘 수요일이라 업데이트해줘야할듯')
    closing: closings.filter((n) => n.deadline?.slice(0, 10) === d),
    // ...and the ones that open on this day (a ticket pre-sale starting at 15:00 is today's news even with no new post)
    opening: news.filter((n) => n.opens?.slice(0, 10) === d),
    eve: members.filter((m) => m.birthday.slice(5) === new Date(Date.parse(`${d}T12:00:00Z`) + 864e5).toISOString().slice(5, 10)),
  }
}
// openings: a timed one (a ticket pre-sale at 15:00) links to the official page; a date-only one (a goods sale that
// starts that day) to this site's own guide when it has one
type NewsItem = (typeof news)[number]
const opTimed = (n: NewsItem) => n.opens!.length > 10
const opWord = (n: NewsItem) => n.openWord ?? '접수'
const opOwn = (n: NewsItem) => !opTimed(n) && !!n.internal
const count = (x: ReturnType<typeof itemsFor>) => x.feats.length + x.videos.length + x.aps.length + x.news.length + x.events.length + x.bdays.length + x.closing.length + x.opening.length + x.eve.length
const data = computed(() => (day.value ? itemsFor(day.value) : null))
// when the site last re-checked the official sources (updated every ~6 h by the loop)
const checked = (() => {
  const d = new Date(Date.parse(status.checkedAt) + 9 * 3600e3)
  return `${d.getUTCMonth() + 1}.${String(d.getUTCDate()).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`
})()
const dayLabel = (d: string) => `${d.slice(5).replace('-', '.')} (${WD[new Date(`${d}T00:00:00Z`).getUTCDay()]})`
// the day whose items are listed (today, or the latest day within three that had something)
const label = computed(() => (day.value ? dayLabel(day.value) : ''))

// the next official event that hasn't started yet (refreshed every minute)
// starts at the build time so the server render and the first client render already show the day's cards, the
// next bar and the week strip (#204: a new upload made the digest grow ~300px after hydration — home CLS 0.13);
// the real clock takes over on mount
const nowMs = ref(BUILD_TIME)
let tick: number | undefined
// the header is always today (user 11/25: the home must read as *today*). When today has nothing yet, the list
// below is the latest day's and says so ('어제(11.29 (日)) 소식') instead of the whole card turning into 'recent news'.
const todayLabel = computed(() => dayLabel(jstDay(nowMs.value)))
const ago = computed(() => {
  if (isToday.value || !day.value) return ''
  const n = Math.round((Date.parse(jstDay(nowMs.value)) - Date.parse(day.value)) / 864e5)
  return n === 1 ? '어제' : n === 2 ? '그제' : `${n}일 전`
})
// all-day items (no start time) count as 'next' for the whole of their Japan date
const nextEv = computed(() => (nowMs.value ? [...events].filter((e) => startMs(e) > nowMs.value || (!e.time && e.date === jstDay(nowMs.value))).sort((a, b) => startMs(a) - startMs(b))[0] ?? null : null))
// happening right now: until the published end; with no end published only for the first hour, since we can't know it
const nowEv = computed(() => {
  const t = nowMs.value
  if (!t) return null
  return events.filter((e) => isOnNow(e, t)).sort((a, b) => startMs(a) - startMs(b))[0] ?? null
})
// a quiet day left the right column empty next to the day's cards (12/7): top the list up to five rows with what comes
// after the 'next' bar. Three or more items of the day's own → nothing is added.
const listCount = computed(() => { const x = data.value; return x ? x.events.length + x.news.length + x.eve.length + x.opening.length + x.closing.length : 0 })
const bigCount = computed(() => { const x = data.value; return x ? x.bdays.length + x.feats.length + x.videos.length + x.aps.length : 0 })
const soon = computed(() => {
  if (!data.value || listCount.value >= 3) return []
  const t = nowMs.value, today = jstDay(t)
  return [...events].filter((e) => e !== nextEv.value && e.date !== day.value && e.date >= today && startMs(e) > t).sort((a, b) => startMs(a) - startMs(b)).slice(0, 5 - listCount.value)
    .map((e) => ({ e, md: `${+e.date.slice(5, 7)}/${+e.date.slice(8)}`, wd: WD[new Date(`${e.date}T12:00:00+09:00`).getUTCDay()], d: Math.round((Date.parse(`${e.date}T00:00:00+09:00`) - Date.parse(`${today}T00:00:00+09:00`)) / 864e5) }))
})
const nowWhen = computed(() => (nowEv.value ? (nowEv.value.end ? `~${nowEv.value.end}까지` : `${nowEv.value.time} 시작 · 진행 중`) : ''))
// your next marked event (from the schedule's '갈 거예요'); shown only when it isn't already the 'next' bar
const going = ref<Set<string>>(new Set())
const myNext = computed(() => {
  const t = nowMs.value
  if (!t || !going.value.size) return null
  return [...events].filter((e) => going.value.has(goingKey(e)) && (startMs(e) > t || isOnNow(e, t) || (!e.time && e.date === jstDay(t))))
    .sort((a, b) => startMs(a) - startMs(b))[0] ?? null
})
const myWhen = computed(() => {
  const e = myNext.value
  if (!e) return ''
  const days = Math.round((Date.parse(e.date + 'T00:00:00+09:00') - Date.parse(jstDay(nowMs.value) + 'T00:00:00+09:00')) / 86400000)
  return `${days === 0 ? '오늘' : days === 1 ? '내일' : `${+e.date.slice(5, 7)}/${+e.date.slice(8)} (D-${days})`}${e.time ? ' ' + e.time : ''}`
})
// the next seven Japan days at a glance (today first): weekday, date, an icon per event, a heart if you marked one
const WD7 = ['日', '月', '火', '水', '木', '金', '土']
const week = computed(() => {
  if (!nowMs.value) return []
  return Array.from({ length: 7 }, (_, i) => {
    const d = jstDay(nowMs.value + i * 86400000)
    const items = events.filter((e) => e.date === d).sort((a, b) => startMs(a) - startMs(b))
    return { d, i, wd: WD7[new Date(`${d}T12:00:00+09:00`).getUTCDay()], n: +d.slice(8), items, mine: items.some((e) => going.value.has(goingKey(e))) }
  })
})
// the member's own birthday show on that date, if one is on the schedule (e.g. '내일 19:00 생탄제')
const eveShow = (id: string) => {
  const m = members.find((x) => x.id === id)!, md = m.birthday.slice(5)
  const e = events.find((x) => x.member === id && x.date.slice(5) === md && x.date > day.value)
  return e ? `${e.time ? `${e.time} ` : ''}생탄제` : ''
}
const weekCount = computed(() => week.value.reduce((a, x) => a + x.items.length, 0))
// '마감 임박': fan actions (lotteries, FC pre-sales, resales) from news.ts whose official deadline is within 7 days
const dlMs = (d: string) => Date.parse(`${d}:59+09:00`)
// a deadline that already passed today (e.g. an on-site sale that closed at 16:50) must not still read '판매 중' / '오늘 마감'
const closed = (n: NewsItem) => !!n.deadline && nowMs.value >= dlMs(n.deadline)
const deadlines = computed(() => {
  const now = nowMs.value, today = jstDay(now)
  return closings
    .filter((n) => n.deadline && dlMs(n.deadline) > now && dlMs(n.deadline) - now <= 7 * 864e5 && !(isToday.value && n.deadline.slice(0, 10) === day.value))
    .sort((a, b) => a.deadline!.localeCompare(b.deadline!))
    .map((n) => {
      const ms = dlMs(n.deadline!), left = ms - now, d = n.deadline!.slice(0, 10), t = n.deadline!.slice(11)
      const days = Math.round((Date.parse(`${d}T00:00:00+09:00`) - Date.parse(`${today}T00:00:00+09:00`)) / 864e5)
      const when = days === 0 ? `오늘 ${t}` : days === 1 ? `내일 ${t}` : `${+d.slice(5, 7)}/${+d.slice(8)}(${WD[new Date(`${d}T12:00:00+09:00`).getUTCDay()]})`
      const h = Math.floor(left / 3600e3), m = Math.floor((left % 3600e3) / 60000)
      return { n, when, hot: left < 24 * 3600e3, rest: left < 24 * 3600e3 ? (h ? `${h}시간 ${m}분 남음` : `${m}분 남음`) : days === 1 ? '내일 마감' : `${t} · D-${days}` }
    })
})
const nextWhen = computed(() => {
  const e = nextEv.value
  if (!e) return ''
  const days = Math.round((Date.parse(e.date + 'T00:00:00+09:00') - Date.parse(jstDay(nowMs.value) + 'T00:00:00+09:00')) / 86400000)
  const d = days === 0 ? '오늘' : days === 1 ? '내일' : `${+e.date.slice(5, 7)}/${+e.date.slice(8)} (D-${days})`
  if (e.time && days === 0) {
    const m = Math.round((startMs(e) - nowMs.value) / 60000)
    return `${d} ${e.time} · ${m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60}분` : `${m}분`} 뒤`
  }
  return e.time ? `${d} ${e.time}` : d
})
onBeforeUnmount(() => clearInterval(tick))
onMounted(() => {
  const now = Date.now()
  nowMs.value = now
  going.value = loadGoing()
  pickDay(now)
  // every minute; when the Japan date rolls over while the page is open, pick the day again
  let lastDay = jstDay(now)
  tick = window.setInterval(() => {
    nowMs.value = Date.now()
    const d = jstDay(nowMs.value)
    if (d !== lastDay) { lastDay = d; pickDay(nowMs.value) }
  }, 60000)
})
// today if anything happened, otherwise the most recent day (≤ 3 days back) that had something
pickDay(BUILD_TIME) // see nowMs — same result on the server and before mount
function pickDay(now: number) {
  const today = jstDay(now)
  for (let i = 0; i <= 3; i++) {
    const d = jstDay(now - i * 86400000)
    if (count(itemsFor(d)) || i === 3) { day.value = count(itemsFor(d)) ? d : today; isToday.value = day.value === today; break }
  }
}
// Desktop: 'soon' goes under the right-hand list, or across both columns when that makes the card shorter — a press-only
// day has one small card on the left and left half the card empty (#355). Heights are rough: thumbnail cards ~300px, others ~175.
const wide = computed(() => {
  const x = data.value
  if (!x || !soon.value.length) return false
  const thumbs = x.feats.filter((h) => h.video).length + x.videos.length + Math.min(3, x.aps.length)
  // two cards share a row; a single one takes the whole column, so its 16:9 picture is taller
  const left = bigCount.value === 1 && thumbs ? 460 : Math.ceil(thumbs / 2) * 300 + Math.ceil(Math.max(0, bigCount.value - thumbs - (thumbs % 2)) / 2) * 175
  const right = listCount.value * 85
  return Math.max(left, right) + (soon.value.length === 4 ? 215 : 145) < Math.max(left, right + soon.value.length * 88 + 30)
})
</script>

<template>
  <section id="today" class="td" aria-labelledby="td-h">
    <header class="td-head">
      <p class="td-kicker"><span class="td-dot" aria-hidden="true" />TODAY</p>
      <h2 id="td-h">오늘의 큐스트 <span class="td-date">{{ todayLabel }}</span></h2>
      <p v-if="ago" class="td-note"><Ico n="clock" size="13" /> 오늘은 아직 새 소식이 없어요 · 아래는 <b>{{ ago }}({{ label }})</b> 소식이에요</p>
    </header>
    <a v-if="nowEv" class="td-next td-now" :href="nowEv.url" target="_blank" rel="noopener">
      <span class="tn-k"><i class="live-dot" aria-hidden="true" />{{ nowWord(nowEv) }}</span>
      <span class="tn-w">{{ nowWhen }}</span>
      <b lang="ja"><Ico :n="catMeta[nowEv.cat].ico" duo size="0.95em" /> {{ nowEv.ja }}</b>
      <span class="tn-go" aria-hidden="true">→</span>
    </a>
    <a v-if="nextEv" class="td-next" :class="{ after: nowEv }" :href="nextEv.url" target="_blank" rel="noopener">
      <span class="tn-k"><Ico n="next" size="13" /> 다음 일정<template v-if="going.has(goingKey(nextEv))"> · <Ico n="bookmark" duo size="13" /> 내 일정</template></span>
      <span class="tn-w">{{ nextWhen }}</span>
      <b lang="ja"><Ico :n="catMeta[nextEv.cat].ico" duo size="0.95em" /> {{ nextEv.ja }}</b>
      <span class="tn-go" aria-hidden="true">→</span>
    </a>
    <a v-if="myNext && myNext !== nextEv && myNext !== nowEv" class="td-mine" :href="withBase('/schedule/?mine')">
      <span class="tm-k"><Ico n="bookmark" duo size="13" /> 내 다음 일정</span>
      <span class="tm-w">{{ myWhen }}</span>
      <b lang="ja">{{ myNext.ja }}</b>
      <span class="tn-go" aria-hidden="true">→</span>
    </a>

    <div v-if="!data" class="td-skel" aria-hidden="true"><i /><i /><i /></div>
    <template v-else>
      <div class="td-grid" :class="{ solo: !bigCount || (wide && !listCount), wide }">
        <!-- big cards: highlights and today's uploads -->
        <div v-if="data.bdays.length || data.feats.length || data.videos.length || data.aps.length" class="td-feats">
          <div v-for="m in data.bdays" :key="m.id" class="bwrap" :style="{ '--mc': m.color }">
          <a class="bcard" :href="withBase(`/members/${m.id}`)">
            <span class="b-hearts" aria-hidden="true"><i v-for="k in 9" :key="k" :style="{ '--k': k }">{{ k % 3 ? '♥' : '✦' }}</i></span>
            <span class="b-kanji" aria-hidden="true">{{ m.ja.slice(2, 3) }}</span>
            <span class="b-body">
              <small>HAPPY BIRTHDAY <Ico n="heart" duo size="0.95em" /></small>
              <strong><template v-if="isToday">오늘은 </template>{{ m.ko }}의 {{ ageOn(m.birthday, new Date(`${day}T12:00:00+09:00`)) }}번째 생일<template v-if="isToday">!</template><template v-else> · {{ label }}</template></strong>
              <em lang="ja">{{ m.ja }}さん、お誕生日おめでとう！</em>
              <span class="b-go">멤버 페이지에서 축하하기 →</span>
            </span>
          </a>
          <!-- save the share card right here (a button can't live inside the link); D-day from today's real date -->
          <div class="b-card"><BirthdayCard :id="m.id" :dday="nowMs ? daysToBirthday(m.birthday, new Date(nowMs)) : null" /></div>
          </div>
          <a v-for="h in data.feats" :key="h.url" class="feat" :href="h.url" target="_blank" rel="noopener">
            <span class="feat-th" :class="{ bare: !h.video }"><img v-if="h.video" :src="`https://i.ytimg.com/vi/${h.video}/hqdefault.jpg`" alt="" loading="lazy" /><b class="feat-tag"><Ico :n="kindMeta[h.kind].ico" duo size="12" /> {{ kindMeta[h.kind].ko }}</b></span>
            <span class="feat-body"><strong><JaText :t="h.ko" /></strong><small :lang="jaLang(h.title)">{{ h.title }}</small><em>출처 · {{ h.source }}</em></span>
          </a>
          <a v-for="v in data.videos" :key="v.id" class="feat vid" :href="`https://www.youtube.com/watch?v=${v.id}`" target="_blank" rel="noopener">
            <span class="feat-th"><img :src="`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`" alt="" loading="lazy" /><b class="feat-tag"><Ico n="play" duo size="12" /> 새 영상</b><i v-if="v.duration" class="dur">{{ v.duration }}</i></span>
            <span class="feat-body"><strong><JaText :t="clean(v.title)" /></strong><small>CUTIE STREET 공식 YouTube</small></span>
          </a>
          <a v-for="x in data.aps.slice(0, 3)" :key="x.id" class="feat vid" :href="`https://www.youtube.com/watch?v=${x.id}`" target="_blank" rel="noopener">
            <span class="feat-th"><img :src="`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`" alt="" loading="lazy" /><b class="feat-tag"><Ico n="tv" duo size="12" /> 다른 채널 출연</b><i v-if="x.secs" class="dur">{{ fmtLen(x.secs) }}</i></span>
            <span class="feat-body"><strong :lang="jaLang(x.title)">{{ x.title }}</strong><small :lang="jaLang(x.ch)">{{ x.ch }}</small></span>
          </a>
          <a v-if="data.aps.length > 3" class="td-more" :href="withBase('/appearances/')"><Ico n="tv" duo size="14" /> 이날 다른 채널 출연 {{ data.aps.length - 3 }}편 더 보기 →</a>
        </div>

        <!-- list: news, schedule, birthdays -->
        <ul v-if="listCount || !soon.length" class="td-list td-main">
          <li v-for="e in data.events" :key="e.ja + e.date">
            <a :href="e.url" target="_blank" rel="noopener"><span class="ic" aria-hidden="true"><Ico :n="catMeta[e.cat].ico" duo size="16" /></span>
              <span><b lang="ja">{{ e.ja }}</b><small><JaText :t="e.ko" />{{ e.time ? ` · ${e.time}` : '' }}<template v-if="e.venue"> · <JaText :t="e.venue" /></template></small><MemberCoins v-if="e.with" :ids="e.with" class="td-coins" /></span><i class="pill">일정</i></a>
          </li>
          <li v-if="isToday && data.events.some((e) => e.nhkwp && endMs(e) > nowMs)">
            <a :href="withBase('/year-end/#watch-korea')" class="kr"><span class="ic" aria-hidden="true"><Ico n="tv" duo size="16" /></span>
              <span><b>한국에서도 같은 시각에 TV로 볼 수 있어요</b><small>NHK 월드 프리미엄 채널 · 통신사별로 보는 법</small></span><i class="pill">보는 법</i></a>
          </li>
          <li v-for="n in data.news" :key="n.url">
            <a :href="n.url" target="_blank" rel="noopener"><span class="ic" aria-hidden="true"><Ico :n="tagMeta[n.tag].ico" duo size="16" /></span>
              <span><b>{{ n.ko }}</b><small lang="ja">{{ n.ja }}</small></span><i class="pill">공식 소식</i></a>
          </li>
          <li v-for="m in data.eve" :key="'eve-' + m.id">
            <a :href="withBase(`/members/${m.id}`)" :style="{ '--mc': m.color }" class="eve"><span class="ic" aria-hidden="true"><Ico n="cake" duo size="16" /></span>
              <span><b>내일은 {{ m.ko }}의 생일</b><small lang="ja">{{ m.ja }} · {{ m.birthday.slice(5).replace('-', '/') }}<template v-if="eveShow(m.id)"> · <span lang="ko">{{ eveShow(m.id) }}</span></template></small></span><i class="pill">D-1</i></a>
          </li>
          <li v-for="n in data.opening" :key="'op-' + n.url">
            <a :href="opOwn(n) ? withBase(n.internal!) : n.url" :target="opOwn(n) ? undefined : '_blank'" :rel="opOwn(n) ? undefined : 'noopener'" class="opening"><span class="ic" aria-hidden="true"><Ico :n="opTimed(n) ? 'ticket' : 'gift'" duo size="16" /></span>
              <span><b>{{ n.dl }} · {{ opTimed(n) ? `${n.opens!.slice(11)} ${opWord(n)} 시작` : isToday ? `오늘부터 ${opWord(n)}` : `${opWord(n)} 시작` }}</b><small lang="ja">{{ n.ja }}</small></span><i class="pill">{{ !isToday ? `${opWord(n)} 시작` : closed(n) ? `${opWord(n)} 종료` : !opTimed(n) || nowMs < Date.parse(`${n.opens}:00+09:00`) ? '오늘 시작' : `${opWord(n)} 중` }}</i></a>
          </li>
          <li v-for="n in data.closing" :key="'dl-' + n.deadline + n.url">
            <a :href="n.url" :target="n.kr ? undefined : '_blank'" :rel="n.kr ? undefined : 'noopener'" class="closing"><span class="ic" aria-hidden="true"><Ico n="clock" duo size="16" /></span>
              <span><b>{{ n.dl }} · {{ n.deadline!.slice(11) }} 마감</b><small :lang="n.kr ? undefined : 'ja'">{{ n.kr ?? n.ja }}</small></span><i class="pill">{{ !isToday ? '마감' : closed(n) ? '마감됨' : '오늘 마감' }}</i></a>
          </li>
          <li v-if="!listCount && !soon.length" class="empty">오늘은 공식 일정·소식이 아직 없어요. 아래 카운트다운에서 다음 일정을 확인하세요 <Ico n="sparkle" duo size="14" /></li>
        </ul>

        <!-- what comes next: under the list, or across the full width when the big card is short (no empty half) -->
        <div v-if="soon.length" class="td-soon">
          <p class="soon-h"><Ico n="calendar" duo size="14" /> {{ listCount ? '그다음 일정' : '새 공지는 없어요 · 그다음 일정' }}</p>
          <ul class="td-list" :class="{ four: soon.length === 4 }">
            <li v-for="(x, i) in soon" :key="'soon-' + x.e.date + x.e.ja" class="soon" :class="{ late: i >= soon.length - 2 && listCount + i > 2, fifth: i > (soon.length === 4 ? 3 : 2) }">
              <a :href="withBase(`/schedule/#d-${x.e.date}`)"><span class="sd"><b>{{ x.md }}</b><small>{{ x.wd }} · {{ x.d === 0 ? '오늘' : `D-${x.d}` }}</small></span>
                <span><b lang="ja">{{ x.e.short ?? x.e.ja }}</b><small>{{ x.e.time ? `${x.e.time} · ` : '' }}<JaText :t="x.e.ko" /></small></span><span class="cat" aria-hidden="true"><Ico :n="catMeta[x.e.cat].ico" duo size="16" /></span></a>
            </li>
          </ul>
        </div>
      </div>
      <nav v-if="week.length" class="wk7" aria-label="이번 주 일정">
        <p class="wk7-h"><Ico n="calendar" duo size="15" /> 이번 주 <small>{{ weekCount }}개</small></p>
        <ol>
          <li v-for="x in week" :key="x.d" :style="{ '--wi': x.i }">
            <a :href="withBase(`/schedule/#d-${x.d}`)" class="wk7-d" :class="{ today: x.i === 0, has: x.items.length, sun: x.wd === '日', sat: x.wd === '土' }"
              :aria-label="`${+x.d.slice(5, 7)}월 ${x.n}일(${x.wd}) ${x.items.length ? x.items.map((e) => e.ja).join(', ') : '일정 없음'}${x.mine ? ' · 내 일정 있음' : ''}`">
              <span class="wk7-wd">{{ x.i === 0 ? '오늘' : x.wd }}</span>
              <b>{{ x.n }}</b>
              <span class="wk7-ic" aria-hidden="true"><Ico v-for="e in x.items.slice(0, 3)" :key="e.ja" :n="catMeta[e.cat].ico" duo size="14" /><small v-if="x.items.length > 3">+{{ x.items.length - 3 }}</small><template v-if="!x.items.length">·</template></span>
              <i v-if="x.mine" class="wk7-mine" aria-hidden="true"><Ico n="heart" duo size="11" /></i>
            </a>
          </li>
        </ol>
      </nav>
      <section v-if="deadlines.length" class="dl" aria-labelledby="dl-h">
        <p id="dl-h" class="dl-h"><Ico n="clock" duo size="15" /> 마감 임박 <small>공식 공지와 멜론티켓 기준</small></p>
        <ul>
          <li v-for="x in deadlines" :key="x.n.deadline + x.n.url">
            <a :href="x.n.url" :target="x.n.kr ? undefined : '_blank'" :rel="x.n.kr ? undefined : 'noopener'" :class="{ hot: x.hot }">
              <span class="dl-when"><b>{{ x.when }}</b><small>{{ x.rest }}</small></span>
              <span class="dl-what"><b>{{ x.n.dl }}</b><small :lang="x.n.kr ? undefined : 'ja'">{{ x.n.kr ?? x.n.ja }}</small></span>
              <Ico n="arrow" size="14" class="dl-go" />
            </a>
          </li>
        </ul>
      </section>
      <p class="td-checked" :title="`확인한 곳: ${status.checked.join(' · ')}`"><Ico n="refresh" size="13" /> 마지막 확인 {{ checked }} (KST) · 6시간마다 공식 소식·스케줄·영상을 다시 확인해요</p>
      <p class="td-foot"><a :href="withBase('/news/')">공식 소식 전체 →</a><a :href="withBase('/schedule/')">스케줄 →</a><a :href="withBase('/videos/')">영상 아카이브 →</a><a :href="withBase('/appearances/')">출연 아카이브 →</a></p>
    </template>
  </section>
</template>

<style scoped>
.td { position: relative; margin: 8px 0 34px; padding: 22px 24px 18px; border-radius: 30px; color: #3a2340; overflow: hidden;
  background: radial-gradient(110% 120% at 0% 0%, #ffe4ef 0%, transparent 55%), radial-gradient(110% 120% at 100% 100%, #efe6ff 0%, transparent 55%), #fff;
  border: 1.5px solid #f3d6e4; box-shadow: 0 24px 50px -36px rgba(201, 47, 105, 0.45); }
.td-head { display: flex; flex-direction: column; gap: 2px; }
.td-kicker { margin: 0 !important; display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 900; letter-spacing: 0.2em; color: #ad2459; }
.td-dot { width: 9px; height: 9px; border-radius: 50%; background: #ff4d8d; box-shadow: 0 0 0 0 rgba(255, 77, 141, 0.6); animation: ping 1.8s ease-out infinite; }
@keyframes ping { 0% { box-shadow: 0 0 0 0 rgba(255, 77, 141, 0.55); } 100% { box-shadow: 0 0 0 12px rgba(255, 77, 141, 0); } }
.td-head h2 { margin: 0 !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: clamp(24px, 3.4vw, 34px) !important; line-height: 1.2; letter-spacing: -0.01em; }
.td-note { margin: 6px 0 0 !important; display: flex; align-items: center; flex-wrap: wrap; gap: 5px; font-size: 13px; font-weight: 700; color: #6a4f70; }
.td-note b { color: #8a2a55; font-weight: 800; }
.td-date { font-size: 0.55em; font-weight: 700; color: #735779; margin-left: 6px; font-variant-numeric: tabular-nums; }
.td-skel { display: grid; grid-template-columns: 1.3fr 1fr; gap: 14px; margin-top: 16px; }
.td-skel i { height: 120px; border-radius: 20px; background: linear-gradient(90deg, #faf0f5, #fff, #faf0f5); background-size: 200% 100%; animation: shimmer 1.4s linear infinite; }
@keyframes shimmer { to { background-position: -200% 0; } }
.td-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 16px; margin-top: 16px; align-items: start; }
.td-grid > * { min-width: 0; }
.td-grid.solo { grid-template-columns: minmax(0, 1fr); }
.td-feats { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
.feat { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 10px 10px 14px; border-radius: 22px; background: #fff; border: 1.5px solid #f6e0ea;
  text-decoration: none !important; color: #3a2340 !important; transition: transform 0.5s cubic-bezier(.34, 1.56, .64, 1), box-shadow 0.3s; animation: rise 0.7s cubic-bezier(.34, 1.56, .64, 1) both; }
.feat:nth-child(2) { animation-delay: 0.08s; } .feat:nth-child(3) { animation-delay: 0.16s; }
@keyframes rise { from { opacity: 0; translate: 0 14px; } }
/* a press article has no thumbnail: only the tag, not an empty 16:9 box */
.feat .feat-th.bare { aspect-ratio: auto; height: auto; min-height: 0; background: none; overflow: visible; padding: 4px 4px 0; }
.feat-th.bare .feat-tag { position: static; }
.feat:hover { transform: translateY(-3px) rotate(-0.4deg); box-shadow: 0 18px 30px -22px rgba(90, 30, 70, 0.5); }
.feat-th { position: relative; display: block; aspect-ratio: 16 / 9; border-radius: 16px; overflow: hidden; background: #fbe9f1; }
.feat-th img { width: 100%; height: 100%; object-fit: cover; }
.feat-tag { position: absolute; left: 8px; top: 8px; display: inline-flex; align-items: center; gap: 4px; --ico-fill: rgba(255, 255, 255, 0.35); padding: 3px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 800; color: #fff; background: rgba(42, 16, 48, 0.82); }
.dur { position: absolute; right: 8px; bottom: 8px; padding: 2px 7px; border-radius: 8px; font-style: normal; font-size: 11px; font-weight: 700; color: #fff; background: rgba(0, 0, 0, 0.72); }
.feat-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 0 4px; }
.feat-body strong { font-size: 17px; line-height: 1.4; }
.feat-body small { font-size: 12.5px; color: #5a4060; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.feat-body em { font-style: normal; font-size: 11.5px; color: #735779; }
.td-list { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.td-list li { margin: 0 !important; animation: rise 0.6s cubic-bezier(.34, 1.56, .64, 1) both; }
.td-list li:nth-child(2) { animation-delay: 0.06s; } .td-list li:nth-child(3) { animation-delay: 0.12s; } .td-list li:nth-child(4) { animation-delay: 0.18s; }
.td-list a { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 18px; background: #fdf6fa; text-decoration: none !important; color: #3a2340 !important; transition: background 0.2s, transform 0.4s cubic-bezier(.34, 1.56, .64, 1); }
.td-list a:hover { background: #fbe8f1; transform: translateX(3px); }
.td-list .ic { flex: none; width: 36px; height: 36px; display: grid; place-items: center; border-radius: 12px; background: #fff; font-size: 18px; color: #c92f69; --ico-fill: #ffd3e4; }
.td-list a > span:nth-child(2) { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.td-list b { font-size: 14.5px; line-height: 1.35; }
.td-list small { font-size: 12px; color: #5a4060; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.td-list a.eve .ic { color: var(--mc); background: color-mix(in srgb, var(--mc) 14%, white); --ico-fill: color-mix(in srgb, var(--mc) 30%, white); }
.td-list a.kr .ic { color: #fff; background: #17714f; --ico-fill: rgba(255, 255, 255, 0.3); }
.td-list a.closing .ic { color: #fff; background: #c2185b; --ico-fill: rgba(255, 255, 255, 0.3); }
.td-list a.opening .ic { color: #fff; background: #7a3fb5; --ico-fill: rgba(255, 255, 255, 0.3); }
.pill { flex: none; font-style: normal; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 999px; color: #8a2350; background: #fde3ee; }
.bd a { background: color-mix(in srgb, var(--mc) 16%, white); }
.soon-h { display: flex; align-items: center; gap: 6px; margin: 4px 0 8px !important; font-size: 13px; font-weight: 800; color: #6a4f70; }
.soon .sd { flex: none; width: 64px; display: flex; flex-direction: column; align-items: center; padding: 5px 0; border-radius: 12px; background: #fff; }
.soon .sd b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 16px; line-height: 1.2; font-variant-numeric: tabular-nums; }
.soon .sd small { font-size: 11px; font-weight: 700; color: #8a2a55; }
.soon .cat { flex: none; color: #c92f69; --ico-fill: #ffd3e4; }
@media (max-width: 860px) { .soon.late { display: none; } } /* one column: the week strip follows right below */
@media (min-width: 861px) {
  .td-grid { grid-template-rows: auto 1fr; }
  .td-feats { grid-row: 1 / span 2; }
  .td-soon { grid-column: 2; }
  .solo .td-feats, .wide .td-feats { grid-row: auto; }
  .solo .td-soon { grid-column: 1; }
  .wide .td-soon { grid-column: 1 / -1; }
  .wide .td-soon ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .wide .td-soon ul.four { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .wide .fifth { display: none; }
  .wide .soon a { height: 100%; }
  .wide .soon b[lang='ja'] { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
}
@media (min-width: 861px) and (max-width: 1120px) { .wide .td-soon ul, .wide .td-soon ul.four { grid-template-columns: minmax(0, 1fr); } }
.empty { padding: 14px; border-radius: 18px; background: #fdf6fa; font-size: 13.5px; color: #5a4060; }
.td-next { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin: 12px 0 14px; padding: 10px 14px; border-radius: 16px; background: #2f1a35; color: #fff !important; text-decoration: none !important; font-size: 14px; transition: transform 0.35s cubic-bezier(.34, 1.56, .64, 1); }
.td-next:hover { transform: translateY(-2px); }
.tn-k { font-size: 11.5px; font-weight: 900; letter-spacing: 0.08em; color: #ffd1e3; }
.tn-w { padding: 2px 8px; border-radius: 999px; background: #ff4f8b; font-size: 12.5px; font-weight: 800; }
.td-next b { flex: 1; min-width: 0; font-weight: 800; overflow-wrap: anywhere; }
.tn-go { font-weight: 900; }
/* happening now: warm red bar with a breathing dot; the 'next' bar tucks in beneath it */
.td-now { background: linear-gradient(100deg, #9c1150, #d81b60); margin-bottom: 8px; }
.td-now .tn-k { display: inline-flex; align-items: center; gap: 7px; color: #fff; }
.td-now .tn-w { background: rgba(42, 16, 48, 0.32); }
.live-dot { position: relative; width: 9px; height: 9px; border-radius: 50%; background: #fff; }
.live-dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #fff; animation: live-ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes live-ping { 0% { transform: scale(1); opacity: 0.7; } 80%, 100% { transform: scale(2.6); opacity: 0; } }
.td-next.after { margin-top: 0; padding: 8px 14px; font-size: 13px; background: #4a2c52; }
@media (prefers-reduced-motion: reduce) { .td-next { transition: none; } .live-dot::after { animation: none; opacity: 0; } }
@media (max-width: 640px) { .td-next b { order: 3; flex-basis: 100%; } .tn-go { margin-left: auto; } }
/* your next marked event: a soft pink row under the dark 'next' bar */
.td-mine { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin: -6px 0 14px; padding: 8px 14px; border-radius: 14px; background: #fde3ee; color: #6b1d43 !important; text-decoration: none !important; font-size: 13px; transition: transform 0.35s cubic-bezier(.34, 1.56, .64, 1); }
.td-mine:hover { transform: translateY(-2px); }
.tm-k { font-size: 11.5px; font-weight: 900; letter-spacing: 0.04em; }
.tm-w { padding: 1px 8px; border-radius: 999px; background: #fff; font-weight: 800; font-size: 12px; }
.td-mine b { flex: 1; min-width: 0; font-weight: 800; overflow-wrap: anywhere; }
@media (max-width: 640px) { .td-mine b { order: 3; flex-basis: 100%; } }
@media (prefers-reduced-motion: reduce) { .td-mine { transition: none; } }
.td-checked { margin: 12px 0 0 !important; font-size: 12px; color: #6a4f70; }
/* this week strip */
.wk7 { margin-top: 14px; }
.dl { margin-top: 14px; }
.dl-h { margin: 0 0 6px !important; display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 900; color: #3a2340; }
.dl-h small { font-weight: 700; color: #6a4f70; }
.dl ul { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; gap: 6px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); }
.dl li { margin: 0 !important; }
.dl a { display: flex; align-items: center; gap: 12px; padding: 9px 12px; border-radius: 16px; background: #fdf6fa; color: #3a2340 !important; text-decoration: none !important; transition: background 0.2s, transform 0.35s cubic-bezier(.34, 1.56, .64, 1); }
.dl a:hover { background: #fbe8f1; transform: translateX(3px); }
.dl-when { flex: none; display: flex; flex-direction: column; align-items: center; min-width: 92px; padding: 4px 8px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1.5px #f3d6e4; font-variant-numeric: tabular-nums; }
.dl-when b { font-size: 13px; }
.dl-when small { font-size: 11px; font-weight: 700; color: #6a4f70; }
.dl a.hot .dl-when { background: #c2185b; box-shadow: none; color: #fff; }
.dl a.hot .dl-when small { color: #ffe3ef; }
.dl-what { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
.dl-what b { font-size: 14px; line-height: 1.35; }
.dl-what small { font-size: 11.5px; color: #6a4f70; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dl-go { flex: none; color: #c2185b; }
.wk7-h { margin: 0 0 6px !important; font-size: 13px; font-weight: 900; color: #3a2340; }
.wk7-h small { font-weight: 700; color: #6a4f70; margin-left: 4px; }
.wk7 ol { list-style: none; margin: 0 !important; padding: 0 !important; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; }
.wk7 li { margin: 0 !important; }
.wk7-d { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 2px 8px; border-radius: 14px; background: #fdf6fa; color: #3a2340 !important; text-decoration: none !important; transition: transform 0.35s cubic-bezier(.34, 1.56, .64, 1), background 0.2s; }
.wk7-d.has { background: #fff; box-shadow: inset 0 0 0 1.5px #f6d6e5; }
.wk7-d.today { background: #2f1a35; color: #fff !important; box-shadow: none; }
/* with a 최애 picked (<html data-oshi>), the my-next row and week strip take her colour (ink-capped like the rest of the site) */
html[data-oshi] .td-mine { background: color-mix(in srgb, var(--oshi) 14%, white); color: var(--custo-accent) !important; }
html[data-oshi] .wk7-d.has { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--oshi) 32%, white); }
html[data-oshi] .wk7-d.today { background: var(--custo-accent); }
.wk7-d:hover { transform: translateY(-3px); }
.wk7-wd { font-size: 11px; font-weight: 800; color: #6a4f70; }
.wk7-d.sun .wk7-wd { color: #c92f69; }
.wk7-d.sat .wk7-wd { color: #2f6db5; }
.wk7-d.today .wk7-wd { color: #ffd1e3; }
.wk7-d b { font-family: 'Zen Maru Gothic', sans-serif; font-size: 18px; line-height: 1.1; }
.wk7-ic { display: inline-flex; align-items: center; gap: 1px; font-size: 12px; line-height: 1.2; min-height: 15px; white-space: nowrap; color: #c92f69; --ico-fill: #ffd3e4; }
.wk7-ic small { font-size: 10px; font-weight: 800; margin-left: 2px; letter-spacing: 0; }
.wk7-mine { position: absolute; top: -5px; right: -3px; font-size: 11px; font-style: normal; color: #e0457f; --ico-fill: #ff8fb8; }
@media (max-width: 400px) { .wk7 ol { gap: 4px; } .wk7-ic { font-size: 10.5px; } .wk7-ic .ico { width: 12px; height: 12px; } }
/* the week arrives left to right like dominoes; today's icons give one little nod */
.wk7 li { animation: wk7-in 0.55s cubic-bezier(.34, 1.56, .64, 1) both; animation-delay: calc(var(--wi, 0) * 55ms); }
.wk7-d.today .wk7-ic { display: inline-block; animation: wk7-nod 0.9s ease-in-out 0.6s 1 both; }
@keyframes wk7-in { from { opacity: 0; transform: translateY(10px) scale(0.92); } }
@keyframes wk7-nod { 0%, 100% { transform: rotate(0); } 30% { transform: rotate(-12deg) translateY(-1px); } 60% { transform: rotate(8deg); } }
@media (prefers-reduced-motion: reduce) { .wk7-d { transition: none; } .wk7 li, .wk7-d.today .wk7-ic { animation: none; } }
.td-checked + .td-foot { margin-top: 6px !important; }
.td-foot { display: flex; gap: 16px; flex-wrap: wrap; justify-content: flex-end; margin: 14px 0 0 !important; font-size: 13px; font-weight: 700; }
.td-foot a { color: #a33366 !important; }
.feat.vid .feat-body strong { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.bwrap { display: flex; flex-direction: column; }
.b-card { display: flex; justify-content: flex-end; margin: 2px 6px 0; } /* BirthdayCard has two roots, so a class on it wouldn't land — wrap it */
.bcard { position: relative; overflow: hidden; display: flex; align-items: center; gap: 16px; padding: 20px 22px; border-radius: 24px; color: #fff !important; text-decoration: none !important;
  background: radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, var(--mc) 70%, white), transparent 60%), linear-gradient(135deg, color-mix(in srgb, var(--mc) 62%, #2a1030), color-mix(in srgb, var(--mc) 40%, #2a1030));
  box-shadow: 0 24px 40px -26px color-mix(in srgb, var(--mc) 80%, #2a1030); animation: bpop 0.8s cubic-bezier(.34, 1.56, .64, 1) both; }
@keyframes bpop { from { opacity: 0; transform: scale(0.94) rotate(-1.5deg); } }
.b-kanji { flex: none; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 22px; background: #fff; color: color-mix(in srgb, var(--mc) 55%, #2a1030); font-family: 'Zen Maru Gothic', sans-serif; font-size: 34px; font-weight: 900; transform: rotate(-6deg); animation: wob 2.8s ease-in-out infinite; }
@keyframes wob { 50% { transform: rotate(6deg) translateY(-3px); } }
.b-body { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.b-body small { font-size: 11.5px; font-weight: 900; letter-spacing: 0.18em; opacity: 0.92; }
.b-body strong { font-family: 'Zen Maru Gothic', sans-serif; font-size: 20px; line-height: 1.3; }
.b-body em { font-style: normal; font-size: 13px; opacity: 0.92; }
.b-go { margin-top: 6px; align-self: flex-start; padding: 5px 12px; border-radius: 999px; background: rgba(255, 255, 255, 0.95); color: color-mix(in srgb, var(--mc) 50%, #2a1030); font-size: 12.5px; font-weight: 800; }
.b-hearts { position: absolute; inset: 0; pointer-events: none; }
.b-hearts i { position: absolute; bottom: -20px; left: calc(var(--k) * 10% + 2%); font-style: normal; font-size: calc(12px + var(--k) * 1.5px); color: rgba(255, 255, 255, 0.55); animation: float calc(3.2s + var(--k) * 0.35s) ease-in infinite; animation-delay: calc(var(--k) * -0.7s); }
@keyframes float { to { transform: translateY(-190px) rotate(25deg); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .bcard, .b-kanji, .b-hearts i { animation: none; } .b-hearts { display: none; } }
@media (max-width: 520px) { .bcard { padding: 16px; gap: 12px; align-items: flex-start; } .b-kanji { width: 44px; height: 44px; font-size: 24px; border-radius: 14px; } .b-body strong { font-size: 17px; } .b-go { white-space: nowrap; } }
.td-more { align-self: start; display: block; padding: 10px 14px; border-radius: 16px; background: #fdf6fa; font-size: 13px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
@media (max-width: 860px) {
  .td-grid { grid-template-columns: minmax(0, 1fr); }
  .td { padding: 18px 14px 14px; border-radius: 24px; }
  .td-skel { grid-template-columns: 1fr; }
}
@media (max-width: 520px) { .pill { display: none; } }
@media (prefers-reduced-motion: reduce) { .td-dot, .feat, .td-list li, .td-skel i { animation: none; } .feat, .td-list a { transition: none; } }

.td-coins { margin-top: 4px; }
</style>
