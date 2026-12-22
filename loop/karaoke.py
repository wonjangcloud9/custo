"""Compare docs/.vitepress/data/karaoke.ts with TJ Media's and KY's own search pages (run with python3 -I).
Prints numbers that are new on a machine or gone from it; exit 1 if anything differs or a site gave no songs."""
import html, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / 'docs/.vitepress/data/karaoke.ts'
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36'
TJ = 'https://www.tjmedia.com/song/accompaniment_search?nationType=&strType=2&pageNo=1&pageRowCnt=100&searchTxt='
KY = 'https://kysing.kr/search/?category=7&keyword='


def get(url):
    r = subprocess.run(['curl', '-sL', '-m', '25', '-A', UA, url], capture_output=True)
    s = re.sub(r'<(script|style)\b.*?</\1>', '', r.stdout.decode('utf8', 'replace'), flags=re.S)
    return s


def tj(word):
    lines = [re.sub(r'[\u200b\s]+', ' ', x).strip() for x in html.unescape(re.sub(r'<(?!/?(?:span|b|em|strong|mark)\b)[^>]+>', '\n', get(TJ + word))).split('\n')]
    lines = [re.sub(r'<[^>]+>', '', x).strip() for x in lines]
    lines = [x for x in lines if x]
    out = {}
    for i, x in enumerate(lines):
        m = re.fullmatch(r'(?:곡번호\s*)?(\d{4,6})', x)
        if m and 'CUTIESTREET' in ''.join(lines[i + 1:i + 5]).replace(' ', '').upper():
            out[m[1]] = lines[i + 1]
    return out


def ky(word):
    out = {}
    for row in re.findall(r'<ul class="search_chart_list clear">(.*?)</ul>', get(KY + word), re.S):
        n = re.search(r'class="search_chart_num">(\d+)<', row)
        t = re.search(r'<span title="([^"]*)" class="tit">', row)
        if n and re.search(r'title="CUTIE STREET"', row):
            out[n[1]] = html.unescape(t[1]) if t else ''
    return out


with ThreadPoolExecutor(4) as ex:
    a, b, c, d = ex.map(lambda f: f[0](f[1]), [(tj, 'CUTIE+STREET'), (tj, 'CUTIE'), (ky, 'CUTIE+STREET'), (ky, 'CUTIE')])
src = DATA.read_text()
bad = 0
for name, key, live in (('TJ', 'tj', {**a, **b}), ('KY', 'ky', {**c, **d})):
    have = set(re.findall(key + r": '(\d+)'", src))
    print(f'{name}: {len(live)} on the site, {len(have)} in karaoke.ts')
    if not live:
        print('  no songs read - the page may have changed'); bad = 1; continue
    for n in sorted(set(live) - have):
        print(f'  NEW {n}  {live[n]}'); bad = 1
    for n in sorted(have - set(live)):
        print(f'  GONE {n}'); bad = 1
sys.exit(bad)
