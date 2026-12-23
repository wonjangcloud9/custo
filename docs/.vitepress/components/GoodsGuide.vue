<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { useClock, BUILD_TIME } from '../theme/today'

// '큐스토 굿즈 파는곳 · 구매방법 · 응원봉 가격 · 도쿄/오사카/후쿠오카 굿즈' (Naver·Google suggestions, 2026-12-23). Sources, all read 2026-12-23:
//   prices       official goods lineup for COUNTDOWN JAPAN 26/27 (news 100021, image) — the FAN LIGHT and towel match the shop's prices
//   official shop asobisystem.shop/shops/cutie-street (384 products, one on sale), order window from news 97975
//   animate      PR TIMES 000000958 (store list); CD prices from animate KOREA Online Shop's search
//   won prices   official lineup images for the July 2026 Seoul shows and pop-up (news 85276, 2026-07-21) — the newest won prices there are
//   kuji         1kuji.com/products/cutiestreet (price, dates, shops), prize names also inside-games.jp 2026-08-03
//   Photoism     the group's YouTube post (8/10–9/10, shops) and @photoism_kr on X (7/27–8/26)
// The shop's FAQ has a '海外への発送' entry whose answer could not be read, so the page does not say whether it ships to Korea.
const CHECKED = '2026.12.23'
const LINEUP = 'https://cutiestreet.asobisystem.com/news/detail/100021'
const SHOP = 'https://asobisystem.shop/shops/cutie-street'
const SHOP_FAQ = 'https://asobisystem.shop/faqs'
const WINDOW = 'https://cutiestreet.asobisystem.com/news/detail/97975'
const RELEASE = 'https://prtimes.jp/main/html/rd/p/000000958.000017258.html'
const ANIMATE_KR = 'https://www.animate-onlineshop.co.kr/goods/goods_search.php?keyword=KAWAII+LAB'

const KR = ['홍대', '부산', '잠실 롯데', '수원', '온라인숍']
const JP = [
  { c: '도쿄', s: ['이케부쿠로 본점', '아키하바라', '시부야', '신주쿠'] },
  { c: '오사카', s: ['닛폰바시', '우메다'] },
  { c: '후쿠오카', s: ['라시크 후쿠오카 텐진'] },
  { c: '교토 · 고베', s: ['아반티 교토', '산노미야'] },
  { c: '그 외', s: ['삿포로', '센다이', '요코하마 비브레', '나고야', '히로시마'] },
]
const PRICES = [
  { ko: '기본 타월', ja: '定番タオル', p: '2,000' },
  { ko: '기본 티셔츠 ver.3 (블랙)', ja: '定番Tee ver.3', p: '3,500' },
  { ko: '캡 모자', ja: 'Cap', p: '3,500' },
  { ko: '냥스토 볼록 스티커', ja: 'にゃんすとぷっくりシール', p: '1,200' },
  { ko: '랜덤 트레이딩 카드 (1장)', ja: 'ランダムトレーディングカード', p: '200' },
  { ko: '랜덤 캡슐 (1개)', ja: 'ランダムカプセル', p: '500' },
]
const SEOUL = 'https://cutiestreet.asobisystem.com/news/detail/85276'
const KUJI = 'https://1kuji.com/products/cutiestreet'
const PHOTOISM = 'https://www.youtube.com/post/Ugkx2lThmI3k4yTqTmzKb_xgcUkQ_ItCRpci'
const PHOTOISM_1 = 'https://x.com/photoism_kr/status/2079529408130662668'
const WON = [
  { ko: '공식 응원봉 (팬라이트)', d: '배터리 포함', p: '80,000' },
  { ko: '펜라이트 ver.2', d: '배터리 포함', p: '50,000' },
  { ko: '멤버별 카와누이 인형', d: '8종', p: '45,000' },
  { ko: '최애 유니폼', d: '멤버 컬러 8종', p: '79,000' },
  { ko: '최애 어필 티셔츠 ver.2', d: 'XL · 멤버 컬러 8종', p: '50,000' },
  { ko: '기본 티셔츠 한국 에디션', d: '블랙 · 화이트 / M, L, XL', p: '50,000' },
  { ko: '최애 어필 우치와(부채) ver.2', d: '8종', p: '30,000' },
  { ko: '클리어 숄더백', d: 'XL', p: '30,000' },
  { ko: '한국 한정 슬로건 타월', d: '파우치 포함', p: '22,000' },
  { ko: '아크릴 스탠드', d: '로즈 리본 의상 · 8종', p: '21,000' },
  { ko: '볼록 스티커', d: '1장', p: '15,000' },
  { ko: '랜덤 캔배지', d: '16종 중 1개', p: '7,000' },
  { ko: '랜덤 트레이딩 카드 ver.13', d: '24종 중 1장', p: '3,300' },
]
const clock = useClock()
const now = computed(() => clock.value ?? BUILD_TIME)
const xmas = computed(() => now.value <= Date.parse('2026-12-31T23:59:59+09:00'))
const beforeKintex = computed(() => now.value < Date.parse('2027-01-23T20:00:00+09:00'))
</script>

<template>
  <div class="gg">
    <nav class="gg-jump" aria-label="굿즈 바로 찾기">
      <a href="#light"><Ico n="penlight" duo size="20" />응원봉 가격</a>
      <a href="#won"><Ico n="ticket" duo size="20" />내한 공연 가격</a>
      <a href="#in-korea"><Ico n="pin" duo size="20" />한국 매장</a>
      <a href="#in-japan"><Ico n="globe" duo size="20" />일본 여행에서</a>
      <a href="#online"><Ico n="gift" duo size="20" />공식 온라인몰</a>
      <a href="#kuji"><Ico n="sparkle" duo size="20" />쿠지·포토이즘</a>
    </nav>

    <section id="light" class="light" aria-labelledby="gg-light">
      <div>
        <h2 id="gg-light">공식 응원봉</h2>
        <p class="nm">CUTIE STREET OFFICIAL FAN LIGHT</p>
        <p class="big"><b>5,700</b>엔 <small>세금 포함 · AAA 건전지 포함 · 한 번에 1개</small></p>
      </div>
      <ul>
        <li><b>서울</b> 2026년 7월 내한 공연에서는 80,000원이었어요.</li>
        <li><b>일본 공연장</b> 12/27 COUNTDOWN JAPAN 현장 굿즈 목록에 있어요.</li>
        <li><b>온라인</b> 공식 몰은 {{ CHECKED }} 기준 판매가 끝난 상태예요.</li>
        <li v-if="beforeKintex"><b>킨텍스</b> 1/23 공연의 굿즈 목록과 원화 가격은 아직 발표 전이에요.</li>
      </ul>
    </section>

    <section id="won" aria-labelledby="gg-won">
      <h2 id="gg-won">내한 공연 굿즈는 얼마였어요?</h2>
      <p>2026년 7월 서울 공연과 성수 팝업의 공식 판매가예요. <template v-if="beforeKintex">1/23 킨텍스 공연의 상품과 가격은 아직 발표 전이라, 예산을 잡을 때 참고만 해 주세요.</template></p>
      <ul class="pr">
        <li v-for="x in WON" :key="x.ko"><span><b>{{ x.ko }}</b><small>{{ x.d }}</small></span><strong>{{ x.p }}<i>원</i></strong></li>
      </ul>
      <ul class="tips">
        <li><b>카드 결제만</b> 됐어요. 상품마다 한 번에 살 수 있는 개수도 정해져 있었어요.</li>
        <li><b>공연 당일 14:00–17:50</b>에 팔고, 끝난 뒤 30분 더 열었어요.</li>
        <li><b>날마다 수량이 따로</b> 있어서, 그날 물량이 다 팔리면 품절이었어요.</li>
      </ul>
      <p class="go"><a :href="SEOUL" target="_blank" rel="noopener">공식 굿즈 이미지 보기 ↗</a><a :href="withBase('/korea/')">킨텍스 공연 안내 →</a></p>
    </section>

    <section id="in-korea" aria-labelledby="gg-kr">
      <h2 id="gg-kr">한국에서 사기</h2>
      <p>애니메이트 한국 매장에서 공식 일러스트 굿즈를 팔아요. 멤버 사진이 아니라 멤버를 그린 일러스트 상품이에요.</p>
      <p class="chips"><span v-for="s in KR" :key="s">{{ s }}</span></p>
      <ul>
        <li>「파자마」 일러스트 굿즈는 12/1부터 순차 판매예요.</li>
        <li v-if="xmas">「크리스마스」 일러스트 굿즈는 <b>12/31까지만</b> 팔아요.</li>
        <li>온라인숍에는 TEAM KAWAII LAB. 음반 『5EVER KAWAII♡』 CUTIE STREET반(16,400원)도 올라와 있어요.</li>
        <li>매장마다 재고가 달라요. 가기 전에 매장 공지를 확인해 주세요.</li>
      </ul>
      <p class="go"><a :href="withBase('/korea/#goods')">상품 6종과 가격 보기 →</a><a :href="ANIMATE_KR" target="_blank" rel="noopener">애니메이트 온라인숍 ↗</a></p>
    </section>

    <section id="in-japan" aria-labelledby="gg-jp">
      <h2 id="gg-jp">일본 여행에서 사기</h2>
      <p>같은 일러스트 굿즈를 파는 일본 애니메이트 14곳이에요.</p>
      <dl class="city">
        <div v-for="x in JP" :key="x.c"><dt>{{ x.c }}</dt><dd>{{ x.s.join(' · ') }}</dd></div>
      </dl>
    </section>

    <section id="online" aria-labelledby="gg-on">
      <h2 id="gg-on">공식 온라인몰 ASOBIMALL</h2>
      <p>응원봉, 타월, 트레이딩 카드, 생일 굿즈까지 나오는 공식 몰이에요. 다만 늘 파는 곳은 아니에요.</p>
      <ol>
        <li><b>기간을 정해 주문을 받아요.</b> 지난 판매는 11/30 20:00부터 12/9 23:59까지였어요.</li>
        <li><b>배송은 나중에 시작돼요.</b> 그때 주문한 굿즈는 2027년 2월 초·중순부터 차례로 발송돼요.</li>
        <li><b>한국 배송은 주문 전에 확인하세요.</b> 몰의 자주 묻는 질문에 해외 발송 항목이 있어요.</li>
      </ol>
      <p class="go"><a :href="SHOP" target="_blank" rel="noopener">큐스트 공식 몰 ↗</a><a :href="SHOP_FAQ" target="_blank" rel="noopener">자주 묻는 질문 ↗</a><a :href="withBase('/news/')">다음 판매 소식 보기 →</a></p>
    </section>

    <section id="prices" aria-labelledby="gg-pr">
      <h2 id="gg-pr">일본 공연장 굿즈는 얼마예요?</h2>
      <p>12/27 COUNTDOWN JAPAN 26/27 현장 판매가예요. 공연마다 상품이 달라져요.</p>
      <ul class="pr">
        <li v-for="x in PRICES" :key="x.ko"><span><b>{{ x.ko }}</b><small lang="ja">{{ x.ja }}</small></span><strong>{{ x.p }}<i>엔</i></strong></li>
      </ul>
    </section>

    <section id="kuji" aria-labelledby="gg-kj">
      <h2 id="gg-kj">이치방쿠지 · 포토이즘 · 팝업</h2>
      <p>2026년 여름에 나온 콜라보예요. 포토이즘과 팝업은 끝났고, 쿠지는 가게마다 물량이 떨어지면 끝나요.</p>
      <dl class="city wide">
        <div><dt>이치방쿠지</dt><dd>일본에서 8/4부터 순차 판매 · 1회 700엔 · 로손, 미니스톱, 서점, 하비숍 등<small>A상 비주얼 보드 세트 · B상 덮밥 그릇 · C상 마스코트 피규어 · D상 아크릴 스탠드 · E상 응원봉 모양 피규어 케이스 · F상 자수 클립 · G상 러버 참 · H상 스티커 · 라스트원상 멤버 음성 알람시계</small></dd></div>
        <div><dt>포토이즘</dt><dd>아티스트 프레임 두 차례 — 7/27–8/26, 8/10–9/10<small>8월 프레임은 한국의 일반 포토이즘 박스와 컬러드 매장에서만 찍을 수 있었어요</small></dd></div>
        <div><dt>성수 팝업</dt><dd>7/23–7/26 · 한국 첫 팝업 스토어<small>팝업 한정: 한국 한정 티셔츠 42,000원 · 레이스 쿠션 키홀더 18,000원 · 응원봉 모양 아크릴 셰이커 키홀더 18,000원 · A2 포스터 15,000원</small></dd></div>
      </dl>
      <p class="go"><a :href="KUJI" target="_blank" rel="noopener">이치방쿠지 공식 ↗</a><a :href="PHOTOISM" target="_blank" rel="noopener">포토이즘 8월 공지 ↗</a><a :href="PHOTOISM_1" target="_blank" rel="noopener">포토이즘 7월 공지 ↗</a></p>
    </section>

    <p class="src">{{ CHECKED }} 확인 · 출처: <a :href="LINEUP" target="_blank" rel="noopener">일본 현장 굿즈 안내</a> · <a :href="SEOUL" target="_blank" rel="noopener">서울 공연·팝업 굿즈 안내</a> · <a :href="WINDOW" target="_blank" rel="noopener">공식 통판 안내</a> · <a :href="RELEASE" target="_blank" rel="noopener">애니메이트 보도자료</a></p>
  </div>
</template>

<style scoped>
.gg { color: #2f1a35; }
.gg p, .gg li { font-size: 15.5px; line-height: 1.7; }
.gg section { scroll-margin-top: 90px; }
.gg-jump { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.gg-jump a { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; border-radius: 16px; background: #fff; border: 1.5px solid #e9bfd2; color: #8f2457 !important; font-size: 15px; font-weight: 800; text-decoration: none !important; }
.gg-jump a:hover { background: #fff0f6; border-color: #c92f69; }
h2 { margin: 34px 0 8px !important; padding: 0 !important; border: 0 !important; font-family: 'Zen Maru Gothic', sans-serif; font-size: 24px !important; line-height: 1.35; }
.light { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 32px; align-items: center; margin-top: 18px; padding: 24px 28px; border-radius: 26px; background: #3a2340; color: #fff; }
.light h2 { margin: 0 !important; font-size: 18px !important; color: #ffd3e4; }
.light .nm { margin: 2px 0 0 !important; font-size: 14px; color: #f3e4ef; }
.light .big { margin: 6px 0 0 !important; font-size: 20px; font-weight: 700; }
.light .big b { margin-right: 2px; font-family: 'Zen Maru Gothic', sans-serif; font-size: 48px; line-height: 1.1; font-variant-numeric: tabular-nums; }
.light .big small { display: block; font-size: 13.5px; font-weight: 500; color: #f3e4ef; }
.light ul { list-style: none; margin: 0 !important; padding: 0 !important; }
.light li { margin: 6px 0 !important; font-size: 14.5px; }
.light li b { margin-right: 6px; color: #ffd3e4; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 !important; }
.chips span { padding: 4px 14px; border-radius: 999px; background: #e9effc; color: #24428f; font-size: 14.5px; font-weight: 800; }
.go { display: flex; flex-wrap: wrap; gap: 4px 22px; margin: 10px 0 0 !important; }
.go a { display: inline-flex; align-items: center; min-height: 40px; font-weight: 800; color: #a33366 !important; text-decoration: none !important; }
.go a:hover { text-decoration: underline !important; }
.city { margin: 12px 0 0 !important; border-top: 1.5px solid #f1dce7; }
.city div { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 12px; padding: 11px 4px; border-bottom: 1.5px solid #f1dce7; }
.city dt { font-size: 15px; font-weight: 800; color: #a33366; }
.city dd { margin: 0; font-size: 15px; line-height: 1.6; }
ul.tips { margin: 14px 0 0 !important; padding-left: 20px !important; }
.city.wide small { display: block; margin-top: 2px; font-size: 13.5px; line-height: 1.6; color: #6a4f70; }
.pr { list-style: none; margin: 12px 0 0 !important; padding: 0 !important; display: grid; grid-template-columns: 1fr 1fr; gap: 0 32px; }
.pr li { margin: 0 !important; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 4px; border-bottom: 1.5px solid #f1dce7; }
.pr b { display: block; font-size: 15px; line-height: 1.4; }
.pr small { display: block; font-size: 12px; line-height: 1.4; color: #6a4f70; }
.pr strong { font-size: 20px; color: #b5164f; white-space: nowrap; font-variant-numeric: tabular-nums; }
.pr i { margin-left: 1px; font-style: normal; font-size: 13px; color: #6a4f70; }
.gg .src { margin-top: 28px !important; font-size: 13px; color: #6a4f70; }
@media (max-width: 640px) {
  .gg-jump { grid-template-columns: 1fr 1fr; }
  .light { grid-template-columns: 1fr; padding: 20px 18px; }
  .city div { grid-template-columns: 82px minmax(0, 1fr); }
  .pr { grid-template-columns: 1fr; }
}
</style>
