import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import MuizPortfolioViewer from '@/components/MuizPortfolioViewer';
import styles from './editorial.module.css';

const BASE =
  '/images/photography/fashion-editorial/ojo-ayo';

const ROUTE =
  '/photography/fashion-editorial/ojo-ayo';

const TITLE =
  'Ọjọ́ Ayọ̀ | Wedding Fashion Editorial in Lagos';

const DESCRIPTION =
  'Ọjọ́ Ayọ̀ (A Day of Joy), a fashion editorial exploring traditional Yoruba wedding attire. Photography by Muiz Thomas in Lagos, Nigeria.';

const frames = [
  {
    src: `${BASE}/ojoayo-cover.png`,
    title: 'Ọjọ́ Ayọ̀',
    alt: 'Ọjọ́ Ayọ̀ cover featuring guests in traditional Yoruba occasion wear',
    width: 2733,
    height: 2995,
  },
  {
    src: `${BASE}/languageofcelebration.png`,
    title: 'The Language of Celebration',
    alt: 'The Language of Celebration editorial featuring traditional Yoruba wedding fashion, the bride’s parents and guests',
    width: 2818,
    height: 1878,
  },
  {
    src: `${BASE}/therealdetails.png`,
    title: 'The Details',
    alt: 'Traditional Yoruba wedding accessories, woven fabrics, ceremonial beads and a gold-handled walking stick',
    width: 2502,
    height: 1881,
  },
  {
    src: `${BASE}/aso-oke.webp`,
    title: 'The ceremony edit',
    alt: 'Aso Oke editorial spread featuring coordinated traditional wedding attire',
    width: 1536,
    height: 1024,
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: ROUTE,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: ROUTE,
    images: [
      {
        url: frames[0].src,
        width: frames[0].width,
        height: frames[0].height,
        alt: frames[0].alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [frames[0].src],
  },
};

export default function OjoAyoEditorialPage() {
  return (
    <main id="main" className={styles.page}>

      {/* 01 / PROJECT INTRODUCTION */}

      <section className={styles.intro}>
        <div className={styles.wrap}>

          <nav
            className={styles.breadcrumb}
            aria-label="Breadcrumb"
          >
            <Link href="/photography/fashion-editorial">
              Selected work
            </Link>
            <span>/</span>
            <span>Ọjọ́ Ayọ̀</span>
          </nav>

          <div className={styles.projectHeader}>

            <div>
              <p className={styles.eyebrow}>
                Fashion &amp; Culture / 2026
              </p>

              <h1>Ọjọ́ Ayọ̀</h1>

              <p className={styles.projectSubtitle}>
                A Day of Joy
              </p>
            </div>

          </div>

          <div className={styles.introGrid}>

            <dl className={styles.projectInfo}>

              <div>
                <dt>Occasion</dt>
                <dd>Traditional wedding</dd>
              </div>

              <div>
                <dt>Photographed</dt>
                <dd>12 December 2026</dd>
              </div>

              <div>
                <dt>Location</dt>
                <dd>Nigeria</dd>
              </div>

              <div>
                <dt>Editorial spreads</dt>
                <dd>04</dd>
              </div>

            </dl>

            <div className={styles.introCopy}>

              <p>
    A fashion editorial set against the backdrop of a traditional Yoruba wedding, featuring the bride’s parents and guests in coordinated shades of pink, purple and indigo, complemented by coral beads and woven textiles.
              </p>

              <Link
                href="/photography/fashion-editorial#booking"
                className={styles.textLink}
              >
                Discuss a similar editorial
                <span>↗</span>
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* 02 / EDITORIAL COVER AND STORY */}

      <MuizPortfolioViewer grid="muiz-project-final" />

      <div id="final-images">

        <section className={styles.coverSection}>

          <figure className={styles.cover}>

            <a
              href={frames[0].src}
              data-project-image="true"
              aria-label="Open editorial cover"
            >
              <Image
                src={frames[0].src}
                alt={frames[0].alt}
                width={frames[0].width}
                height={frames[0].height}
                sizes="(max-width: 760px) 100vw, 65vw"
                priority
                unoptimized
              />
            </a>

            <figcaption className={styles.caption}>
              <span>01 / 04</span>
              <span>Ọjọ́ Ayọ̀ / Cover</span>
            </figcaption>

          </figure>

        </section>


        {/* 03 / THE EDITORIAL NARRATIVE */}

        <section className={`${styles.wrap} ${styles.story}`}>

          <article>

            <p className={styles.eyebrow}>
              01 / Context
            </p>

            <h2>The occasion</h2>

            <p>
Ọjọ́ Ayọ̀ was photographed at a traditional Yoruba wedding on 12 December 2026. The editorial follows the bride’s parents and guests throughout the celebration, capturing their personal style, candid expressions and the moments in between.
            </p>

          </article>

          <article>

            <p className={styles.eyebrow}>
              02 / Fashion
            </p>

            <h2>The attire</h2>

            <p>
            A palette of pink, indigo and purple runs throughout the celebration. Richly woven fabrics, generous agbada silhouettes and carefully layered jewellery make a compelling case for the enduring elegance of Yoruba occasion wear.
            </p>

          </article>

        </section>


        {/* 04 / EDITORIAL SPREADS */}

        <section className={styles.spreads}>

          {frames.slice(1).map((frame, index) => (

            <figure
              key={frame.src}
              className={styles.spread}
            >

              <a
                href={frame.src}
                data-project-image="true"
                aria-label={`Open ${frame.title}`}
              >

                <Image
                  src={frame.src}
                  alt={frame.alt}
                  width={frame.width}
                  height={frame.height}
                  sizes="(max-width: 760px) 100vw, 88vw"
                  unoptimized
                />

              </a>

              <figcaption className={styles.caption}>

                <span>
                  {String(index + 2).padStart(2, '0')}
                  {' / 04'}
                </span>

                <span>{frame.title}</span>

                <span className={styles.expand}>
                  ↗
                </span>

              </figcaption>

            </figure>

          ))}

        </section>

      </div>


      {/* 05 / PROJECT CREDITS */}

      <section className={`${styles.wrap} ${styles.credits}`}>

        <div>

          <p className={styles.eyebrow}>
            Project credits
          </p>

          <h2>Ọjọ́ Ayọ̀</h2>

        </div>

        <dl>

          <div>
            <dt>Photography</dt>
            <dd>Muiz Thomas</dd>
          </div>

          <div>
            <dt>Editorial development</dt>
            <dd>Muiz Thomas</dd>
          </div>

          <div>
            <dt>Occasion</dt>
            <dd>Traditional Yoruba wedding</dd>
          </div>

          <div>
            <dt>Date</dt>
            <dd>12 December 2026</dd>
          </div>

        </dl>

      </section>


      {/* 06 / PROJECT ENQUIRY */}

      <section className={styles.cta}>

        <div className={styles.wrap}>

          <p className={styles.eyebrow}>
            Work with me
          </p>

          <h2>
            Planning something
            in this direction?
          </h2>

          <div className={styles.ctaLinks}>

            <Link href="/photography/fashion-editorial#booking" data-editorial-cta="enlargedCta">
              Discuss your next editorial <span>↗</span>
            </Link>

            <Link href="/photography/fashion-editorial" data-editorial-cta="enlargedCta">
              Fashion &amp; editorial photography <span>↗</span>
            </Link>

            <Link href="/freelance-photographer-in-lagos" data-editorial-cta="enlargedCta">
              All photography services <span>↗</span>
            </Link>

          </div>

        </div>

      </section>


      {/* 07 / RETURN TO PORTFOLIO */}

      <div className={styles.return}>

        <div className={styles.wrap}>

          <Link href="/photography/fashion-editorial">

            <span>←</span>

            Back to selected work

          </Link>

        </div>

      </div>

    </main>
  );
}
