"use client";

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './editorial.module.css';

type Frame = { src: string; title: string; alt: string };

export default function EditorialGallery({ frames }: { frames: Frame[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const active = index !== null;
  const frame = index === null ? null : frames[index];
  const move = (delta: number) => setIndex(i => i === null ? null : (i + delta + frames.length) % frames.length);

  useEffect(() => {
    if (!active) return;
    const el = dialog.current;
    if (!el) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    if (!el.open) el.showModal();
    return () => {
      document.documentElement.style.overflow = previous;
      if (el.open) el.close();
      trigger.current?.focus();
    };
  }, [active]);

  return <>
    <div className={styles.gallery}>
      {frames.map((f, i) => <figure key={f.src} className={styles.frame}>
        <button type="button" className={styles.photo} aria-label={`Open ${f.alt}`} onClick={e => { trigger.current = e.currentTarget; setIndex(i); }}>
          <Image src={f.src} alt={f.alt} width={1024} height={1536} sizes="(max-width: 760px) 100vw, 45vw" />
        </button>
        <figcaption><span>{f.title}</span><span aria-hidden="true">↗</span></figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} className={styles.viewer} aria-label="Estiletta photographs" onClose={() => setIndex(null)} onClick={e => { if (e.target === e.currentTarget) setIndex(null); }} onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1); }
    }}>
      {frame && <>
        <Image src={frame.src} alt={frame.alt} width={1024} height={1536} sizes="90vw" className={styles.viewerImage} />
        <button type="button" className={styles.close} aria-label="Close gallery" onClick={() => setIndex(null)}>×</button>
        <button type="button" className={styles.prev} aria-label="Previous photograph" onClick={() => move(-1)}>←</button>
        <button type="button" className={styles.next} aria-label="Next photograph" onClick={() => move(1)}>→</button>
        <div className={styles.counter} aria-live="polite">{(index ?? 0) + 1} / {frames.length} · {frame.title.slice(5)}</div>
      </>}
    </dialog>
  </>;
}
