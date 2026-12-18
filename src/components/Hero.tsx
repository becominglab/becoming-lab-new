import Image from 'next/image';
import Link from 'next/link';
import { formatDate, nextEvent } from '@/content/events';

const WEEK = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const weekday = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return WEEK[new Date(y, m - 1, d).getDay()];
};

const rings = Array.from({ length: 7 }, (_, i) => (
  <circle
    key={i}
    cx={600}
    cy={150}
    r={44 * (i + 1)}
    fill="none"
    stroke="var(--bc-mist)"
    strokeWidth="1"
    opacity={Math.max(0.1, 0.9 - i * 0.12)}
    style={{ animationDelay: `${i * 70}ms` }}
  />
));

export default function Hero() {
  const next = nextEvent();

  if (next?.flyer && next.date && next.href && next.applyUrl) {
    const day = new Intl.DateTimeFormat('ja-JP', {
      timeZone: 'Asia/Tokyo', year: 'numeric', month: 'long', day: 'numeric', weekday: 'short',
    }).format(new Date(next.date));

    return (
      <section className="bc-feature">
        <div className="bc-wrap bc-feature-grid">
          <div>
            <p className="bc-feature-series">次回「自分で選んだ道」 vol.{next.vol}</p>
            <h1>{next.theme}</h1>
            <p className="bc-feature-guest">
              {next.guest}さん
              <span>{next.guestRole}</span>
            </p>
            <div className="bc-feature-info">
              <p><time dateTime={next.date}>{day}</time> <span className="whitespace-nowrap">{next.time}</span></p>
              <p>{next.venue}　{next.doorsOpen} 受付開始</p>
              <p>参加費　{next.fee}</p>
            </div>
            <div className="bc-next-actions">
              <a className="bc-btn" href={next.applyUrl} target="_blank" rel="noreferrer">
                第{next.vol}回に申し込む ↗
              </a>
              <Link className="bc-next-more" href={next.href}>詳しく見る →</Link>
            </div>
            <p className="bc-feature-welcome">初めての方も、おひとりでの参加も歓迎です。</p>
          </div>
          <a className="bc-feature-flyer" href={next.flyer}>
            <Image src={next.flyer} alt={`第${next.vol}回 ${next.guest}さんのチラシを拡大する`}
              width={1054} height={1492} sizes="(max-width: 400px) 90vw, 360px" preload />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="bc-hero-main">
      <svg
        className="bc-hero-rings"
        viewBox="0 0 680 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {rings}
      </svg>

      <div className="bc-wrap bc-hero-grid">
        <div className="bc-hero-copy">
          <h1>
            人は、いつからでも
            <br />
            選び直せる。
          </h1>
          <p className="bc-voice bc-hero-sub2">仲間がいれば、何度でも。</p>
          <div className="bc-triad-rule" aria-hidden="true" />
          <p className="bc-triad-line">会う、整う、更新する。</p>
        </div>

        {next && (
          <div className="bc-hero-card">
            <h2 className="bc-card-label">次に会えるのは</h2>
            <p className="bc-card-date">
              {formatDate(next.date)}
              <span>{next.date ? weekday(next.date) : ''}</span>
            </p>
            <p className="bc-card-name">{next.guest}</p>
            <p className="bc-card-theme">{next.theme}</p>
            <dl className="bc-card-details">
              <dt>時間</dt>
              <dd>{next.time}</dd>
              <dt>会場</dt>
              <dd>{next.venue}</dd>
              <dt>参加費</dt>
              <dd>{next.fee}</dd>
            </dl>
            {next.applyUrl && (
              <a
                className="bc-btn bc-card-btn"
                href={next.applyUrl}
                target="_blank"
                rel="noreferrer"
              >
                申し込む
              </a>
            )}
            <p className="bc-card-note">
              初めての方も、お一人での参加も歓迎です。
            </p>
            {next.href && (
              <Link className="bc-card-more" href={next.href}>
                この回について詳しく →
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
