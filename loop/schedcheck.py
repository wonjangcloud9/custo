#!/usr/bin/env python3
"""Official news page 1 + schedule lists (this month and the next seven, JST) + the agency's newest press releases
vs the site's data (#276, press since 2026-11-30).

Prints every official id the site doesn't mention yet (events.ts / news.ts / AlbumGuide.vue), with its date and title,
so a today check can't miss an item that appears only on the schedule list (12/2 online sign session, 2026-11-25).
Ids covered through another link carry a comment like `// official schedule detail 46743` in events.ts.
  python3 loop/schedcheck.py              # exit 1 when something is new
  python3 loop/schedcheck.py --forget ID  # self-test: pretend the site lacks ID
  python3 loop/schedcheck.py --months N   # how many month lists to read (default 8)
The window was three months until 2026-11-30: detail 47809 (2027-03-17 GENERATIONS two-man, FC pre-sale from 11/30) sat on
the March page for about nine days unseen. `/news/1/` is the INFORMATION category (page 1), `/news/4/` is VIDEO (MV links).

Press releases: ASOBISYSTEM publishes on PR TIMES (company 17258) and not everything is repeated on the group's own site —
000000958 (2026-11-20: illustration goods at animate, Korean stores included, from 12/1) went unseen for ten days, and
000000966 carried the arena tour final's set list. The keyword page lists the newest few releases without scripts. A release
is known once its number appears in the site's data or components, or in loop/press-seen.txt (read, nothing to add).

NHK (since 2026-12-08): NHK WORLD PREMIUM publishes its programme schedule about a week ahead. An episode whose title names the
group or 紅白 is printed until its number is in events.ts (`nhkwp`) or press-seen.txt (as `nhk 123456`) — 12/12 Venue101 紅白SPECIAL
was never on the group's own schedule. This is also how the 12/31 紅白 listing for Korea shows up: add `nhkwp` to that event.
"""
import datetime, html, json, pathlib, re, sys, urllib.request

O = 'https://cutiestreet.asobisystem.com'
ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = [ROOT / 'docs/.vitepress/data/events.ts', ROOT / 'docs/.vitepress/data/news.ts', ROOT / 'docs/.vitepress/components/AlbumGuide.vue']
SKIP = {'45377'}  # site-wide banner link, not an item
PRESS = 'https://prtimes.jp/topics/keywords/CUTIE%20STREET'
NHK = 'https://nhkworldpremium.com/backend/api/v1/front/episodes?lang=ja'
NHK_WORDS = re.compile(r'紅白|キュースト|きゅーすと|CUTIE ?STREET', re.I)
PRESS_SEEN = ROOT / 'loop/press-seen.txt'


def get(url: str) -> str:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})  # a generic client name: nothing about this project goes out
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')


def text(page: str) -> str:
    page = re.sub(r'<(script|style)[\s\S]*?</\1>', '', page)
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', page)))


def main() -> int:
    known = '\n'.join(p.read_text() for p in DATA)
    if '--forget' in sys.argv:
        known = known.replace(sys.argv[sys.argv.index('--forget') + 1], '')
    jst = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=9)
    months = []
    y, m = jst.year, jst.month
    n = int(sys.argv[sys.argv.index('--months') + 1]) if '--months' in sys.argv else 8
    for _ in range(n):
        months.append((y, m))
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)
    pages = [('news p1', f'{O}/news/1/')] + [(f'{y}-{m:02}', f'{O}/live_information/schedule/list/?viewMode=default&year={y}&month={m}') for y, m in months]
    new = []
    for label, url in pages:
        try:
            src = get(url)
        except Exception as e:  # one bad fetch shouldn't hide the rest
            print(f'{label}: fetch failed ({e})'); continue
        ids = list(dict.fromkeys(re.findall(r'/(?:news|live_information)/detail/(\d+)', src)))
        ids = [i for i in ids if i not in SKIP]
        miss = [i for i in ids if i not in known]
        print(f'{label}: {len(ids)} ids, {len(miss)} new')
        for i in miss:
            kind = 'news' if f'/news/detail/{i}' in src else 'live_information'
            t = text(get(f'{O}/{kind}/detail/{i}'))
            d = re.search(r'20\d\d\.\d\d\.\d\d', t)
            title = re.search(r'ログイン 会員登録 ログイン (.{0,90})', t)
            new.append(i)
            print(f'  NEW {kind}/detail/{i}  {d.group(0) if d else "?"}  {title.group(1).strip() if title else ""}')
    new += press('--forget' in sys.argv and sys.argv[sys.argv.index('--forget') + 1])
    new += nhk('--forget' in sys.argv and sys.argv[sys.argv.index('--forget') + 1])
    return 1 if new else 0


def press(forget) -> list:
    """Newest ASOBISYSTEM releases that mention the group, minus the ones the site already cites."""
    site = ROOT / 'docs/.vitepress'
    known = '\n'.join(p.read_text() for d in ('data', 'components') for p in sorted((site / d).glob('*')) if p.suffix in ('.ts', '.vue'))
    known += PRESS_SEEN.read_text() if PRESS_SEEN.exists() else ''
    if forget:
        known = known.replace(forget, '')
    try:
        src = get(PRESS)
    except Exception as e:
        print(f'press: fetch failed ({e})'); return []
    found = {}
    for m in re.finditer(r'href="[^"]*?/main/html/rd/p/(\d{9})\.000017258\.html"[^>]*>([\s\S]*?)</a>', src):
        t = text(m.group(2)).strip()
        if len(t) > len(found.get(m.group(1), '')):
            found[m.group(1)] = t
    miss = [i for i in found if i not in known]
    print(f'press: {len(found)} ids, {len(miss)} new')
    for i in miss:
        when = ''
        try:
            d = re.search(r'"datePublished":"([^"]+)"', get(f'https://prtimes.jp/main/html/rd/p/{i}.000017258.html'))
            when = d.group(1)[:10] if d else ''
        except Exception:
            pass
        print(f'  NEW press {i}  {when}  {found[i][:90]}  https://prtimes.jp/main/html/rd/p/{i}.000017258.html')
    return miss



def nhk(forget) -> list:
    """Episodes on NHK WORLD PREMIUM's schedule that name the group or 紅白 and aren't linked from events.ts yet."""
    known = DATA[0].read_text() + (PRESS_SEEN.read_text() if PRESS_SEEN.exists() else '')
    if forget:
        known = known.replace(forget, '')
    try:
        item = json.loads(get(NHK))['item']
    except Exception as e:
        print(f'nhk: fetch failed ({e})'); return []
    hits = {}
    for x in item['episodes']:
        t = f"{x.get('programTitle') or ''} {x.get('episodeTitle') or ''}".strip()
        if x.get('episodeId') and NHK_WORDS.search(t):
            hits.setdefault(str(x['episodeId']), (t, []))[1].append(x['schedule'][5:16] + (' 休止(not shown → nhkwpOff)' if x.get('suspendFlg') else ''))
    miss = [i for i in hits if i not in known]
    print(f"nhk: {item['startDate']}~{item['endDate']}, {len(hits)} episodes, {len(miss)} new")
    for i in miss:
        print(f'  NEW nhk {i}  {" / ".join(hits[i][1])}  {hits[i][0][:80]}  https://nhkworldpremium.com/ja/episode/{i}')
    return miss


if __name__ == '__main__':
    sys.exit(main())
