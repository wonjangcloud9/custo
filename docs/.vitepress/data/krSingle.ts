// Korean debut single 「두근뚜근?」 (2027-01-18). Read 2026-12-28 17:00: PR TIMES 000000994, special site cutiestreet-sukidoki.com,
// each shop's own notice page. `card` = shop-only photocard (one of 8 at random per copy). A price is given only where the page showed one.
export const KR_SITE = 'https://cutiestreet-sukidoki.com/'
export const KR_PRESS = 'https://prtimes.jp/main/html/rd/p/000000994.000017258.html'
export const KR_SIGN = 'https://www.applemusic.co.kr/board/board.html?code=applemusic_board2&page=1&type=v&num1=996385&num2=00000&lock=N'
export const KR_TRACKS = ['두근뚜근?', '귀엽기만 하면 안 되나요?', '동글동글 동글이']
export const KR_VERSIONS = [
  { n: '포토북 ver.', s: '44쪽 포토북 · CD · 엽서 · 포토카드 8종 중 1장' },
  { n: '디지팩 ver.', s: '16쪽 포토북 · CD · 접지 포스터 · 스티커 · 포토카드 8종 중 1장' },
]
export const KR_SHOPS: { n: string; card: string; price?: string; url: string }[] = [
  { n: '위버스샵', card: '포토북 · 디지팩 둘 다', url: 'https://shop.weverse.io/ko/shop/KRW/artists/250/notices/15425' },
  { n: '예스24', card: '포토북', price: '17,100원 / 13,400원', url: 'https://www.yes24.com/product/category/series/003001018002001?SeriesNumber=393234' },
  { n: '알라딘', card: '포토북', url: 'https://www.aladin.co.kr/events/wevent.aspx?EventId=320184' },
  { n: '메이크스타', card: '포토북', price: '17,100원 (포토북)', url: 'https://www.makestar.com/product/23344' },
  { n: '뮤직플랜트', card: '포토북', price: '17,100원 / 13,400원', url: 'https://www.musicplant.co.kr/shop/detail.php?pno=35F56990CEF4A2543DA237B1116EB952&urlfix=Y' },
  { n: '뮤직코리아', card: '포토북', url: 'https://www.musickorea.asia/Board/view/board_name/eventnotice/idx/192036/category/119/page/1/n_apply/1' },
]
