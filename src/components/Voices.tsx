'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { voices } from '@/content/voices';

export default function Voices() {
  const [index, setIndex] = useState(0);
  const voice = voices[index];
  if (!voice) return null;

  return (
    <section className="bc-voices bc-wrap">
      <p className="bc-label">Voices</p>
      <h2>その日、持ち帰ったもの</h2>
      <blockquote aria-live="polite" className="bc-voice">
        {voice.text}
        {voice.vol && <footer>vol.{voice.vol}</footer>}
      </blockquote>
      <div className="bc-controls">
        <button type="button" aria-label="前の参加者の声" onClick={() => setIndex((index + voices.length - 1) % voices.length)}>
          <ArrowLeft aria-hidden size={18} />
        </button>
        {index + 1} / {voices.length}
        <button type="button" aria-label="次の参加者の声" onClick={() => setIndex((index + 1) % voices.length)}>
          <ArrowRight aria-hidden size={18} />
        </button>
      </div>
    </section>
  );
}
