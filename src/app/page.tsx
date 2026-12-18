import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Hero from '@/components/Hero';
import PastSpeakers from '@/components/PastSpeakers';
import Voices from '@/components/Voices';
import { formatDate, nextEvent } from '@/content/events';
import { faqJsonLd } from '@/content/event-schema';
import '@/styles/becoming.css';
import '@/styles/home.css';

export const revalidate = 3600;

const faqs = [
  {
    q: '一人で行っても、浮きませんか。',
    a: 'ほとんどの方が一人で来ます。開始前に運営が必ず声をかけ、席も組みます。知り合い同士で固まる場にならないよう、意図的に設計しています。',
  },
  {
    q: '何か話さないといけませんか。',
    a: '聞いているだけで構いません。対話の時間はありますが、パスできます。何も持ち帰らなかった日があっても、それでいいと思っています。',
  },
  {
    q: '意識が高い人ばかりですか。',
    a: '迷っている方、決めきれない方が大半です。何かを決めて帰る場ではありません。',
  },
  {
    q: '経営者や起業家ばかりですか。',
    a: '会社員の方が最も多く、次に自営業、主婦、学生と続きます。肩書きを名乗る時間はありません。名刺交換も、こちらからはお願いしていません。',
  },
];

const pillars = [
  {
    ja: '会う',
    en: 'LIVE',
    body: '挑戦の途中にいる人の話を聞く。答えではなく、途中を聞く場です。',
    href: '/jibun-de-eranda-michi',
    icon: (
      <g stroke="var(--bc-teal)" fill="none" strokeWidth="1.2">
        <circle cx="22" cy="17" r="13" />
        <circle cx="38" cy="17" r="13" />
      </g>
    ),
  },
  {
    ja: '整う',
    en: 'DIALOGUE ＆ SESSION',
    body: '仲間の言葉をきっかけに、自分に還る。答えが出なくても構いません。',
    href: '/community',
    icon: (
      <g stroke="var(--bc-teal)" fill="none" strokeWidth="1.2">
        <circle cx="30" cy="17" r="5" />
        <circle cx="30" cy="17" r="11" />
        <circle cx="30" cy="17" r="16" />
      </g>
    ),
  },
  {
    ja: '更新する',
    en: 'STORIES',
    body: 'その後どうなったかを、半年後、一年後に聞きに行きます。',
    href: '/jibun-de-eranda-michi/archive',
    icon: (
      <g stroke="var(--bc-teal)" fill="none" strokeWidth="1.2">
        <path d="M8 26 q11 -16 22 0" />
        <path d="M8 19 q11 -16 22 0" />
        <path d="M8 12 q11 -16 22 0" />
        <path d="M30 26 q11 -16 22 0" />
        <path d="M30 19 q11 -16 22 0" />
      </g>
    ),
  },
];

export default function Home() {
  const next = nextEvent();
  const weekday = next?.date && new Intl.DateTimeFormat('en-US', {
    weekday: 'short', timeZone: 'Asia/Tokyo',
  }).format(new Date(next.date));

  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'becoming lab',
    alternateName: 'ビカミングラボ',
    url: 'https://becominglab.life',
    logo: 'https://becominglab.life/images/logo.png',
    description:
      '東京・神田錦町を拠点に、自分で選んだ道を語り合うコミュニティ。月に一度のトークイベント「自分で選んだ道」を中心に、会う・整う・更新するを重ねています。',
    founder: [
      { '@type': 'Person', name: '大塚貴生' },
      { '@type': 'Person', name: '大塚昌代' },
    ],
    areaServed: { '@type': 'City', name: '東京' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: '千代田区',
      addressRegion: '東京都',
      addressCountry: 'JP',
    },
  };

  const site = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'becoming lab',
    url: 'https://becominglab.life',
    inLanguage: 'ja',
  };

  return (
    <div className="bc bc-home">
      <JsonLd data={org} />
      <JsonLd data={site} />
      <JsonLd data={faqJsonLd} />
      <Hero />
      <div id="discover">
        {next?.date && (
          <section className="bc-notice" aria-label="次回イベント">
            <div className="bc-wrap bc-notice-inner">
              <div className="bc-date">
                <p className="bc-label">Next Event</p>
                <time dateTime={next.date}>{formatDate(next.date)} <span>{weekday}</span></time>
              </div>
              <div className="bc-notice-story">
                <p>自分で選んだ道　vol.{next.vol} <span>{next.guest}さん</span></p>
                <h2><a href="#join">{next.theme}</a></h2>
              </div>
              <div className="bc-actions">
                <a href="#join" className="bc-text-link">詳細を見る <ArrowDown aria-hidden size={16} /></a>
                {next.applyUrl && (
                  <a className="bc-action" href={next.applyUrl} target="_blank" rel="noreferrer">
                    参加を申し込む <ArrowUpRight aria-hidden size={17} />
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="bc-wrap bc-about">
          <p className="bc-label">About us</p>
          <h2>会う、整う、更新する。</h2>
          <p className="bc-intro">
            becoming lab は、東京・神田錦町を拠点に、<wbr />
            自分で選んだ道を語り合うコミュニティです。
          </p>
          <div className="bc-pillars">
            {pillars.map((p) => (
              <Link key={p.ja} className="bc-pillar" href={p.href}>
                <svg viewBox="0 0 60 34" width="72" height="42" aria-hidden="true">
                  {p.icon}
                </svg>
                <h3>{p.ja}</h3>
                <p className="bc-pillar-en">{p.en}</p>
                <p>{p.body}</p>
                <ArrowRight aria-hidden size={20} strokeWidth={1.4} />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <PastSpeakers />
      <Voices />

      <section className="bc-path">
        <div className="bc-wrap">
          <p className="bc-label">Activities</p>
          <h2>道は、一つではない。</h2>
          <p>毎月一度、皇居に集まります。<br />走っても、歩いても、懇親会だけでも。</p>
          <div className="bc-actions">
            <Link href="/michi/au" className="bc-action">
              錦町ランニングクラブ <ArrowRight aria-hidden size={17} />
            </Link>
            <Link href="/michi" className="bc-text-link">活動一覧 <ArrowRight aria-hidden size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bc-letter bc-wrap bc-split">
        <div>
          <p className="bc-label">Our Story</p>
          <h2>なぜ、二人で<wbr />はじめたのか</h2>
        </div>
        <div className="bc-letter-inner">
          <p className="bc-voice bc-letter-lead">
            自分で選んだ道を、誰かと更新していく。
            <br />
            その納得感のことを、私たちは幸せと呼ぶことにしました。
          </p>
          <p>
            私たちは夫婦です。片方は会社を経営し、片方は人の話を聴く仕事をしています。二人に共通していたのは、「自分で選んだはずの道が、いつのまにか選ばされた道になっている」人を、あまりにも多く見てきたことでした。
          </p>
          <p>
            人は環境で変われる、と私たちは信じています。だから、変わろうとしている人が集まる環境そのものを作ることにしました。
          </p>
          <div className="bc-signature">
            <span>大塚貴生　大塚昌代</span>
            <Link className="bc-text-link" href="/concept">続きを読む <ArrowRight aria-hidden size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="bc-faq">
        <div className="bc-wrap bc-split">
          <div>
            <p className="bc-label">FAQ</p>
            <h2>はじめての方へ</h2>
          </div>
          <div>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {next?.date && (
        <section className="bc-join" id="join">
          <div className="bc-wrap bc-join-inner">
            <div>
              <p className="bc-label">自分で選んだ道　vol.{next.vol}</p>
              <h2>{next.theme}</h2>
              <p className="bc-guest">{next.guest}さん <span>{next.guestRole}</span></p>
              {next.subtitle && <p>{next.subtitle}</p>}
              <dl>
                <dt>日時</dt>
                <dd>
                  <time dateTime={next.date}>{formatDate(next.date)} {weekday}</time>　{next.time}
                  {next.doorsOpen && <span>（開場 {next.doorsOpen}）</span>}
                </dd>
                {next.venue && (
                  <>
                    <dt>会場</dt>
                    <dd>{next.venue}<br />{next.address}</dd>
                  </>
                )}
                {next.fee && <><dt>参加費</dt><dd>{next.fee}</dd></>}
              </dl>
              <div className="bc-actions">
                {next.applyUrl && (
                  <a className="bc-action" href={next.applyUrl} target="_blank" rel="noreferrer">
                    第{next.vol}回に申し込む <ArrowUpRight aria-hidden size={17} />
                  </a>
                )}
                {next.href && (
                  <Link className="bc-text-link" href={next.href}>
                    この回について <ArrowRight aria-hidden size={16} />
                  </Link>
                )}
              </div>
              <p className="bc-welcome">初めての方も、おひとりでの参加も歓迎です。</p>
            </div>
            {next.flyer && (
              <a className="bc-flyer" href={next.flyer}>
                <Image src={next.flyer} alt={`第${next.vol}回 ${next.guest}さんのチラシを拡大する`}
                  width={1054} height={1492} sizes="(max-width: 400px) 88vw, 360px" />
              </a>
            )}
          </div>
        </section>
      )}
      <div className="bc-contact">
        <span>{next ? '今回は都合が合わない方へ' : '参加についてのご相談'}</span>
        <Link href="/contact" className="bc-text-link">話してみる <ArrowRight aria-hidden size={16} /></Link>
      </div>
    </div>
  );
}
