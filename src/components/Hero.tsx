'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const scenes = [
  { name: 'coast', alt: '海を見渡す草原の小道を歩く人' },
  { name: 'forest', alt: '木漏れ日の中を並んで歩く二人' },
  { name: 'tokyo', alt: '朝日を浴びて皇居のお堀沿いを走る人' },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  function changeScene(step: number) {
    setIndex((current) => (current + step + scenes.length) % scenes.length);
  }

  return (
    <section className="bc-cover" aria-labelledby="home-title">
      {scenes.map((scene, i) => (
        <Image
          key={scene.name}
          src={`/images/home/${scene.name}.webp`}
          className={`bc-scene bc-${scene.name}`}
          alt={scene.alt}
          aria-hidden={i !== index}
          fill
          unoptimized
          preload={i === 0}
          fetchPriority={i === 0 ? 'high' : 'low'}
        />
      ))}
      <div className="bc-cover-copy">
        <h1 id="home-title">人は、いつからでも<br />選び直せる。</h1>
        <p>仲間がいれば、何度でも。</p>
        <Link href="/concept" className="bc-text-link">
          becoming lab について <ArrowRight aria-hidden size={20} strokeWidth={1.4} />
        </Link>
      </div>
      <div className="bc-cover-base">
        <a href="#discover" className="bc-scroll">
          <ArrowDown aria-hidden size={18} strokeWidth={1.5} /> SCROLL
        </a>
        <div className="bc-controls" role="group" aria-label="風景を切り替える">
          <span className="bc-counter" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{scenes[index].alt}　</span>
            {String(index + 1).padStart(2, '0')}
            <span className="bc-progress" aria-hidden>
              <span style={{ width: `${((index + 1) / scenes.length) * 100}%` }} />
            </span>
            <span className="sr-only"> / </span>
            {String(scenes.length).padStart(2, '0')}
          </span>
          <button type="button" aria-label="前の風景" onClick={() => changeScene(-1)}>
            <ArrowLeft aria-hidden size={20} strokeWidth={1.4} />
          </button>
          <button type="button" aria-label="次の風景" onClick={() => changeScene(1)}>
            <ArrowRight aria-hidden size={20} strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </section>
  );
}
