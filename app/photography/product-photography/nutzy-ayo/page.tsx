import MuizPortfolioViewer from '../../../../components/MuizPortfolioViewer'
import type { Metadata } from 'next';
import Image from 'next/image';
import { nutzyImages } from '@/lib/photography';
import styles from './nutzy.module.css';

const base = '/images/photography/nutzy-ayo';
const route = '/photography/product-photography/nutzy-ayo';

export const metadata: Metadata = {
  title: 'Nutzy × Ayò | Food & Product Photography by Muiz Thomas',
  description: 'Explore a product photography concept for Nutzy Crispy Peanut Snacks, featuring Nigerian family moments, the Yoruba game of Ayò and creative pack shots.',
  alternates: { canonical: route },
  openGraph: { images: [{ url: `${base}/nutzyheroimg.png`, alt: 'Nutzy and an Ayò board' }] },
};

const frames = [
  { src: nutzyImages[0].src, alt: 'Father and son playing Ayò with family watching', label: '01 / The game' },
  { src: `${base}/detail-pour.jpg`, alt: 'Crispy peanut snacks falling into an Ayò board', label: '02 / Product in motion' },
  { src: nutzyImages[2].src, alt: 'Family gathering around the Ayò board', label: '03 / Togetherness' },
  { src: `${base}/detail-child.jpg`, alt: 'A boy celebrating his Ayò victory with a Nutzy peanut', label: '04 / Winning moment' },
  { src: `${base}/detail-hand.jpg`, alt: 'Close-up of a father’s hand picking up a Nutzy peanut from an Ayò board', label: '05 / Game close-up (Ayò board)' },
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
          <a className={styles.back} href="/photography/product-photography">← Product photography</a>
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

      <MuizPortfolioViewer grid="muiz-project-final" />

      <section id="final-images" className={`${styles.wrap} ${styles.final}`}>
        <p className={styles.eyebrow}>06 / Final imagers</p>
        <h2>Bringing the Concept to Life</h2>
        <p className={styles.sectionLead} data-nutzy-final-copy="">From the first handful of peanuts to the boy celebrating his win, these six images follow a family game of Ayò and the snack at the centre of it.</p>
  <style>{`
    [data-nutzy-final-copy] {
      width: 100% !important;
      max-width: none !important;
      grid-column: 1 / -1 !important;
      white-space: normal !important;
      box-sizing: border-box;
    }

    :is(div, header):has(> [data-nutzy-final-copy]):not(:has(img, figure)) {
      width: 100% !important;
      max-width: none !important;
      grid-column: 1 / -1 !important;
      box-sizing: border-box;
    }
  `}</style>
        <div className={styles.gallery}>
          {frames.map((frame,i) => (
            <figure key={frame.src} className={styles[`frame${i+1}`]}>
              <a data-project-image="true" href={frame.src} aria-label={`Open ${frame.alt}`}>
                <Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 760px) 50vw, 35vw" unoptimized />
              </a>
              <figcaption>{frame.label}</figcaption>
            </figure>
          ))}
        </div>
        
      </section>

      
      <section className={`${styles.wrap} ${styles.cta}`} data-nutzy-cta=""><style>{`
[data-nutzy-cta] {
  position: relative !important;
  background: #101010 !important;
  color: #f5f1e7 !important;
  padding-top: 80px !important;
  padding-bottom: 80px !important;
  margin-bottom: 0 !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: 0 0 0 100vmax #101010 !important;
  clip-path: inset(0 -100vmax);
}

[data-nutzy-cta]::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(245, 241, 231, 0.18);
  pointer-events: none;
}

[data-nutzy-cta] :is(h2, p, span, small, strong, div) {
  color: inherit !important;
  background-color: transparent !important;
}

[data-nutzy-cta] a {
  color: #f5f1e7 !important;
  background: transparent !important;
  border-color: rgba(245, 241, 231, 0.5) !important;
  transition: opacity 0.25s ease, background 0.25s ease;
}

[data-nutzy-cta] a[href*="#booking"] {
  background: #f5f1e7 !important;
  color: #101010 !important;
  border: 1px solid #f5f1e7 !important;
  padding: 17px 26px !important;
  text-decoration: none !important;
}

[data-nutzy-cta] a[href*="#booking"]:hover {
  background: #ffffff !important;
  color: #101010 !important;
}

[data-nutzy-cta] a:not([href*="#booking"]):hover {
  opacity: 0.7;
}

[data-nutzy-cta] a:focus-visible {
  outline: 2px solid #f5f1e7;
  outline-offset: 5px;
}

@media (max-width: 768px) {
  [data-nutzy-cta] {
    padding-top: 56px !important;
    padding-bottom: 56px !important;
  }

  [data-nutzy-cta] a[href*="#booking"] {
    padding: 15px 22px !important;
  }
}
`}</style>
      <div>
  <h2
    style={{
      fontSize: "clamp(30px, 3.2vw, 44px)",
      lineHeight: 1.15,
      letterSpacing: "-0.03em",
      margin: "0 0 18px",
    }}
  >
    Planning your next product campaign?
  </h2>

  <p
    style={{
      fontSize: "16px",
      lineHeight: 1.75,
      maxWidth: "720px",
      margin: 0,
      opacity: 0.8,
    }}
  >
    From developing the initial concept and planning individual shots to creating campaign imagery for your website, social channels and advertising, I can help bring the different pieces together.
  </p>
</div>
     
        <div className={styles.ctaLinks}><a className={styles.button} href="/photography/product-photography#booking">Enquire about a shoot ↗</a><a className={styles.back} href="/photography/product-photography">← Back to product photography</a></div>
     
      </section>
    </main>
  );
}
