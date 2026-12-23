#!/usr/bin/env python3
"""Checks the built pages (docs/.vitepress/dist): links without an address, dead internal links and
anchors, missing/duplicate titles, descriptions and share images, sitemap. Run after loop/preview.sh.
Exit 1 when something needs a look. (#349: the home countdown cards had no href for a month.)"""
import collections, glob, html, os, re, sys

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', '.vitepress', 'dist')
# sections that only exist after the page has loaded in the browser
CLIENT = re.compile(r'^/cutie-land/#(set-[\w-]+|stores)$|^/schedule/#d-\d{4}-\d\d-\d\d$')
bad = []
titles, descs, links, ids = (collections.defaultdict(list), collections.defaultdict(list), collections.defaultdict(set), {})


def first(p, s):
    m = re.search(p, s, re.S)
    return html.unescape(m[1]) if m else ''


for f in glob.glob(R + '/**/*.html', recursive=True):
    s = open(f, encoding='utf-8').read()
    p = re.sub(r'(index)?\.html$', '', f[len(R):])
    ids[p] = set(re.findall(r'\bid="([^"]+)"', s))
    for a in re.findall(r'<a(?=[\s>])[^>]*>', s):
        if not re.search(r'\shref="[^"]', a):
            bad.append(f'NO HREF {p} {a[:110]}')
    for h in re.findall(r'\shref="(/[^"]*)"', s):
        links[html.unescape(h)].add(p)
    if p == '/404':
        continue
    t, d, og = first(r'<title>(.*?)</title>', s), first(r'<meta name="description" content="(.*?)"', s), first(r'property="og:image" content="(.*?)"', s)
    titles[t].append(p)
    descs[d].append(p)
    if not t or not d:
        bad.append(f'NO TITLE/DESCRIPTION {p}')
    if 'rel="canonical"' not in s:
        bad.append(f'NO CANONICAL {p}')
    if not og or not os.path.exists(R + re.sub(r'^https?://[^/]+', '', og).split('?')[0]):
        bad.append(f'SHARE IMAGE {p} {og}')
    if len(re.findall(r'<h1[\s>]', s)) != 1:
        bad.append(f'H1 COUNT {p}')

for group in (titles, descs):
    bad += [f'SAME TEXT {k[:60]} {v[:5]}' for k, v in group.items() if len(v) > 1]
for h, src in links.items():
    a, _, x = h.partition('#')
    a = a.split('?')[0]
    if a not in ids and not os.path.isfile(R + a):
        bad.append(f'DEAD {h} on {sorted(src)[:3]}')
    elif x and a in ids and x not in ids[a] and not CLIENT.match(h):
        bad.append(f'ANCHOR {h} on {sorted(src)[:3]}')
sm = {re.sub(r'^https?://[^/]+', '', u) for u in re.findall(r'<loc>(.*?)</loc>', open(R + '/sitemap.xml', encoding='utf-8').read())}
bad += [f'NOT IN SITEMAP {p}' for p in ids if p != '/404' and p not in sm]
print('\n'.join(bad))
print(f'{len(ids)} pages, {len(links)} internal links, {len(bad)} to look at')
sys.exit(1 if bad else 0)
