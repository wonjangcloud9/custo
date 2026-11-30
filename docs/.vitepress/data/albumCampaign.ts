// 「CUTIE LAND」 release-week store campaign in Japan (2026-12-01 → 12-07; lottery entries until 12-14).
// Source: official news 98056 (2026-11-30) https://cutiestreet.asobisystem.com/news/detail/98056 — every store and
// member assignment below is copied from that post. Not copied: the per-store list of individual collab posters at
// TOWER RECORDS (the page links to the post for it).
// Store names are split into chain + name so the same shop lines up across lists: the post writes one shop three ways
// ('タワーレコードミニららぽーと名古屋みなとアクルス店', 'TOWER RECORDS mini ららぽーと…', 'ららぽーと名古屋みなとアクルス店').

export type Chain = 'tower' | 'hmv' | 'animate' | 'other'
export type SpotKind = 'check' | 'jewel' | 'towerOshi' | 'standee' | 'animateOshi' | 'hmvLottery' | 'panel'
export interface Spot { chain: Chain; store: string; pref: string; kind: SpotKind; member?: string } // member: id, or 'all'

export const SRC = 'https://cutiestreet.asobisystem.com/news/detail/98056'
export const START = '2026-12-01' // displays, lotteries and receipts start
export const END = '2026-12-07' // displays, posters, TOWER/animate receipts end (HMV receipts run to 12/8)
export const ENTRY_END = '2026-12-14T23:59' // signed-poster entries (TOWER, HMV); animate's web lottery also closes 12/14

/** prefectures north → south, with the Korean name shown on the page */
export const PREFS: [ja: string, ko: string][] = [
  ['北海道', '홋카이도'], ['岩手県', '이와테'], ['宮城県', '미야기'], ['福島県', '후쿠시마'], ['新潟県', '니가타'], ['群馬県', '군마'],
  ['埼玉県', '사이타마'], ['千葉県', '지바'], ['東京都', '도쿄'], ['神奈川県', '가나가와'], ['石川県', '이시카와'], ['静岡県', '시즈오카'],
  ['愛知県', '아이치'], ['京都府', '교토'], ['大阪府', '오사카'], ['兵庫県', '효고'], ['奈良県', '나라'], ['岡山県', '오카야마'],
  ['広島県', '히로시마'], ['香川県', '가가와'], ['福岡県', '후쿠오카'], ['鹿児島県', '가고시마'],
]
export const prefKo: Record<string, string> = Object.fromEntries(PREFS)

export const chainName: Record<Chain, string> = { tower: 'タワーレコード', hmv: '', animate: 'アニメイト', other: '' }
export const storeName = (s: Pick<Spot, 'chain' | 'store'>) => chainName[s.chain] + s.store

type Row = [chain: Chain, store: string, pref: string]
const rows = (kind: SpotKind, member: string | undefined, list: Row[]): Spot[] => list.map(([chain, store, pref]) => ({ chain, store, pref, kind, member }))
const T = (store: string, pref: string): Row => ['tower', store, pref]
const A = (store: string, pref: string): Row => ['animate', store, pref]
const H = (store: string, pref: string): Row => ['hmv', store, pref]

/** HMV's daily message receipt: one member a day, at every HMV store (12/1 → 12/8) */
export const HMV_RECEIPT: [date: string, member: string][] = [
  ['2026-12-01', 'aika'], ['2026-12-02', 'emiru'], ['2026-12-03', 'kana'], ['2026-12-04', 'ayano'],
  ['2026-12-05', 'haruka'], ['2026-12-06', 'miyu'], ['2026-12-07', 'risa'], ['2026-12-08', 'nagisa'],
]

export const spots: Spot[] = [
  // ★チェック衣装 — worn costumes on display, one member per store
  ...rows('check', 'risa', [T('福岡パルコ店', '福岡県')]),
  ...rows('check', 'aika', [T('静岡店', '静岡県')]),
  ...rows('check', 'haruka', [T('札幌パルコ店', '北海道')]),
  ...rows('check', 'nagisa', [T('横浜ビブレ店', '神奈川県')]),
  ...rows('check', 'emiru', [H('HMV&BOOKS SHIBUYA', '東京都')]),
  ...rows('check', 'ayano', [T('ららぽーと名古屋みなとアクルス店', '愛知県')]),
  ...rows('check', 'miyu', [T('神戸店', '兵庫県')]),
  ...rows('check', 'kana', [T('金沢フォーラス店', '石川県')]),
  // ★ジュエルパフ衣装
  ...rows('jewel', 'risa', [H('HMVエソラ池袋', '東京都')]),
  ...rows('jewel', 'aika', [A('池袋本店', '東京都')]),
  ...rows('jewel', 'haruka', [T('渋谷店', '東京都')]),
  ...rows('jewel', 'nagisa', [T('京都店', '京都府')]),
  ...rows('jewel', 'emiru', [A('三宮', '兵庫県')]),
  ...rows('jewel', 'ayano', [T('新宿店', '東京都')]),
  ...rows('jewel', 'miyu', [T('アミュプラザ博多店', '福岡県')]),
  ...rows('jewel', 'kana', [T('仙台パルコ店', '宮城県')]),

  // TOWER RECORDS 推しメン応援店舗 — the lottery's signed cheki is of that store's member; message receipt 12/1–12/7
  ...rows('towerOshi', 'risa', [T('アリオモール蘇我店', '千葉県'), T('池袋店', '東京都'), T('東浦店', '愛知県'), T('橿原店', '奈良県'), T('アリオ倉敷店', '岡山県'), T('福岡パルコ店', '福岡県')]),
  ...rows('towerOshi', 'aika', [T('盛岡店', '岩手県'), T('藤沢オーパ店', '神奈川県'), T('ダイバーシティ東京 プラザ店', '東京都'), T('吉祥寺パルコ店', '東京都'), T('静岡店', '静岡県'), T('なんばパークス店', '大阪府')]),
  ...rows('towerOshi', 'haruka', [T('札幌パルコ店', '北海道'), T('ららぽーと富士見店', '埼玉県'), T('渋谷店', '東京都'), T('錦糸町パルコ店', '東京都'), T('梅田NU茶屋町店', '大阪府'), T('アミュプラザ鹿児島店', '鹿児島県')]),
  ...rows('towerOshi', 'nagisa', [T('郡山店', '福島県'), T('イオンレイクタウン店', '埼玉県'), T('横浜ビブレ店', '神奈川県'), T('アリオ橋本店', '神奈川県'), T('京都店', '京都府'), T('高松丸亀町店', '香川県')]),
  ...rows('towerOshi', 'emiru', [T('新潟店', '新潟県'), T('アリオ亀有店', '東京都'), T('川崎店', '神奈川県'), T('名古屋パルコ店', '愛知県'), T('セブンパーク天美店', '大阪府'), T('広島店', '広島県')]),
  ...rows('towerOshi', 'ayano', [T('アリオ札幌店', '北海道'), T('新宿店', '東京都'), T('ららぽーと立川立飛店', '東京都'), T('ららぽーと名古屋みなとアクルス店', '愛知県'), T('あべのHoop店', '大阪府'), T('久留米店', '福岡県')]),
  ...rows('towerOshi', 'miyu', [T('高崎オーパ店', '群馬県'), T('ららぽーと磐田店', '静岡県'), T('ららぽーとTOKYO-BAY店', '千葉県'), T('ビナウォーク海老名店', '神奈川県'), T('神戸店', '兵庫県'), T('アミュプラザ博多店', '福岡県')]),
  ...rows('towerOshi', 'kana', [T('仙台パルコ店', '宮城県'), T('金沢フォーラス店', '石川県'), T('浦和店', '埼玉県'), T('セブンパークアリオ柏店', '千葉県'), T('大高店', '愛知県'), T('明石店', '兵庫県')]),

  // TOWER RECORDS 等身大スタンディ (life-size standees), 12/1–12/7
  ...rows('standee', 'risa', [T('アリオ倉敷店', '岡山県')]),
  ...rows('standee', 'aika', [T('盛岡店', '岩手県')]),
  ...rows('standee', 'haruka', [T('錦糸町パルコ店', '東京都'), T('梅田NU茶屋町店', '大阪府')]),
  ...rows('standee', 'nagisa', [T('京都店', '京都府')]),
  ...rows('standee', 'emiru', [T('セブンパーク天美店', '大阪府')]),
  ...rows('standee', 'ayano', [T('ららぽーと立川立飛店', '東京都'), T('あべのHoop店', '大阪府')]),
  ...rows('standee', 'kana', [T('仙台パルコ店', '宮城県'), T('セブンパークアリオ柏店', '千葉県')]),
  ...rows('standee', 'miyu', [T('ビナウォーク海老名店', '神奈川県'), T('アミュプラザ博多店', '福岡県')]),
  ...rows('standee', 'all', [T('ららぽーと名古屋みなとアクルス店', '愛知県')]),

  // animate — lottery (signed cheki of that store's member) + that member's message receipt, 12/1–12/7
  ...rows('animateOshi', 'risa', [A('渋谷', '東京都'), A('ラシック福岡天神', '福岡県')]),
  ...rows('animateOshi', 'aika', [A('池袋本店', '東京都'), A('仙台', '宮城県')]),
  ...rows('animateOshi', 'kana', [A('名古屋', '愛知県'), A('アバンティ京都', '京都府')]),
  ...rows('animateOshi', 'ayano', [A('新宿', '東京都'), A('名古屋パルコ', '愛知県')]),
  ...rows('animateOshi', 'emiru', [A('三宮', '兵庫県'), A('横浜ビブレ', '神奈川県')]),
  ...rows('animateOshi', 'miyu', [A('広島', '広島県'), A('梅田', '大阪府')]),
  ...rows('animateOshi', 'nagisa', [A('静岡パルコ', '静岡県'), A('大阪日本橋', '大阪府')]),
  ...rows('animateOshi', 'haruka', [A('秋葉原本館', '東京都'), A('札幌', '北海道')]),

  // HMV 特別抽選会 — eight stores; the signed cheki is a random member
  ...rows('hmvLottery', undefined, [
    H('HMV札幌ステラプレイス', '北海道'), H('HMV&BOOKS SHIBUYA', '東京都'), H('HMVエソラ池袋', '東京都'), H('HMV栄', '愛知県'),
    H('HMV&BOOKS NAMBA', '大阪府'), H('HMVグランフロント大阪', '大阪府'), H('HMV阪急西宮ガーデンズ', '兵庫県'), H('HMV&BOOKS HAKATA', '福岡県'),
  ]),

  // ライブ写真パネル展 — arena tour live photos, 31 stores, 12/1–12/7
  ...rows('panel', undefined, [
    A('札幌', '北海道'), A('仙台', '宮城県'), T('仙台パルコ店', '宮城県'), H('HMV&BOOKS SHIBUYA', '東京都'), T('池袋店', '東京都'), T('錦糸町パルコ店', '東京都'),
    T('ららぽーと立川立飛店', '東京都'), ['other', 'SHIBUYA TSUTAYA', '東京都'], T('新宿店', '東京都'), A('渋谷', '東京都'), A('秋葉原本館', '東京都'), A('新宿', '東京都'),
    A('池袋本店', '東京都'), T('渋谷店', '東京都'), A('横浜ビブレ', '神奈川県'), ['other', 'TSUTAYA BOOKSTORE イオンモール白山', '石川県'], A('静岡パルコ', '静岡県'),
    A('名古屋', '愛知県'), T('ららぽーと名古屋みなとアクルス店', '愛知県'), A('アバンティ京都', '京都府'), H('HMV&BOOKS NAMBA', '大阪府'), A('大阪日本橋', '大阪府'),
    A('梅田', '大阪府'), T('京都店', '京都府'), ['other', 'Joshin日本橋店 2F ディスクピア', '大阪府'], A('三宮', '兵庫県'), A('広島', '広島県'), T('広島店', '広島県'),
    H('HMV&BOOKS HAKATA', '福岡県'), A('ラシック福岡天神', '福岡県'), T('福岡パルコ店', '福岡県'),
  ]),
]
