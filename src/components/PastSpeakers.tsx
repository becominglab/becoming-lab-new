import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pastEvents } from '@/content/events';

export default function PastSpeakers() {
  const past = pastEvents();
  if (!past.length) return null;

  return (
    <section className="bc-past">
      <div className="bc-wrap">
        <p className="bc-label">Stories</p>
        <div className="bc-past-heading">
          <h2>これまで、{past.length}人が語りました</h2>
          <Link href="/members" className="bc-text-link">
            語った人たちを見る <ArrowRight aria-hidden size={16} />
          </Link>
        </div>
        <ul className="bc-past-list">
          {past.map((e) => (
            <li key={e.vol}>
              <Link href={e.href ?? '/members'}>
                <span>vol.{String(e.vol).padStart(2, '0')}</span>
                <div>
                  <h3>{e.guest}</h3>
                  <p>{e.short ?? e.theme}</p>
                </div>
                <ArrowRight aria-hidden size={19} strokeWidth={1.4} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
