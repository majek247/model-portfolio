
'use client';

import Image from 'next/image';

import {
  useEffect,
  useRef,
  useState,
} from 'react';

import styles from './editorial.module.css';

type Photograph = {
  src: string;
  alt: string;
  caption: string;
  layout: 'wide' | 'portrait' | 'offset' | 'full';
};

type Props = {
  photographs: readonly Photograph[];
};

export default function EditorialGallery({
  photographs,
}: Props) {

  const [active, setActive] = useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const isOpen = active !== null;

  const total = photographs.length;

  const current =
    active !== null ? photographs[active] : null;

  function previous() {
    setActive((index) =>
      index === null
        ? null
        : (index - 1 + total) % total
    );
  }

  function next() {
    setActive((index) =>
      index === null
        ? null
        : (index + 1) % total
    );
  }

  function close() {
    setActive(null);
  }

  useEffect(() => {

    if (!isOpen) return;

    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow =
      document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = 'hidden';

    function handleKey(event: KeyboardEvent) {

      if (event.key === 'ArrowLeft') {

        event.preventDefault();

        setActive((index) =>
          index === null
            ? null
            : (index - 1 + total) % total
        );

      }

      if (event.key === 'ArrowRight') {

        event.preventDefault();

        setActive((index) =>
          index === null
            ? null
            : (index + 1) % total
        );

      }

    }

    window.addEventListener(
      'keydown',
      handleKey
    );

    return () => {

      dialog.close();

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        'keydown',
        handleKey
      );

    };

  }, [isOpen, total]);

  return (

    <>

      {/* EDITORIAL IMAGE GRID */}

      <div className={styles.gallery}>

        {photographs.map((photo, index) => (

          <figure
            key={photo.src}
            className={`
              ${styles.galleryItem}
              ${styles[photo.layout]}
            `}
          >

            <button
              type="button"
              className={styles.photoButton}
              onClick={() => setActive(index)}
              aria-label={`View ${photo.caption}`}
            >

              <div className={styles.photoFrame}>

                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    photo.layout === 'full'
                      ? '(max-width: 780px) 100vw, 90vw'
                      : '(max-width: 780px) 100vw, 65vw'
                  }
                  className={styles.image}
                />

              </div>

              <span
                className={styles.expandIcon}
                aria-hidden="true"
              >
                ↗
              </span>

            </button>

            <figcaption>

              <span className={styles.photoNumber}>

                {String(index + 1).padStart(2, '0')}

              </span>

              <span>{photo.caption}</span>

            </figcaption>

          </figure>

        ))}

      </div>


      {/* FULLSCREEN PHOTOGRAPH VIEWER */}

      <dialog
        ref={dialogRef}
        className={styles.viewer}
        aria-label="Editorial photograph viewer"
        onCancel={(event) => {

          event.preventDefault();

          close();

        }}
        onClick={(event) => {

          if (event.target === event.currentTarget) {
            close();
          }

        }}
      >

        {current && active !== null && (

          <>

            <div className={styles.viewerHeader}>

              <span>Ọjọ́ Ayọ̀</span>

              <button
                type="button"
                onClick={close}
                className={styles.closeButton}
                aria-label="Close photograph viewer"
                autoFocus
              >
                Close ×
              </button>

            </div>

            <button
              type="button"
              className={`
                ${styles.viewerArrow}
                ${styles.previous}
              `}
              onClick={previous}
              aria-label="Previous photograph"
            >
              ←
            </button>

            <div className={styles.viewerImage}>

              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                loading="eager"
                className={styles.containImage}
              />

            </div>

            <button
              type="button"
              className={`
                ${styles.viewerArrow}
                ${styles.next}
              `}
              onClick={next}
              aria-label="Next photograph"
            >
              →
            </button>

            <div className={styles.viewerFooter}>

              <span>{current.caption}</span>

              <span aria-live="polite">

                {String(active + 1).padStart(2, '0')}

                {' / '}

                {String(total).padStart(2, '0')}

              </span>

            </div>

          </>

        )}

      </dialog>

    </>

  );
}
