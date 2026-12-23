// What Korean fans type when they don't know a song's title (Naver·Google suggestions, 2026-12-23) → the song.
// Each one was checked against the song's lyrics on its Melon page, its official Korean title or its tie-in (#354).
// Single words only — never a line of lyrics (copyright). `say` = shown on /lyrics/, `more` = search only.
export interface SongNick { song: string; say: string[]; more?: string; why: string; ko?: string }
export const songNicks: SongNick[] = [
  { song: 'purikyukyu', say: ['앞머리 노래', '마에가미'], more: '앞머리 가사 앞머리송 마에카미 前髪', ko: '프리큐큐', why: '앞머리 이야기로 시작하는 곡이에요. 일본어로 앞머리가 마에가미예요.' },
  { song: 'kawaii-dake', say: ['한국에 입성', '카와이다케쟈'], more: '한국에입성 큐스토 한국에 입성 귀여우면 귀엽지만', ko: '귀엽기만 하면 안 되나요?', why: '“한국에 입성”은 한국어 버전에만 나오는 말이에요.' },
  { song: 'kyuutai', say: ['포켓몬 노래', '동글이', '피카츄'], ko: '동글동글 동글이', why: '애니메이션 「포켓몬스터」 엔딩곡이에요.' },
  { song: 'cutie-street-no-uta', say: ['자기소개 노래', '애기귤'], more: '아기귤 귤 멤버 소개 노래', ko: '큐스토의 노래', why: '여덟 명을 한 명씩 소개해요. 애기귤은 에미루 차례에 나와요.' },
  { song: 'nice-dane', say: ['나이스다네', '나이스단'], more: '나이스하네 베리나이스', why: '후렴에서 “나이스다네”를 거듭 불러요.' },
  { song: 'gohoubi', say: ['보상해주자'], more: '상 주자', why: '제목 고호비시욧을 한국어로 옮긴 말이에요.' },
  { song: 'hitamuki-cinderella', say: ['신데렐라'], why: '제목이 ‘한결같은 신데렐라’라는 뜻이에요.' },
  { song: 'prima-donna', say: ['프리마돈나'], more: 'dreaming prima donna', why: '제목이 ‘꿈꾸는 프리마돈나’라는 뜻이에요.' },
]
/** Words that belong to someone else's song: the answer is the group's cover clip, not a song page. */
export const notOurs = { say: '체포하겠어', why: 'ILLIT 노래예요. 에미루와 하루카가 챌린지 쇼츠로 췄어요.', href: '/korea/#kpop' }
export const nickWords = (id: string) => { const n = songNicks.find((x) => x.song === id); return n ? ' ' + [...n.say, n.more ?? '', n.ko ?? ''].join(' ') : '' }
