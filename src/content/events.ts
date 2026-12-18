export type BecomingEvent = {
  vol: number;
  /** 開催日。未定の回は null */
  date: string | null;
  guest: string | null;
  theme: string | null;
  /** 各回の詳細ページ。あれば線の点がリンクになる */
  href?: string;
  /** スピーカーの紹介ページ。あれば members から個別ページへ繋がる */
  profile?: string;
  /** 一覧に出す短い一行。省略すると theme が使われます */
  short?: string;
  subtitle?: string;
  time?: string;
  doorsOpen?: string;
  venue?: string;
  address?: string;
  fee?: string;
  applyUrl?: string;
  flyer?: string;
  guestRole?: string;
};

/**
 * 回を追加するときは、この配列に1件足すだけ。
 * トップの線・次回情報・申込ボタンが自動で追従します。
 * 未定の回は date/guest/theme を null のままにしておくと、
 * 線の右側に「これから」の枠として表示されます。
 */
export const events: BecomingEvent[] = [
  {
    vol: 1,
    date: '2026-03-12',
    guest: '立川雄介',
    theme: '圧倒的成果を手放し、山へ還った24歳',
    short: '圧倒的成果を手放し、山へ還った24歳',
    href: '/jibun-de-eranda-michi/vol1',
    profile: '/members/tachikawa',
  },
  {
    vol: 2,
    date: '2026-04-22',
    guest: '山岸穂高',
    theme: 'ロングディスタンス日本一。そしてプロアスリートへ。',
    short: 'ロングディスタンス日本一。そしてプロへ',
    href: '/jibun-de-eranda-michi/vol2',
    profile: '/members/yamashiro',
  },
  {
    vol: 3,
    date: '2026-05-19',
    guest: '山崎満広',
    theme: 'なぜ彼は、アメリカで道を切り拓けたのか',
    short: 'なぜ彼は、アメリカで道を切り拓けたのか',
    href: '/jibun-de-eranda-michi/vol3',
  },
  {
    vol: 4,
    date: '2026-06-24',
    guest: '佐藤加奈子',
    theme: '最前線で戦う女性は、何を見ているのか',
    short: '最前線で戦う女性は、何を見ているのか',
    href: '/jibun-de-eranda-michi/vol4',
  },
  {
    vol: 5,
    date: '2026-07-15',
    guest: '鬼木陽一',
    theme: '100億円の事業をつくった人が、それでも「何でもない自分」を、生きている',
    short: '100億円をつくった人が、何でもない自分を生きている',
    href: '/jibun-de-eranda-michi/vol5',
  },
  {
    vol: 6,
    date: '2026-08-05',
    guest: '亀田憲',
    theme: '人生カスタマイズ時代を、どう生きるのか',
    short: '人生カスタマイズ時代を、どう生きるのか',
    href: '/jibun-de-eranda-michi/vol6',
  },
  {
    vol: 7,
    date: '2026-09-17',
    guest: '村松健一',
    theme: '誰のために、今を歩く。',
    subtitle: '目標を失って見つけた、「人のために」という生き方',
    href: '/jibun-de-eranda-michi/vol7',
    time: '19:30 – 21:30',
    doorsOpen: '19:15',
    venue: '神田SDGsコネクション 3階',
    address: '東京都千代田区神田錦町2-9-15',
    fee: '3,000円（税込・懇親会費を含みます）',
    applyUrl: 'https://forms.gle/bDM2tyMbvBvSuWPf9',
  },
  {
    vol: 8,
    date: '2026-10-21',
    guest: '伊藤有梨花',
    theme: '心は、測れるのか。',
    subtitle: '心理学 × 測定論 × 起業。自伝的記憶の研究から、心を測る技術、そして起業へ',
    short: '心は、測れるのか。',
    time: '19:30 – 21:30',
    doorsOpen: '19:15',
    venue: '神田SDGsコネクション 3階',
    address: '東京都千代田区神田錦町2-9-15',
    fee: '3,000円（税込・懇親会費を含みます）',
    applyUrl: 'https://forms.gle/pZBGvGPBVkCWAWZd8',
    href: '/jibun-de-eranda-michi/vol8',
  },
  {
    vol: 9,
    date: '2026-11-17',
    guest: '村上静香',
    theme: '同じ絵を見ているのに、見えているものが違う？',
    subtitle: 'アート鑑賞 × 対話 × 起業。一枚の絵を前に、自分の見方のクセと、相手の視点に気づく夜',
    short: '同じ絵を見ているのに、見えているものが違う？',
    time: '19:30 – 21:30',
    doorsOpen: '19:15',
    venue: '神田SDGsコネクション 3階',
    address: '東京都千代田区神田錦町2-9-15',
    fee: '3,000円（税込・懇親会費を含みます）',
    applyUrl: 'https://forms.gle/8x1qmNzxRV1buezH6',
    href: '/jibun-de-eranda-michi/vol9',
  },
  {
    vol: 10,
    date: '2026-12-17',
    guest: '山川胡桃',
    theme: '人と人を繋ぎ、人に与える生き方',
    subtitle: 'ラジオ、アイドル、営業代行。山川胡桃さんが語った、受け取ったものを少しずつ丁寧に返していくという想い。',
    short: '人と人を繋ぎ、人に与える生き方',
    time: '19:30 – 21:30',
    doorsOpen: '19:15',
    venue: '神田SDGsコネクション 3階',
    address: '東京都千代田区神田錦町2-9-15',
    fee: '3,000円（税込・懇親会費を含みます）',
    applyUrl: 'https://forms.gle/y2NegAebsgLGruJn9',
    href: '/jibun-de-eranda-michi/vol10',
  },
  {
    vol: 11,
    date: '2027-01-21',
    guest: '仲川よしの',
    theme: 'その人にしか伝えられない言葉を見つける',
    subtitle: '対話の中で受け取った想いを、ご本人へ、そして一冊の本にして読者へ。出版プロデューサー・執筆家の仲川よしのさんに伺います。',
    time: '19:30 – 21:30',
    doorsOpen: '19:15',
    venue: '神田SDGsコネクション 3階',
    address: '東京都千代田区神田錦町2-9-15',
    fee: '3,000円（懇親会費込み）',
    applyUrl: 'https://forms.gle/rh7HGXNd4MfxUXiTA',
    flyer: '/images/jibun-de-eranda-michi/vol11.jpg',
    guestRole: '出版プロデューサー・執筆家',
    href: '/jibun-de-eranda-michi/vol11',
  },
  { vol: 12, date: null, guest: null, theme: null },
];

export const formatDate = (iso: string | null) =>
  iso ? iso.replace(/-/g, '.') : '';

/** 日本時間の終演を境に、当日の回を開催済みに切り替える。 */
export const eventEnded = (date: string) =>
  Date.parse(`${date}T21:30:00+09:00`) <= Date.now();

export const nextEvent = () => {
  return events.find((e) => e.date && e.guest && !eventEnded(e.date)) ?? null;
};

/** 開催済みの回を、新しい順に */
export const pastEvents = () => {
  return events
    .filter((e) => e.guest && e.date && eventEnded(e.date))
    .slice()
    .reverse();
};

/** 線に表示する範囲。直近8回＋これから3枠に収める */
export const timelineWindow = () => {
  const next = nextEvent();
  const idx = next ? events.findIndex((e) => e.vol === next.vol) : events.length - 1;
  const start = Math.max(0, idx - 6);
  return events.slice(start, start + 10);
};
