import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { nutzyImages } from '@/lib/photography';
import styles from './nutzy.module.css';

const base = '/images/photography/nutzy-ayo';
const route = '/photography/product-photography/nutzy-ayo';

export const metadata: Metadata = {
  title: 'Nutzy × Ayò — Product Campaign Concept',
  description: 'An independent product editorial concept for Nutzy Crispy Peanut Snacks, exploring family, play and the Yoruba game of Ayò.',
  alternates: { canonical: route },
  openGraph: { images: [{ url: `${base}/nutzyheroimg.png`, alt: 'Nutzy and an Ayò board' }] },
};

const frames = [
  { src: nutzyImages[0].src, alt: 'Father and son playing Ayò with family watching', label: '01 / The game' },
  { src: `${base}/detail-pour.jpg`, alt: 'Crispy peanut snacks falling into an Ayò board', label: '02 / Product in motion' },
  { src: nutzyImages[2].src, alt: 'Family gathering around the Ayò board', label: '03 / Togetherness' },
  { src: `${base}/detail-hand.jpg`, alt: 'Hand placing a peanut snack into a wooden board', label: '04 / The winning move' },
  { src: `${base}/detail-child.jpg`, alt: 'A child enjoying a peanut snack', label: '05 / The little moments' },
  { src: `${base}/detail-pack.jpg`, alt: 'Nutzy snack pack beside a bowl of crispy peanuts', label: '06 / Pack hero' },
];


const steps = [
  'Research & concept development',
  'Moodboarding & visual references',
  'Composition & production planning',
  'Image development & refinement',
];

export default function NutzyCaseStudy() {
  return (
    <main id="main" className={styles.page}>
      <section
  className={styles.hero}
  id="nutzy-campaign-hero"
  aria-labelledby="campaign-title"
>
        <div className={styles.heroImage}>
          <Image src={`${base}/nutzyheroimg.png`} alt="A hand playing Ayò beside a Nutzy snack pack" fill sizes="(max-width: 760px) 100vw, 72vw" priority unoptimized />
        </div>
        <div className={styles.heroShade} />
        <div className={`${styles.wrap} ${styles.heroCopy}`}>
          <Link className={styles.back} href="/photography/product-photography">← Product photography</Link>
          <p className={styles.eyebrow}>Project / Nutzy</p>
          <h1 id="campaign-title">Nutzy × Ayò</h1>
          <p className={styles.heroLead}>A creative campaign concept for Nutzy inspired by a familiar scene in Nigerian homes: a game of Ayò, some friendly competition and snacks to share.</p>
          <nav className={styles.jump} aria-label="Case study sections">
            <a href="#ideation">Ideation</a><span>/</span>
            <a href="#process">Process</a><span>/</span>
            <a href="#final-images">Final images</a>
          </nav>
        </div>
      </section>


      <section id="ideation" className={`${styles.wrap} ${styles.brief}`} aria-label="Brief and creative concept">
        <article>
          <p className={styles.eyebrow}>01 / Objective</p>
          <h2>The Brief</h2>
          <p>Develop a campaign for Nutzy that drew on everyday Nigerian culture, giving the product a natural role in a story that families could recognise and relate to.</p>
        </article>
        <article>
          <p className={styles.eyebrow}>02 / Big idea</p>
          <h2>The Concept</h2>
          <p>A father and son play Ayò while the family gathers around. Nutzy snacks become the game pieces, and the temptation to eat them becomes part of the playful rivalry.</p>
        </article>
        <article id="process">
          <p className={styles.eyebrow}>03 / Development</p>
          <h2>My Process</h2>
          <ol className={styles.steps}>{steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
        </article>
      </section>

      <section className={styles.direction} aria-label="Art direction and storyboards">
        <article className={styles.mood}>
          <p className={styles.eyebrow}>04 / Visual research</p>
          <h2>Moodboard</h2>
          <p>I used references from Lagos streets, traditional games and everyday clothing to guide the colour palette, wardrobe, lighting and choice of props.</p>
          <Image className={styles.board} src={`${base}/latestnutzymood.png`} width={444} height={207} alt="Concept moodboard featuring Ayò boards, Nigerian family life, peanuts, fabric and street colours" unoptimized />
          <div className={styles.palette} aria-label="Colour palette">
            {[['#F5BB08','Nutzy yellow'], ['#A91B1B','Pack red'], ['#F3E3CF','Warm ivory'], ['#315443','Forest green'], ['#38251A','Wood brown']].map(([color,name]) => <span key={color} title={name} style={{backgroundColor:color}} aria-label={name} />)}
          </div>
        </article>
        <article className={styles.sketch}>
          <p className={styles.eyebrow}>05 / Shot planning</p>
          <h2>Concept Sketches</h2>
          <p>The sketches helped me plan the sequence, from wider family scenes to close-ups of the Ayò board, individual reactions and the snack itself.</p>
          <Image className={styles.board} src={`${base}/nutzyshotplanning.png`} width={545} height={253} alt="Illustrative notebook storyboard showing game close-up, father and son, family watching and pack hero" unoptimized />
        </article>
      </section>

      <section id="final-images" className={`${styles.wrap} ${styles.final}`}>
        <p className={styles.eyebrow}>06 / Campaign imagery</p>
        <h2>The Final Images</h2>
        <p className={styles.sectionLead}>A sequence of concept visuals developed for potential campaign, social and in-store applications.</p>
        <div className={styles.gallery}>
          {frames.map((frame,i) => (
            <figure key={frame.src} className={styles[`frame${i+1}`]}>
              <a href={frame.src} target="_blank" rel="noreferrer" aria-label={`Open ${frame.alt}`}>
                <Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 760px) 50vw, 35vw" unoptimized />
              </a>
              <figcaption>{frame.label}</figcaption>
            </figure>
          ))}
        </div>
        <details className={styles.more}>
          <summary>
  <div className={styles.moreCopy}>
    <span className={styles.moreEyebrow}>
      Extended gallery
    </span>

    <span className={styles.moreTitle}>
      Explore the full campaign.
    </span>

    <span className={styles.moreDescription}>
      Additional frames, family portraits and alternative compositions.
    </span>
  </div>

  <span className={styles.moreIcon} aria-hidden="true" />
</summary>
          <div className={styles.extraGrid}>
            {nutzyImages.map((frame) => <a key={frame.src} href={frame.src} target="_blank" rel="noreferrer"><Image src={frame.src} alt={frame.alt} width={1200} height={1200} unoptimized /></a>)}
          </div>
        </details>
      </section>

      <section className={styles.result}>
        <div className={`${styles.wrap} ${styles.resultGrid}`}>
          <article><p className={styles.eyebrow}>07 / Creative outcome</p><h2>The Result</h2><p>A campaign concept that connects Nutzy with family, play and everyday Nigerian life, with the product playing an active role in the story.</p></article>
          <article><p className={styles.eyebrow}>08 / Proposed deliverables</p><h2>Final Assets</h2><p>Hero imagery, editorial family frames, product details and pack shots, with potential applications across social, print and in-store media.</p></article>
          <div className={styles.resultImage}><Image src={`${base}/detail-pack.jpg`} alt="Nutzy pack hero concept" fill sizes="(max-width: 760px) 90vw, 25vw" unoptimized /></div>
        </div>
      </section>
      <section className={`${styles.wrap} ${styles.cta}`}>
        <div><p className={styles.eyebrow}>Have a product in mind?</p><h2>Let’s develop your next campaign.</h2></div>
        <div className={styles.ctaLinks}><Link className={styles.button} href="/photography/product-photography#booking">Enquire about a shoot ↗</Link><Link className={styles.back} href="/photography/product-photography">← Back to product photography</Link></div>
      </section>
    </main>
  );
}
